'use client';
import { useEffect, useRef, type RefObject } from 'react';
import { ArrowDown } from 'lucide-react';
import { formatDate, words, type Locale } from '@/features/invitation/content';
import type { TemplateId } from '@/features/production/catalog';
import { coverOf, coverPlateOf, scenePainting, sceneVideoOf, type CoverKind } from '@/features/invitation/scene-art';
import {
  CoverArt,
  DoorRing,
  DrapeFrame,
  LaceMedallion,
  MandalaSeal,
  PearlBotanicalSeal,
  SealGlow,
  ZardoziMedallion,
} from './scene-covers';
import k from './scene-covers.module.css';
import {
  LivingWaterOverlay,
  PetalRainLayer,
  SkyFlightLayer,
  WaxSealCrest,
} from './invitation-motion-art';
import c from './scene.module.css';

const air: Record<TemplateId, 'petal' | 'night' | 'ember'> = {
  garden: 'petal',
  rose: 'petal',
  jamdani: 'petal',
  ivory: 'petal',
  midnight: 'night',
  holud: 'ember',
};

/** Multi-keyframe camera flight path across the scene painting as --p progresses from 0 to 1. */
const CAMERA_KEYFRAMES = [
  { q: 0, x: 0.56, y: 0.64, s: 1.18, tilt: 0 },
  { q: 0.22, x: 0.46, y: 0.52, s: 1.22, tilt: 2.5 },
  { q: 0.48, x: 0.52, y: 0.44, s: 1.14, tilt: 4 },
  { q: 0.74, x: 0.48, y: 0.5, s: 1.08, tilt: 2 },
  { q: 1, x: 0.5, y: 0.5, s: 1.02, tilt: 0 },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function interpolateCamera(p: number) {
  let idx = 0;
  while (idx < CAMERA_KEYFRAMES.length - 2 && p > CAMERA_KEYFRAMES[idx + 1].q) idx++;
  const a = CAMERA_KEYFRAMES[idx];
  const b = CAMERA_KEYFRAMES[idx + 1];
  const t = smoothstep((p - a.q) / Math.max(0.001, b.q - a.q));
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    s: lerp(a.s, b.s, t),
    tilt: lerp(a.tilt, b.tilt, t),
  };
}

/** First letter of a name, whole even when it is a Bangla conjunct. */
function initial(name: string) {
  const text = name.trim();
  try {
    const first = new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)[Symbol.iterator]();
    return first.next().value?.segment ?? text.slice(0, 1);
  } catch {
    return text.slice(0, 1);
  }
}

/**
 * The living scene behind the whole invitation: camera-choreographed painting, animated water ripples,
 * wing-flapping bird flocks, drifting clouds, parting botanical leaf curtains, parallax ivory mural,
 * and 3D tumbling petal rain.
 */
