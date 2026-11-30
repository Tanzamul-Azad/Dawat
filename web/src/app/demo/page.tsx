import type { Metadata } from 'next';
import { DemoInvitation } from '@/components/storefront-demo';
import { NoorMahalDemo } from '@/components/bespoke/noor-mahal-demo';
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

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ template?: string; embed?: string; first?: string; second?: string; silent?: string; lang?: string }>;
}) {
  const q = await searchParams;
  const raw = q.template;
  if (raw === 'noor-mahal') {
    return (
      <>
        <link rel="preload" as="image" href="/artwork/noor-mahal-closed-1024.webp" fetchPriority="high" />
        <NoorMahalDemo
          embed={q.embed === '1'}
          first={(q.first ?? '').trim().slice(0, 40)}
          second={(q.second ?? '').trim().slice(0, 40)}
          silent={q.silent === '1'}
          lang={q.lang === 'en' ? 'en' : 'bn'}
        />
      </>
    );
  }
  const template = findTemplate(raw);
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
      <DemoInvitation
        key={template.id}
        templateId={template.id}
        embed={q.embed === '1'}
        firstName={(q.first ?? '').trim().slice(0, 40)}
        secondName={(q.second ?? '').trim().slice(0, 40)}
      />
    </>
  );
}
