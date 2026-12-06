'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Film,
  Maximize2,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { packageName, prices, templates, type PackageTier, type TemplateId } from '@/features/production/catalog';
import { openingLabel } from '@/features/invitation/scene-art';
import { taka } from '@/features/production/money';
import { useProductLocale } from './production/product-locale';
import { NAME_LIMIT, withNames, type CoupleNames } from './storefront-names';
import p from './storefront-preview.module.css';

export type PreviewableDesign = {
  id: TemplateId | 'noor-mahal';
  orderTemplateId: TemplateId | 'custom';
  name: string;
  en: string;
  tier: PackageTier;
  mood: string;
  moodEn: string;
  color: string;
  paper: string;
  art: string;
  openingBn: string;
  openingEn: string;
  isCinema?: boolean;
};

export const NOOR_MAHAL_DESIGN: PreviewableDesign = {
  id: 'noor-mahal',
  orderTemplateId: 'custom',
  name: 'নূর মহল',
  en: 'Noor Mahal',
  tier: 'custom',
  mood: 'সিনেমা ভিডিও দুয়ার ও বাঁশির সুরে রাজকীয় আমন্ত্রণ',
  moodEn: 'Real cinema palace doors & acoustic flute score',
  color: '#f8e5b4',
  paper: '#0a221e',
  art: '/artwork/noor-mahal-closed-640.webp',
  openingBn: 'সিনেমা ভিডিও দুয়ার · নতুন',
  openingEn: 'Cinema Video Doors · New',
  isCinema: true,
};

export function toPreviewDesign(tpl: (typeof templates)[number]): PreviewableDesign {
  return {
    id: tpl.id,
    orderTemplateId: tpl.id,
    name: tpl.name,
    en: tpl.en,
    tier: tpl.tier,
    mood: tpl.mood,
    moodEn: tpl.moodEn,
    color: tpl.color,
    paper: tpl.paper,
    art: tpl.art,
    openingBn: openingLabel(tpl.id, 'bn'),
    openingEn: openingLabel(tpl.id, 'en'),
    isCinema: tpl.id !== 'jamdani',
  };
}

/* Only one inline live phone iframe runs at a time across the whole storefront. */
let activePreviewId: string | null = null;
const listeners = new Set<(id: string | null) => void>();
function setActivePreview(id: string | null) {
  activePreviewId = id;
  listeners.forEach((fn) => fn(id));
}

export function useExclusivePreview(id: string) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const sync = (current: string | null) => setLive(current === id);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
      if (activePreviewId === id) activePreviewId = null;
    };
  }, [id]);
  const toggle = useCallback(
    (next: boolean) => {
      setActivePreview(next ? id : activePreviewId === id ? null : activePreviewId);
    },
    [id],
  );
  return [live, toggle] as const;
}

export function buildDemoPreviewUrl(
  templateId: TemplateId | 'noor-mahal',
  locale: 'bn' | 'en',
  names?: CoupleNames,
  embed = true,
  silent = false,
) {
  const params = new URLSearchParams({ lang: locale });
  if (embed) params.set('embed', '1');
  if (silent) params.set('silent', '1');
  if (names?.first.trim()) params.set('first', names.first.trim());
  if (names?.second.trim()) params.set('second', names.second.trim());
  if (templateId === 'noor-mahal') {
    return `/demo/noor-mahal/?${params.toString()}`;
  }
  params.set('template', templateId);
  return `/demo/?${params.toString()}`;
}

/** Auto-taps the invitation seal inside a same-origin preview iframe so visitors watch it open immediately. */
function triggerAutoOpen(iframe: HTMLIFrameElement, silent: boolean) {
  try {
    const win = iframe.contentWindow;
    const doc = iframe.contentDocument;
    if (!win || !doc) return;
    if (silent) {
      const proto = (win as unknown as { HTMLMediaElement?: typeof HTMLMediaElement }).HTMLMediaElement?.prototype;
      if (proto) {
        const orig = proto.play;
        proto.play = function playSilent(this: HTMLMediaElement) {
          if (this.tagName !== 'VIDEO') return Promise.resolve();
          this.muted = true;
          return orig.call(this);
        };
      }
    }
    let tries = 0;
    const attempt = () => {
      try {
        const seal =
          doc.querySelector<HTMLButtonElement>('button[class*="seal"]') ||
          doc.querySelector<HTMLButtonElement>('section[data-phase="closed"] button');
        if (seal) {
          window.setTimeout(() => {
            try {
              seal.click();
            } catch {
              /* Ignore cross-frame cancellation. */
            }
          }, 520);
          return;
        }
      } catch {
        return;
      }
      if (++tries < 25) window.setTimeout(attempt, 160);
    };
    attempt();
  } catch {
    /* Preview still works manually if auto-tap is blocked. */
  }
}

