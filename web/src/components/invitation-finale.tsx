'use client';
import type { ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import type { TemplateId } from '@/features/production/catalog';
import { words, type Locale } from '@/features/invitation/content';
import f from './invitation-finale.module.css';

type Props = {
  templateId: TemplateId;
  names: [string, string];
  locale: Locale;
  onReplay: () => void;
  credit: ReactNode;
};

/**
 * 5 completely distinct signature endings — each tailored to its own card's
 * architecture and emotional world instead of sharing one generic closing block.
 */
export function InvitationFinale({ templateId, names, locale, onReplay, credit }: Props) {
  const t = words[locale];
  const bn = locale === 'bn';
  const replayLabel = bn ? 'আবার শুরু থেকে দেখুন' : 'Go through this again';

  if (templateId === 'rose') {
    return (
      <footer className={`${f.finale} ${f.rose}`} lang={locale}>
        <div className={`${f.inner} ${f.roseCard}`}>
          <span className={f.postmark}>{bn ? 'ঢাকা · চিরন্তন ভালোবাসা' : 'DHAKA · FOREVER YOURS'}</span>
          <span className={f.kicker}>{t.closing}</span>
          <h2 className={f.couple}>
            <span>{names[0]}</span>
            <i aria-hidden="true">&amp;</i>
            <span>{names[1]}</span>
          </h2>
          <p className={f.sig}>{t.signature}</p>
          <p className={f.note}>{t.closingBn}</p>
          <button type="button" className={f.replayBtn} onClick={onReplay}>
            <RotateCcw size={14} aria-hidden="true" />
            {replayLabel}
          </button>
        </div>
        <div className={f.creditWrap}>{credit}</div>
      </footer>
    );
  }

  if (templateId === 'midnight') {
    return (
      <footer className={`${f.finale} ${f.midnight}`} lang={locale}>
        <div className={`${f.inner} ${f.midnightOrb}`}>
          <svg className={f.moonOrbit} viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 5" />
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.7" opacity="0.55" />
            <path
              d="M55 31A19 19 0 1 0 68 62A14.5 14.5 0 1 1 55 31Z"
              fill="currentColor"
            />
            <circle cx="76" cy="24" r="2.2" fill="currentColor" />
            <circle cx="24" cy="76" r="1.8" fill="currentColor" />
            <circle cx="80" cy="70" r="1.5" fill="currentColor" />
          </svg>
          <span className={f.kicker}>{t.closing}</span>
          <h2 className={f.couple}>
            <span>{names[0]}</span>
            <i aria-hidden="true">&amp;</i>
            <span>{names[1]}</span>
          </h2>
          <p className={f.sig}>{t.signature}</p>
          <p className={f.note}>{t.closingBn}</p>
          <button type="button" className={f.replayBtn} onClick={onReplay}>
            <RotateCcw size={14} aria-hidden="true" />
            {replayLabel}
          </button>
        </div>
        <div className={f.creditWrap}>{credit}</div>
      </footer>
    );
  }

  if (templateId === 'ivory') {
    return (
      <footer className={`${f.finale} ${f.ivory}`} lang={locale}>
        <div className={`${f.inner} ${f.ivoryFolio}`}>
          <svg className={f.lotusMark} viewBox="0 0 80 54" fill="none" aria-hidden="true">
            <path d="M40 6C46 18 46 32 40 42C34 32 34 18 40 6Z" stroke="currentColor" strokeWidth="1.2" />
            <path d="M40 42C28 36 20 24 22 14C32 18 37 28 40 42Z" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
            <path d="M40 42C52 36 60 24 58 14C48 18 43 28 40 42Z" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
            <path d="M40 42C24 42 12 36 8 28C18 28 29 33 40 42Z" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <path d="M40 42C56 42 68 36 72 28C62 28 51 33 40 42Z" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <ellipse cx="40" cy="46" rx="28" ry="3.5" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
          </svg>
          <span className={f.kicker}>{t.closing}</span>
          <h2 className={f.couple}>
            <span>{names[0]}</span>
            <i aria-hidden="true">&amp;</i>
            <span>{names[1]}</span>
          </h2>
          <p className={f.sig}>{t.signature}</p>
          <p className={f.note}>{t.closingBn}</p>
          <button type="button" className={f.replayBtn} onClick={onReplay}>
            <RotateCcw size={14} aria-hidden="true" />
            {replayLabel}
          </button>
        </div>
        <div className={f.creditWrap}>{credit}</div>
      </footer>
    );
  }

  if (templateId === 'holud') {
    return (
      <footer className={`${f.finale} ${f.holud}`} lang={locale}>
        <div className={`${f.inner} ${f.holudMandalaWrap}`}>
          <svg className={f.alponaRing} viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                d="M50 12 Q57 26 50 38 Q43 26 50 12Z"
                stroke="currentColor"
                strokeWidth="1.1"
                fill="currentColor"
                fillOpacity="0.16"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="7" fill="currentColor" fillOpacity="0.7" />
          </svg>
          <span className={f.kicker}>{t.closing}</span>
          <h2 className={f.couple}>
            <span>{names[0]}</span>
            <i aria-hidden="true">&amp;</i>
            <span>{names[1]}</span>
          </h2>
          <p className={f.sig}>{t.signature}</p>
          <p className={f.note}>{t.closingBn}</p>
          <button type="button" className={f.replayBtn} onClick={onReplay}>
            <RotateCcw size={14} aria-hidden="true" />
            {replayLabel}
          </button>
        </div>
        <div className={f.creditWrap}>{credit}</div>
      </footer>
    );
  }

  // Default: garden (Royal Mughal Candlelit Ogee Arch Finale)
  return (
    <footer className={`${f.finale} ${f.garden}`} lang={locale}>
      <div className={`${f.inner} ${f.gardenArch}`}>
        <div className={f.candleFlames} aria-hidden="true">
          <span className={f.flame} />
          <span className={f.flame} />
          <span className={f.flame} />
        </div>
        <span className={f.kicker}>{t.closing}</span>
        <h2 className={f.couple}>
          <span>{names[0]}</span>
          <i aria-hidden="true">&amp;</i>
          <span>{names[1]}</span>
        </h2>
        <p className={f.sig}>{t.signature}</p>
        <p className={f.note}>{t.closingBn}</p>
        <button type="button" className={f.replayBtn} onClick={onReplay}>
          <RotateCcw size={14} aria-hidden="true" />
          {replayLabel}
        </button>
      </div>
      <div className={f.creditWrap}>{credit}</div>
    </footer>
  );
}
