'use client';
import { useEffect, useRef, useState } from 'react';
import {
  CalendarPlus,
  Check,
  Clock,
  Heart,
  MapPin,
  Music2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { countdown, firstGrapheme, number, type Locale } from '@/features/invitation/content';
import s from './noor-mahal.module.css';

const OPENING_VIDEO = '/video/noor-mahal-opening.mp4';
const AMBIENT_VIDEO = '/video/noor-mahal-ambient.mp4';
const CLOSED_POSTER = '/artwork/noor-mahal-closed-1024.webp';
const OPEN_POSTER = '/artwork/noor-mahal-open-1024.webp';
const SONG_SRC = '/audio/noor-sajna-wedding.m4a';

type Props = {
  firstName?: string;
  secondName?: string;
  initialLocale?: Locale;
  silent?: boolean;
};

type Ceremony = {
  id: string;
  titleBn: string;
  titleEn: string;
  dateBn: string;
  dateEn: string;
  timeBn: string;
  timeEn: string;
  venueBn: string;
  venueEn: string;
  dressBn: string;
  dressEn: string;
  swatches: string[];
  mapQuery: string;
  icsStart: string;
  icsEnd: string;
};

const CEREMONIES: Ceremony[] = [
  {
    id: 'holud',
    titleBn: 'মেহেদি ও হলুদ সন্ধ্যা',
    titleEn: 'Mehendi & Holud Soirée',
    dateBn: 'বৃহস্পতিবার · ১০ ডিসেম্বর ২০২৬',
    dateEn: 'Thursday · 10 December 2026',
    timeBn: 'সন্ধ্যা ৬:৩০ মিনিট',
    timeEn: '6:30 PM onwards',
    venueBn: 'গোল্ডেন গার্ডেন লন, বারিধারা, ঢাকা',
    venueEn: 'Golden Garden Lawn, Baridhara, Dhaka',
    dressBn: 'পোশাকের রঙ · বাসন্তী, পান্না ও সোনালি',
    dressEn: 'Dress Palette · Marigold, Emerald & Gold',
    swatches: ['#d98c2b', '#1b5e4a', '#e8c77b'],
    mapQuery: 'Baridhara, Dhaka, Bangladesh',
    icsStart: '20261210T123000Z',
    icsEnd: '20261210T163000Z',
  },
  {
    id: 'akd',
    titleBn: 'আকদ ও শুভ বিবাহ',
    titleEn: 'Nikah & Wedding Ceremony',
    dateBn: 'শুক্রবার · ১১ ডিসেম্বর ২০২৬',
    dateEn: 'Friday · 11 December 2026',
    timeBn: 'সন্ধ্যা ৭:০০ মিনিট',
    timeEn: '7:00 PM onwards',
    venueBn: 'নূর কনভেনশন গ্র্যান্ড হল, গুলশান ২, ঢাকা',
    venueEn: 'Noor Convention Grand Hall, Gulshan 2, Dhaka',
    dressBn: 'পোশাকের রঙ · আইভরি, মেরুন ও শ্যাম্পেইন',
    dressEn: 'Dress Palette · Ivory, Wine & Champagne',
    swatches: ['#f6ecda', '#741628', '#d9b25f'],
    mapQuery: 'Gulshan 2, Dhaka, Bangladesh',
    icsStart: '20261211T130000Z',
    icsEnd: '20261211T173000Z',
  },
  {
    id: 'walima',
    titleBn: 'বৌভাত ও নৈশভোজ',
    titleEn: 'Walima Reception',
    dateBn: 'শনিবার · ১২ ডিসেম্বর ২০২৬',
    dateEn: 'Saturday · 12 December 2026',
    timeBn: 'রাত ৭:৩০ মিনিট',
    timeEn: '7:30 PM onwards',
    venueBn: 'র্যাডিসন ব্লু ওয়াটার গার্ডেন, ঢাকা',
    venueEn: 'Radisson Blu Water Garden, Dhaka',
    dressBn: 'পোশাকের রঙ · পান্না সবুজ, মুক্তা ও সোনালি',
    dressEn: 'Dress Palette · Royal Emerald, Pearl & Gold',
    swatches: ['#0f3d33', '#faf3e4', '#cfa34e'],
    mapQuery: 'Radisson Blu Water Garden, Dhaka',
    icsStart: '20261212T133000Z',
    icsEnd: '20261212T173000Z',
  },
];

function downloadIcs(c: Ceremony, couple: string, bn: boolean) {
  const title = `${couple} — ${bn ? c.titleBn : c.titleEn}`;
  const loc = bn ? c.venueBn : c.venueEn;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dawat//Noor Mahal//EN',
    'BEGIN:VEVENT',
    `DTSTART:${c.icsStart}`,
    `DTEND:${c.icsEnd}`,
    `SUMMARY:${title}`,
    `LOCATION:${loc}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${c.id}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function monogramOf(a: string, b: string) {
  const c1 = firstGrapheme(a, 'M');
  const c2 = firstGrapheme(b, 'A');
  return `${c1} · ${c2}`;
}

export function NoorMahalInvitation({
  firstName = '',
  secondName = '',
  initialLocale = 'bn',
  silent = false,
}: Props) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed');
  const [musicOn, setMusicOn] = useState(false);
  const [scratched, setScratched] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestsCount, setGuestsCount] = useState('2');
  const [wish, setWish] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openVidRef = useRef<HTMLVideoElement>(null);
  const ambientVidRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fallbackTimer = useRef<number | null>(null);

  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);
  const nameA = firstName || t('মেহরিন', 'Mehrin');
  const nameB = secondName || t('আরিব', 'Arib');
  const coupleLine = `${nameA} ${t('ও', '&')} ${nameB}`;

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);
      audioRef.current?.pause();
    };
  }, []);

  function startMusic() {
    if (silent) return;
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.04;
    if (!el.getAttribute('src')) el.src = SONG_SRC;
    el.play()
      .then(() => {
        setMusicOn(true);
        // Smooth studio volume swell over 1.8s
        let v = 0.04;
        const swell = window.setInterval(() => {
          v = Math.min(0.28, v + 0.025);
          if (el) el.volume = v;
          if (v >= 0.28) window.clearInterval(swell);
        }, 160);
      })
      .catch(() => setMusicOn(false));
  }

  function toggleMusic() {
    const el = audioRef.current;
    if (!el) return;
    if (musicOn) {
      el.pause();
      setMusicOn(false);
    } else {
      el.volume = 0.28;
      if (!el.getAttribute('src')) el.src = SONG_SRC;
      el.play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    }
  }

  function finishOpening() {
    if (fallbackTimer.current) {
      window.clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }
    setPhase('open');
    const amb = ambientVidRef.current;
    if (amb) {
      amb.currentTime = 0;
      amb.play().catch(() => {});
    }
  }

  function openCinemaDoors(force = false) {
    if (!force && phase !== 'closed') return;
    startMusic();
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (quiet) {
      finishOpening();
      return;
    }
    setPhase('opening');
    const vid = openVidRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {
        finishOpening();
      });
    }
    // Pre-warm ambient loop silently so transition is seamless
    ambientVidRef.current?.load();
    if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);
    fallbackTimer.current = window.setTimeout(finishOpening, 5200);
  }

  function replayCinema() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPhase('closed');
    if (openVidRef.current) {
      openVidRef.current.pause();
      openVidRef.current.currentTime = 0;
    }
    window.setTimeout(() => {
      openCinemaDoors(true);
    }, 240);
  }

  const targetTs = Date.parse('2026-12-11T13:00:00Z');
  const left = countdown(targetTs, now ?? targetTs);

  return (
    <div className={s.root} lang={locale} data-phase={phase}>
      <audio ref={audioRef} loop preload="none" aria-hidden="true" />

      {/* Full-bleed real cinema video layers */}
      <div className={s.videoStage} aria-hidden="true">
        <video
          ref={ambientVidRef}
          className={`${s.videoLayer} ${phase === 'open' ? '' : s.videoHidden}`}
          src={AMBIENT_VIDEO}
          poster={OPEN_POSTER}
          muted
          loop
          playsInline
          preload="none"
        />
        <video
          ref={openVidRef}
          className={`${s.videoLayer} ${phase === 'open' ? s.videoHidden : ''}`}
          src={OPENING_VIDEO}
          poster={CLOSED_POSTER}
          muted
          playsInline
          preload="auto"
          onEnded={finishOpening}
        />
        <div className={s.videoVeil} />
      </div>

      {/* Floating Glass Header Controls */}
      <header className={s.topBar}>
        <button
          type="button"
          className={s.songPill}
          onClick={toggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? t('গান বন্ধ করুন', 'Mute music') : t('গান চালু করুন', 'Play music')}
        >
          {musicOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
          <span className={`${s.eqBars} ${musicOn ? s.eqPlaying : ''}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{t('নূর সাজনা · বাঁশি', 'Noor Sajna · Flute')}</span>
        </button>

        <div className={s.controlsPill}>
          {phase === 'open' && (
            <button
              type="button"
              className={s.iconBtn}
              onClick={replayCinema}
              aria-label={t('আবার ভিডিও দেখুন', 'Replay opening video')}
              title={t('আবার ভিডিও দেখুন', 'Replay opening video')}
            >
              <RotateCcw size={14} />
            </button>
          )}
          <div className={s.langToggle} role="group" aria-label={t('ভাষা', 'Language')}>
            <button type="button" aria-pressed={bn} onClick={() => setLocale('bn')}>
              বাং
            </button>
            <button type="button" aria-pressed={!bn} onClick={() => setLocale('en')}>
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Scene 0: Closed Carved Palace Gate & Royal Gold Monogram Seal */}
      {phase !== 'open' && (
        <section
          className={`${s.coverStage} ${phase === 'opening' ? s.coverFading : ''}`}
          aria-label={t('নূর মহল আমন্ত্রণ প্রচ্ছদ', 'Noor Mahal Invitation Cover')}
        >
          <div className={s.coverTop}>
            <span className={s.bismillah}>{t('বিসমিল্লাহির রাহমানির রাহিম', 'In the name of Allah, the Most Gracious')}</span>
            <span className={s.coverEyebrow}>{t('সিনেমা ভিডিও আমন্ত্রণ · নূর মহল', 'CINEMA EDITION · NOOR MAHAL')}</span>
          </div>

          <button
            type="button"
            className={s.sealBtn}
            onClick={() => openCinemaDoors()}
            aria-label={t('সিলমোহরে ট্যাপ করে প্রাসাদের দুয়ার খুলুন', 'Tap the gold seal to open the palace doors')}
          >
            <span className={s.sealMono}>{monogramOf(nameA, nameB)}</span>
            <span className={s.sealHint}>{t('ট্যাপ করুন', 'OPEN')}</span>
          </button>

          <div className={s.coverFoot}>
            <p className={s.coverCouple}>{coupleLine}</p>
            <button type="button" className={s.coverTapRibbon} onClick={() => openCinemaDoors()}>
              <Sparkles size={14} aria-hidden="true" />
              {t('দুয়ার খুলুন · ভিডিও ও গানসহ', 'Open the Doors · With Cinema & Music')}
            </button>
          </div>
        </section>
      )}

      {phase === 'opening' && (
        <div className={s.openingBanner} role="status">
          <Music2 size={14} aria-hidden="true" />
          <span>{t('নূর মহলের দুয়ার খুলছে...', 'Entering Noor Mahal...')}</span>
        </div>
      )}

      {/* Full Bespoke Editorial Couture Story once doors open */}
      {phase === 'open' && (
        <main className={s.storyFlow}>
          {/* Act I: Living Video Hero with Hairline Mughal Arch Crest */}
          <section className={s.heroAct}>
            <div className={s.archCrest}>
              <svg className={s.archSvg} viewBox="0 0 360 440" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M 16 432 L 16 146 C 16 74 96 48 180 14 C 264 48 344 74 344 146 L 344 432 Z"
                  fill="none"
                  stroke="rgba(232, 198, 126, 0.56)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 24 424 L 24 150 C 24 84 100 58 180 25 C 260 58 336 84 336 150 L 336 424 Z"
                  fill="none"
                  stroke="rgba(232, 198, 126, 0.28)"
                  strokeWidth="0.9"
                />
                <circle cx="180" cy="14" r="3.5" fill="#f8e5b4" />
              </svg>

              <p className={s.heroMeta}>{t('শুভ বিবাহ · সাদর আমন্ত্রণ', 'THE ROYAL UNION OF')}</p>
              <h1 className={s.heroNames} id="couple-names">
                <span>{nameA}</span>
                <i aria-hidden="true">&amp;</i>
                <span>{nameB}</span>
              </h1>
              <p className={s.heroDateLine}>
                {t('১১ – ১২ ডিসেম্বর ২০২৬', '11 – 12 DECEMBER 2026')}
              </p>
              <p className={s.heroVenueSub}>{t('গুলশান · ঢাকা, বাংলাদেশ', 'Gulshan · Dhaka, Bangladesh')}</p>
            </div>

            <div className={s.scrollFilament} aria-hidden="true">
              <span>{t('নিচে স্ক্রল করুন', 'SCROLL')}</span>
              <i />
            </div>
          </section>

          {/* Act II: Two Families Lineage */}
          <section className={s.chapter} id="welcome">
            <span className={s.chapterNum}>01 · {t('দুই পরিবারের মিলবন্ধন', 'TWO FAMILIES')}</span>
            <h2 className={s.chapterTitle}>
              {t('সপরিবারে আপনাদের ', 'With the blessings of ')}
              <em>{t('দোয়া ও ভালোবাসা', 'both families')}</em>
            </h2>
            <div className={s.gildedRule} aria-hidden="true">
              <span />✧<span />
            </div>

            <div className={s.familiesGrid}>
              <div className={s.familyCol}>
                <small>{t('কনে পক্ষ', 'Bride’s Family')}</small>
                <strong>{t('আলহাজ্ব শামসুল আলম ও মিসেস রেহানা আলম', 'Mr. Shamsul Alam & Mrs. Rehana Alam')}</strong>
                <span>{t('ধানমন্ডি, ঢাকা', 'Dhanmondi, Dhaka')}</span>
              </div>
              <div className={s.familyDivider} aria-hidden="true" />
              <div className={s.familyCol}>
                <small>{t('বর পক্ষ', 'Groom’s Family')}</small>
                <strong>{t('জনাব তানভীর আহমেদ ও মিসেস ফারহানা আহমেদ', 'Mr. Tanvir Ahmed & Mrs. Farhana Ahmed')}</strong>
                <span>{t('বনানী, ঢাকা', 'Banani, Dhaka')}</span>
              </div>
            </div>

            <p className={s.blessingQuote}>
              {t(
                '“দুটি মন, দুটি পরিবার আর সারাজীবনের এক সুন্দর পথচলা। এই আনন্দঘন সন্ধ্যায় আপনাদের উপস্থিতি ও দোয়াই আমাদের সবচেয়ে বড় উপহার।”',
                '“Two hearts, two families, and the beginning of forever. Your presence and blessings on this candlelit evening mean the world to us.”',
              )}
            </p>
          </section>

          {/* Act III: Interactive Foil Scratch Date + Chronograph Countdown */}
          <section className={s.chapter}>
            <span className={s.chapterNum}>02 · {t('দিনটি মনে রাখুন', 'SAVE THE DATE')}</span>
            <h2 className={s.chapterTitle}>
              {t('সোনালি পর্দা সরিয়ে ', 'Reveal the ')}
              <em>{t('শুভ দিন', 'celebration date')}</em>
            </h2>

            <div className={s.scratchCard}>
              <div className={s.scratchDiscWrap}>
                <div className={s.scratchReveal}>
                  <small>{t('শুক্রবার', 'FRIDAY')}</small>
                  <strong>{t('১১', '11')}</strong>
                  <span>{t('ডিসেম্বর ২০২৬', 'December 2026')}</span>
                </div>
                <button
                  type="button"
                  className={`${s.foilOverlay} ${scratched ? s.foilCleared : ''}`}
                  onClick={() => setScratched(true)}
                  aria-label={t('তারিখ দেখতে ট্যাপ করুন', 'Tap to scratch and reveal date')}
                >
                  <Sparkles size={20} aria-hidden="true" />
                  <strong>{t('ট্যাপ করে দেখুন', 'Tap to Reveal')}</strong>
                  <small>{t('সোনালি ফয়েল', '24k Gold Foil')}</small>
                </button>
              </div>
            </div>

            <div className={s.clockGrid} role="timer" aria-live="off">
              {[
                [left.days, t('দিন', 'Days')],
                [left.hours, t('ঘণ্টা', 'Hours')],
                [left.minutes, t('মিনিট', 'Mins')],
                [left.seconds, t('সেকেন্ড', 'Secs')],
              ].map(([val, lbl]) => (
                <div key={String(lbl)} className={s.clockCell}>
                  <strong>{now === null ? '–' : number(Number(val), locale, 2)}</strong>
                  <span>{lbl}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Act IV: Curated Ceremony Programme + Dress Code Swatches */}
          <section className={s.chapter} id="events">
            <span className={s.chapterNum}>03 · {t('আয়োজনের ধাপ', 'THE CELEBRATIONS')}</span>
            <h2 className={s.chapterTitle}>
              {t('প্রতিটি সন্ধ্যার ', 'Evening by ')}
              <em>{t('সময়সূচি', 'evening')}</em>
            </h2>

            <div className={s.timeline}>
              {CEREMONIES.map((ev) => (
                <article key={ev.id} className={s.eventCard}>
                  <span className={s.eventDot} aria-hidden="true" />
                  <div className={s.eventTop}>
                    <span className={s.eventDateChip}>{bn ? ev.dateBn : ev.dateEn}</span>
                    <span className={s.eventTime}>
                      <Clock size={12} aria-hidden="true" /> {bn ? ev.timeBn : ev.timeEn}
                    </span>
                  </div>
                  <h3>{bn ? ev.titleBn : ev.titleEn}</h3>
                  <p className={s.eventVenue}>{bn ? ev.venueBn : ev.venueEn}</p>

                  <div className={s.dressRow}>
                    <span>{bn ? ev.dressBn : ev.dressEn}</span>
                    <span className={s.swatches} aria-hidden="true">
                      {ev.swatches.map((hex) => (
                        <i key={hex} style={{ background: hex }} />
                      ))}
                    </span>
                  </div>

                  <div className={s.eventBtns}>
                    <a
                      className={s.goldPill}
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin size={13} aria-hidden="true" />
                      {t('গুগল ম্যাপ', 'Google Maps')}
                    </a>
                    <button
                      type="button"
                      className={s.ghostPill}
                      onClick={() => downloadIcs(ev, coupleLine, bn)}
                    >
                      <CalendarPlus size={13} aria-hidden="true" />
                      {t('ক্যালেন্ডারে রাখুন', 'Add to Calendar')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Act V: Curated Couple Lookbook */}
          <section className={s.chapter} id="moments">
            <span className={s.chapterNum}>04 · {t('আমাদের গল্প', 'MOMENTS')}</span>
            <h2 className={s.chapterTitle}>
              {t('একসাথে ', 'Frames of ')}
              <em>{t('কিছু মুহূর্ত', 'togetherness')}</em>
            </h2>
            <div className={s.galleryStrip}>
              <div className={s.galleryFrame}>
                <img src="/artwork/garden-couple-v2-640.webp" alt={coupleLine} loading="lazy" decoding="async" />
              </div>
              <div className={s.galleryFrame}>
                <img src="/artwork/noor-mahal-open-640.webp" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          </section>

          {/* Act V-B: Interactive RSVP & Private Wishes */}
          <section className={s.chapter} id="rsvp">
            <span className={s.chapterNum}>05 · {t('উপস্থিতি ও শুভেচ্ছা', 'RSVP & WISHES')}</span>
            <h2 className={s.chapterTitle}>
              {t('আপনি কি ', 'Will you be ')}
              <em>{t('আসছেন?', 'joining us?')}</em>
            </h2>

            <div className={s.rsvpBox}>
              {submitted ? (
                <div className={s.receipt}>
                  <span className={s.receiptSeal}>
                    <Check size={28} strokeWidth={2.5} />
                  </span>
                  <h3>{t('আপনার উত্তর পৌঁছে গেছে', 'Your reply is recorded')}</h3>
                  <p>
                    {guestName || t('প্রিয় অতিথি', 'Dear Guest')} ·{' '}
                    {attending === 'yes'
                      ? t(`সপরিবারে আসছেন (${guestsCount} জন)`, `Joyfully attending (${guestsCount} guests)`)
                      : t('শুভকামনা পাঠিয়েছেন', 'Sending warm wishes')}
                  </p>
                  <button type="button" className={s.ghostPill} onClick={() => setSubmitted(false)}>
                    {t('উত্তর বদলান', 'Edit response')}
                  </button>
                </div>
              ) : (
                <>
                  <label className={s.field}>
                    <span>{t('আপনার বা পরিবারের নাম', 'Your name or family name')}</span>
                    <input
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t('যেমন: রহমান পরিবার', 'e.g. Rahman Family')}
                    />
                  </label>

                  <div className={s.choiceRow}>
                    <button
                      type="button"
                      className={`${s.choiceBtn} ${attending === 'yes' ? s.choiceActive : ''}`}
                      onClick={() => setAttending('yes')}
                    >
                      <Heart size={13} style={{ display: 'inline', marginRight: 5 }} />
                      {t('আনন্দের সাথে আসব', 'Joyfully coming')}
                    </button>
                    <button
                      type="button"
                      className={`${s.choiceBtn} ${attending === 'no' ? s.choiceActive : ''}`}
                      onClick={() => setAttending('no')}
                    >
                      {t('দোয়া রইল, আসতে পারব না', 'Unable to attend')}
                    </button>
                  </div>

                  {attending === 'yes' && (
                    <label className={s.field}>
                      <span>{t('মোট অতিথি সংখ্যা', 'Number of guests')}</span>
                      <select value={guestsCount} onChange={(e) => setGuestsCount(e.target.value)}>
                        {['1', '2', '3', '4', '5', '6'].map((n) => (
                          <option key={n} value={n}>
                            {bn ? `${number(Number(n), 'bn')} জন` : `${n} ${n === '1' ? 'guest' : 'guests'}`}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  <label className={s.field}>
                    <span>{t('দম্পতির জন্য শুভেচ্ছা বার্তা (ঐচ্ছিক)', 'A warm wish for the couple (optional)')}</span>
                    <textarea
                      rows={3}
                      value={wish}
                      onChange={(e) => setWish(e.target.value)}
                      placeholder={t('আপনাদের নতুন জীবন আনন্দময় হোক...', 'Wishing you a lifetime of joy...')}
                    />
                  </label>

                  <button type="button" className={s.submitBtn} onClick={() => setSubmitted(true)}>
                    {t('উত্তর পাঠান', 'Confirm RSVP')}
                  </button>
                </>
              )}
            </div>
          </section>

          {/* Act VI: Moonlight Farewell Crest */}
          <footer className={s.farewell}>
            <span className={s.chapterNum}>{t('অপেক্ষায় রইলাম', 'WITH LOVE & GRATITUDE')}</span>
            <p className={s.farewellNames}>{coupleLine}</p>
            <div className={s.gildedRule} aria-hidden="true">
              <span />✧<span />
            </div>
            <button type="button" className={s.replayCinemaBtn} onClick={replayCinema}>
              <RotateCcw size={14} aria-hidden="true" />
              {t('আবার সিনেমা শুরু থেকে দেখুন', 'Replay Cinema Opening')}
            </button>
            <p className={s.musicCredit}>
              {t('মূল আবহসংগীত: “নূর সাজনা” · Dawat Studio', 'Original Score: “Noor Sajna” · Dawat Studio')}
            </p>
          </footer>
        </main>
      )}
    </div>
  );
}
