'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { InvitationEntry } from './invitation-entry';
import { useProductLocale } from './production/product-locale';
import { createWorkspace, workspaceSchema } from '@/features/workspace/model';
import type { TemplateId } from '@/features/production/catalog';
import x from './storefront-sections.module.css';

// The guest invitation keeps its sample replies under this key, in the visitor's own browser only.
const SAMPLE_KEY = 'dawat-guest-sample-v1';

function cleanPreviewName(raw: string | null) {
  return (raw ?? '').trim().slice(0, 40);
}

/** Points the browser-only sample workspace at one design. Replies are kept when the design did not change. */
function seedSample(templateId: TemplateId, firstName: string, secondName: string) {
  try {
    const key = `${SAMPLE_KEY}-${templateId}`;
    const raw = localStorage.getItem(key) || localStorage.getItem(SAMPLE_KEY);
    let next = createWorkspace();
    if (raw) {
      const saved = workspaceSchema.parse(JSON.parse(raw));
      if (saved.published?.templateId === templateId) {
        next = saved;
      }
    }
    const base = { ...next.draft, templateId };
    if (firstName) {
      base.partnerOne = firstName;
      base.partnerOneBn = firstName;
    }
    if (secondName) {
      base.partnerTwo = secondName;
      base.partnerTwoBn = secondName;
    }
    next.draft = base;
    next.published = structuredClone(base);
    localStorage.setItem(key, JSON.stringify(workspaceSchema.parse(next)));
  } catch {
    /* Without storage the sample still opens; replies just are not remembered. */
  }
}

/** A full sample invitation with a working RSVP. Nothing is sent to any server. */
export function DemoInvitation({
  templateId,
  embed = false,
  firstName = '',
  secondName = '',
}: {
  templateId: TemplateId;
  embed?: boolean;
  firstName?: string;
  secondName?: string;
}) {
  const { locale } = useProductLocale();
  useState(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    seedSample(
      templateId,
      firstName || cleanPreviewName(params.get('first')),
      secondName || cleanPreviewName(params.get('second')),
    );
  });
  const t = (bn: string, en: string) => (locale === 'bn' ? bn : en);
  return (
    <>
      {!embed && (
        <div className={x.demoBar}>
          <a href="/templates/">
            <ArrowLeft size={16} aria-hidden="true" /> {t('সব নকশা', 'All designs')}
          </a>
          <span>{t('এটা নমুনা, উত্তর সংরক্ষণ হয়নি', 'This is a sample, replies are not saved')}</span>
          <a href={`/order/requests/?template=${templateId}`}>
            {t('এই নকশা বেছে নিন', 'Choose this design')} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
      <InvitationEntry sampleTemplateId={templateId} />
    </>
  );
}
