import type { Metadata } from 'next';
import { DemoInvitation } from '@/components/storefront-demo';
import { findTemplate } from '@/features/production/catalog';
import { scenePainting } from '@/features/invitation/scene-art';
import { storefrontMetadata } from '@/features/production/share';

export const metadata: Metadata = {
  ...storefrontMetadata({
    title: 'লাইভ নমুনা আমন্ত্রণ — Dawat',
    description: 'পুরো একটি আমন্ত্রণ খুলে দেখুন, উত্তরও দিয়ে দেখুন। সবই কাল্পনিক নমুনা।',
    path: '/demo/',
  }),
  robots: { index: false, follow: true },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ template?: string }> }) {
  const template = findTemplate((await searchParams).template);
  const art = scenePainting(template.id);
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={art.src}
        imageSrcSet={art.srcSet}
        imageSizes={art.sizes}
        fetchPriority="high"
      />
      <DemoInvitation key={template.id} templateId={template.id} />
    </>
  );
}