export function SceneBackdrop({
  id,
  phase = 'open',
  onOpeningEnded,
}: {
  id: TemplateId;
  phase?: 'closed' | 'opening' | 'open';
  onOpeningEnded?: () => void;
}) {
  const layer = useRef<HTMLDivElement>(null);
  const openVid = useRef<HTMLVideoElement>(null);
  const ambVid = useRef<HTMLVideoElement>(null);
  const art = scenePainting(id);
  const video = sceneVideoOf(id);

  useEffect(() => {
    if (!video) return;
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (quiet) return;
    if (phase === 'opening') {
      const ov = openVid.current;
      if (ov) {
        ov.currentTime = 0;
        ov.play?.()?.catch?.(() => {});
      }
      // Pre-warm the ambient loop while opening plays so handoff is seamless on 4G.
      const av = ambVid.current;
      if (av && av.preload === 'none') av.preload = 'auto';
    } else if (phase === 'open') {
      const av = ambVid.current;
      if (av) {
        av.currentTime = 0;
        av.play?.()?.catch?.(() => {});
      }
    } else {
      openVid.current?.pause?.();
      if (openVid.current) openVid.current.currentTime = 0;
      ambVid.current?.pause?.();
    }
  }, [phase, video]);
  useEffect(() => {
    const element = layer.current;
    if (!element) return;
    const root = element.parentElement;
    let frame = 0;
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true;
    const measure = () => {
      frame = 0;
      const height = window.innerHeight || 800;
      const distance = document.documentElement.scrollHeight - height;
      const p = distance > 0 ? clamp01(window.scrollY / distance) : 0;
      element.style.setProperty('--p', p.toFixed(4));
      root?.style.setProperty('--p', p.toFixed(4));

      // Hero leaf-curtain parting progress over the first 1.15 viewport heights of scrolling
      const heroOpen = clamp01(window.scrollY / Math.max(1, height * 0.95));
      element.style.setProperty('--curtain', heroOpen.toFixed(4));

      if (still) return;

      const cam = interpolateCamera(p);
      element.style.setProperty('--cam-x', `${((0.5 - cam.x) * 18).toFixed(2)}%`);
      element.style.setProperty('--cam-y', `${((0.5 - cam.y) * 14).toFixed(2)}%`);
      element.style.setProperty('--cam-s', cam.s.toFixed(4));
      element.style.setProperty('--cam-tilt', `${cam.tilt.toFixed(2)}deg`);

      // --r: how far each [data-scrub] section (e.g. unrolling damask scroll) has travelled up the screen
      root?.querySelectorAll<HTMLElement>('[data-scrub]').forEach((section) => {
        const box = section.getBoundingClientRect();
        if (box.bottom < -height || box.top > height * 2) return;
        const r = clamp01((height * 0.88 - box.top) / Math.max(1, box.height));
        section.style.setProperty('--r', r.toFixed(4));
      });

      // --part: parting leaf curtains & converging finale diorama ([data-part="start,len"])
      root?.querySelectorAll<HTMLElement>('[data-part]').forEach((partEl) => {
        const [start = 0.8, len = 0.55] = (partEl.dataset.part || '').split(',').filter(Boolean).map(Number);
        const host = partEl.closest('section, footer') ?? partEl;
        const box = host.getBoundingClientRect();
        const part = clamp01((height * start - box.top) / Math.max(1, height * len));
        partEl.style.setProperty('--part', part.toFixed(3));
      });

      // [data-parallax]: 3-layer garden diorama band
      root?.querySelectorAll<HTMLElement>('[data-parallax]').forEach((paraEl) => {
        const host = paraEl.parentElement;
        if (!host) return;
        const box = host.getBoundingClientRect();
        if (box.bottom < -height * 0.25 || box.top > height * 1.25) return;
        const centerOffset = box.top + box.height / 2 - height / 2;
        const factor = parseFloat(paraEl.dataset.parallax || '0.1');
        const scale = paraEl.dataset.scale || '1';
        paraEl.style.transform = `translate3d(0, ${(-centerOffset * factor).toFixed(1)}px, 0) scale(${scale})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Interactive pointer spotlight glow on paper panels, RSVP damask card & action buttons
    const onPointerMove = (event: PointerEvent) => {
      if (still || !root) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>('[data-lit]');
      root.querySelectorAll<HTMLElement>('[data-lit="active"]').forEach((el) => {
        if (el !== target) el.setAttribute('data-lit', '');
      });
      if (!target) return;
      const box = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${(event.clientX - box.left).toFixed(0)}px`);
      target.style.setProperty('--my', `${(event.clientY - box.top).toFixed(0)}px`);
      target.setAttribute('data-lit', 'active');
    };
    root?.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root?.removeEventListener('pointermove', onPointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={layer}
      className={c.backdrop}
      data-wide={art.wide}
      data-air={air[id]}
      data-cinema={video ? 'true' : undefined}
      data-phase={phase}
      aria-hidden="true"
    >
      <div className={c.painting}>
        <img
          src={art.src}
          srcSet={art.srcSet}
          sizes={art.sizes}
          alt=""
          decoding="async"
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
        {video && (
          <>
            <video
              ref={ambVid}
              className={`${c.cinemaVideo} ${phase === 'open' ? c.cinemaVisible : ''}`}
              src={video.ambient}
              poster={video.openPoster}
              muted
              loop
              playsInline
              preload="none"
            />
            <video
              ref={openVid}
              className={`${c.cinemaVideo} ${phase !== 'open' ? c.cinemaVisible : ''}`}
              src={video.opening}
              poster={video.closedPoster}
              muted
              playsInline
              preload="metadata"
              onEnded={onOpeningEnded}
            />
          </>
        )}
        {/* Subtle water shimmer on the candlelit marble courtyard and lotus pool only. */}
        {!video && (id === 'garden' || id === 'ivory') && <LivingWaterOverlay id={id} />}
      </div>
      {!video && (id === 'garden' || id === 'ivory') && <SkyFlightLayer id={id} />}
      <div className={c.veil} />
      {coverOf(id) === 'curtain' && <DrapeFrame />}
      {!video && <PetalRainLayer id={id} />}
    </div>
  );
}

type CoverProps = {
  templateId: TemplateId;
  phase: 'closed' | 'opening' | 'open';
  names: [string, string];
  hosts: string;
  recipient: { name: string; greeting: string } | null;
  date: string;
  place: string;
  locale: Locale;
  open: (quiet?: boolean) => void;
  sealRef: RefObject<HTMLButtonElement | null>;
  cover: CoverKind;
  /** The design draws its own first page: the cover lies over it and leaves once opened. */
  overlay?: boolean;
};

/**
 * Photorealistic 3D split-door, velvet envelope & lotus-arch cover opening directly onto
 * the full-bleed luxury artwork plate with precision-positioned editorial typography.
 */
export function SceneCover({
  templateId,
  phase,
  names,
  hosts,
  recipient,
  date,
  place,
  locale,
  open,
  sealRef,
  cover,
  overlay = false,
}: CoverProps) {
  const t = words[locale];
  const opened = phase !== 'closed';
  const initials: [string, string] = [initial(names[0]), initial(names[1])];
  const plateSrc = coverPlateOf(templateId);
  const hasCinema = !!sceneVideoOf(templateId);
  if (overlay && phase === 'open') return null;
  return (
    <section
      key="folio"
      className={c.cover}
      data-phase={phase}
      data-cover={cover}
      data-template={templateId}
      data-cinema={hasCinema ? 'true' : undefined}
      data-overlay={overlay || undefined}
      aria-label={!opened ? t.personal : undefined}
      aria-labelledby={opened ? 'couple-names' : undefined}
    >
      {!overlay && (
        <div className={c.first} aria-hidden={!opened} inert={!opened}>
          <div className={c.heroOpen}>
            <span className={c.heroMonogram} aria-hidden="true">
              <span>{initials[0]}</span>
              <small>✦</small>
              <span>{initials[1]}</span>
            </span>
            <p className={c.hosts}>{hosts}</p>
            <h1
              id="couple-names"
              tabIndex={-1}
              className={c.names}
              data-long={Math.max(...names.map((name) => name.length)) > 14}
            >
              <span>{names[0]}</span>
              <i aria-hidden="true">&amp;</i>
              <span>{names[1]}</span>
            </h1>
            <p className={c.wedding}>{t.wedding}</p>
            {recipient && <p className={c.greeting}>{recipient.greeting}</p>}
            <div className={c.rule} aria-hidden="true">
              <span />✦<span />
            </div>
            <p className={c.date}>{formatDate(date, locale)}</p>
            {place.length <= 80 && <p className={c.place}>{place}</p>}
          </div>
          {opened && (
            <a className={c.scroll} href="#welcome">
              <span>{t.scroll}</span>
              <span className={c.scrollLine} aria-hidden="true">
                <i />
              </span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
      {phase !== 'open' && (
        <div key="jacket" className={`${c.envelope} ${k.jacket}`} data-cover={cover} aria-label={t.personal}>
          {cover === 'envelope' ? (
            <>
              <div className={`${c.flapLeft} ${k.flap}`} aria-hidden="true">
                <i />
              </div>
              <div className={`${c.flapRight} ${k.flap}`} aria-hidden="true">
                <i />
              </div>
              <div className={k.bloom} aria-hidden="true" />
            </>
          ) : (
            <CoverArt kind={cover} plateSrc={plateSrc} />
          )}
          <div className={`${c.address} ${k.address}`}>
            <div className={`${c.addressPlaque} ${k.plaque}`}>
              <span className={c.to}>{t.addressedTo}</span>
              <strong className={c.recipient}>{recipient?.name ?? t.forYou}</strong>
            </div>
            <button
              ref={sealRef}
              className={`${c.seal} ${k.seal}`}
              onClick={() => open()}
              aria-disabled={phase === 'opening'}
              aria-label={t.open}
            >
              {(cover === 'envelope' || cover === 'peacock' || cover === 'zardozi') && <SealGlow />}
              {cover === 'curtain' ? (
                <LaceMedallion initials={initials} />
              ) : cover === 'doors' ? (
                <DoorRing />
              ) : cover === 'peacock' ? (
                <MandalaSeal initials={initials} />
              ) : cover === 'vellum' ? (
                <PearlBotanicalSeal initials={initials} />
              ) : cover === 'zardozi' ? (
                <ZardoziMedallion initials={initials} />
              ) : (
                <WaxSealCrest initials={initials} />
              )}
            </button>
            <div className={k.foot}>
              <p className={c.hint} aria-live="polite">
                {phase === 'opening' ? t.opening : t.open}
              </p>
              <p className={c.from}>
                {t.fromCouple}
                <span>
                  {names[0]} &amp; {names[1]}
                </span>
              </p>
              <button className={c.quiet} onClick={() => open(true)}>
                {phase === 'opening' ? t.finishOpening : t.openQuietly}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
