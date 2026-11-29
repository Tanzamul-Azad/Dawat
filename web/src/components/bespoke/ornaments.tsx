'use client';
import { useId, type CSSProperties } from 'react';
import o from './ornaments.module.css';

/*
 * Hand-drawn stationery pieces for the bespoke designs: stone column, doves with a garland,
 * a three-tier fountain, a rose-vine frame and a garden diorama. All SVG, all ours.
 */

const uid = (raw: string) => raw.replace(/\W/g, '');

/** A small burgundy rose, drawn from the centre outwards. */
export function RoseHead({
  x,
  y,
  r,
  tone = 'deep',
}: {
  x: number;
  y: number;
  r: number;
  tone?: 'deep' | 'blush';
}) {
  const fill = tone === 'deep' ? '#8a1c2c' : '#d98f97';
  const dark = tone === 'deep' ? '#560c18' : '#b0606b';
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={fill} />
      <path
        d={`M${-r * 0.75} ${r * 0.15}C${-r * 0.7} ${-r * 0.75} ${r * 0.75} ${-r * 0.8} ${r * 0.72} ${r * 0.05}`}
        fill="none"
        stroke={dark}
        strokeWidth={Math.max(0.6, r * 0.12)}
      />
      <path
        d={`M${-r * 0.4} ${r * 0.05}C${-r * 0.35} ${-r * 0.4} ${r * 0.4} ${-r * 0.42} ${r * 0.36} ${r * 0.08}C${r * 0.2} ${r * 0.4} ${-r * 0.25} ${r * 0.38} ${-r * 0.4} ${r * 0.05}`}
        fill="none"
        stroke={dark}
        strokeWidth={Math.max(0.5, r * 0.1)}
      />
      <ellipse cx={-r * 0.3} cy={-r * 0.35} rx={r * 0.35} ry={r * 0.2} fill="#ffffff" opacity=".18" />
    </g>
  );
}

function Leaf({
  x,
  y,
  a,
  s = 1,
  fill = '#6f7547',
}: {
  x: number;
  y: number;
  a: number;
  s?: number;
  fill?: string;
}) {
  return (
    <path
      d="M0 0C4-5 11-6 18 0C11 6 4 5 0 0Z"
      transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
      fill={fill}
    />
  );
}

