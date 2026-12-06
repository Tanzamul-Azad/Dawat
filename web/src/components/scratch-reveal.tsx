'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CalendarDays, Sparkles } from 'lucide-react';
import { download, type Invitation } from '@/features/workspace/model';
import { calendarContent, eventText, formatTime, type Locale } from '@/features/invitation/content';
import s from './jamdani.module.css';
import x from './scratch-reveal.module.css';

/** Share of the foil (over the whole square, corners included) that must be rubbed away. */
const ENOUGH = 0.42;

/**
 * The date hides under a foil heart. Guests rub it away with a finger; anyone can also just press
 * the button. Once shown it stays shown, including across a language switch.
 */
export function ScratchDate({
  event,
  invitation,
  locale,
  variant = 'scene',
}: {
  event: Invitation['events'][number];
  invitation: Invitation;
  locale: Locale;
  /** scene: chapter label and a Bangla-first heading. sage: the Sage Curtain page's own wording and pill button. */
  variant?: 'scene' | 'sage';
}) {
  const sage = variant === 'sage';
  const [revealed, setRevealed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const rubbing = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);

  // Paint the foil whenever the canvas appears or the language changes its label.
  useEffect(() => {
    const element = canvas.current;
    if (!element || revealed) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = element.getBoundingClientRect();
    if (!width || !height) return;
    element.width = Math.round(width * ratio);
    element.height = Math.round(height * ratio);
    const ctx = element.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const style = getComputedStyle(element);
    const light = style.getPropertyValue('--foil-light').trim() || '#f3dc9a';
    const dark = style.getPropertyValue('--foil-dark').trim() || '#a87b2c';
    const sheen = ctx.createLinearGradient(0, 0, width, height);
    [light, dark, light, dark, light].forEach((colour, index) => sheen.addColorStop(index / 4, colour));
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);
    // glitter, spread evenly so server and browser agree on nothing random that matters
    for (let i = 0; i < 520; i++) {
      const gx = (i * 73.13) % width;
      const gy = (i * 41.77 + (i % 7) * 13) % height;
      ctx.fillStyle = i % 3 ? '#ffffff59' : '#00000026';
      ctx.fillRect(gx, gy, 1.4, 1.4);
    }
    ctx.fillStyle = style.getPropertyValue('--foil-ink').trim() || '#5a3d0c';
    ctx.textAlign = 'center';
    ctx.font = `600 ${bn ? 17 : 13}px ${bn ? 'Hind Siliguri, sans-serif' : 'Instrument Sans, sans-serif'}`;
    ctx.fillText(bn ? 'আঙুলে ঘষে দেখুন' : 'SCRATCH TO REVEAL', width / 2, height * 0.42);
    ctx.font = `400 22px Georgia, serif`;
    ctx.fillText('✦', width / 2, height * 0.58);
  }, [revealed, bn]);

  function rubTo(clientX: number, clientY: number) {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx) return;
    const box = element.getBoundingClientRect();
    const point = { x: clientX - box.left, y: clientY - box.top };
    const from = rubbing.current ?? point;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 38;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(point.x + 0.01, point.y);
    ctx.stroke();
    ctx.restore();
    rubbing.current = point;
    if (++moves.current % 6 === 0) measure();
  }

  function measure() {
    const element = canvas.current;
    const ctx = element?.getContext('2d', { willReadFrequently: true });
    if (!element || !ctx) return;
    const { data } = ctx.getImageData(0, 0, element.width, element.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if (data[i] < 128) clear++;
    }
    if (total && clear / total >= ENOUGH) setRevealed(true);
  }

  const date = new Date(`${event.date}T12:00:00+06:00`);
  if (!Number.isFinite(date.getTime())) return null;
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(bn ? 'bn-BD' : 'en-GB', { ...options, timeZone: 'Asia/Dhaka' }).format(date);

  return (
    <section
      className={`${s.dateKeepsake} ${x.section}`}
      data-variant={variant}
      aria-labelledby="keepsake-title"
      data-reveal
    >
      {!sage && (
        <span className={s.chapterNumber} aria-hidden="true">
          02 / {t('আমাদের দিন', 'SAVE OUR DATE')}
        </span>
      )}
      <h2 id="keepsake-title" className={x.title}>
        {sage
          ? revealed
            ? t('আমাদের চিরদিনের শুরু', 'Our Forever Begins')
            : t('ঘষে দেখুন', 'Scratch to Reveal')
          : revealed
            ? t('দিনটি মনে রাখবেন', 'Save the date')
            : t('তারিখটা লুকানো আছে', 'Scratch to reveal')}
      </h2>
      <div className={x.heart} data-revealed={revealed}>
        <div className={x.under} id="keepsake-date" aria-hidden={!revealed}>
          <span>{format({ weekday: 'long' })}</span>
          <strong>{format({ day: 'numeric' })}</strong>
          <span>{format({ month: 'long', year: 'numeric' })}</span>
          <small>{formatTime(event, locale)}</small>
        </div>
        {!revealed && (
          <canvas
            ref={canvas}
            className={x.foil}
            aria-hidden="true"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              rubbing.current = null;
              rubTo(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (e.buttons || e.pointerType === 'touch') rubTo(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              rubbing.current = null;
              measure();
            }}
          />
        )}
        {revealed && (
          <span className={x.burst} aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => (
              <i
                key={index}
                style={{ '--a': `${index * (360 / 14)}deg`, '--d': `${index % 3}` } as CSSProperties}
              />
            ))}
          </span>
        )}
      </div>
      <p className={s.dateCaption} aria-live="polite">
        {revealed
          ? eventText(event, locale).title
          : t('হৃদয়টা আঙুলে ঘষুন', 'Rub the heart with your finger')}
      </p>
      {sage && !revealed && (
        <button className={x.textLink} aria-controls="keepsake-date" onClick={() => setRevealed(true)}>
          {t('ঘষা ছাড়াই তারিখ দেখুন', 'Show the date')}
        </button>
      )}
      {revealed || sage ? (
        <button
          className={x.action}
          onClick={() =>
            download(
              `${event.id}.ics`,
              calendarContent(event, invitation, locale),
              'text/calendar;charset=utf-8',
            )
          }
        >
          <CalendarDays size={16} aria-hidden="true" />
          {sage ? t('তারিখ সেভ করুন', 'SAVE THE DATE') : t('ক্যালেন্ডারে রাখুন', 'Save the date')}
        </button>
      ) : (
        <button className={x.action} aria-controls="keepsake-date" onClick={() => setRevealed(true)}>
          <Sparkles size={16} aria-hidden="true" />
          {t('ঘষা ছাড়াই তারিখ দেখুন', 'Show the date')}
        </button>
      )}
    </section>
  );
}
