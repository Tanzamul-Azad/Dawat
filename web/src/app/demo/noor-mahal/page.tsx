import type { Metadata } from 'next';
import { NoorMahalDemo } from '@/components/bespoke/noor-mahal-demo';
import { storefrontMetadata } from '@/features/production/share';

export const metadata: Metadata = {
  ...storefrontMetadata({
    title: 'নূর মহল — সিনেমা ভিডিও আমন্ত্রণ · Dawat',
    description: 'বাস্তবসম্মত সিনেমা ভিডিও দরজা খোলা, বাঁশির সুর ও রাজকীয় বিন্যাসে নূর মহল আমন্ত্রণ দেখুন।',
    path: '/demo/noor-mahal/',
  }),
  robots: { index: false, follow: true },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ embed?: string; first?: string; second?: string; silent?: string; lang?: string }>;
}) {
  const q = await searchParams;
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
