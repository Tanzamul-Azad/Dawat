'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, Pause, Play, Volume2, VolumeX, LoaderCircle, RotateCcw } from 'lucide-react';
import { createWorkspace, type Workspace } from '@/features/workspace/model';
import { useWorkspace } from '@/features/workspace/use-workspace';
import {
  eventText,
  guestText,
  mapUrl,
  localNames,
  resolveLocale,
  words,
  type Locale,
} from '@/features/invitation/content';
import { CelebrationEvents, Countdown, Flourish, PhotoMoments } from './invitation-sections';
import { ScratchDate } from './scratch-reveal';
import { InvitationResponse, type ResponseTransport } from './invitation-response';
import { CompanionWalkStrip, FinaleDioramaStage } from './invitation-motion-art';
import { useInvitationMotion } from './use-invitation-motion';
import { useInvitationMusic } from './use-invitation-music';
import { WovenPattern } from './stationery-art';
import s from './jamdani.module.css';
import { withTemplateWording } from '@/features/production/template-wording';
import { findTemplate, type TemplateId } from '@/features/production/catalog';
import { SceneBackdrop, SceneCover } from './scene';
import { RoseStory } from './bespoke/rose-story';
import { SagePage } from './bespoke/sage-page';
import { coverOf, openingMs } from '@/features/invitation/scene-art';

type Props = {
  workspace: Workspace;
  ready: boolean;
  update: (fn: (state: Workspace) => Workspace) => boolean;
  notify: (message: string) => void;
  storageError?: string;
  authority?: {
    mode: 'draftPreview' | 'liveGeneral' | 'liveHousehold' | 'householdPreview';
    scope: string;
    guestId?: string;
  };
  responseTransport?: ResponseTransport;
  hostWhatsapp?: string;
  onLocaleChange?: (locale: Locale) => void;
  sampleTemplateId?: TemplateId;
};

