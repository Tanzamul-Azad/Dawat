/** Designs on sale. Every one is a painted scene the invitation lives inside. */
export const templateIds = ['garden', 'midnight', 'ivory', 'holud'] as const;
export type TemplateId = (typeof templateIds)[number];
/** Retired designs may still be stored on older orders and drafts; they open in the closest current one. */
const retired = { jamdani: 'ivory', rose: 'garden' } as const;
export const storedTemplateIds = [...templateIds, 'jamdani', 'rose'] as const;
export const templates = [
  {
    id: 'garden',
    name: 'মায়াবন',
    en: 'Garden Vows',
    tier: 'premium',
    mood: 'প্রাসাদ-বাগানে লেখা ভালোবাসা',
    moodEn: 'Love in a palace garden',
    color: '#f6e7bd',
    paper: '#143b2e',
    art: '/artwork/scene-garden-card-640.webp',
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
    art: '/artwork/scene-midnight-640.webp',
  },
  {
    id: 'ivory',
    name: 'শুভ্র',
    en: 'Ivory',
    tier: 'normal',
    mood: 'হ্রদের ধারে শান্ত সকাল',
    moodEn: 'A quiet morning by the lake',
    color: '#8a4a4f',
    paper: '#fbf3e6',
    art: '/artwork/scene-ivory-640.webp',
  },
  {
    id: 'holud',
    name: 'হলুদ সন্ধ্যা',
    en: 'Golden Hour',
    tier: 'normal',
    mood: 'সিঁদুর আর সোনায় উৎসব',
    moodEn: 'A celebration in vermilion and gold',
    color: '#f6d58f',
    paper: '#a8330f',
    art: '/artwork/scene-holud-640.webp',
  },
] as const;
export function findTemplate(value: unknown) {
  const id = typeof value === 'string' && value in retired ? retired[value as keyof typeof retired] : value;
  return templates.find((t) => t.id === id) ?? templates[0];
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
