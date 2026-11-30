'use client';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useProductLocale } from '../production/product-locale';
import { NoorMahalInvitation } from './noor-mahal';
import x from '../storefront-sections.module.css';

type Props = {
  embed?: boolean;
  first?: string;
  second?: string;
  silent?: boolean;
  lang?: 'bn' | 'en';
};

export function NoorMahalDemo({
  embed = false,
  first = '',
  second = '',
  silent = false,
  lang = 'bn',
}: Props) {
  const { locale } = useProductLocale();
  const t = (bn: string, en: string) => (locale === 'bn' ? bn : en);
  return (
    <>
      {!embed && (
        <div className={x.demoBar}>
          <a href="/templates/">
            <ArrowLeft size={16} aria-hidden="true" /> {t('সব নকশা', 'All designs')}
          </a>
          <span>{t('নূর মহল · সিনেমা ভিডিও নমুনা', 'Noor Mahal · Cinema Video Sample')}</span>
          <a href="/order/requests/?template=garden">
            {t('এই নকশা অর্ডার করুন', 'Order this edition')} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
      <NoorMahalInvitation
        firstName={first}
        secondName={second}
        initialLocale={lang}
        silent={silent}
      />
    </>
  );
}