/** Scaled 390×844 real phone iframe (or full-width fluid iframe when fullWidth=true). */
export function LivePhoneIframe({
  src,
  title,
  autoOpen = true,
  silent = true,
  fullWidth = false,
  onOutOfView,
}: {
  src: string;
  title: string;
  autoOpen?: boolean;
  silent?: boolean;
  fullWidth?: boolean;
  onOutOfView?: () => void;
}) {
  const screenRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
  }, [src]);

  useEffect(() => {
    const el = screenRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = screenRef.current;
    if (!el || !onOutOfView || typeof IntersectionObserver === 'undefined') return;
    let seen = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) seen = true;
        else if (seen) onOutOfView();
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onOutOfView]);

  const scale = !fullWidth && size.w > 0 ? size.w / 390 : 1;
  const logicalH = !fullWidth && scale > 0 ? size.h / scale : size.h || 844;

  return (
    <div ref={screenRef} className={`${p.liveScreen} ${ready ? p.liveReady : ''}`}>
      {(fullWidth || size.w > 0) && (
        <iframe
          key={src}
          ref={iframeRef}
          src={src}
          title={title}
          className={p.liveFrame}
          style={
            fullWidth
              ? { width: '100%', height: '100%', transform: 'none' }
              : { width: 390, height: logicalH, transform: `scale(${scale})` }
          }
          onLoad={() => {
            setReady(true);
            if (autoOpen && iframeRef.current) triggerAutoOpen(iframeRef.current, silent);
          }}
        />
      )}
      {!ready && <span className={p.liveSpinner} aria-hidden="true" />}
    </div>
  );
}

