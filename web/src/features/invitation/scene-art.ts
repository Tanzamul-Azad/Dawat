import type { TemplateId } from '@/features/production/catalog';

/** The painting each design lives inside. A changed file needs a new name (30-day CDN cache). */
const paintings: Record<TemplateId, { name: string; widths: [number, number]; wide?: boolean }> = {
  garden: { name: 'garden-royal-palace', widths: [640, 1200], wide: true },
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