/** Classical stone column: capital, fluted shaft and base. Fills the height it is given. */
export function StoneColumn({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const id = uid(useId());
  return (
    <div className={`${o.column} ${className}`} style={style} aria-hidden="true">
      <svg className={o.capital} viewBox="0 0 140 92" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id={`st${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#c9b7a1" />
            <stop offset=".35" stopColor="#f5ede2" />
            <stop offset=".6" stopColor="#e6d9c7" />
            <stop offset="1" stopColor="#b9a68e" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="136"
          height="14"
          rx="2"
          fill={`url(#st${id})`}
          stroke="#a8957d"
          strokeWidth=".8"
        />
        <path d="M14 16h112l-8 18H22Z" fill={`url(#st${id})`} stroke="#a8957d" strokeWidth=".8" />
        {/* volutes */}
        <g fill="none" stroke="#9c8970" strokeWidth="1.4">
          <path d="M22 34c-14 0-16 18-4 18 8 0 8-10 2-10" />
          <path d="M118 34c14 0 16 18 4 18-8 0-8-10-2-10" />
        </g>
        {/* acanthus leaves */}
        <g fill={`url(#st${id})`} stroke="#a8957d" strokeWidth=".7">
          <path d="M30 88C26 66 34 46 44 34c4 16 2 36-4 54Z" />
          <path d="M110 88c4-22-4-42-14-54-4 16-2 36 4 54Z" />
          <path d="M70 88C60 68 60 48 70 32c10 16 10 36 0 56Z" />
          <path d="M50 88c-2-18 4-34 12-44 2 14 2 30-2 44Z" />
          <path d="M90 88c2-18-4-34-12-44-2 14-2 30 2 44Z" />
        </g>
        <rect x="24" y="86" width="92" height="6" rx="1" fill="#d9cab6" stroke="#a8957d" strokeWidth=".6" />
      </svg>
      <div className={o.shaft} />
      <svg className={o.base} viewBox="0 0 140 120" preserveAspectRatio="xMidYMin meet">
        <defs>
          <linearGradient id={`sb${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#c4b29b" />
            <stop offset=".4" stopColor="#f3ebdf" />
            <stop offset=".7" stopColor="#e2d4c1" />
            <stop offset="1" stopColor="#b5a189" />
          </linearGradient>
        </defs>
        <rect
          x="22"
          y="0"
          width="96"
          height="8"
          rx="3"
          fill={`url(#sb${id})`}
          stroke="#a8957d"
          strokeWidth=".6"
        />
        <rect
          x="14"
          y="8"
          width="112"
          height="12"
          rx="6"
          fill={`url(#sb${id})`}
          stroke="#a8957d"
          strokeWidth=".6"
        />
        <rect
          x="8"
          y="20"
          width="124"
          height="10"
          rx="2"
          fill={`url(#sb${id})`}
          stroke="#a8957d"
          strokeWidth=".6"
        />
        <rect
          x="6"
          y="30"
          width="128"
          height="86"
          rx="2"
          fill={`url(#sb${id})`}
          stroke="#a8957d"
          strokeWidth=".8"
        />
        <rect x="18" y="42" width="104" height="62" rx="2" fill="none" stroke="#a8957d" strokeWidth=".8" />
        <g fill="none" stroke="#a8957d" strokeWidth=".9" opacity=".8">
          <path d="M70 96c-14-6-22-18-18-30 6 8 14 14 18 30Zm0 0c14-6 22-18 18-30-6 8-14 14-18 30Z" />
          <path d="M70 96V56M58 74c-8-2-14 2-16 8M82 74c8-2 14 2 16 8" />
        </g>
      </svg>
    </div>
  );
}

/** Rose vine that climbs a column: a twisting stem with leaves and roses. */
export function ClimbingVine({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const roses: [number, number, number][] = [
    [36, 40, 9],
    [70, 140, 7],
    [24, 250, 10],
    [66, 360, 6],
    [30, 470, 9],
    [72, 560, 7],
    [40, 660, 11],
  ];
  const leaves: [number, number, number][] = [
    [50, 20, -30],
    [20, 80, 150],
    [74, 100, -20],
    [56, 190, 160],
    [16, 210, 200],
    [78, 300, -40],
    [44, 320, 170],
    [14, 410, 140],
    [70, 430, -30],
    [52, 520, 190],
    [16, 600, 150],
    [74, 620, -10],
    [58, 700, 200],
  ];
  return (
    <svg
      className={`${o.vine} ${className}`}
      viewBox="0 0 90 740"
      preserveAspectRatio="none"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path
        d="M44 0C80 60 4 110 40 170s-34 100 4 170 30 110-6 170 38 110 4 170"
        fill="none"
        stroke="#5f5a3b"
        strokeWidth="1.6"
      />
      <path
        d="M40 30C10 80 76 130 50 190S10 300 46 360s-30 120 6 180-26 110 0 180"
        fill="none"
        stroke="#6f6a48"
        strokeWidth="1"
        opacity=".7"
      />
      {leaves.map(([x, y, a]) => (
        <Leaf key={`${x}-${y}`} x={x} y={y} a={a} s={1.1} />
      ))}
      {roses.map(([x, y, r]) => (
        <RoseHead key={`${x}-${y}`} x={x} y={y} r={r} />
      ))}
    </svg>
  );
}

/** A white dove with beating wings. */
function Dove({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={o.dove} viewBox="0 0 120 90" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <defs>
        <linearGradient id="doveBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9d6d0" />
        </linearGradient>
      </defs>
      <g className={o.wingBack}>
        <path
          d="M58 46C52 20 30 4 6 2c10 10 14 22 30 34 8 6 16 10 22 10Z"
          fill="#e4e1db"
          stroke="#b9b4ab"
          strokeWidth=".7"
        />
      </g>
      <path
        d="M30 52c10-10 34-12 52-6 10 2 16-2 22-8 4-2 8 0 6 4-2 6-10 10-14 12-6 10-24 18-40 16-10 6-24 8-34 6 6-4 10-10 8-24Z"
        fill="url(#doveBody)"
        stroke="#b9b4ab"
        strokeWidth=".7"
      />
      <path d="M30 52 6 60l6 4-4 6 24-8Z" fill="#ece9e3" stroke="#b9b4ab" strokeWidth=".7" />
      <circle cx="104" cy="40" r="1.6" fill="#2c2a27" />
      <path d="m111 41 7 1-7 3Z" fill="#d49a6a" />
      <g className={o.wingFront}>
        <path
          d="M62 48C66 22 86 6 112 0c-6 12-8 26-24 38-8 6-18 10-26 10Z"
          fill="#ffffff"
          stroke="#b9b4ab"
          strokeWidth=".7"
        />
        <path
          d="M70 44c6-10 16-20 30-28M66 46c8-6 18-12 28-16"
          stroke="#cfcac1"
          strokeWidth=".8"
          fill="none"
        />
      </g>
    </svg>
  );
}

/** Two doves flying in from the top corners carrying a rose garland between them. */
export function DovesWithGarland({ className = '' }: { className?: string }) {
  return (
    <div className={`${o.doves} ${className}`} aria-hidden="true">
      <span className={o.doveL}>
        <Dove />
      </span>
      <span className={o.doveR}>
        <Dove flip />
      </span>
      <svg className={o.garland} viewBox="0 0 200 60" preserveAspectRatio="none">
        <path d="M4 8C50 52 150 52 196 8" fill="none" stroke="#5f5a3b" strokeWidth="1.2" />
        {[
          [30, 26, -20],
          [62, 40, 10],
          [100, 44, 0],
          [138, 40, -10],
          [170, 26, 20],
        ].map(([x, y, a]) => (
          <g key={x}>
            <Leaf x={x - 8} y={y - 2} a={a - 150} s={0.8} />
            <Leaf x={x + 8} y={y} a={a + 20} s={0.8} />
            <RoseHead x={x} y={y} r={x === 100 ? 6 : 4.5} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Three-tier stone fountain with falling water and a rippling pool. */
export function StoneFountain({ className = '' }: { className?: string }) {
  const id = uid(useId());
  return (
    <svg className={`${o.fountain} ${className}`} viewBox="0 0 300 260" aria-hidden="true">
      <defs>
        <linearGradient id={`fs${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#b9a58c" />
          <stop offset=".35" stopColor="#f4ecdf" />
          <stop offset=".65" stopColor="#e2d3bf" />
          <stop offset="1" stopColor="#a8937a" />
        </linearGradient>
        <linearGradient id={`fw${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7ebf0" />
          <stop offset="1" stopColor="#9fc6d2" />
        </linearGradient>
      </defs>
      {/* pool */}
      <ellipse cx="150" cy="214" rx="140" ry="30" fill={`url(#fs${id})`} stroke="#9c8870" />
      <ellipse cx="150" cy="208" rx="126" ry="22" fill={`url(#fw${id})`} />
      <path
        d="M10 214v20c0 16 62 26 140 26s140-10 140-26v-20c0 16-62 30-140 30S10 230 10 214Z"
        fill={`url(#fs${id})`}
        stroke="#9c8870"
      />
      <g className={o.ripples} fill="none" stroke="#ffffff" strokeWidth="1.2">
        <ellipse cx="150" cy="208" rx="40" ry="7" />
        <ellipse cx="150" cy="208" rx="40" ry="7" />
        <ellipse cx="150" cy="208" rx="40" ry="7" />
      </g>
      {/* pedestal and lower bowl */}
      <path d="M132 206c0-30 8-44 18-50 10 6 18 20 18 50Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      <path d="M70 150c0 14 36 22 80 22s80-8 80-22Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      <ellipse cx="150" cy="150" rx="80" ry="12" fill={`url(#fw${id})`} stroke="#9c8870" />
      {/* upper tier */}
      <path d="M142 150c0-22 4-34 8-38 4 4 8 16 8 38Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      <path d="M106 108c0 9 20 15 44 15s44-6 44-15Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      <ellipse cx="150" cy="108" rx="44" ry="7" fill={`url(#fw${id})`} stroke="#9c8870" />
      <path d="M144 108c0-16 2-24 6-28 4 4 6 12 6 28Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      <path d="M134 78c0 5 7 8 16 8s16-3 16-8Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      <path d="M146 78c0-8 2-14 4-18 2 4 4 10 4 18Z" fill={`url(#fs${id})`} stroke="#9c8870" />
      {/* water */}
      <g className={o.water} fill="none" strokeLinecap="round">
        <path d="M150 60c-6-14-16-10-22 18" />
        <path d="M150 60c6-14 16-10 22 18" />
        <path d="M108 112c-12 8-16 22-18 40" />
        <path d="M192 112c12 8 16 22 18 40" />
        <path d="M72 154c-12 10-16 30-18 52" />
        <path d="M228 154c12 10 16 30 18 52" />
        <path d="M150 112v36" />
      </g>
    </svg>
  );
}

/** Thin double-ruled frame with climbing rose vines on every side. */
function VineStrip({ side }: { side: 'top' | 'bottom' | 'left' | 'right' }) {
  const id = uid(useId());
  const vertical = side === 'left' || side === 'right';
  return (
    <svg className={`${o.strip} ${o[side]}`}>
      <defs>
        {vertical ? (
          <pattern id={id} width="36" height="120" patternUnits="userSpaceOnUse">
            <path d="M18 0c14 20-14 40 0 60s-14 40 0 60" fill="none" stroke="#5f5a3b" strokeWidth="1" />
            <Leaf x={20} y={14} a={-30} s={0.75} />
            <Leaf x={14} y={46} a={200} s={0.75} />
            <Leaf x={22} y={78} a={-20} s={0.75} />
            <Leaf x={12} y={104} a={160} s={0.75} />
            <RoseHead x={26} y={34} r={3.4} />
            <RoseHead x={10} y={92} r={2.8} />
          </pattern>
        ) : (
          <pattern id={id} width="120" height="36" patternUnits="userSpaceOnUse">
            <path d="M0 18c20-14 40 14 60 0s40 14 60 0" fill="none" stroke="#5f5a3b" strokeWidth="1" />
            <Leaf x={14} y={20} a={60} s={0.75} />
            <Leaf x={46} y={14} a={-110} s={0.75} />
            <Leaf x={78} y={22} a={70} s={0.75} />
            <RoseHead x={34} y={10} r={3.2} />
            <RoseHead x={92} y={26} r={2.8} />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
export function VineFrame({ className = '' }: { className?: string }) {
  return (
    <div className={`${o.frame} ${className}`} aria-hidden="true">
      <VineStrip side="top" />
      <VineStrip side="bottom" />
      <VineStrip side="left" />
      <VineStrip side="right" />
    </div>
  );
}

/** A miniature formal garden: fountain, cypress trees, topiary and roses, in soft clay colours. */
export function GardenDiorama({ className = '' }: { className?: string }) {
  const id = uid(useId());
  const cypress = (x: number, h: number) => (
    <g key={`c${x}`}>
      <ellipse cx={x} cy={150 - h / 2} rx={h * 0.16} ry={h / 2} fill={`url(#cy${id})`} />
      <path d={`M${x} ${150 - h}v${h}`} stroke="#3e4c2f" strokeWidth=".6" opacity=".4" />
    </g>
  );
  const topiary = (x: number, y: number, r: number) => (
    <g key={`t${x}`}>
      <rect x={x - 3} y={y} width="6" height={r * 1.4} fill="#8a7a5c" />
      <circle cx={x} cy={y} r={r} fill={`url(#tp${id})`} />
      <rect
        x={x - r * 0.9}
        y={y + r * 1.3}
        width={r * 1.8}
        height={r * 0.9}
        rx="2"
        fill="#efe5d4"
        stroke="#c9b79c"
      />
    </g>
  );
  const bush = (x: number, y: number, s: number) => (
    <g key={`b${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="22" ry="13" fill="#7d8a5c" />
      <ellipse cx="-8" cy="-6" rx="12" ry="9" fill="#8f9c6c" />
      <RoseHead x={-10} y={-4} r={4} tone="blush" />
      <RoseHead x={6} y={-7} r={4.6} tone="blush" />
      <RoseHead x={13} y={2} r={3.6} tone="blush" />
      <circle cx="-2" cy="4" r="3" fill="#fbf3e6" />
    </g>
  );
  return (
    <svg
      className={`${o.diorama} ${className}`}
      viewBox="0 0 375 230"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cy${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#3e4c2f" />
          <stop offset=".5" stopColor="#5d6e44" />
          <stop offset="1" stopColor="#36432a" />
        </linearGradient>
        <radialGradient id={`tp${id}`} cx=".35" cy=".3">
          <stop offset="0" stopColor="#a3b07c" />
          <stop offset="1" stopColor="#5d6e44" />
        </radialGradient>
        <linearGradient id={`gr${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe6d6" />
          <stop offset="1" stopColor="#e2d5bf" />
        </linearGradient>
      </defs>
      <path d="M0 150h375v80H0Z" fill={`url(#gr${id})`} />
      <path d="M40 150h295l40 80H0Z" fill="#e9ddca" />
      {[22, 52, 323, 353].map((x, index) => cypress(x, index % 2 ? 110 : 140))}
      {topiary(92, 118, 14)}
      {topiary(283, 118, 14)}
      <g transform="translate(112 92) scale(.5)">
        <StoneFountainGroup id={id} />
      </g>
      {bush(30, 196, 1.2)}
      {bush(90, 210, 1)}
      {bush(286, 210, 1)}
      {bush(345, 196, 1.2)}
      {bush(150, 222, 0.8)}
      {bush(228, 222, 0.8)}
    </svg>
  );
}

/** Fountain drawing reused inside the diorama (same shapes as StoneFountain, no outer svg). */
function StoneFountainGroup({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`gfs${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#c7b59d" />
          <stop offset=".4" stopColor="#f6efe4" />
          <stop offset="1" stopColor="#b5a189" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="214" rx="140" ry="30" fill={`url(#gfs${id})`} stroke="#a8937a" />
      <ellipse cx="150" cy="208" rx="126" ry="22" fill="#a9cfd9" />
      <path d="M132 206c0-30 8-44 18-50 10 6 18 20 18 50Z" fill={`url(#gfs${id})`} stroke="#a8937a" />
      <path d="M70 150c0 14 36 22 80 22s80-8 80-22Z" fill={`url(#gfs${id})`} stroke="#a8937a" />
      <ellipse cx="150" cy="150" rx="80" ry="12" fill="#a9cfd9" stroke="#a8937a" />
      <path d="M144 150c0-20 3-30 6-34 3 4 6 14 6 34Z" fill={`url(#gfs${id})`} stroke="#a8937a" />
      <g className={o.water} fill="none" strokeLinecap="round">
        <path d="M150 112c-10 4-16 20-18 36" />
        <path d="M150 112c10 4 16 20 18 36" />
        <path d="M72 154c-10 10-14 28-16 50" />
        <path d="M228 154c10 10 14 28 16 50" />
      </g>
    </g>
  );
}