export function GuestInvitation({
  workspace,
  ready,
  update,
  storageError = '',
  authority,
  responseTransport,
  hostWhatsapp,
  onLocaleChange,
  sampleTemplateId,
}: Props) {
  // Public sample replies never mutate an order, customer draft or the host workspace.
  const sample = useWorkspace(
    sampleTemplateId ? `dawat-guest-sample-v1-${sampleTemplateId}` : 'dawat-guest-sample-v1',
    !authority,
  );
  const [query, setQuery] = useState<{
    guest: string | null;
    design: boolean;
    sampleGuest: string | null;
    live: boolean;
  } | null>(null);
  const [locale, setLocale] = useState<Locale>('bn');
  useEffect(() => {
    if (query) onLocaleChange?.(locale);
  }, [locale, onLocaleChange, query]);
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed');
  const hasOpened = phase !== 'closed';
  const [motionOff, setMotionOff] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seal = useRef<HTMLButtonElement>(null);
  const scope =
    authority?.scope ??
    (query?.guest ? `guest-${query.guest}` : query?.design ? 'design' : query?.live ? 'live' : 'sample');
  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const next = {
      guest: authority ? (authority.guestId ?? null) : search.get('guest'),
      design: authority
        ? ['draftPreview', 'householdPreview'].includes(authority.mode)
        : search.get('preview') === 'design',
      sampleGuest: authority ? null : search.get('sampleGuest'),
      live: authority
        ? ['liveGeneral', 'liveHousehold'].includes(authority.mode)
        : search.get('live') === '1',
    };
    setQuery(next);
    let saved: null | string = null;
    try {
      saved = localStorage.getItem(
        `dawat-language-${next.guest ? `guest-${next.guest}` : next.design ? 'design' : next.live ? 'live' : 'sample'}`,
      );
    } catch {
      /* Viewing does not require storage. */
    }
    setLocale(resolveLocale(search.get('lang'), saved));
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotion = () => {
      const reduced = media?.matches ?? true;
      setMotionOff(reduced);
      if (reduced) {
        if (timer.current) clearTimeout(timer.current);
        setPhase((current) => (current === 'opening' ? 'open' : current));
      }
    };
    onMotion();
    media?.addEventListener?.('change', onMotion);
    return () => {
      media?.removeEventListener?.('change', onMotion);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [authority?.mode]);
  const sampleMode = !authority && !!query && !query.design && query.guest === null && !query.live;
  const state = sampleMode ? sample.workspace : workspace;
  const mutate = sampleMode ? sample.update : update;
  const invitation = query?.design ? state.draft : state.published;
  const guestId = sampleMode ? (query?.sampleGuest ?? 'demo-sabbir') : query?.guest;
  const guest = state.guests.find((item) => item.id === guestId);
  const events = invitation?.events.filter((event) => !guest || guest.events.includes(event.id)) ?? [];
  const music = useInvitationMusic(
    scope,
    ready && !!query && sample.ready && !!invitation && events.length > 0,
  );
  const { page, chapter, navigationVisible } = useInvitationMotion(hasOpened);
  const [sampleRevision, setSampleRevision] = useState(0);
  useEffect(() => {
    if (!hasOpened) return;
    const hash = window.location.hash.slice(1);
    const target = ['welcome', 'events', 'moments', 'rsvp'].includes(hash) ? hash : 'couple-names';
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(target);
      if (target !== 'couple-names') section?.scrollIntoView({ behavior: 'instant', block: 'start' });
      section?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [hasOpened]);
  const t = words[locale];
  function language(next: Locale) {
    setLocale(next);
    try {
      localStorage.setItem(`dawat-language-${scope}`, next);
    } catch {
      /* Preference is optional. */
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  }
  function open(quiet = false) {
    if (!quiet && phase !== 'closed') return;
    if (!hasOpened) music.onOpen();
    if (timer.current) clearTimeout(timer.current);
    if (quiet || motionOff || motionPaused) {
      setPhase('open');
      return;
    }
    setPhase('opening');
    // Matches each cover's animation in scene-covers.module.css.
    timer.current = setTimeout(
      () => {
        setPhase('open');
      },
      openingMs(findTemplate(invitation?.templateId).id),
    );
  }
  function replayOpening() {
    if (timer.current) clearTimeout(timer.current);
    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch {
      /* Scroll reset is optional in headless environments. */
    }
    setPhase('closed');
    requestAnimationFrame(() => {
      seal.current?.focus();
    });
  }
  const languageControl = (
    <div className={s.languages} role="group" aria-label={locale === 'bn' ? 'ভাষা' : 'Language'}>
      <button onClick={() => language('bn')} lang="bn" aria-pressed={locale === 'bn'}>
        বাংলা
      </button>
      <button onClick={() => language('en')} lang="en" aria-pressed={locale === 'en'}>
        English
      </button>
    </div>
  );
  const musicControl = (
    <span className={s.musicSlot}>
      <button
        className={`${s.motionControl} ${navigationVisible ? s.musicDock : ''}`}
        onClick={music.toggle}
        aria-label={
          music.status === 'loading'
            ? t.loadingMusic
            : music.status === 'playing'
              ? t.pauseMusic
              : t.playMusic
        }
        aria-pressed={music.status === 'playing' || music.status === 'loading'}
        title={music.status === 'playing' ? t.pauseMusic : t.playMusic}
      >
        {music.status === 'loading' ? (
          <LoaderCircle size={16} />
        ) : music.status === 'playing' ? (
          <Volume2 size={16} />
        ) : (
          <VolumeX size={16} />
        )}
      </button>
    </span>
  );
  if (!ready || !query || !sample.ready)
    return (
      <div className={s.page} lang={locale} data-motion="quiet">
        {!authority && <div className={s.demoNote}>{t.demo}</div>}
        <header key="reader" className={s.topbar}>
          <span>{t.edition}</span>
          <div className={s.readerControls}>
            <button className={s.motionControl} disabled aria-label={t.pauseMotion}>
              <Pause size={15} />
            </button>
            {languageControl}
          </div>
        </header>
        <section key="folio" className={s.loading} data-phase="closed" aria-label={t.personal}>
          <span role="status">{t.loading}</span>
        </section>
      </div>
    );
  if (
    !invitation ||
    (guestId != null && !guest) ||
    (!authority && query.design && (query.guest !== null || query.live)) ||
    (query.live && query.sampleGuest !== null) ||
    !events.length
  )
    return (
      <div className={s.page} lang={locale}>
        <header className={s.topbar}>
          <a href="/">dawat.</a>
          {languageControl}
        </header>
        <section className={s.unavailable}>
          <Heart size={28} />
          <h1>{t.unavailable}</h1>
          <p>{t.unavailableNote}</p>
          <a href="/templates/">
            {t.collection}
            <ArrowRight size={16} />
          </a>
        </section>
      </div>
    );
  const names = localNames(invitation, locale);
  const recipient = guest ? guestText(guest, locale) : null;
  const wording = withTemplateWording(invitation);
  const hosts = locale === 'bn' ? invitation.hostsBn || wording.hosts : wording.hosts;
  const message = locale === 'bn' ? wording.message : wording.messageEn || wording.message;
  const primaryEvent = events.find((event) => event.id === 'reception') ?? events[0];
  const primaryDate = primaryEvent.date;
  const place = eventText(primaryEvent, locale).address;
  const design = findTemplate(invitation.templateId);
  // Upgrade only our bundled fictional photograph; host uploads remain untouched.
  const photos = (invitation.photos ?? []).map((photo) =>
    photo.src === '/artwork/jamdani-couple-v1.webp'
      ? {
          ...photo,
          src: '/artwork/garden-couple-v2-1024.webp',
          responsiveSrcSet:
            '/artwork/garden-couple-v2-640.webp 640w, /artwork/garden-couple-v2-1024.webp 1024w',
        }
      : photo,
  );
  const bespoke = design.id === 'rose' || design.id === 'jamdani';
  const messageLang = locale === 'en' && !wording.messageEn ? 'bn' : locale;
  const reply = query.design ? (
    <section id="rsvp" className={s.previewPanel} tabIndex={-1}>
      <Heart size={25} />
      <h2>{t.previewTitle}</h2>
      {authority && authority.scope !== 'public-sample' ? (
        <p>
          {locale === 'bn'
            ? 'এটি আপনার ব্যক্তিগত প্রিভিউ। বন্ধ করে তথ্য এডিট করুন। অতিথিদের জন্য চালু করার পর তাঁরা নিজের লিংক থেকে উত্তর ও শুভেচ্ছা পাঠাতে পারবেন।'
            : 'This is your private preview. Close it to edit the details. After publishing, guests can reply and leave wishes through their personal invitation links.'}
        </p>
      ) : (
        <>
          <p>{t.previewNote}</p>
          <a href={`/order/?template=${design.id}`} className={s.primary} data-lit="">
            {t.customize}
            <ArrowRight size={16} />
          </a>
        </>
      )}
    </section>
  ) : (
    <>
      {sampleMode && (
        <div className={s.sampleNote}>
          <p>{t.sampleReply}</p>
          <button
            onClick={() => {
              if (
                !sample.update(() => {
                  const seed = createWorkspace();
                  seed.draft.templateId = design.id;
                  seed.published = structuredClone(seed.draft);
                  return seed;
                })
              )
                return;
              setSampleRevision((current) => current + 1);
              setQuery((current) => (current ? { ...current, sampleGuest: null } : current));
              const url = new URL(window.location.href);
              url.searchParams.delete('sampleGuest');
              window.history.replaceState(null, '', url);
            }}
          >
            {locale === 'bn' ? 'নমুনা উত্তর রিসেট করুন' : 'Reset sample replies'}
          </button>
        </div>
      )}
      {guest ? (
        <InvitationResponse
          key={`${guest.id}:${sampleRevision}`}
          workspace={state}
          invitation={invitation}
          guest={guest}
          events={events}
          locale={locale}
          update={mutate}
          remote={responseTransport}
        />
      ) : (
        <section id="rsvp" className={s.previewPanel} tabIndex={-1}>
          <Heart size={25} />
          <h2>{t.personalLinkTitle}</h2>
          <p>{t.personalLinkNote}</p>
        </section>
      )}
    </>
  );
  const whatsapp = hostWhatsapp && (
    <p style={{ textAlign: 'center', padding: 24 }}>
      <a href={`https://wa.me/${hostWhatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
        {locale === 'bn' ? 'প্রশ্ন থাকলে WhatsApp করুন' : 'Questions? WhatsApp us'}
      </a>
    </p>
  );
  const credit = (
    <details className={s.musicCredit}>
      <summary>{t.musicCredit}</summary>
      <p lang="en">
        “Canon in D Major” —{' '}
        <a
          href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100301"
          target="_blank"
          rel="noopener noreferrer"
        >
          Kevin MacLeod (incompetech.com)
        </a>
        .{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
          CC BY 4.0
        </a>
        . Two-minute excerpt; compressed with fades.
      </p>
    </details>
  );
  return (
    <div
      ref={page}
      className={`${s.page} ${s[invitation.theme] ?? ''}`}
      lang={locale}
      data-template={design.id}
      data-motion={motionOff || motionPaused ? 'quiet' : 'full'}
    >
      {!bespoke && <SceneBackdrop id={design.id} />}
      {(query.design || !authority) && <div className={s.demoNote}>{query.design ? t.preview : t.demo}</div>}
      {(sampleMode ? sample.storageError : storageError) && (
        <p className={s.feedback} role="alert">
          {t.storageProblem}
        </p>
      )}
      {hasOpened && (
        <a className={s.skipLink} href="#events">
          {t.skip}
        </a>
      )}
      <header key="reader" className={s.topbar}>
        <div className={s.readerControls}>
          {musicControl}
          <button
            className={s.motionControl}
            aria-label={motionOff ? t.quietMotion : motionPaused ? t.resumeMotion : t.pauseMotion}
            aria-pressed={motionPaused || motionOff}
            disabled={motionOff}
            onClick={() => {
              setMotionPaused(!motionPaused);
              if (!motionPaused && phase === 'opening') {
                if (timer.current) clearTimeout(timer.current);
                setPhase('open');
              }
            }}
          >
            {motionPaused || motionOff ? <Play size={15} /> : <Pause size={15} />}
          </button>
          {languageControl}
        </div>
      </header>
      <audio ref={music.audio} preload="none" loop aria-hidden="true" />
      {(music.status === 'blocked' || music.status === 'error') && (
        <p className={s.musicNotice} role="status">
          {music.status === 'blocked' ? t.blockedMusic : t.failedMusic}
        </p>
      )}
      <SceneCover
        phase={phase}
        names={[names[0], names[1]]}
        hosts={hosts}
        recipient={recipient}
        date={primaryDate}
        place={place}
        locale={locale}
        open={open}
        sealRef={seal}
        cover={coverOf(design.id)}
        overlay={bespoke}
      />
      {hasOpened &&
        bespoke &&
        (design.id === 'rose' ? (
          <RoseStory
            names={[names[0], names[1]]}
            hosts={hosts}
            message={message}
            messageLang={messageLang}
            events={events}
            locale={locale}
            greeting={recipient?.greeting}
          >
            {reply}
            {whatsapp}
            <div className={s.bespokeCredit}>{credit}</div>
          </RoseStory>
        ) : (
          <SagePage
            names={[names[0], names[1]]}
            hosts={hosts}
            message={message}
            messageLang={messageLang}
            events={events}
            invitation={invitation}
            photos={photos}
            locale={locale}
            greeting={recipient?.greeting}
          >
            {reply}
            {whatsapp}
            <div className={s.bespokeCredit}>{credit}</div>
          </SagePage>
        ))}
      {hasOpened && !bespoke && (
        <>
          <nav
            className={s.chapterNav}
            hidden={!navigationVisible}
            aria-label={locale === 'bn' ? 'আমন্ত্রণের বিভাগ' : 'Invitation sections'}
          >
            <a href="#events" aria-current={chapter === 'events' ? 'location' : undefined}>
              {t.details}
            </a>
            <span aria-hidden="true">✧</span>
            <a href="#moments" aria-current={chapter === 'moments' ? 'location' : undefined}>
              {t.pictures}
            </a>
            <span aria-hidden="true">✧</span>
            <a href="#rsvp" aria-current={chapter === 'rsvp' ? 'location' : undefined}>
              {t.reply}
            </a>
            <span aria-hidden="true">✧</span>
            <a href={mapUrl(primaryEvent)} target="_blank" rel="noopener noreferrer">
              {locale === 'bn' ? 'ম্যাপ' : 'Map'}
            </a>
          </nav>
          <section id="welcome" className={s.welcome} data-reveal tabIndex={-1}>
            <span className={s.chapterNumber} aria-hidden="true">
              01 / {locale === 'bn' ? 'আমাদের আমন্ত্রণ' : 'THE INVITATION'}
            </span>
            <span className={s.kicker}>{t.welcomeLabel}</span>
            <h2>
              {t.welcome}
              <br />
              <em>{t.welcomeEm}</em>
            </h2>
            <p className={s.invitationMessage} lang={locale === 'en' && !wording.messageEn ? 'bn' : locale}>
              {message}
            </p>
            {recipient?.message && <p className={s.personalNote}>{recipient.message}</p>}
            <span className={s.welcomeFoot}>{t.welcomeNote}</span>
            <Flourish />
          </section>
          <ScratchDate event={primaryEvent} invitation={invitation} locale={locale} />
          <Countdown events={events} locale={locale} templateId={design.id} />
          <CelebrationEvents invitation={invitation} events={events} locale={locale} />
          <PhotoMoments photos={photos} locale={locale} templateId={design.id} />
          {reply}
          {whatsapp}
          <footer className={s.closing}>
            <FinaleDioramaStage id={design.id} />
            <WovenPattern className={s.closingPattern} />
            <div className={s.closingStage}>
              <CompanionWalkStrip />
              <div className={s.finaleOpen}>
                <span className={s.kicker}>{t.closing}</span>
                <h2>
                  <span>{names[0]}</span>
                  <i>&amp;</i>
                  <span>{names[1]}</span>
                </h2>
                <p className={s.familySignature}>{t.signature}</p>
                <Flourish />
                <p>{t.closingBn}</p>
                <button type="button" className={s.replayBtn} onClick={replayOpening}>
                  <RotateCcw size={14} aria-hidden="true" />
                  {locale === 'bn' ? 'আবার শুরু থেকে দেখুন' : 'Go through this again'}
                </button>
              </div>
              {credit}
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
