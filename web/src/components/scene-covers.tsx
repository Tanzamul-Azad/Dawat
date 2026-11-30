'use client';
import { useId, type CSSProperties } from 'react';
import type { CoverKind } from '@/features/invitation/scene-art';
import k from './scene-covers.module.css';

/*
 * Artwork for the ways an invitation opens. Everything is drawn here in SVG and CSS, so every design
 * stays sharp on any phone and none of it is borrowed from another studio.
 * Timings live in scene-covers.module.css and must stay within openingMs() in scene-art.ts.
 */

/** Burgundy roses on a curling vine, printed on scalloped cream card. */
function RoseVinePrint() {
  const id = `rv-${useId().replace(/\W/g, '')}`;
  const rose = (x: number, y: number, r: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#8c1d2c" />
      <path
        d={`M${-r * 0.55} ${r * 0.1}c0-${r * 0.6} ${r * 1.1}-${r * 0.7} ${r * 1.05} 0s-${r * 0.85} ${r * 0.55}-${r * 0.75}-${r * 0.2}`}
        fill="none"
        stroke="#5a0c18"
        strokeWidth="1.1"
      />
      <circle r={r * 0.28} cx={r * 0.12} cy={-r * 0.1} fill="#6b1120" />
      <circle r={r} fill="url(#roseSheen)" opacity=".5" />
    </g>
  );
  const leaf = (x: number, y: number, a: number) => (
    <ellipse key={`l${x}-${y}`} cx={x} cy={y} rx="6.5" ry="2.6" transform={`rotate(${a} ${x} ${y})`} />
  );
  return (
    <svg className={k.print} aria-hidden="true">
      <defs>
        <radialGradient id="roseSheen" cx=".35" cy=".3" r=".7">
          <stop offset="0" stopColor="#ffd6d6" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd6d6" stopOpacity="0" />
        </radialGradient>
        <pattern id={id} width="132" height="176" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#5f5a3b" strokeWidth="1" strokeLinecap="round" opacity=".85">
            <path d="M66 0c-30 26-30 62 0 88s30 62 0 88" />
            <path d="M0 0c26 30 26 58 0 88M132 0c-26 30-26 58 0 88M0 88c26 30 26 58 0 88M132 88c-26 30-26 58 0 88" />
            <path d="M48 36c-10-6-18-4-22 4M84 124c10-6 18-4 22 4M44 132c-8 6-10 14-6 20M90 44c8-6 10-14 6-20" />
          </g>
          <g fill="#6f7547">
            {leaf(40, 22, -40)}
            {leaf(52, 60, 30)}
            {leaf(80, 112, -30)}
            {leaf(92, 150, 40)}
            {leaf(12, 46, 60)}
            {leaf(120, 46, -60)}
            {leaf(12, 134, -60)}
            {leaf(120, 134, 60)}
            {leaf(30, 150, 20)}
            {leaf(102, 26, 20)}
          </g>
          {rose(66, 88, 10.5)}
          {rose(24, 38, 7.5)}
          {rose(108, 126, 7.5)}
          {rose(0, 0, 9)}
          {rose(132, 0, 9)}
          {rose(0, 176, 9)}
          {rose(132, 176, 9)}
          {rose(36, 140, 5)}
          {rose(96, 40, 5)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Pressed leaf sprigs on sage card: each line drawn twice, light above and dark below, like a blind emboss. */
function EmbossedLeaves() {
  const id = `el-${useId().replace(/\W/g, '')}`;
  const leafAt = (x: number, y: number, angle: number, size = 1) => (
    <path
      key={`${x}-${y}`}
      d="M0 0C5-6 13-7 22 0C13 7 5 6 0 0Z"
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}
    />
  );
  const leaves = [
    leafAt(40, 122, -150),
    leafAt(52, 104, -40),
    leafAt(64, 92, -160, 1.1),
    leafAt(78, 80, -50, 1.1),
    leafAt(92, 70, -170),
    leafAt(104, 62, -60),
    leafAt(30, 136, -40, 0.9),
    leafAt(118, 54, -150, 0.9),
  ];
  const sprig = (
    <>
      <path d="M20 150c20-40 50-70 92-92" fill="none" />
      {leaves}
    </>
  );
  return (
    <svg className={k.print} aria-hidden="true">
      <defs>
        <pattern id={id} width="170" height="190" patternUnits="userSpaceOnUse">
          <g strokeWidth="1.2" strokeLinecap="round">
            <g stroke="#ffffff" fill="#ffffff" opacity=".24" transform="translate(-0.8 -0.8)">
              {sprig}
            </g>
            <g stroke="#2f3a22" fill="#2f3a22" opacity=".22" transform="translate(0.9 0.9)">
              {sprig}
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** A satin bow tied over the seal. */
function SatinBow() {
  return (
    <svg className={k.bow} viewBox="0 0 220 170" aria-hidden="true">
      <defs>
        <linearGradient id="satinA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset=".45" stopColor="#efe3d3" />
          <stop offset=".7" stopColor="#fbf4ea" />
          <stop offset="1" stopColor="#d9c8b2" />
        </linearGradient>
      </defs>
      <g fill="url(#satinA)" stroke="#cdbba3" strokeWidth="1">
        <path d="M110 70C78 28 26 20 22 52s46 44 88 26Z" />
        <path d="M110 70c32-42 84-50 88-18s-46 44-88 26Z" />
        <path d="M102 80c-18 26-34 52-52 84l18-4 6 10c14-32 26-58 38-86Z" />
        <path d="M118 80c18 26 34 52 52 84l-18-4-6 10c-14-32-26-58-38-86Z" />
      </g>
      <g fill="none" stroke="#cbb79d" strokeWidth="1" opacity=".8">
        <path d="M100 68c-20-18-44-26-62-20M120 68c20-18 44-26 62-20" />
      </g>
    </svg>
  );
}

/** Scalloped valance and hills hiding the scene; they slide away once the doors are open. */
function ScallopReveal() {
  const sprigs = Array.from({ length: 7 }, (_, index) => (
    <span
      key={index}
      style={{ '--x': `${(index * 29 + 8) % 92}%`, '--y': `${(index * 37 + 14) % 70}%` } as CSSProperties}
    />
  ));
  return (
    <>
      <div className={k.valance} aria-hidden="true">
        {sprigs}
      </div>
      <div className={k.hills} aria-hidden="true">
        {sprigs}
      </div>
    </>
  );
}

/** Theatre swags with a string of pearls along the hem. */
export function DrapeValance() {
  const pearls = Array.from({ length: 34 }, (_, index) => {
    const t = index / 33;
    const swag = (t * 3) % 1;
    return { x: 6 + t * 363, y: 54 + Math.sin(swag * Math.PI) * 30 };
  });
  return (
    <svg className={k.drapeValance} viewBox="0 0 375 110" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="swagFold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ecdc" />
          <stop offset=".55" stopColor="#ead9bf" />
          <stop offset="1" stopColor="#f7eee0" />
        </linearGradient>
      </defs>
      <path
        d="M0 0h375v48c-40 0-58 40-62 40s-22-40-62-40-58 40-63 40-22-40-62-40-58 40-62 40S40 48 0 48Z"
        fill="url(#swagFold)"
      />
      <g fill="none" stroke="#d6c3a5" strokeWidth="1.2" opacity=".9">
        <path d="M8 22c40 14 70 40 113 44M131 22c40 14 70 40 113 44M254 22c40 14 70 40 113 44" />
        <path d="M14 34c36 12 62 30 98 34M137 34c36 12 62 30 98 34M260 34c36 12 62 30 98 34" />
      </g>
      <g fill="#fffaf1" stroke="#cdb894" strokeWidth=".6">
        {pearls.map((p, index) => (
          <circle key={index} cx={p.x} cy={p.y} r="2.6" />
        ))}
      </g>
    </svg>
  );
}

/** Curtains tied back at the sides of the scene after opening; fades away as the guest scrolls. */
export function DrapeFrame() {
  return (
    <div className={k.drapeFrame} aria-hidden="true">
      <i className={k.tiedL} />
      <i className={k.tiedR} />
      <DrapeValance />
    </div>
  );
}

/** Lines of light breaking out from the seal before the flaps open. */
export function SealGlow() {
  const rays = [
    'M0 0c40-30 70-80 150-120',
    'M0 0c-46-24-90-70-160-96',
    'M0 0c50 16 96 64 170 70',
    'M0 0c-40 34-86 76-150 120',
    'M0 0c16-50 10-110 40-180',
    'M0 0c-10 56-2 110-30 176',
    'M0 0c60-4 110-30 180-20',
    'M0 0c-62 6-118 30-180 18',
  ];
  return (
    <svg className={k.glow} viewBox="-200 -200 400 400" aria-hidden="true">
      <defs>
        <filter id="glowBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {rays.map((d, index) => (
        <g key={index} style={{ '--i': index } as CSSProperties}>
          <path d={d} className={k.rayHalo} filter="url(#glowBlur)" pathLength={1} />
          <path d={d} className={k.ray} pathLength={1} />
        </g>
      ))}
    </svg>
  );
}

/** Seal faces other than the wax crest. */
export function LaceMedallion({ initials }: { initials: [string, string] }) {
  const bumps = 26;
  const outer = Array.from({ length: bumps }, (_, index) => {
    const a = (index / bumps) * Math.PI * 2;
    const b = ((index + 1) / bumps) * Math.PI * 2;
    const r = 60;
    return `${index === 0 ? `M${Math.cos(a) * r} ${Math.sin(a) * r}` : ''}A9 9 0 0 1 ${Math.cos(b) * r} ${Math.sin(b) * r}`;
  }).join('');
  return (
    <span className={k.medallion}>
      <svg viewBox="-72 -72 144 144" aria-hidden="true">
        <path d={`${outer}Z`} fill="#f6e9d6" stroke="#d2b98f" strokeWidth="1" />
        <circle r="50" fill="none" stroke="#c9ad80" strokeWidth=".8" strokeDasharray="1.5 3" />
        <circle r="44" fill="#fbf3e7" stroke="#d6bf98" strokeWidth=".8" />
      </svg>
      <span className={k.medallionText}>
        <span>{initials[0]}</span>
        <small>&amp;</small>
        <span>{initials[1]}</span>
      </span>
    </span>
  );
}

export function DoorRing() {
  return (
    <span className={k.ringWrap}>
      <svg className={k.orbitSpark} viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="none" stroke="#f6e09e" strokeWidth="1" strokeDasharray="3 5" opacity="0.55" />
        <circle cx="60" cy="6" r="3.4" fill="#fff7dc" />
      </svg>
      <svg className={k.ring} viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7e2a6" />
            <stop offset=".5" stopColor="#b98a35" />
            <stop offset="1" stopColor="#f0d48a" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="34" r="14" fill="url(#brass)" stroke="#7d5a1c" />
        <circle cx="60" cy="72" r="32" fill="none" stroke="url(#brass)" strokeWidth="8" />
        <circle cx="60" cy="72" r="32" fill="none" stroke="#7d5a1c" strokeWidth="1" opacity=".5" />
        <circle cx="60" cy="34" r="5" fill="#7d5a1c" />
      </svg>
    </span>
  );
}

/** Intricate circular gold mandala seal for Moonlit (Royal Peacock). */
export function MandalaSeal({ initials }: { initials: [string, string] }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <span className={k.mandalaSeal}>
      <svg viewBox="-72 -72 144 144" aria-hidden="true">
        <defs>
          <radialGradient id="mandalaGold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff2c2" />
            <stop offset="55%" stopColor="#d2a44a" />
            <stop offset="100%" stopColor="#7a5718" />
          </radialGradient>
        </defs>
        <circle r="64" fill="#091836" stroke="url(#mandalaGold)" strokeWidth="2.4" />
        <circle r="56" fill="none" stroke="#e8c87a" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.8" />
        {petals.map((deg) => (
          <path
            key={deg}
            d="M0 -55 C7 -45 7 -36 0 -28 C-7 -36 -7 -45 0 -55 Z"
            fill="none"
            stroke="url(#mandalaGold)"
            strokeWidth="1.2"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="33" fill="#0b1f44" stroke="url(#mandalaGold)" strokeWidth="1.6" />
      </svg>
      <span className={k.mandalaText}>
        <span>{initials[0]}</span>
        <small>&amp;</small>
        <span>{initials[1]}</span>
      </span>
    </span>
  );
}

/** Pressed pearl-and-gold botanical seal for Ivory (Morning-Mist Vellum). */
export function PearlBotanicalSeal({ initials }: { initials: [string, string] }) {
  return (
    <span className={k.pearlSeal}>
      <svg viewBox="-70 -70 140 140" aria-hidden="true">
        <circle r="60" fill="#fffaf1" stroke="#c9a86b" strokeWidth="1.4" />
        <circle r="52" fill="none" stroke="#8f2d3a" strokeWidth="0.7" strokeDasharray="2 3.5" opacity="0.6" />
        <path
          d="M-38 24 C-46 -4 -30 -34 0 -46 C30 -34 46 -4 38 24"
          fill="none"
          stroke="#6b7a54"
          strokeWidth="1.3"
          opacity="0.7"
        />
        <circle cx="0" cy="-46" r="4" fill="#f7e5c6" stroke="#b99352" strokeWidth="1" />
        <circle cx="-38" cy="24" r="3" fill="#f2b8c2" />
        <circle cx="38" cy="24" r="3" fill="#f2b8c2" />
      </svg>
      <span className={k.pearlText}>
        <span>{initials[0]}</span>
        <small>&amp;</small>
        <span>{initials[1]}</span>
      </span>
    </span>
  );
}

/** Ornate antique-gold sun medallion for Holud (Zardozi Silk). */
export function ZardoziMedallion({ initials }: { initials: [string, string] }) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <span className={k.zardoziSeal}>
      <svg viewBox="-72 -72 144 144" aria-hidden="true">
        <defs>
          <radialGradient id="zardoziGold" cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="52%" stopColor="#e0ad42" />
            <stop offset="100%" stopColor="#8c540e" />
          </radialGradient>
        </defs>
        {rays.map((deg) => (
          <path
            key={deg}
            d="M0 -68 L6 -50 L-6 -50 Z"
            fill="url(#zardoziGold)"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="51" fill="#6b160c" stroke="url(#zardoziGold)" strokeWidth="3" />
        <circle r="42" fill="none" stroke="#f7d687" strokeWidth="1" strokeDasharray="2 3" />
      </svg>
      <span className={k.zardoziText}>
        <span>{initials[0]}</span>
        <small>&amp;</small>
        <span>{initials[1]}</span>
      </span>
    </span>
  );
}

/** Glowing hanging brass lanterns for Garden Vows (inspired by Panna / Dolna). */
export function HangingLanterns({ lit = false }: { lit?: boolean }) {
  const lantern = (x: number, len: number, key: string) => (
    <g key={key} transform={`translate(${x} 0)`} className={k.lanternSwing}>
      <line x1="0" y1="0" x2="0" y2={len} stroke="#d9b66b" strokeWidth="1.2" opacity="0.8" />
      <g transform={`translate(0 ${len})`}>
        {lit && <circle cx="0" cy="24" r="38" fill="url(#lanternGlow)" className={k.lanternHalo} />}
        <path d="M-4 0 L4 0 L9 8 L-9 8 Z" fill="#c79e4b" />
        <path
          d="M-9 8 L9 8 L12 24 L9 38 L-9 38 L-12 24 Z"
          fill={lit ? '#ffebb3' : '#2a4236'}
          fillOpacity={lit ? '0.88' : '0.68'}
          stroke="#dfc077"
          strokeWidth="1.3"
        />
        <line x1="0" y1="8" x2="0" y2="38" stroke="#b38835" strokeWidth="1" />
        <path d="M-7 38 L7 38 L0 46 Z" fill="#c79e4b" />
      </g>
    </g>
  );
  return (
    <svg className={k.lanternsSvg} viewBox="0 0 360 170" aria-hidden="true">
      <defs>
        <radialGradient id="lanternGlow">
          <stop offset="0%" stopColor="#ffe8a3" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#e8b84b" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e8b84b" stopOpacity="0" />
        </radialGradient>
      </defs>
      {lantern(122, 42, 'l')}
      {lantern(238, 54, 'r')}
    </svg>
  );
}

/** Majestic fanned emerald-and-gold royal peacock crest for Moonlit hero (inspired by Mayur). */
export function PeacockPlume() {
  const feathers = Array.from({ length: 13 }, (_, i) => -66 + i * 11);
  return (
    <svg className={k.peacockPlume} viewBox="-140 -120 280 140" aria-hidden="true">
      <defs>
        <radialGradient id="plumeEye">
          <stop offset="0%" stopColor="#0a1f4a" />
          <stop offset="42%" stopColor="#1b6b64" />
          <stop offset="72%" stopColor="#e2be6b" />
          <stop offset="100%" stopColor="#134540" stopOpacity="0" />
        </radialGradient>
      </defs>
      {feathers.map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg})`} style={{ '--fi': idx } as CSSProperties}>
          <path
            d="M0 12 Q-6 -45 0 -104 Q6 -45 0 12 Z"
            fill="#144c47"
            fillOpacity="0.65"
            stroke="#d8b562"
            strokeWidth="0.9"
          />
          <ellipse cx="0" cy="-90" rx="7" ry="10" fill="url(#plumeEye)" stroke="#e6c87a" strokeWidth="0.8" />
          <circle cx="0" cy="-91" r="2.8" fill="#07132c" />
        </g>
      ))}
      <circle cx="0" cy="6" r="14" fill="#0b1f44" stroke="#e2be6b" strokeWidth="1.4" />
      <circle cx="0" cy="6" r="5" fill="#e2be6b" />
    </svg>
  );
}

/** Everything behind the address and seal: real bespoke photorealistic split doors, velvet envelopes & arches. */
export function CoverArt({
  kind,
  plateSrc,
}: {
  kind: Exclude<CoverKind, 'envelope'>;
  plateSrc?: string | null;
}) {
  if (kind === 'curtain')
    return (
      <>
        <div className={k.drapes} aria-hidden="true">
          <i className={k.drapeL} />
          <i className={k.drapeR} />
          <DrapeValance />
        </div>
        <div className={`${k.gate} ${k.gateL}`} aria-hidden="true">
          <EmbossedLeaves />
        </div>
        <div className={`${k.gate} ${k.gateR}`} aria-hidden="true">
          <EmbossedLeaves />
        </div>
      </>
    );

  // Photorealistic 3D split doors (Marble Palace Gate, Carved Rose Doors, Zardozi Silk Doors)
  if ((kind === 'doors' || kind === 'gatefold' || kind === 'zardozi') && plateSrc) {
    const bgStyle = { backgroundImage: `url(${plateSrc})` } as CSSProperties;
    return (
      <div className={k.photoDoorsStage} data-style={kind} aria-hidden="true">
        <div className={`${k.photoLeaf} ${k.photoLeafL}`} style={bgStyle} />
        <div className={`${k.photoLeaf} ${k.photoLeafR}`} style={bgStyle} />
        <div className={k.seamLight} />
        <div className={k.bloom} />
      </div>
    );
  }

  // Photorealistic Midnight Navy Velvet Pocket Envelope with 3D lifting triangular V-flap
  if (kind === 'peacock' && plateSrc) {
    const bgStyle = { backgroundImage: `url(${plateSrc})` } as CSSProperties;
    return (
      <div className={k.photoEnvelopeStage} aria-hidden="true">
        <div className={k.photoEnvBody} style={bgStyle} />
        <div className={k.photoEnvFlap} style={bgStyle} />
        <div className={k.bloom} />
      </div>
    );
  }

  // Photorealistic Pastel Blush-and-Gold Bengal Lotus Palace Archway zoom-and-dissolve
  if (kind === 'vellum' && plateSrc) {
    const bgStyle = { backgroundImage: `url(${plateSrc})` } as CSSProperties;
    return (
      <div className={k.photoArchStage} aria-hidden="true">
        <div className={k.photoArchPlate} style={bgStyle} />
      </div>
    );
  }

  // Fallback for gatefold without custom plate
  return (
    <>
      <ScallopReveal />
      <div className={`${k.door} ${k.doorL}`} aria-hidden="true">
        <RoseVinePrint />
      </div>
      <div className={`${k.door} ${k.doorR}`} aria-hidden="true">
        <RoseVinePrint />
      </div>
      <div className={k.ribbon} aria-hidden="true">
        <i />
        <i />
        <SatinBow />
      </div>
    </>
  );
}
