import type { TemplateId } from '@/features/production/catalog';

/** The painting each design lives inside. A changed file needs a new name (30-day CDN cache). */
const paintings: Record<TemplateId, { name: string; widths: [number, number]; wide?: boolean }> = {
  garden: { name: 'garden-royal-palace', widths: [640, 1200], wide: true },
  rose: { name: 'jamdani-garden-v5', widths: [640, 1024] },
  jamdani: { name: 'scene-sage', widths: [640, 1024] },
  midnight: { name: 'scene-midnight', widths: [640, 1024] },
  ivory: { name: 'scene-ivory', widths: [640, 1024] },
  holud: { name: 'scene-holud', widths: [640, 1024] },
};
export function scenePainting(id: TemplateId) {
  const { name, widths, wide } = paintings[id];
  return {
    wide: !!wide,
    src: `/artwork/${name}-${widths[1]}.webp`,
    srcSet: widths.map((w) => `/artwork/${name}-${w}.webp ${w}w`).join(', '),
    // A wide painting is cropped to the phone's height, so it needs the larger file sooner.
    sizes: wide ? '(max-width: 680px) 330vw, 1400px' : '(max-width: 680px) 150vw, 680px',
  };
}

/**
 * How each design is opened. envelope: flaps swing out, light breaks from the seal.
 * gatefold: ribbon unties, doors swing out, valance and hills slide away.
 * curtain: gates slide apart, pleated curtains gather to the sides.
 * doors: arched doors swing inward and the guest walks through.
 */
export type CoverKind = 'envelope' | 'gatefold' | 'curtain' | 'doors';
const covers: Record<TemplateId, CoverKind> = {
  garden: 'doors',
  rose: 'gatefold',
  jamdani: 'curtain',
  midnight: 'envelope',
  ivory: 'envelope',
  holud: 'envelope',
};
/** Must match the longest animation of that cover in scene-covers.module.css. */
const openingDuration: Record<CoverKind, number> = {
  envelope: 2400,
  gatefold: 3300,
  curtain: 3300,
  doors: 2900,
};
export function coverOf(id: TemplateId): CoverKind {
  return covers[id];
}
export function openingMs(id: TemplateId) {
  return openingDuration[covers[id]];
}
