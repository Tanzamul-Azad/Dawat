'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { Clock, Heart, MapPin } from 'lucide-react';
import type { Invitation } from '@/features/workspace/model';
import {
  countdown,
  eventInstant,
  eventText,
  formatDate,
  formatTime,
  mapUrl,
  number,
  type Locale,
} from '@/features/invitation/content';
import { DrapeFrame } from '../scene-covers';
import { ScratchDate } from '../scratch-reveal';
import { GardenDiorama } from './ornaments';
import g from './sage-page.module.css';

type Event = Invitation['events'][number];
type Photo = NonNullable<Invitation['photos']>[number];

function Divider() {
  return (
    <span className={g.divider} aria-hidden="true">
      <i />
      <Heart size={11} fill="currentColor" />
      <i />
    </span>
  );
}

function Clockface({ target, locale }: { target: number; locale: Locale }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    let timer = document.visibilityState === 'hidden' ? 0 : window.setInterval(tick, 1000);
    const onVis = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
      if (document.visibilityState !== 'hidden') {
        tick();
        timer = window.setInterval(tick, 1000);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  const left = countdown(target, now ?? target);
  const bn = locale === 'bn';
  const parts: [number, string][] = [
    [left.days, bn ? 'দিন' : 'Days'],
    [left.hours, bn ? 'ঘণ্টা' : 'Hours'],
    [left.minutes, bn ? 'মিনিট' : 'Minutes'],
    [left.seconds, bn ? 'সেকেন্ড' : 'Seconds'],
  ];
  return (
    <div className={g.clock} role="timer" aria-live="off">
      {parts.map(([value, label]) => (
        <div key={label}>
          <strong>{now === null ? '–' : number(value, locale, 2)}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Sage Curtain: a single quiet page, everything centred on ivory paper.
 * Hero behind tied-back curtains with a garden below, then the message, the scratch heart,
 * photographs, the countdown, the programme, the venue and the reply.
 */
export function SagePage({
  names,
  hosts,
  message,
  messageLang,
  events,
  invitation,
  photos,
  locale,
  greeting,
  children,
}: {
  names: [string, string];
  hosts: string;
  message: string;
  messageLang: Locale;
  events: Event[];
  invitation: Invitation;
  photos: Photo[];
  locale: Locale;
  greeting?: string;
  children?: ReactNode;
}) {
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);
  const primary = events.find((event) => event.id === 'reception') ?? events[0];
  const first = events
    .map((event) => eventInstant(event))
    .filter((value): value is number => value !== null)[0];
  const venues = events.filter((event, index, list) => {
    const tVenue = eventText(event, locale).venue;
    if (!tVenue) return false;
    return list.findIndex((item) => eventText(item, locale).venue === tVenue) === index;
  });
  return (
    <div className={g.page}>
      <section className={g.hero} data-reveal>
        <DrapeFrame />
        <div className={g.heroText}>
          <Heart className={g.heartIcon} size={18} fill="currentColor" aria-hidden="true" />
          <p className={g.caps}>{t('আমাদের বিয়ে', "We're getting married")}</p>
          <Divider />
          <h1 id="couple-names" tabIndex={-1} className={g.names}>
            <span>{names[0]}</span>
            <i aria-hidden="true">&amp;</i>
            <span>{names[1]}</span>
          </h1>
          <p className={g.small}>{hosts}</p>
          {greeting && <p className={g.greeting}>{greeting}</p>}
        </div>
        <GardenDiorama className={g.garden} />
      </section>

      <section id="welcome" className={g.block} data-reveal tabIndex={-1}>
        <p className={g.message} lang={messageLang}>
          {message}
        </p>
        <Divider />
      </section>

      <div className={g.scratch}>
        <ScratchDate event={primary} invitation={invitation} locale={locale} variant="sage" />
      </div>

      {photos.length > 0 && (
        <section
          id="moments"
          className={g.photos}
          data-reveal
          tabIndex={-1}
          aria-label={t('আমাদের ছবি', 'Our photographs')}
        >
          {photos.map((photo) => (
            <img
              key={photo.id}
              src={photo.src}
              srcSet={photo.responsiveSrcSet}
              sizes="(max-width: 480px) 86vw, 420px"
              alt={bn ? photo.altBn || photo.alt : photo.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: photo.position ?? 'center' }}
            />
          ))}
        </section>
      )}

      {first !== undefined && (
        <section className={g.block} data-reveal>
          <h2 className={g.script}>{t('চিরদিনের অপেক্ষায়', 'Counting Down to Forever')}</h2>
          <Clockface target={first} locale={locale} />
        </section>
      )}

      <section id="events" className={g.block} data-reveal tabIndex={-1}>
        <span className={g.icon} aria-hidden="true">
          <Clock size={18} />
        </span>
        <h2 className={g.script}>{t('অনুষ্ঠানসূচি', 'Program Timeline')}</h2>
        <ol className={g.timeline}>
          {events.map((event) => {
            const text = eventText(event, locale);
            return (
              <li key={event.id}>
                <strong>{text.title}</strong>
                <span>
                  {formatDate(event.date, locale)} · {formatTime(event, locale)}
                </span>
                <small>{text.venue}</small>
              </li>
            );
          })}
        </ol>
      </section>

      {venues.length > 0 && (
        <section className={g.block} data-reveal>
          <span className={g.icon} aria-hidden="true">
            <MapPin size={18} />
          </span>
          <h2 className={g.script}>{t('স্থান', 'Venue')}</h2>
          {venues.map((item) => {
            const v = eventText(item, locale);
            return (
              <div key={item.id} style={{ marginTop: venues.length > 1 ? 18 : 0 }}>
                {venues.length > 1 && <strong style={{ display: 'block', marginBottom: 4 }}>{v.title}</strong>}
                <p className={g.venue}>{v.venue}</p>
                {v.address && <p className={g.small}>{v.address}</p>}
                <iframe
                  className={g.map}
                  title={t(`${v.venue} এর ম্যাপ`, `Map for ${v.venue}`)}
                  src={mapUrl(item, true)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a className={g.pill} href={mapUrl(item)} target="_blank" rel="noopener noreferrer">
                  {t('গুগল ম্যাপে দেখুন', 'View on Google Maps')}
                </a>
              </div>
            );
          })}
        </section>
      )}

      <div className={g.reply}>{children}</div>

      <footer className={g.footer}>
        <Divider />
        <p className={g.script}>
          {names[0]} &amp; {names[1]}
        </p>
        <p className={g.small}>{t('ভালোবাসা নিয়ে অপেক্ষায়', 'With love, we wait for you')}</p>
      </footer>
    </div>
  );
}