/** Full-screen cinema preview modal with Mobile Frame & Full View toggle, live names, language switch and instant order CTA. */
export function CinemaPreviewModal({
  template,
  initialNames,
  initialMode = 'mobile',
  onClose,
}: {
  template: (typeof templates)[number] | PreviewableDesign;
  initialNames?: CoupleNames;
  initialMode?: 'mobile' | 'full';
  onClose: () => void;
}) {
  const design: PreviewableDesign = 'orderTemplateId' in template ? template : toPreviewDesign(template);
  const { locale } = useProductLocale();
  const [previewLocale, setPreviewLocale] = useState<'bn' | 'en'>(locale);
  const [viewMode, setViewMode] = useState<'mobile' | 'full'>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 820 ? 'full' : initialMode,
  );
  const [names, setNames] = useState<CoupleNames>(initialNames ?? { first: '', second: '' });
  const [applied, setApplied] = useState<CoupleNames>(initialNames ?? { first: '', second: '' });
  const [revision, setRevision] = useState(0);
  const [mobileNamesOpen, setMobileNamesOpen] = useState(false);
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);

  useEffect(() => {
    setActivePreview(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const src = `${buildDemoPreviewUrl(design.id, previewLocale, applied, true, false)}&rev=${revision}`;
  const fullPageHref = buildDemoPreviewUrl(design.id, previewLocale, applied, false, false);
  const title = bn ? design.name : design.en;
  const orderHref = withNames(`/order/requests/?template=${design.orderTemplateId}`, names);

  return (
    <div className={p.modalBackdrop} role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={`${p.modalShell} ${viewMode === 'full' ? p.modalShellFull : ''}`} onClick={(e) => e.stopPropagation()}>
        <header className={p.modalBar}>
          <button type="button" className={p.modalClose} onClick={onClose} aria-label={t('বন্ধ করুন', 'Close preview')}>
            <X size={18} />
          </button>
          <div className={p.modalHeading}>
            <strong>{title}</strong>
            <span>{bn ? design.openingBn : design.openingEn}</span>
          </div>
          <div className={p.modalActions}>
            <div className={p.langSwitch} role="group" aria-label={t('ভিউ মোড', 'View mode')}>
              <button
                type="button"
                aria-pressed={viewMode === 'mobile'}
                onClick={() => setViewMode('mobile')}
                title={t('মোবাইল আকারে দেখুন', 'Mobile phone view')}
              >
                <Smartphone size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                {t('মোবাইল', 'Mobile')}
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'full'}
                onClick={() => setViewMode('full')}
                title={t('পুরো স্ক্রিনে দেখুন', 'Full-screen view')}
              >
                <Maximize2 size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                {t('পুরো ভিউ', 'Full view')}
              </button>
            </div>

            <div className={p.langSwitch} role="group" aria-label={t('প্রিভিউ ভাষা', 'Preview language')}>
              <button
                type="button"
                aria-pressed={previewLocale === 'bn'}
                onClick={() => setPreviewLocale('bn')}
              >
                বাংলা
              </button>
              <button
                type="button"
                aria-pressed={previewLocale === 'en'}
                onClick={() => setPreviewLocale('en')}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              className={`${p.replayPill} ${p.mobileNamesToggle}`}
              onClick={() => setMobileNamesOpen((open) => !open)}
              aria-expanded={mobileNamesOpen}
              title={t('নিজেদের নাম বসান', 'Try your names')}
            >
              <Sparkles size={14} />
              <span>{t('নাম', 'Names')}</span>
            </button>
            <button
              type="button"
              className={p.replayPill}
              onClick={() => setRevision((r) => r + 1)}
              title={t('আবার খুলে দেখুন', 'Replay opening')}
            >
              <RotateCcw size={14} />
              <span>{t('আবার দেখুন', 'Replay')}</span>
            </button>
            <a href={fullPageHref} target="_blank" rel="noreferrer" className={`${p.replayPill} ${p.desktopOnly}`} title={t('নতুন ট্যাবে খুলুন', 'Open in new tab')}>
              <ExternalLink size={14} />
            </a>
            <a href={orderHref} className={p.modalCta}>
              {t('এটা বেছে নিন', 'Make it mine')} <ArrowRight size={15} />
            </a>
          </div>
        </header>

        {mobileNamesOpen && (
          <form
            className={p.mobileNamesBar}
            onSubmit={(e) => {
              e.preventDefault();
              setApplied({ ...names });
              setRevision((r) => r + 1);
              setMobileNamesOpen(false);
            }}
          >
            <input
              value={names.first}
              maxLength={NAME_LIMIT}
              placeholder={t('প্রথম নাম', 'First name')}
              aria-label={t('প্রথম নাম', 'First name')}
              onChange={(e) => setNames((n) => ({ ...n, first: e.target.value }))}
            />
            <input
              value={names.second}
              maxLength={NAME_LIMIT}
              placeholder={t('দ্বিতীয় নাম', 'Second name')}
              aria-label={t('দ্বিতীয় নাম', 'Second name')}
              onChange={(e) => setNames((n) => ({ ...n, second: e.target.value }))}
            />
            <button type="submit">{t('বসান', 'Apply')}</button>
          </form>
        )}

        {viewMode === 'full' ? (
          <div className={p.fullStage}>
            <LivePhoneIframe src={src} title={title} autoOpen={false} silent={false} fullWidth={true} />
          </div>
        ) : (
          <div className={p.modalBody}>
            <div className={p.phoneStage}>
              <div className={p.phoneBezel}>
                <span className={p.phoneNotch} aria-hidden="true" />
                <LivePhoneIframe src={src} title={title} autoOpen={false} silent={false} />
              </div>
              <p className={p.phoneHint}>
                {t('সিলমোহরে ট্যাপ করে খুলে দেখুন ও নিচে স্ক্রল করুন', 'Tap the seal to open and scroll through the invitation')}
              </p>
            </div>

            <aside className={p.modalSidebar}>
              <span className={p.tierPill}>
                {packageName(design.tier, locale)} · {taka(prices[design.tier], locale)}
              </span>
              <h3>{title}</h3>
              <p className={p.modalMood}>{bn ? design.mood : design.moodEn}</p>
              <p className={p.modalSub}>
                {t(
                  'একবার পেমেন্ট · কোনো মাসিক সাবস্ক্রিপশন নেই · সব ফিচার এক দামে',
                  'One-time payment · No subscription · Every feature included',
                )}
              </p>

              <form
                className={p.tryNamesForm}
                onSubmit={(e) => {
                  e.preventDefault();
                  setApplied({ ...names });
                  setRevision((r) => r + 1);
                }}
              >
                <label className={p.tryNamesTitle}>
                  <Sparkles size={14} aria-hidden="true" />
                  {t('নিজেদের নাম বসিয়ে লাইভ দেখুন', 'See your own names live inside')}
                </label>
                <div className={p.tryNamesRow}>
                  <input
                    value={names.first}
                    maxLength={NAME_LIMIT}
                    placeholder={t('প্রথম নাম (যেমন: মেহরিন)', 'First name (e.g. Mehrin)')}
                    onChange={(e) => setNames((n) => ({ ...n, first: e.target.value }))}
                  />
                  <input
                    value={names.second}
                    maxLength={NAME_LIMIT}
                    placeholder={t('দ্বিতীয় নাম (যেমন: আরিব)', 'Second name (e.g. Arib)')}
                    onChange={(e) => setNames((n) => ({ ...n, second: e.target.value }))}
                  />
                </div>
                <button type="submit" className={p.applyNamesBtn}>
                  {t('কার্ডে নাম বসান', 'Preview with our names')}
                </button>
              </form>

              <ul className={p.featureChecks}>
                <li>
                  <Check size={14} />{' '}
                  {design.isCinema
                    ? t('বাস্তবসম্মত সিনেমা ভিডিও দরজা খোলা ও বাঁশির আবহ সংগীত', 'Photorealistic cinema door video & acoustic flute score')
                    : t('সিল/দুয়ার খোলার লাইভ অ্যানিমেশন ও আবহ সংগীত', 'Signature opening animation & music')}
                </li>
                <li>
                  <Check size={14} /> {t('বাংলা ও ইংরেজি দুই ভাষায় এক ক্লিকে পরিবর্তন', 'Bilingual Bangla & English toggle')}
                </li>
                <li>
                  <Check size={14} /> {t('স্ক্র্যাচ-টু-রিভিল তারিখ, কাউন্টডাউন ও Google Maps', 'Scratch-to-reveal date, countdown & Google Maps')}
                </li>
                <li>
                  <Check size={14} /> {t('অতিথির ব্যক্তিগত লিংক, লাইভ RSVP ও গোপন শুভেচ্ছা', 'Personal guest links, live RSVP & private wishes')}
                </li>
                <li>
                  <Check size={14} /> {t('পাঠানোর পরও সময় বা ভেন্যু যেকোনো সময় বদলানো যায়', 'Edit date or venue anytime — same link updates')}
                </li>
              </ul>

              <a href={orderHref} className={p.sidebarPrimary}>
                {t('এই নকশাটি আমার করে নিন', 'Choose this design')} <ArrowRight size={16} />
              </a>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

/** Interactive homepage live-phone showcase ("এখনই খুলে দেখুন") synced 1-to-1 with all 6 unique cinema designs. */
export function HomepageLiveShowcase() {
  const { locale } = useProductLocale();
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);
  const allDesigns: PreviewableDesign[] = templates.map(toPreviewDesign);
  const [selectedId, setSelectedId] = useState<PreviewableDesign['id']>('garden');
  const [phoneLive, setPhoneLive] = useState(false);
  const [modalState, setModalState] = useState<null | 'mobile' | 'full'>(null);

  const active = allDesigns.find((item) => item.id === selectedId) ?? allDesigns[0];
  const src = buildDemoPreviewUrl(active.id, locale, undefined, true, false);
  const fullHref = buildDemoPreviewUrl(active.id, locale, undefined, false, false);

  return (
    <section className={p.showcaseSection} id="experience" aria-labelledby="experience-title">
      <div className={p.showcaseCopy}>
        <span className={p.showcaseEyebrow}>
          <Film size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
          {t('সিনেমা ভিডিও ও লাইভ মোবাইল প্রিভিউ', 'CINEMA VIDEO & LIVE MOBILE PREVIEW')}
        </span>
        <h2 id="experience-title">
          {t('প্রতিটি কার্ডের আলাদা জগৎ, আলাদা আবহ।', 'Every invitation carries its own world.')}
        </h2>
        <p className={p.showcaseLead}>
          {t(
            'আলাদা পাতায় না গিয়েই পাশের ফোনে সরাসরি ট্যাপ করে খুলে দেখুন — প্রতিটি নকশার আলাদা সিনেমা ভিডিও দরজা খোলা, আলাদা ফটো ফ্রেম, আর বাঁশির সুর।',
            'Tap directly inside the phone without leaving the page — every single design features its own cinema opening video, distinct photo framing, and acoustic flute score.',
          )}
        </p>

        <div className={p.showcaseTabs} role="tablist" aria-label={t('নকশা বাছুন', 'Pick a design to try')}>
          {allDesigns.map((tpl) => {
            const isSelected = tpl.id === selectedId;
            return (
              <button
                key={tpl.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${p.tabBtn} ${isSelected ? p.tabActive : ''}`}
                onClick={() => {
                  setSelectedId(tpl.id);
                  setPhoneLive(true);
                }}
              >
                <i className={p.tabDot} style={{ background: tpl.paper, borderColor: tpl.color }} aria-hidden="true" />
                <span>
                  <strong>
                    {bn ? tpl.name : tpl.en}
                    {tpl.isCinema && <em className={p.newBadge}>{t('ভিডিও', 'VIDEO')}</em>}
                  </strong>
                  <small>{bn ? tpl.openingBn : tpl.openingEn}</small>
                </span>
              </button>
            );
          })}
        </div>

        <div className={p.showcaseActions}>
          <a href={`/order/requests/?template=${active.orderTemplateId}`} className={p.sidebarPrimary}>
            {t('এটা আমার করে নিন', 'Make this mine')} · {taka(prices[active.tier], locale)} <ArrowRight size={16} />
          </a>
          <button type="button" className={p.expandBtn} onClick={() => setModalState('full')}>
            <Maximize2 size={15} /> {t('পুরো স্ক্রিনে দেখুন', 'Full-screen view')}
          </button>
          <a href={fullHref} className={p.expandBtn}>
            <ExternalLink size={14} /> {t('পুরো পাতা', 'Full page')}
          </a>
        </div>
      </div>

      <div className={p.showcasePhoneWrap}>
        <div className={p.phoneToolbar}>
          <span className={p.liveDot}>
            <i aria-hidden="true" /> {t('লাইভ মোবাইল প্রিভিউ · ট্যাপ করুন', 'Live mobile preview · Tap inside')}
          </span>
          <button
            type="button"
            className={p.miniFullBtn}
            onClick={() => setModalState('full')}
            aria-label={t('পুরো স্ক্রিনে বড় করে দেখুন', 'Expand to full view')}
          >
            <Maximize2 size={12} /> {t('বড় ভিউ', 'Expand')}
          </button>
        </div>

        <div className={p.showcasePhone}>
          <span className={p.phoneNotch} aria-hidden="true" />
          {phoneLive ? (
            <LivePhoneIframe
              src={src}
              title={bn ? active.name : active.en}
              autoOpen={false}
              silent={false}
            />
          ) : (
            <button
              type="button"
              className={p.showcasePoster}
              onClick={() => setPhoneLive(true)}
              aria-label={t(`${active.name} লাইভ খুলে দেখুন`, `Open live preview of ${active.en}`)}
            >
              <img src={active.art} alt="" loading="lazy" decoding="async" />
              <div className={p.showcasePosterVeil}>
                <span className={p.showcasePlayBadge}>
                  <Play size={16} fill="currentColor" />
                  {t('ট্যাপ করে খুলে দেখুন', 'Tap to open live')}
                </span>
                <strong>{bn ? active.name : active.en}</strong>
                <small>{bn ? active.openingBn : active.openingEn}</small>
              </div>
            </button>
          )}
        </div>
      </div>

      {modalState && (
        <CinemaPreviewModal
          template={active}
          initialMode={modalState}
          onClose={() => setModalState(null)}
        />
      )}
    </section>
  );
}
