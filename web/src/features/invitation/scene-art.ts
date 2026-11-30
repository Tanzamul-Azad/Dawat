import type { TemplateId } from '@/features/production/catalog';

/** The opened scene painting each design lives inside. A changed file needs a new name (30-day CDN cache). */
const paintings: Record<TemplateId, { name: string; widths: [number, number]; wide?: boolean }> = {
  garden: { name: 'noor-mahal-open', widths: [640, 1024] },
  rose: { name: 'rose-atelier-open-v2', widths: [640, 1024] },
  jamdani: { name: 'scene-sage', widths: [640, 1024] },
  midnight: { name: 'midnight-peacock-open-v2', widths: [640, 1024] },
  ivory: { name: 'ivory-lotus-open-v2', widths: [640, 1024] },
  holud: { name: 'holud-marigold-open-v2', widths: [640, 1024] },
};

/** Photorealistic closed cover plate paired with each opening mechanism. */
const coverPlates: Partial<Record<TemplateId, string>> = {
  garden: '/artwork/noor-mahal-closed-1024.webp',
  rose: '/artwork/rose-doors-closed-v2-1024.webp',
  midnight: '/artwork/midnight-peacock-closed-v2-1024.webp',
  ivory: '/artwork/ivory-lotus-closed-v2-1024.webp',
  holud: '/artwork/holud-zardozi-closed-v2-1024.webp',
};

/** Real photorealistic cinema MP4 opening + seamless ambient loop for each signature card. */
export type SceneVideoSet = {
  opening: string;
  ambient: string;
  closedPoster: string;
  openPoster: string;
};

const sceneVideos: Partial<Record<TemplateId, SceneVideoSet>> = {
  garden: {
    opening: '/video/noor-mahal-opening.mp4',
    ambient: '/video/noor-mahal-ambient.mp4',
    closedPoster: '/artwork/noor-mahal-closed-1024.webp',
    openPoster: '/artwork/noor-mahal-open-1024.webp',
  },
  rose: {
    opening: '/video/rose-opening.mp4',
    ambient: '/video/rose-ambient.mp4',
    closedPoster: '/artwork/rose-doors-closed-v2-1024.webp',
    openPoster: '/artwork/rose-atelier-open-v2-1024.webp',
  },
  midnight: {
    opening: '/video/midnight-opening.mp4',
    ambient: '/video/midnight-ambient.mp4',
    closedPoster: '/artwork/midnight-peacock-closed-v2-1024.webp',
    openPoster: '/artwork/midnight-peacock-open-v2-1024.webp',
  },
  ivory: {
    opening: '/video/ivory-opening.mp4',
    ambient: '/video/ivory-ambient.mp4',
    closedPoster: '/artwork/ivory-lotus-closed-v2-1024.webp',
    openPoster: '/artwork/ivory-lotus-open-v2-1024.webp',
  },
  holud: {
    opening: '/video/holud-opening.mp4',
    ambient: '/video/holud-ambient.mp4',
    closedPoster: '/artwork/holud-zardozi-closed-v2-1024.webp',
    openPoster: '/artwork/holud-marigold-open-v2-1024.webp',
  },
};

export function sceneVideoOf(id: TemplateId): SceneVideoSet | null {
  return sceneVideos[id] ?? null;
}

export function coverPlateOf(id: TemplateId): string | null {
  return coverPlates[id] ?? null;
}

export function scenePainting(id: TemplateId) {
  const { name, widths, wide } = paintings[id];
  return {
    wide: !!wide,
    src: `/artwork/${name}-${widths[1]}.webp`,
    srcSet: widths.map((w) => `/artwork/${name}-${w}.webp ${w}w`).join(', '),
    sizes: wide ? '(max-width: 680px) 330vw, 1400px' : '(max-width: 680px) 150vw, 680px',
  };
}

export type CoverKind = 'envelope' | 'gatefold' | 'curtain' | 'doors' | 'peacock' | 'vellum' | 'zardozi';
const covers: Record<TemplateId, CoverKind> = {
  garden: 'doors',
  rose: 'gatefold',
  jamdani: 'curtain',
  midnight: 'peacock',
  ivory: 'vellum',
  holud: 'zardozi',
};
const openingLabels: Record<TemplateId, { bn: string; en: string }> = {
  garden: { bn: 'সিনেমা প্রাসাদ দুয়ার · ভিডিও', en: 'Cinema palace doors · Video' },
  rose: { bn: 'কুতুর গোলাপ দুয়ার · ভিডিও', en: 'Couture rose doors · Video' },
  jamdani: { bn: 'মুক্তা-পাড় রেশমি পর্দা', en: 'Pearl silk curtains' },
  midnight: { bn: 'মখমল ময়ূর খাম · ভিডিও', en: 'Velvet peacock reveal · Video' },
  ivory: { bn: 'পদ্ম-তোরণ ভোর · ভিডিও', en: 'Lotus arch portal · Video' },
  holud: { bn: 'জারদৌসি উৎসব দুয়ার · ভিডিও', en: 'Zardozi silk doors · Video' },
};
/** Syncs with each cinema MP4 opening duration (or curtain CSS choreography). */
const openingDuration: Record<CoverKind, number> = {
  envelope: 2400,
  gatefold: 3700,
  curtain: 3300,
  doors: 4300,
  peacock: 3700,
  vellum: 3700,
  zardozi: 3700,
};
export function coverOf(id: TemplateId): CoverKind {
  return covers[id];
}
export function openingLabel(id: TemplateId, locale: 'bn' | 'en') {
  return openingLabels[id][locale];
}
export function openingMs(id: TemplateId) {
  return openingDuration[covers[id]];
}
