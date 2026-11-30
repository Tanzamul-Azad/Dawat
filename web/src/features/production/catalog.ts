/**
 * Designs on sale. Every one is a painted scene the invitation lives inside.
 * Ids are fixed by the database check constraint; `rose` and `jamdani` carry newer designs than their names suggest.
 */
export const templateIds = ['garden', 'rose', 'jamdani', 'midnight', 'ivory', 'holud'] as const;
export type TemplateId = (typeof templateIds)[number];
export const storedTemplateIds = templateIds;
export const templates = [
  {
    id: 'garden',
    name: 'মায়াবন',
    en: 'Garden Vows',
    tier: 'premium',
    mood: 'সিনেমা প্রাসাদ-বাগানে লেখা ভালোবাসা',
    moodEn: 'Cinema palace courtyard under candlelight',
    color: '#f8e5b4',
    paper: '#0a221e',
    art: '/artwork/noor-mahal-closed-640.webp',
    openArt: '/artwork/noor-mahal-open-640.webp',
  },
  {
    id: 'rose',
    name: 'গোলাপ দুয়ার',
    en: 'Rose Gate',
    tier: 'premium',
    mood: 'ফিতে খুলে গোলাপের দুয়ার',
    moodEn: 'A ribboned gate of roses',
    color: '#fff4e8',
    paper: '#8a5559',
    art: '/artwork/rose-doors-closed-v2-640.webp',
    openArt: '/artwork/rose-atelier-open-v2-640.webp',
  },
  {
    id: 'jamdani',
    name: 'সবুজ পর্দা',
    en: 'Sage Curtain',
    tier: 'normal',
    mood: 'পর্দা সরিয়ে বাগানের আসর',
    moodEn: 'Curtains part on a garden',
    color: '#4f5e3c',
    paper: '#f5efe2',
    art: '/artwork/scene-sage-640.webp',
    openArt: '/artwork/scene-sage-640.webp',
  },
  {
    id: 'midnight',
    name: 'চাঁদের আলো',
    en: 'Moonlit',
    tier: 'premium',
    mood: 'তারাভরা রাজকীয় সন্ধ্যা',
    moodEn: 'A royal evening under the stars',
    color: '#f3e6c4',
    paper: '#0a1b3a',
    art: '/artwork/midnight-peacock-closed-v2-640.webp',
    openArt: '/artwork/midnight-peacock-open-v2-640.webp',
  },
  {
    id: 'ivory',
    name: 'শুভ্র',
    en: 'Ivory',
    tier: 'normal',
    mood: 'হ্রদের ধারে শান্ত সকাল',
    moodEn: 'A quiet morning by the lake',
    color: '#6e2833',
    paper: '#fbf3e6',
    art: '/artwork/ivory-lotus-closed-v2-640.webp',
    openArt: '/artwork/ivory-lotus-open-v2-640.webp',
  },
  {
    id: 'holud',
    name: 'হলুদ সন্ধ্যা',
    en: 'Golden Hour',
    tier: 'normal',
    mood: 'সিঁদুর আর সোনায় উৎসব',
    moodEn: 'A celebration in vermilion and gold',
    color: '#f6d58f',
    paper: '#982d0d',
    art: '/artwork/holud-zardozi-closed-v2-640.webp',
    openArt: '/artwork/holud-marigold-open-v2-640.webp',
  },
] as const;
export function findTemplate(value: unknown) {
  return templates.find((t) => t.id === value) ?? templates[0];
}
export const prices = { normal: 500, premium: 750, custom: 1500 } as const;
/** Package names (owner decision B). Ids and prices above stay the same; only the labels people see change. */
export const packageNames = {
  normal: { bn: 'ক্লাসিক', en: 'Classic' },
  premium: { bn: 'প্রিমিয়াম', en: 'Premium' },
  custom: { bn: 'নিজের মতো', en: 'Custom' },
} as const;
export type PackageTier = keyof typeof packageNames;
export function packageName(tier: PackageTier, locale: 'bn' | 'en') {
  return packageNames[tier][locale];
}
export const whatsappNumber = '8801606092143';
export function whatsappLink(message = 'দাওয়াত সম্পর্কে জানতে চাই।') {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
