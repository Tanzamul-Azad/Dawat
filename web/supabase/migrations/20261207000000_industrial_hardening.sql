-- Industrial Hardening Migration (additive, backwards-compatible with all prior tests)
begin;

-- 1. Allow customers to fix and resubmit rejected TrxIDs instead of permanently locking them out,
--    and prevent case-sensitivity duplicates across payment_submissions and payment_events.
alter table public.payment_submissions drop constraint if exists payment_submissions_reference_key;
create unique index if not exists payment_submissions_active_ref
  on public.payment_submissions (upper(trim(reference)))
  where state in ('pending', 'verified');

alter table public.payment_events drop constraint if exists payment_events_reference_key;
create unique index if not exists payment_events_unique_ref
  on public.payment_events (upper(trim(reference)));

-- 2. Restrict household delivery logs to active workspace managers (excludes suspended/revoked/expired).
drop policy if exists delivery_member_read on public.household_deliveries;
create policy delivery_member_read on public.household_deliveries
  for select to authenticated
  using (private.can_manage(wedding_id));

-- 3. Immediately revoke RSVP, wish, and session minting for hidden open-invite households.
create or replace function private.guest_scope(p_slug uuid, p_household_id uuid, p_session_digest text)
returns public.households
language plpgsql stable security definer set search_path = '' as $$
declare h public.households;
begin
  select hh.* into h from public.households hh
    join public.weddings w on w.id = hh.wedding_id
    join public.entitlements e on e.wedding_id = w.id
    join private.guest_links l on l.wedding_id = hh.wedding_id and l.household_id = hh.id
    join private.guest_sessions s on s.wedding_id = hh.wedding_id and s.household_id = hh.id and s.link_revision = l.revision
    where hh.id = p_household_id
      and w.slug = p_slug
      and s.digest = p_session_digest
      and s.expires_at > clock_timestamp()
      and l.active
      and not hh.hidden
      and w.visibility = 'live'
      and e.expires_at > clock_timestamp();
  if h.id is null then
    raise sqlstate 'PT404' using message = 'This personal invitation is unavailable. Please ask the hosts for their current link.';
  end if;
  if not exists(
    select 1 from public.weddings w
    join public.invitation_versions v on v.wedding_id = w.id and v.id = w.live_version_id
    join public.household_events he on he.wedding_id = w.id and he.household_id = h.id
    where w.id = h.wedding_id
      and exists(select 1 from jsonb_array_elements(v.content->'events') e where e->>'id' = he.event_id)
  ) then
    raise sqlstate 'PT404' using message = 'This invitation is being updated. Please contact the hosts.';
  end if;
  return h;
end $$;

create or replace function public.resolve_open_invitation(p_slug uuid, p_open_digest text, p_device_digest text default null)
returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare o private.open_invites; c jsonb; es jsonb; wid uuid; hid uuid;
begin
  select w.id, v.content into wid, c from public.weddings w
    join public.entitlements e on e.wedding_id = w.id
    join public.invitation_versions v on v.wedding_id = w.id and v.id = w.live_version_id
    where w.slug = p_slug and w.visibility = 'live' and e.expires_at > now();
  select * into o from private.open_invites where wedding_id = wid and enabled and digest = p_open_digest;
  if o.wedding_id is null then
    raise sqlstate 'PT404' using message = 'Shared invitation unavailable. Ask the hosts for the current link.';
  end if;
  select jsonb_agg(value) into es from jsonb_array_elements(c->'events') where value->>'id' = any(o.event_ids);
  if es is null or jsonb_array_length(es) <> cardinality(o.event_ids) then
    raise sqlstate 'PT404' using message = 'This invitation is being updated. Please contact the hosts.';
  end if;
  select h.id into hid from public.households h
    join private.guest_links l on l.wedding_id = h.wedding_id and l.household_id = h.id and l.active
    where h.wedding_id = wid and h.open_device_digest = p_device_digest and not h.hidden;
  return jsonb_build_object(
    'weddingId', wid,
    'content', jsonb_set(c, '{events}', es),
    'greetingBn', o.greeting_bn,
    'greetingEn', o.greeting_en,
    'askPhone', o.ask_phone,
    'householdId', hid
  );
end $$;

