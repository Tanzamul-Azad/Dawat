'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Invitation } from '@/features/workspace/model';
import { eventText, formatTime, type Locale } from '@/features/invitation/content';
import { LotusMark } from '../brand-mark';
import { PetalRainLayer } from '../invitation-motion-art';
import { DovesWithGarland, StoneColumn, ClimbingVine, StoneFountain, VineFrame } from './ornaments';
import r from './rose-story.module.css';

type Event = Invitation['events'][number];

/** "Sat | 12th | December" (or the Bangla equivalent). */
function dayLine(event: Event, locale: Locale) {
  const date = new Date(`${event.date}T12:00:00+06:00`);
  if (!Number.isFinite(date.getTime())) return '';
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-GB', {
      ...options,
      timeZone: 'Asia/Dhaka',
    }).format(date);
  if (locale === 'bn')
    return `${part({ weekday: 'long' })} | ${part({ day: 'numeric' })} | ${part({ month: 'long' })}`;
  const day = Number(part({ day: 'numeric' }));
  const suffix =
    day % 10 === 1 && day !== 11
      ? 'st'
      : day % 10 === 2 && day !== 12
        ? 'nd'
        : day % 10 === 3 && day !== 13
          ? 'rd'
          : 'th';
  return `${part({ weekday: 'short' })} | ${day}${suffix} | ${part({ month: 'long' })}`;
}

/**
 * Rose Gate: after the ribbon and doors, the invitation plays as a sequence of full-screen scenes
 * on one sheet of cream stationery. Scrolling moves from scene to scene:
 *   1. two columns, doves bring a garland, Bismillah
 *   2. the frame closes in on the left column, the couple's message
 *   3. the families' invitation
 *   4+. one scene per celebration: names, day, time, venue, beside a fountain
 */
export function RoseStory({
  names,
  hosts,
  message,
  messageLang,
  events,
  locale,
  greeting,
  children,
}: {
  names: [string, string];
  hosts: string;
  message: string;
  messageLang: Locale;
  events: Event[];
  locale: Locale;
  greeting?: string;
  children?: ReactNode;
}) {
  const story = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(0);
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);
  const count = 3 + events.length;

  useEffect(() => {
    const element = story.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const progress = travel > 0 ? Math.min(0.9999, Math.max(0, -box.top / travel)) : 0;
      setScene(Math.floor(progress * count));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  function next() {
    const element = story.current;
    if (!element) return;
    const travel = element.offsetHeight - window.innerHeight;
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((scene + 1) / count) * travel + 4, behavior: 'smooth' });
  }

  const on = (index: number) => (scene === index ? 'true' : 'false');

  return (
    <>
      <section
        ref={story}
        className={`${r.story} ${r.sans}`}
        style={{ '--count': count } as CSSProperties}
        aria-label={t('আমন্ত্রণপত্র', 'The invitation')}
      >
        <div className={r.stage} data-scene={Math.min(scene, 3)}>
          <div className={r.paper} />
          <VineFrame className={r.frame} />
          <img className={r.cornerTL} src="/artwork/reference-rose-640.webp" alt="" aria-hidden="true" />
          <img className={r.cornerTR} src="/artwork/reference-rose-640.webp" alt="" aria-hidden="true" />

          <div className={r.colL} aria-hidden="true">
            <StoneColumn />
            <ClimbingVine className={r.colVine} />
            <img className={r.colRoses} src="/artwork/reference-rose-640.webp" alt="" />
          </div>
          <div className={r.colR} aria-hidden="true">
            <StoneColumn />
            <ClimbingVine className={r.colVine} flip />
            <img className={r.colRoses} src="/artwork/reference-rose-640.webp" alt="" />
          </div>

          <div className={r.fountain} aria-hidden="true">
            <StoneFountain />
            <img className={r.fountainRoses} src="/artwork/reference-rose-640.webp" alt="" />
          </div>

          <DovesWithGarland className={r.doves} />
          <div className={r.petals}>
            <PetalRainLayer id="rose" />
          </div>

          <div className={r.text} data-on={on(0)}>
            <p className={`${r.bismillah} ${r.arabic}`} lang="ar" dir="rtl">
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            <p className={r.body}>
              {t('পরম করুণাময়, অসীম দয়ালু', 'In the name of Allah,')}
              <br />
              {t('আল্লাহর নামে।', 'The Most Gracious and The Most Merciful.')}
            </p>
          </div>
          <div className={r.brand} data-on={on(0)} aria-hidden="true">
            <LotusMark size={26} />
            <span>DAWAT</span>
            <small>INVITES</small>
          </div>

          <div className={`${r.text} ${r.beside}`} data-on={on(1)}>
            <p className={r.body} lang={messageLang}>
              {message}
            </p>
            {greeting && <p className={r.greeting}>{greeting}</p>}
          </div>

          <div className={`${r.text} ${r.beside}`} data-on={on(2)}>
            <p className={r.body}>
              {bn
                ? `${hosts} আপনাকে ${events.map((event) => eventText(event, locale).title).join(' ও ')} অনুষ্ঠানে সাদর আমন্ত্রণ জানাচ্ছেন।`
                : `${hosts}, we invite you to join us for ${events
                    .map((event) => eventText(event, locale).title)
                    .join(' and ')} of ${names[0]} & ${names[1]}.`}
            </p>
          </div>

          {events.map((event, index) => {
            const text = eventText(event, locale);
            const Heading = index === 0 ? 'h1' : 'h2';
            return (
              <div key={event.id} className={`${r.text} ${r.details}`} data-on={on(3 + index)}>
                <Heading
                  id={index === 0 ? 'couple-names' : undefined}
                  tabIndex={index === 0 ? -1 : undefined}
                  className={r.names}
                >
                  {names[0]} &amp; {names[1]}
                </Heading>
                {events.length > 1 && <p className={r.eventTitle}>{text.title}</p>}
                <p className={r.body}>{dayLine(event, locale)}</p>
                <p className={r.label}>{t('সময়:', 'Time:')}</p>
                <p className={r.body}>{formatTime(event, locale).toUpperCase()}</p>
                <p className={r.label}>{t('স্থান:', 'Venue:')}</p>
                <p className={r.body}>
                  {text.venue}
                  {text.address && (
                    <>
                      <br />
                      {text.address}
                    </>
                  )}
                </p>
                <p className={r.signoff}>{t('আপনার অপেক্ষায় রইলাম!', 'We look forward to seeing you!')}</p>
              </div>
            );
          })}

          <button
            className={r.next}
            data-hidden={scene >= count - 1}
            onClick={next}
            aria-label={t('পরের পাতা', 'Next page')}
          >
            <ChevronDown size={22} aria-hidden="true" />
          </button>
          <span className={r.dots} aria-hidden="true">
            {Array.from({ length: count }, (_, index) => (
              <i key={index} data-on={index === scene} />
            ))}
          </span>
        </div>
      </section>
      <div className={`${r.after} ${r.sans}`}>
        <VineFrame className={r.afterFrame} />
        {children}
      </div>
    </>
  );
}
