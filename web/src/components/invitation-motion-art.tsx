'use client';
import { useEffect, useId, useRef, type CSSProperties } from 'react';
import type { TemplateId } from '@/features/production/catalog';
import c from './scene.module.css';

/**
 * Hand-pressed irregular wax seal with outer wax rim, inner beaded ring,
 * botanical laurel relief and deeply stamped initials or emblem.
 */
export function WaxSealCrest({
  initials,
  className = '',
}: {
  initials?: [string, string];
  className?: string;
}) {
  const uid = useId().replace(/\W/g, '');
  return (
    <span className={`${c.waxCrest} ${className}`} aria-hidden="true">
      <svg className={c.waxSvg} viewBox="0 0 140 140" fill="none">
        <defs>
          <radialGradient id={`wax-rim-${uid}`} cx="36%" cy="28%" r="72%">
            <stop offset="0%" stopColor="var(--seal-hi, #d97a84)" />
            <stop offset="48%" stopColor="var(--seal, #8f1f2b)" />
            <stop offset="84%" stopColor="var(--seal-deep, #4d0b13)" />
            <stop offset="100%" stopColor="var(--seal, #731520)" />
          </radialGradient>
          <radialGradient id={`wax-well-${uid}`} cx="62%" cy="68%" r="65%">
            <stop offset="0%" stopColor="var(--seal-hi, #c96873)" />
            <stop offset="55%" stopColor="var(--seal, #821925)" />
            <stop offset="100%" stopColor="var(--seal-deep, #3e070e)" />
          </radialGradient>
        </defs>
        {/* Organic hand-pressed outer wax blob */}
        <path
          d="M70 4C91 3 111 11 124 27C136 42 138 63 135 83C132 103 121 121 103 130C85 139 62 138 42 131C23 124 9 108 5 88C1 68 4 45 17 28C30 11 49 5 70 4Z"
          fill={`url(#wax-rim-${uid})`}
        />
        {/* Inner sunken wax well */}
        <circle
          cx="70"
          cy="70"
          r="50"
          fill={`url(#wax-well-${uid})`}
          stroke="var(--seal-ink, #f3d79a)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Beaded inner ring */}
        <circle
          cx="70"
          cy="70"
          r="45.5"
          stroke="var(--seal-ink, #f3d79a)"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeDasharray="1.8 4.2"
          strokeLinecap="round"
        />
        {/* Botanical laurel branches left & right */}
        <g stroke="var(--seal-ink, #f3d79a)" strokeOpacity="0.52" strokeWidth="1.1" strokeLinecap="round">
          <path d="M46 102C31 90 27 68 35 48C39 38 47 31 56 27" />
          <path d="M94 102C109 90 113 68 105 48C101 38 93 31 84 27" />
        </g>
        <g fill="var(--seal-ink, #f3d79a)" fillOpacity="0.46">
          <ellipse cx="32" cy="76" rx="4.2" ry="1.8" transform="rotate(-38 32 76)" />
          <ellipse cx="31" cy="62" rx="4.2" ry="1.8" transform="rotate(-18 31 62)" />
          <ellipse cx="36" cy="48" rx="4.2" ry="1.8" transform="rotate(8 36 48)" />
          <ellipse cx="45" cy="36" rx="4.2" ry="1.8" transform="rotate(32 45 36)" />
          <ellipse cx="108" cy="76" rx="4.2" ry="1.8" transform="rotate(38 108 76)" />
          <ellipse cx="109" cy="62" rx="4.2" ry="1.8" transform="rotate(18 109 62)" />
          <ellipse cx="104" cy="48" rx="4.2" ry="1.8" transform="rotate(-8 104 48)" />
          <ellipse cx="95" cy="36" rx="4.2" ry="1.8" transform="rotate(-32 95 36)" />
          <path d="M70 21L72.2 25.5L77 26.2L73.5 29.6L74.3 34.4L70 32.1L65.7 34.4L66.5 29.6L63 26.2L67.8 25.5Z" />
          <circle cx="70" cy="108" r="2.2" />
        </g>
      </svg>
      {initials && (
        <span className={c.waxInitials}>
          {initials[0]}
          <small>&amp;</small>
          {initials[1]}
        </span>
      )}
    </span>
  );
}

/**
 * Animated SVG water cascades and concentric reflecting-pool ripples layered over the garden/lake painting.
 */