-- 4. Validate guest tokens non-lockingly BEFORE acquiring FOR UPDATE locks (prevents unauthenticated lock DoS).
create or replace function public.exchange_guest_link(p_slug uuid, p_link_digest text, p_session_digest text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare l private.guest_links; wid uuid; hid uuid;
begin
  select w.id into wid from public.weddings w
    join public.entitlements e on e.wedding_id = w.id
    where w.slug = p_slug and w.visibility = 'live' and e.expires_at > now();
  if wid is null then raise sqlstate 'PT404' using message = 'Invitation unavailable.'; end if;
  select gl.household_id into hid from private.guest_links gl
    join public.households hh on hh.wedding_id = gl.wedding_id and hh.id = gl.household_id
    where gl.wedding_id = wid and gl.digest = p_link_digest and gl.active and not hh.hidden;
  if hid is null then raise sqlstate 'PT404' using message = 'Invitation unavailable.'; end if;
  perform 1 from public.weddings where id = wid for update;
  select * into l from private.guest_links where wedding_id = wid and digest = p_link_digest and active for update;
  if not found then raise sqlstate 'PT404' using message = 'Invitation unavailable.'; end if;
  perform private.guest_throttle('exchange:' || l.household_id, 100);
  insert into private.guest_sessions(digest, wedding_id, household_id, link_revision, expires_at)
    values(p_session_digest, wid, l.household_id, l.revision, now() + interval '12 hours');
  perform private.guest_scope(p_slug, l.household_id, p_session_digest);
  return jsonb_build_object('householdId', l.household_id, 'expiresIn', 43200);
end $$;

create or replace function public.join_open_invitation(
  p_slug uuid,
  p_open_digest text,
  p_device_digest text,
  p_ip_digest text,
  p_name text,
  p_phone text,
  p_session_digest text,
  p_link_digest text,
  p_link_ciphertext text,
  p_link_key_id text,
  p_household_id uuid
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare wid uuid; h public.households; o private.open_invites; l private.guest_links;
begin
  if p_household_id is null or p_device_digest is null or p_device_digest !~ '^[a-f0-9]{64}$'
     or p_ip_digest is null or p_ip_digest !~ '^[a-f0-9]{64}$' then
    raise sqlstate 'PT422' using message = 'Invalid invitation device.';
  end if;
  -- Non-locking validation before taking any FOR UPDATE locks
  perform public.resolve_open_invitation(p_slug, p_open_digest, p_device_digest);
  select id into wid from public.weddings where slug = p_slug;
  perform 1 from public.orders where id = (select order_id from public.weddings where id = wid) for update;
  perform 1 from public.weddings where id = wid for update;
  perform public.resolve_open_invitation(p_slug, p_open_digest, p_device_digest);
  select * into o from private.open_invites where wedding_id = wid;
  select * into h from public.households where wedding_id = wid and open_device_digest = p_device_digest;
  if h.id is not null and h.hidden then
    raise sqlstate 'PT404' using message = 'This invitation is unavailable. Please contact the hosts.';
  end if;
  if h.id is null then
    perform private.guest_throttle('open-ip:' || p_ip_digest, 10);
    perform private.guest_throttle('open-device:' || p_device_digest, 3);
    if (select count(*) from public.households where wedding_id = wid and source = 'open' and not hidden) >= o.cap then
      raise sqlstate 'PT409' using message = 'This shared invitation is full. Contact the hosts.';
    end if;
    if p_name is null or length(trim(p_name)) not between 1 and 120 or p_name ~ '[[:cntrl:]]'
       or length(regexp_replace(p_name, '[[:space:]'||chr(8203)||chr(65279)||chr(8204)||chr(8205)||']', '', 'g')) = 0 then
      raise sqlstate 'PT422' using message = 'Enter your name (1–120 characters).';
    end if;
    if nullif(p_phone, '') is not null and p_phone !~ '^\+[1-9][0-9]{7,14}$' then
      raise sqlstate 'PT422' using message = 'Enter a valid WhatsApp number.';
    end if;
    insert into public.households(id, wedding_id, name, contact_phone, source, open_device_digest, greeting, greeting_en)
      values(
        p_household_id,
        wid,
        trim(p_name),
        case when o.ask_phone then nullif(p_phone, '') else null end,
        'open',
        p_device_digest,
        o.greeting_bn,
        o.greeting_en
      ) returning * into h;
    insert into public.household_events(wedding_id, household_id, event_id, max_people)
      select wid, h.id, e, o.max_people from unnest(o.event_ids) e;
    insert into private.guest_links(wedding_id, household_id, digest, ciphertext, key_id)
      values(wid, h.id, p_link_digest, p_link_ciphertext, p_link_key_id);
  end if;
  select * into l from private.guest_links where wedding_id = wid and household_id = h.id;
  if not l.active then
    raise sqlstate 'PT404' using message = 'This invitation is unavailable. Please contact the hosts.';
  end if;
  perform private.guest_throttle('exchange:' || h.id, 100);
  insert into private.guest_sessions(digest, wedding_id, household_id, link_revision, expires_at)
    values(p_session_digest, wid, h.id, l.revision, now() + interval '12 hours');
  perform private.guest_scope(p_slug, h.id, p_session_digest);
  return jsonb_build_object('householdId', h.id, 'expiresIn', 43200);
end $$;

-- 5. Protect enabled open-invite links from having their published events removed accidentally.
create or replace function private.publication_household_guard()
returns trigger
language plpgsql set search_path = '' as $$
declare c jsonb;
begin
  if new.live_version_id is distinct from old.live_version_id then
    select content into c from public.invitation_versions
      where wedding_id = new.id and id = new.live_version_id;
    if exists(
      select 1 from public.household_events he where he.wedding_id = new.id
      and not exists(select 1 from jsonb_array_elements(c->'events') e where e->>'id' = he.event_id)
    ) then
      raise sqlstate 'PT409' using message = 'An event with invited households cannot be removed. Update their invitation scopes first.';
    end if;
    if exists(
      select 1 from private.open_invites oi
      where oi.wedding_id = new.id and oi.enabled
        and exists(
          select 1 from unnest(oi.event_ids) oe
          where not exists(select 1 from jsonb_array_elements(c->'events') e where e->>'id' = oe)
        )
    ) then
      raise sqlstate 'PT409' using message = 'An event used by your shared invitation link cannot be removed. Update the shared invitation settings first.';
    end if;
  end if;
  return new;
end $$;

-- 6. Allow custom design quotes above base price + fix mojibake en-dash in validation message.
create or replace function public.sales_command(p_key uuid, p_body jsonb)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r public.sales_requests; previous private.commands; result jsonb; v_order jsonb; v_order_id uuid;
 kind text := p_body->>'kind'; staff boolean; email text; price public.catalog_prices;
begin
 if not private.verified() then raise sqlstate 'PT401' using message='Verify your email first.'; end if;
 if p_key is null or p_body is null or jsonb_typeof(p_body) <> 'object' or octet_length(p_body::text) > 12000 then
  raise sqlstate 'PT422' using message='Invalid request.'; end if;
 staff := private.is_staff();
 if kind in ('quote','convert') and not staff then raise sqlstate 'PT403' using message='Verified seller MFA is required.'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text||p_key::text,0));
 select * into previous from private.commands where actor_id=auth.uid() and key=p_key;
 if found then
  if previous.body <> p_body then raise sqlstate 'PT409' using message='This retry key belongs to another action.'; end if;
  return previous.result;
 end if;
 perform private.throttle();
 if kind='request' then
  perform pg_advisory_xact_lock(hashtextextended('sales:'||auth.uid()::text,0));
  if (select count(*) from public.sales_requests where user_id=auth.uid() and created_at>now()-interval '24 hours')>=3 then
   raise sqlstate 'PT429' using message='You can send up to three requests per day. Contact support for an existing request.'; end if;
  if coalesce(length(trim(p_body->>'name')),0) not between 1 and 120 or coalesce(length(trim(p_body->>'brief')),0) not between 10 and 2000 then
   raise sqlstate 'PT422' using message='Add your name and a short description (10–2000 characters).'; end if;
  if nullif(p_body->>'phone','') is not null and p_body->>'phone' !~ '^\+[1-9][0-9]{7,14}$' then raise sqlstate 'PT422' using message='Enter a valid WhatsApp number.'; end if;
  select lower(u.email) into email from auth.users u where u.id=auth.uid();
  if coalesce(p_body->>'templateId','') not in ('jamdani','ivory','holud','garden','midnight','rose','custom') then raise sqlstate 'PT422' using message='Choose a design.'; end if;
  insert into public.sales_requests(user_id,customer_email,customer_name,event_date,brief,template_id,customer_phone)
  values(auth.uid(),email,trim(p_body->>'name'),nullif(p_body->>'eventDate','')::date,trim(p_body->>'brief'),p_body->>'templateId',nullif(p_body->>'phone','')) returning * into r;
  select * into price from public.catalog_prices where template_id=r.template_id;
  if price.auto_quote then
   update public.sales_requests set state='quoted',package_name=price.package_name,amount_minor=price.amount_minor,term_days=price.term_days,quote_notes='প্রথমবার প্রকাশের দিন থেকে '||price.term_days::text||' দিন চালু থাকবে। ফেরত বা বাতিলের জন্য অর্ডার নম্বরসহ যোগাযোগ করুন।' where id=r.id returning * into r;
   insert into public.audit_events(actor_id,action,reason) values(auth.uid(),'quote','auto standard quote');
  end if;
 else
  select * into r from public.sales_requests where id=(p_body->>'id')::uuid for update;
  if not found or (r.user_id<>auth.uid() and not staff) then raise sqlstate 'PT404' using message='Request unavailable.'; end if;
  if r.revision is distinct from (p_body->>'expectedRevision')::integer then raise sqlstate 'PT409' using message='Request changed. Refresh and review before continuing.'; end if;
  if kind='quote' then
   if r.state not in ('requested','quoted') then raise sqlstate 'PT409' using message='Only an unaccepted request can be quoted.'; end if;
   if coalesce(length(trim(p_body->>'packageName')),0) not between 1 and 160 or coalesce(length(trim(p_body->>'notes')),0) not between 10 and 3000 or
    coalesce((p_body->>'amountMinor')::bigint,-1) not between 0 and 1000000000 or coalesce((p_body->>'termDays')::integer,0) not between 1 and 3650 then
    raise sqlstate 'PT422' using message='Complete the package, amount, hosting days and terms.'; end if;
   if r.template_id <> 'custom' and (p_body->>'amountMinor')::bigint <> (select amount_minor from public.catalog_prices where template_id=r.template_id) then
    raise sqlstate 'PT422' using message='The quote must match the published package price.'; end if;
   if r.template_id = 'custom' and (p_body->>'amountMinor')::bigint < (select amount_minor from public.catalog_prices where template_id='custom') then
    raise sqlstate 'PT422' using message='Custom package quotes cannot be below the published starting price.'; end if;
   update public.sales_requests set state='quoted',package_name=trim(p_body->>'packageName'),amount_minor=(p_body->>'amountMinor')::bigint,
    term_days=(p_body->>'termDays')::integer,quote_notes=trim(p_body->>'notes') where id=r.id;
  elsif kind='accept' then
   if r.user_id<>auth.uid() then raise sqlstate 'PT403' using message='Only the customer can accept their quote.'; end if;
   if r.state<>'quoted' then raise sqlstate 'PT409' using message='There is no quote to accept.'; end if;
   insert into public.orders(customer_email,customer_name,package_name,amount_minor,term_days,template_id)
   values(r.customer_email,r.customer_name,r.package_name,r.amount_minor,r.term_days,
    case when r.template_id='custom' then 'jamdani' else r.template_id end) returning id into v_order_id;
   insert into public.audit_events(actor_id,order_id,action,reason) values(auth.uid(),v_order_id,'create','Opened from accepted quote '||r.id::text);
   update public.sales_requests set state='ordered',order_id=v_order_id where id=r.id;
  elsif kind='cancel' then
   if r.user_id<>auth.uid() or r.state not in ('requested','quoted') then raise sqlstate 'PT409' using message='Contact support to cancel an accepted order.'; end if;
   update public.sales_requests set state='cancelled' where id=r.id;
  elsif kind='convert' then
   if r.state<>'accepted' then raise sqlstate 'PT409' using message='The customer must accept this quote first.'; end if;
   v_order := public.seller_command(gen_random_uuid(),jsonb_build_object('kind','create','name',r.customer_name,'email',r.customer_email,
    'packageName',r.package_name,'amountMinor',r.amount_minor,'termDays',r.term_days));
   update public.orders set template_id=case when r.template_id='custom' then 'jamdani' else r.template_id end where id=(v_order->>'orderId')::uuid;
   update public.sales_requests set state='ordered',order_id=(v_order->>'orderId')::uuid where id=r.id;
  else raise sqlstate 'PT422' using message='Unsupported request action.';
  end if;
  update public.sales_requests set revision=revision+1,updated_at=now() where id=r.id returning * into r;
 end if;
 insert into public.audit_events(actor_id,order_id,action,reason) values(auth.uid(),r.order_id,'sales.'||kind,'Request '||r.id::text||'; revision '||r.revision::text);
 result := to_jsonb(r);
 insert into private.commands values(auth.uid(),p_key,p_body,result);
 return result;
end $$;

commit;