export function LivingWaterOverlay({ id }: { id: TemplateId }) {
  const streams =
    id === 'ivory'
      ? [
          { x: 520, y1: 790, y2: 880, delay: '0s' },
          { x: 585, y1: 805, y2: 910, delay: '-0.45s' },
          { x: 660, y1: 795, y2: 895, delay: '-0.9s' },
          { x: 745, y1: 810, y2: 925, delay: '-1.35s' },
        ]
      : [
          { x: 437, y1: 540, y2: 635, delay: '0s' },
          { x: 512, y1: 540, y2: 635, delay: '-0.37s' },
          { x: 402, y1: 645, y2: 765, delay: '-0.74s' },
          { x: 548, y1: 645, y2: 765, delay: '-1.11s' },
          { x: 475, y1: 475, y2: 535, delay: '-1.48s' },
        ];
  const pools =
    id === 'ivory'
      ? [
          { cx: 610, cy: 865, rx: 185, ry: 16, delay: '0s' },
          { cx: 610, cy: 865, rx: 185, ry: 16, delay: '-1.1s' },
          { cx: 610, cy: 865, rx: 185, ry: 16, delay: '-2.2s' },
          { cx: 470, cy: 920, rx: 145, ry: 14, delay: '-0.6s' },
        ]
      : [
          { cx: 485, cy: 762, rx: 165, ry: 18, delay: '0s' },
          { cx: 485, cy: 762, rx: 165, ry: 18, delay: '-1.1s' },
          { cx: 485, cy: 762, rx: 165, ry: 18, delay: '-2.2s' },
          { cx: 340, cy: 855, rx: 110, ry: 12, delay: '-0.5s' },
          { cx: 640, cy: 855, rx: 110, ry: 12, delay: '-1.6s' },
        ];
  return (
    <svg className={c.waterSvg} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      {streams.map((st, idx) => (
        <g key={idx} className={c.waterFallGroup} style={{ animationDelay: st.delay }}>
          <line x1={st.x} y1={st.y1} x2={st.x} y2={st.y2} className={c.waterLine1} />
          <line x1={st.x + 4} y1={st.y1} x2={st.x + 5} y2={st.y2} className={c.waterLine2} />
        </g>
      ))}
      {pools.map((pool, idx) => (
        <ellipse
          key={idx}
          cx={pool.cx}
          cy={pool.cy}
          rx={pool.rx}
          ry={pool.ry}
          className={c.waterBasin}
          style={{ animationDelay: pool.delay }}
        />
      ))}
    </svg>
  );
}

const BIRD_POSES = [
  // Pose 1: Wings high
  'M2 18C11 6 21 3 30 14C34 19 37 22 40 23C43 22 46 19 50 14C59 3 69 6 78 18C68 13 58 14 49 23L44 28L40 26L36 28L31 23C22 14 12 13 2 18Z',
  // Pose 2: Wings mid-up
  'M3 22C13 13 23 11 32 19C35 22 38 24 40 25C42 24 45 22 48 19C57 11 67 13 77 22C67 19 57 20 48 26L43 29L40 27L37 29L32 26C23 20 13 19 3 22Z',
  // Pose 3: Wings level glide
  'M1 27C13 22 24 21 33 24C36 25 38 26 40 27C42 26 44 25 47 24C56 21 67 22 79 27C68 26 57 27 47 30L42 32L40 30L38 32L33 30C23 27 12 26 1 27Z',
  // Pose 4: Wings mid-down
  'M4 34C14 27 24 24 33 26C36 27 38 27 40 28C42 27 44 27 47 26C56 24 66 27 76 34C66 31 56 30 47 31L42 33L40 31L38 33L33 31C24 30 14 31 4 34Z',
  // Pose 5: Wings recovery sweep
  'M6 15C15 8 24 8 32 17C35 21 38 23 40 24C42 23 45 21 48 17C56 8 65 8 74 15C65 13 56 15 48 23L43 27L40 25L37 27L32 23C24 15 15 13 6 15Z',
];

export function AnimatedBird({
  tone = 'gold',
  className = '',
  style,
}: {
  tone?: 'gold' | 'crimson' | 'ivory';
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`${c.flyBird} ${className}`} data-tone={tone} style={style} aria-hidden="true">
      {BIRD_POSES.map((d, idx) => (
        <svg key={idx} viewBox="0 0 80 44" className={c.flyPose}>
          <path d={d} fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Scroll-reactive drifting clouds and multi-frame wing-flapping bird flocks across the sky.
 */
export function SkyFlightLayer({ id }: { id: TemplateId }) {
  const clouds = [
    { left: '14%', top: '16%', width: '44vmax', depth: '-0.35', drift: '22vw' },
    { left: '78%', top: '22%', width: '48vmax', depth: '-0.25', drift: '-26vw' },
    { left: '28%', top: '34%', width: '38vmax', depth: '-0.18', drift: '18vw' },
    { left: '72%', top: '12%', width: '34vmax', depth: '-0.12', drift: '-14vw' },
  ];
  const secondaryTone = id === 'ivory' || id === 'garden' ? 'crimson' : 'ivory';
  return (
    <div className={c.skyFlight} aria-hidden="true">
      {clouds.map((cl, i) => (
        <svg
          key={i}
          viewBox="0 0 420 160"
          className={c.flyCloud}
          style={
            {
              left: cl.left,
              top: cl.top,
              width: cl.width,
              '--c-depth': cl.depth,
              '--c-drift': cl.drift,
            } as CSSProperties
          }
        >
          <defs>
            <radialGradient id={`cloud-g-${id}-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--cloud-ink, #fff9ee)" stopOpacity="0.34" />
              <stop offset="55%" stopColor="var(--cloud-ink, #fff9ee)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--cloud-ink, #fff9ee)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="210" cy="84" rx="195" ry="54" fill={`url(#cloud-g-${id}-${i})`} />
          <ellipse cx="145" cy="70" rx="115" ry="42" fill={`url(#cloud-g-${id}-${i})`} />
          <ellipse cx="275" cy="76" rx="120" ry="38" fill={`url(#cloud-g-${id}-${i})`} />
        </svg>
      ))}
      <div className={c.flyBirds}>
        <div
          className={c.flock}
          style={
            {
              '--x0': '-75vw',
              '--x1': '78vw',
              '--y0': '-22vh',
              '--y1': '-14vh',
              '--dur': '19s',
              '--delay': '0s',
            } as CSSProperties
          }
        >
          <AnimatedBird tone="gold" style={{ left: '2%', top: '38%', width: '16%' }} />
          <AnimatedBird tone={secondaryTone} style={{ left: '21%', top: '18%', width: '13.5%' }} />
          <AnimatedBird tone="gold" style={{ left: '22%', top: '58%', width: '13%' }} />
          <AnimatedBird tone={secondaryTone} style={{ left: '38%', top: '32%', width: '11%' }} />
        </div>
        <div
          className={c.flock}
          style={
            {
              '--x0': '76vw',
              '--x1': '-76vw',
              '--y0': '-10vh',
              '--y1': '-24vh',
              '--sx': '-0.85',
              '--sy': '0.85',
              '--dur': '24s',
              '--delay': '-9.5s',
            } as CSSProperties
          }
        >
          <AnimatedBird tone="gold" style={{ left: '4%', top: '42%', width: '15%' }} />
          <AnimatedBird tone={secondaryTone} style={{ left: '24%', top: '24%', width: '12.5%' }} />
          <AnimatedBird tone="gold" style={{ left: '20%', top: '62%', width: '12%' }} />
        </div>
      </div>
    </div>
  );
}

/**
 * Sculpted botanical palm/fern frond SVG with delicate translucent fill and golden filigree veins.
 */
function BotanicalFrondSvg({ kind }: { kind: 'palm' | 'canopy' | 'banana' | 'garland' }) {
  if (kind === 'canopy') {
    return (
      <svg viewBox="0 0 600 180" className={c.frondSvg} aria-hidden="true">
        <g fill="var(--foliage-deep, #132f23)" fillOpacity="0.52">
          <path d="M0 0H600V24C545 64 485 30 430 68C380 28 325 76 285 40C235 74 180 32 130 64C75 30 35 60 0 28Z" />
        </g>
        {/* Hanging jasmine/marigold buds */}
        <g stroke="var(--hero-soft, #dfc488)" strokeWidth="1" fill="var(--mote-a, #fff7e4)" fillOpacity="0.82">
          {[85, 185, 285, 395, 505].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="6" x2={x} y2={54 + (i % 2) * 24} strokeOpacity="0.45" />
              <circle cx={x} cy={36 + (i % 2) * 14} r="3.2" />
              <circle cx={x} cy={58 + (i % 2) * 24} r="4.2" />
            </g>
          ))}
        </g>
      </svg>
    );
  }
  if (kind === 'banana') {
    return (
      <svg viewBox="0 0 320 420" className={c.frondSvg} aria-hidden="true">
        <path
          d="M18 410C32 295 88 168 238 24C272 64 282 142 242 232C204 318 122 384 18 410Z"
          fill="var(--foliage-mid, #244b38)"
          fillOpacity="0.55"
        />
        <path
          d="M18 410C48 292 114 166 238 24"
          stroke="var(--hero-soft, #d8be82)"
          strokeWidth="1.6"
          strokeOpacity="0.48"
          fill="none"
        />
        <path
          d="M52 396C95 310 162 218 286 116C302 156 292 222 246 290C198 360 120 392 52 396Z"
          fill="var(--foliage-deep, #132f23)"
          fillOpacity="0.48"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 360" className={c.frondSvg} aria-hidden="true">
      <g fill="var(--foliage-deep, #132f23)" fillOpacity="0.54" stroke="var(--hero-soft, #d8be82)" strokeWidth="0.7" strokeOpacity="0.32">
        <path d="M12 348C56 244 134 152 282 48" stroke="var(--foliage-mid, #2d563f)" strokeWidth="2.8" fill="none" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const t = i / 6;
          const x = 34 + t * 215;
          const y = 318 - t * 240;
          return (
            <g key={i}>
              <path d={`M${x} ${y} Q${x - 38} ${y - 44} ${x - 16} ${y - 90} Q${x + 8} ${y - 50} ${x} ${y}Z`} />
              <path d={`M${x} ${y} Q${x + 48} ${y - 16} ${x + 90} ${y + 10} Q${x + 44} ${y + 20} ${x} ${y}Z`} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * Parting botanical leaf curtain (used on hero entrance reveal, countdown reveal and finale stage).
 * Uses 100% template-toned SVG foliage so every template maintains strict color harmony.
 */
export function PartingLeafCurtain({
  variant = 'hero',
}: {
  id?: TemplateId;
  variant?: 'hero' | 'qubool' | 'finale';
}) {
  return (
    <div
      className={`${c.leafCurtain} ${variant === 'qubool' ? c.qCurtain : variant === 'finale' ? c.fCurtain : c.hCurtain}`}
      data-part={variant === 'qubool' ? '0.78,0.55' : variant === 'finale' ? '0.95,0.65' : undefined}
      aria-hidden="true"
    >
      <div className={`${c.leaf} ${c.lfCanT}`} style={{ '--i': 0 } as CSSProperties}>
        <BotanicalFrondSvg kind="canopy" />
      </div>
      <div className={`${c.leaf} ${c.lfCanL}`} style={{ '--i': 1 } as CSSProperties}>
        <BotanicalFrondSvg kind="palm" />
      </div>
      <div className={`${c.leaf} ${c.lfCanR}`} style={{ '--i': 2 } as CSSProperties}>
        <BotanicalFrondSvg kind="palm" />
      </div>
      <div className={`${c.leaf} ${c.lfPalmL}`} style={{ '--i': 3 } as CSSProperties}>
        <BotanicalFrondSvg kind="banana" />
      </div>
      <div className={`${c.leaf} ${c.lfPalmR}`} style={{ '--i': 4 } as CSSProperties}>
        <BotanicalFrondSvg kind="banana" />
      </div>
    </div>
  );
}

/**
 * Sculpted SVG petal (cupped, curled, or folded) with watercolor shading & veins.
 */
export function SculptedPetalSvg({
  shape,
  uid,
}: {
  shape: 'cupped' | 'curled' | 'folded';
  uid: string;
}) {
  if (shape === 'cupped') {
    return (
      <svg viewBox="0 0 48 48" className={c.petalSvg} aria-hidden="true">
        <defs>
          <radialGradient id={`pt-cup-${uid}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="var(--mote-a, #fff6ec)" />
            <stop offset="58%" stopColor="var(--mote-b, #f1b6be)" />
            <stop offset="100%" stopColor="var(--mote-c, #b53445)" />
          </radialGradient>
        </defs>
        <path
          d="M24 4C36 4 44 15 42 28C40 39 31 44 24 44C17 44 7 38 6 27C5 14 13 4 24 4Z"
          fill={`url(#pt-cup-${uid})`}
        />
        <path
          d="M24 42C24 31 22 19 24 9M24 28C19 23 15 19 12 16M24 24C29 19 33 16 36 14"
          stroke="var(--mote-a, #fff)"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }
  if (shape === 'curled') {
    return (
      <svg viewBox="0 0 48 48" className={c.petalSvg} aria-hidden="true">
        <defs>
          <linearGradient id={`pt-curl-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--mote-a, #fff6ec)" />
            <stop offset="60%" stopColor="var(--mote-b, #eba4b0)" />
            <stop offset="100%" stopColor="var(--mote-c, #9e2334)" />
          </linearGradient>
        </defs>
        <path
          d="M10 14C18 4 35 6 41 18C46 28 38 41 25 43C13 44 4 35 6 23C7 18 8 16 10 14Z"
          fill={`url(#pt-curl-${uid})`}
        />
        <path
          d="M10 14C18 12 28 16 35 26C30 14 20 8 10 14Z"
          fill="var(--mote-a, #fff9f2)"
          fillOpacity="0.65"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={c.petalSvg} aria-hidden="true">
      <defs>
        <linearGradient id={`pt-fold-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="var(--mote-b, #f0bbc2)" />
          <stop offset="50%" stopColor="var(--mote-a, #fff8f0)" />
          <stop offset="100%" stopColor="var(--mote-c, #a8293b)" />
        </linearGradient>
      </defs>
      <path
        d="M24 5C34 9 43 21 38 34C34 43 21 45 13 38C5 31 7 16 17 8C19 6 22 5 24 5Z"
        fill={`url(#pt-fold-${uid})`}
      />
      <path
        d="M13 38C18 32 28 28 38 34C32 42 20 43 13 38Z"
        fill="var(--mote-c, #8c1d2c)"
        fillOpacity="0.4"
      />
    </svg>
  );
}

const PETAL_SHAPES = ['cupped', 'curled', 'folded'] as const;

/**
 * 14 deterministic 3D-tumbling petals (or starlight & lantern fireflies for midnight).
 */
export function PetalRainLayer({ id }: { id: TemplateId }) {
  const uid = useId().replace(/\W/g, '');
  return (
    <div className={c.petalRain} data-air={id} aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => {
        const x = `${((index * 37 + 7) % 94) + 2}vw`;
        const y = `${(index * 23 + 5) % 62}%`;
        const d = `${11.5 + ((index * 1.7) % 7.5).toFixed(2)}s`;
        const dl = `${-((index * 2.3) % 16).toFixed(2)}s`;
        const s = `${15 + ((index * 3) % 11)}px`;
        const sw = `${22 + ((index * 7) % 24)}px`;
        const z = (0.7 + ((index * 3) % 5) / 6).toFixed(2);
        return (
          <span
            key={index}
            className={c.pr}
            style={
              {
                '--x': x,
                '--y': y,
                '--d': d,
                '--dl': dl,
                '--s': s,
                '--sw': sw,
                '--z': z,
              } as CSSProperties
            }
          >
            <SculptedPetalSvg shape={PETAL_SHAPES[index % 3]} uid={`${uid}-${index}`} />
          </span>
        );
      })}
    </div>
  );
}

/**
 * Horizontal breeze-swept petals drifting across the Countdown stage.
 */
export function BreezePetals() {
  const uid = useId().replace(/\W/g, '');
  const items = [
    { top: '22%', delay: '0s', shape: 'cupped' as const },
    { top: '48%', delay: '-3.8s', shape: 'curled' as const },
    { top: '68%', delay: '-7.6s', shape: 'folded' as const },
    { top: '35%', delay: '-11.2s', shape: 'cupped' as const },
  ];
  return (
    <div className={c.breeze} aria-hidden="true">
      {items.map((item, idx) => (
        <span
          key={idx}
          className={c.breezePetal}
          style={{ top: item.top, animationDelay: item.delay }}
        >
          <SculptedPetalSvg shape={item.shape} uid={`breeze-${uid}-${idx}`} />
        </span>
      ))}
    </div>
  );
}

/**
 * Fluttering butterfly and swooping birds inside the celebration timeline.
 */
export function ItineraryFlora() {
  return (
    <div className={c.itinFlora} aria-hidden="true">
      <div className={`${c.ifPiece} ${c.ifButterfly}`}>
        <svg viewBox="0 0 72 60" className={c.butterflySvg}>
          <g className={c.butterflyWingL}>
            <path
              d="M35 30C22 8 4 6 6 22C8 33 21 36 35 32Z"
              fill="var(--band-accent, #e6d3a1)"
              fillOpacity="0.88"
            />
            <path
              d="M35 33C21 35 10 45 16 53C22 59 32 48 35 35Z"
              fill="var(--mote-b, #f0bbc2)"
              fillOpacity="0.82"
            />
          </g>
          <g className={c.butterflyWingR}>
            <path
              d="M37 30C50 8 68 6 66 22C64 33 51 36 37 32Z"
              fill="var(--band-accent, #e6d3a1)"
              fillOpacity="0.88"
            />
            <path
              d="M37 33C51 35 62 45 56 53C50 59 40 48 37 35Z"
              fill="var(--mote-b, #f0bbc2)"
              fillOpacity="0.82"
            />
          </g>
          <line x1="36" y1="20" x2="36" y2="44" stroke="var(--band-ink, #fff)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className={`${c.ifPiece} ${c.ifBirdA}`}>
        <AnimatedBird tone="gold" />
      </div>
      <div className={`${c.ifPiece} ${c.ifBirdB}`}>
        <AnimatedBird tone="ivory" />
      </div>
    </div>
  );
}

/**
 * Fine-line & watercolor ceremonial illustration badge for each event row in CelebrationEvents.
 * Animates onto the unrolling scroll with an angled ink-draw mask reveal (`drawOn`).
 */
export function CeremonyMilestoneArt({
  eventId,
  index,
}: {
  eventId: string;
  index: number;
}) {
  const isNikah = eventId === 'nikah' || (eventId !== 'reception' && index % 2 === 0);
  return (
    <div className={c.itinArt} data-tilt={index % 2 === 0 ? 'left' : 'right'} aria-hidden="true">
      {isNikah ? (
        /* Illustrated Mughal Mosque / Arch Dome & Crescent drawn directly in golden ink */
        <svg viewBox="0 0 140 112" className={c.itinSvg} fill="none">
          <circle cx="70" cy="56" r="44" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.1" />
          <g stroke="var(--hero-soft, #e6d3a1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Central onion dome */}
            <path
              d="M44 64C44 46 57 36 70 22C83 36 96 46 96 64Z"
              fill="var(--hero-soft, #e6d3a1)"
              fillOpacity="0.16"
            />
            <line x1="70" y1="12" x2="70" y2="22" />
            <circle cx="70" cy="17" r="2" fill="var(--hero-soft, #e6d3a1)" />
            {/* Side cupolas */}
            <path d="M24 70C24 60 30 54 36 46C42 54 48 60 48 70Z" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.12" />
            <path d="M92 70C92 60 98 54 104 46C110 54 116 60 116 70Z" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.12" />
            {/* Minarets */}
            <path d="M14 92V40L18 32L22 40V92" />
            <path d="M118 92V40L122 32L126 40V92" />
            {/* Arch colonnade base */}
            <path d="M22 64H118V92H22Z" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.08" />
            <path d="M56 92V76C56 69 63 65 70 61C77 65 84 69 84 76V92" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.18" />
            <path d="M31 92V80C31 76 35 73 39 71C43 73 47 76 47 80V92" />
            <path d="M93 92V80C93 76 97 73 101 71C105 73 109 76 109 80V92" />
            <line x1="10" y1="92" x2="130" y2="92" />
            <line x1="18" y1="97" x2="122" y2="97" strokeOpacity="0.55" />
          </g>
        </svg>
      ) : (
        /* Illustrated Reception Pavilion, Chandelier & Interlocked Rings drawn directly in golden ink */
        <svg viewBox="0 0 140 112" className={c.itinSvg} fill="none">
          <circle cx="70" cy="56" r="44" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.1" />
          <g stroke="var(--hero-soft, #e6d3a1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Cusped Mughal pavilion arch */}
            <path d="M22 94V38C22 25 42 16 70 12C98 16 118 25 118 38V94" />
            <path
              d="M30 94V44C30 36 40 31 50 28C57 22 64 19 70 16C76 19 83 22 90 28C100 31 110 36 110 44V94"
              strokeOpacity="0.55"
            />
            {/* Hanging palace chandelier */}
            <line x1="70" y1="16" x2="70" y2="31" />
            <path d="M58 36H82L77 44H63Z" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.22" />
            <line x1="62" y1="36" x2="62" y2="32" />
            <line x1="78" y1="36" x2="78" y2="32" />
            {/* Interlocked wedding rings in center */}
            <circle cx="61" cy="66" r="13" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.14" strokeWidth="1.8" />
            <circle cx="79" cy="66" r="13" fill="var(--hero-soft, #e6d3a1)" fillOpacity="0.14" strokeWidth="1.8" />
            {/* Diamond solitaire */}
            <path d="M75 51L79 46L83 51L79 54Z" fill="var(--hero-soft, #e6d3a1)" />
            {/* Botanical leaves flanking base */}
            <path d="M16 94H124" />
            <path d="M36 88C43 84 49 84 54 88M86 88C91 84 97 84 104 88" strokeOpacity="0.65" />
          </g>
        </svg>
      )}
    </div>
  );
}

/**
 * 3-Layer Horizontal Parallax Garden Diorama Band between CelebrationEvents and PhotoMoments.
 * Pure template-toned SVG silhouettes for 100% color consistency across all 4 designs.
 */
export function ParallaxGardenBand({ id: _id }: { id?: TemplateId }) {
  return (
    <div className={c.band} aria-hidden="true">
      <div className={c.bandStage}>
        {/* Back layer: distant cypress & palm silhouettes + palace domes (data-parallax=0.22) */}
        <div className={`${c.bandLayer} ${c.bandBack}`} data-parallax="0.22" data-scale="1">
          <svg viewBox="0 0 1280 320" className={c.bandSvg} preserveAspectRatio="xMidYMax slice">
            <g fill="currentColor" fillOpacity="0.22">
              <path d="M80 320C80 210 96 130 105 90C114 130 130 210 130 320Z" />
              <path d="M140 320C140 230 154 165 162 128C170 165 184 230 184 320Z" />
              <path d="M220 320C205 245 240 190 295 195C335 160 395 170 420 220C455 205 495 235 490 320Z" />
              <path d="M560 320V215C560 175 605 152 640 124C675 152 720 175 720 215V320Z" />
              <path d="M790 320C785 235 825 205 860 220C885 170 945 160 985 195C1040 190 1075 245 1060 320Z" />
              <path d="M1110 320C1110 210 1126 130 1135 90C1144 130 1160 210 1160 320Z" />
              <path d="M1170 320C1170 235 1184 170 1192 135C1200 170 1214 235 1214 320Z" />
            </g>
          </svg>
        </div>
        {/* Mid layer: garden fountain, stone balustrade & urns (data-parallax=0.12) */}
        <div className={`${c.bandLayer} ${c.bandMid}`} data-parallax="0.12" data-scale="1">
          <svg viewBox="0 0 1280 320" className={c.bandSvg} preserveAspectRatio="xMidYMax slice">
            <g stroke="var(--hero-soft, currentColor)" strokeWidth="1.4" fill="currentColor" fillOpacity="0.32">
              <ellipse cx="640" cy="276" rx="115" ry="18" />
              <path d="M540 276C545 298 735 298 740 276Z" />
              <rect x="628" y="218" width="24" height="56" rx="4" />
              <ellipse cx="640" cy="218" rx="64" ry="11" />
              <path d="M584 218C592 234 688 234 696 218Z" />
              <rect x="633" y="178" width="14" height="38" rx="3" />
              <path d="M640 142C620 162 616 184 616 214M640 142C660 162 664 184 664 214" fill="none" strokeDasharray="3 5" />
              <rect x="270" y="256" width="120" height="10" rx="2" />
              <rect x="282" y="266" width="12" height="26" />
              <rect x="366" y="266" width="12" height="26" />
              <path d="M920 242H968L958 274H930Z" />
              <rect x="932" y="274" width="24" height="18" />
            </g>
          </svg>
        </div>
        {/* Front layer: delicate botanical balustrade & lotus/jasmine arches in template tones (data-parallax=0.04) */}
        <div className={`${c.bandLayer} ${c.bandFront}`} data-parallax="0.04" data-scale="1">
          <svg viewBox="0 0 1280 320" className={c.bandSvg} preserveAspectRatio="xMidYMax slice">
            <g stroke="var(--hero-soft, currentColor)" strokeWidth="1.4" strokeOpacity="0.55" fill="var(--foliage-mid, currentColor)" fillOpacity="0.38">
              <path d="M0 320C45 245 120 198 220 210C180 255 120 295 0 320Z" />
              <path d="M1280 320C1235 245 1160 198 1060 210C1100 255 1160 295 1280 320Z" />
              <line x1="160" y1="302" x2="1120" y2="302" strokeOpacity="0.35" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Scroll-driven walking royal companions (a pair of illustrated peacocks/swans that glide toward each other
 * as the guest scrolls to the closing section, cycling leg/tail frames and popping a heart when they meet).
 */
export function CompanionWalkStrip() {
  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const leftNode = el.querySelector<HTMLElement>('[data-companion="left"]');
    const rightNode = el.querySelector<HTMLElement>('[data-companion="right"]');
    if (!leftNode || !rightNode) return;
    const leftFrames = leftNode.querySelectorAll<SVGElement>('svg');
    const rightFrames = rightNode.querySelectorAll<SVGElement>('svg');
    let raf = 0;
    const measure = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = still
        ? 1
        : Math.max(0, Math.min(1, (vh - box.top) / Math.max(1, vh * 0.72)));
      const met = progress >= 0.94;
      el.classList.toggle(c.companionsMet, met);
      // Left companion walks from 12% to 43%; Right companion walks from 88% to 57%
      const lx = 12 + progress * 31;
      const rx = 88 - progress * 31;
      leftNode.style.left = `${lx.toFixed(2)}%`;
      rightNode.style.left = `${rx.toFixed(2)}%`;
      const frameIdx = Math.floor(progress * 18) % 3;
      leftFrames.forEach((f, idx) => {
        f.style.opacity = idx === frameIdx ? '1' : '0';
      });
      rightFrames.forEach((f, idx) => {
        f.style.opacity = idx === (frameIdx + 1) % 3 ? '1' : '0';
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const renderPeacockFrames = (mirrored: boolean) =>
    [0, 1, 2].map((pose) => {
      const legOffset = pose === 0 ? -4 : pose === 1 ? 0 : 4;
      const tailTilt = pose === 0 ? -3 : pose === 1 ? 0 : 3;
      return (
        <svg
          key={pose}
          viewBox="0 0 120 84"
          className={c.companionSvg}
          style={{
            opacity: pose === 0 ? 1 : 0,
            transform: mirrored ? 'scaleX(-1)' : undefined,
          }}
        >
          {/* Ornate layered peacock train feathers */}
          <g transform={`rotate(${tailTilt} 46 48)`}>
            <path
              d="M46 50C24 34 8 36 4 50C10 62 30 62 48 56Z"
              fill="var(--band-accent, #d8b878)"
              fillOpacity="0.45"
            />
            <path
              d="M48 48C28 24 10 22 6 36C14 48 32 52 48 52Z"
              fill="var(--wine, #6b1d2a)"
              fillOpacity="0.65"
            />
            <circle cx="16" cy="36" r="3.5" fill="var(--hero-soft, #e6d3a1)" />
            <circle cx="14" cy="49" r="3.5" fill="var(--hero-soft, #e6d3a1)" />
            <circle cx="24" cy="28" r="3" fill="var(--hero-soft, #e6d3a1)" />
          </g>
          {/* Body & graceful neck */}
          <path
            d="M44 50C44 40 56 36 68 42C76 34 78 22 76 16C82 14 86 18 84 24C82 32 82 44 74 52C64 60 44 58 44 50Z"
            fill="var(--hero-ink, #f8efd9)"
          />
          {/* Royal crown plumes */}
          <g stroke="var(--hero-soft, #e6d3a1)" strokeWidth="1.3" strokeLinecap="round">
            <line x1="77" y1="15" x2="73" y2="7" />
            <line x1="79" y1="15" x2="78" y2="6" />
            <line x1="81" y1="16" x2="83" y2="8" />
            <circle cx="73" cy="7" r="1.4" fill="var(--hero-soft, #e6d3a1)" />
            <circle cx="78" cy="6" r="1.4" fill="var(--hero-soft, #e6d3a1)" />
            <circle cx="83" cy="8" r="1.4" fill="var(--hero-soft, #e6d3a1)" />
          </g>
          {/* Beak */}
          <path d="M84 18L92 20L84 22Z" fill="var(--band-accent, #e6d3a1)" />
          {/* Walking legs */}
          <g stroke="var(--hero-soft, #e6d3a1)" strokeWidth="1.6" strokeLinecap="round">
            <line x1="58" y1="56" x2={58 + legOffset} y2="74" />
            <line x1="65" y1="56" x2={65 - legOffset} y2="74" />
          </g>
        </svg>
      );
    });

  return (
    <div ref={stripRef} className={c.companionStrip} aria-hidden="true">
      <div className={c.companionGround} />
      <svg className={c.companionHeart} viewBox="0 0 24 22">
        <path d="M12 21C5 15.4 1 11.8 1 7.2 1 3.8 3.6 1.2 6.8 1.2c2.1 0 3.9 1.1 5.2 2.9 1.3-1.8 3.1-2.9 5.2-2.9C20.4 1.2 23 3.8 23 7.2c0 4.6-4 8.2-11 13.8z" />
      </svg>
      <div className={c.companion} data-companion="left">
        {renderPeacockFrames(false)}
      </div>
      <div className={c.companion} data-companion="right">
        {renderPeacockFrames(true)}
      </div>
    </div>
  );
}

/**
 * 16-piece Converging Botanical Finale Diorama Stage (palms, banana foliage, flowerbeds,
 * fluttering butterfly, and multi-frame swaying peacock) that surrounds the closing signature panel.
 */
export function FinaleDioramaStage({ id }: { id: TemplateId }) {
  return (
    <div className={c.finaleDiorama} data-part="0.92,0.65" aria-hidden="true">
      <PartingLeafCurtain id={id} variant="finale" />
      <div className={c.finaleScene}>
        <div className={c.sceneStage}>
          {/* Left & right converging palm foliage */}
          <span
            className={c.scenePiece}
            style={{ left: '0%', bottom: '2%', width: '24%', '--cx': '-32vw' } as CSSProperties}
          >
            <BotanicalFrondSvg kind="palm" />
          </span>
          <span
            className={c.scenePiece}
            style={{ left: '76%', bottom: '2%', width: '24%', '--cx': '32vw', '--flip': -1 } as CSSProperties}
          >
            <BotanicalFrondSvg kind="palm" />
          </span>
          {/* Left & right banana leaves */}
          <span
            className={c.scenePiece}
            style={{ left: '-4%', bottom: '-2%', width: '18%', '--cx': '-40vw' } as CSSProperties}
          >
            <BotanicalFrondSvg kind="banana" />
          </span>
          <span
            className={c.scenePiece}
            style={{ left: '86%', bottom: '-2%', width: '18%', '--cx': '40vw', '--flip': -1 } as CSSProperties}
          >
            <BotanicalFrondSvg kind="banana" />
          </span>
          {/* Fluttering center butterfly */}
          <span
            className={c.scenePiece}
            style={{ left: '47%', bottom: '54%', width: '7%', '--cx': '-2vw' } as CSSProperties}
          >
            <svg viewBox="0 0 72 60" className={`${c.butterflySvg} ${c.float}`}>
              <path
                d="M35 30C22 8 4 6 6 22C8 33 21 36 35 32ZM37 30C50 8 68 6 66 22C64 33 51 36 37 32Z"
                fill="var(--hero-soft, #e6d3a1)"
                fillOpacity="0.88"
              />
              <path
                d="M35 33C21 35 10 45 16 53C22 59 32 48 35 35ZM37 33C51 35 62 45 56 53C50 59 40 48 37 35Z"
                fill="var(--mote-b, #f0bbc2)"
                fillOpacity="0.82"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
