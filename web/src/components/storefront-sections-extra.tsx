'use client';
import { Check, CheckCheck, Globe2, RefreshCw, Send, Smartphone } from 'lucide-react';
import { prices } from '@/features/production/catalog';
import { taka } from '@/features/production/money';
import { useProductLocale } from './production/product-locale';
import ex from './storefront-sections-extra.module.css';

/** Enveloh-inspired WhatsApp delivery & family reaction showcase, tailored for Bangladeshi families. */
export function WhatsAppShowcase() {
  const { locale } = useProductLocale();
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);

  const pillars = [
    {
      icon: <Send size={18} aria-hidden="true" />,
      title: t('একবার পাঠান', 'Sent once'),
      body: t(
        'WhatsApp, Messenger বা যেকোনো অ্যাপে পাঠান — প্রিভিউতেই আপনাদের নাম আর নকশা ভেসে ওঠে।',
        'Share on WhatsApp, Messenger or anywhere, with your names and design on the link preview.',
      ),
    },
    {
      icon: <Smartphone size={18} aria-hidden="true" />,
      title: t('কোনো অ্যাপ লাগে না', 'Opens on any phone'),
      body: t(
        'iPhone বা Android — যেকোনো ব্রাউজারেই সাথে সাথে খোলে, কোনো অ্যাপ বা লগইন ছাড়াই।',
        'Opens smoothly in any browser on iPhone, Android or desktop — no app or sign-in needed.',
      ),
    },
    {
      icon: <Globe2 size={18} aria-hidden="true" />,
      title: t('দেশের বাইরেও এক মুহূর্তে', 'Reaches family abroad'),
      body: t(
        'ঢাকা, চট্টগ্রাম, লন্ডন, টরন্টো বা দুবাই — সবার কাছে পৌঁছাবে একই সাথে, একই যত্নে।',
        'Dhaka, London, New York, Toronto or Dubai — reaches everyone abroad the moment you press Send.',
      ),
    },
    {
      icon: <RefreshCw size={18} aria-hidden="true" />,
      title: t('সময় বদলালে লিংক একই থাকে', 'Edit anytime, same link'),
      body: t(
        'আয়োজনের সময় বা ভেন্যু বদলাতে হলে ড্যাশবোর্ডে বদলে দিন — আগের লিংকেই নতুন তথ্য দেখা যাবে।',
        'Need to update a venue or time? Edit it once and the exact same link updates for every guest.',
      ),
    },
  ];

  return (
    <section className={ex.waSection} aria-labelledby="wa-title">
      <div className={ex.waGrid}>
        <div className={ex.waCopy}>
          <span className={ex.eyebrow}>{t('এক লিংকে সবার কাছে', 'ONE LINK · EVERY CORNER')}</span>
          <h2 id="wa-title">
            {t('অতিথির ফোনে যেভাবে পৌঁছাবে আপনার দাওয়াত।', 'How your invitation lands on every phone.')}
          </h2>
          <p className={ex.waLead}>
            {t(
              'আপনার নিজের WhatsApp থেকে পাঠান — প্রতিটি পরিবারের নামে আলাদা লিংক, অথবা সবার জন্য একটি লিংক।',
              'Send directly from your own WhatsApp — either a personal named link per household, or one link for everyone.',
            )}
          </p>
          <ul className={ex.pillars}>
            {pillars.map((item) => (
              <li key={item.title}>
                <span className={ex.pillarIcon}>{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={ex.chatPhone} aria-label={t('WhatsApp-এ আমন্ত্রণ পৌঁছানোর উদাহরণ', 'Example WhatsApp family group')}>
          <div className={ex.chatHeader}>
            <span className={ex.chatAvatar} aria-hidden="true">
              প
            </span>
            <div>
              <strong>{t('পরিবার ❤️', 'Family ❤️')}</strong>
              <small>{t('আপনি এবং আরও ৪২ জন', 'You and 42 others')}</small>
            </div>
          </div>
          <div className={ex.chatBody}>
            <div className={ex.msgOut}>
              <div className={ex.linkCard}>
                <img src="/artwork/noor-mahal-closed-640.webp" alt="" loading="lazy" decoding="async" />
                <div>
                  <strong>{t('শুভ বিবাহ · মেহরিন ও আরিব', 'Wedding Invitation · Mehrin & Arib')}</strong>
                  <small>dawatcard.com/i/mehrin-arib</small>
                </div>
              </div>
              <p>{t('আমাদের আনন্দঘন দিনে আপনাদের সপরিবারে আমন্ত্রণ রইল 🌸', "We'd love to celebrate with you 🌸")}</p>
              <span className={ex.msgMeta}>
                8:42 pm <CheckCheck size={13} aria-hidden="true" />
              </span>
            </div>
            <div className={ex.msgIn}>
              <b className={ex.senderA}>{t('খালা', 'Khala')}</b>
              <p>{t('মাশাআল্লাহ, এত সুন্দর ডিজিটাল কার্ড আগে কখনো দেখিনি 😍', "That's the most beautiful invitation ever 😍")}</p>
              <span className={ex.msgMeta}>8:43 pm</span>
            </div>
            <div className={ex.msgIn}>
              <b className={ex.senderB}>{t('আপু · লন্ডন', 'Apu · London')}</b>
              <p>{t('প্রাসাদের দরজা খোলার দৃশ্যটা অসাধারণ হয়েছে! 🥹', 'The palace doors opening!! I am in love 🥹')}</p>
              <span className={ex.msgMeta}>8:44 pm</span>
            </div>
            <div className={ex.msgIn}>
              <b className={ex.senderC}>{t('মামা', 'Mama')}</b>
              <p>{t('ম্যাপ আর সময় সব পেয়ে গেছি, অবশ্যই আসছি ❤️', 'Got the map and timing, coming for sure ❤️')}</p>
              <span className={ex.msgMeta}>8:46 pm</span>
            </div>
          </div>
          <div className={ex.cityStrip} aria-hidden="true">
            {(bn
              ? ['ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'লন্ডন', 'টরন্টো', 'দুবাই', 'নিউ ইয়র্ক', 'সিডনি']
              : ['Dhaka', 'Chattogram', 'Sylhet', 'London', 'Toronto', 'Dubai', 'New York', 'Sydney']
            ).map((city) => (
              <span key={city}>{city}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Transparent comparison table: Printed cards vs PDF/Image vs Dawat. */
export function ComparisonMatrix() {
  const { locale } = useProductLocale();
  const bn = locale === 'bn';
  const t = (b: string, e: string) => (bn ? b : e);

  const rows: [string, string, string, string][] = [
    [
      t('খরচ', 'Cost'),
      t('প্রতিটি কার্ডে ছাপা ও ডেলিভারি খরচ', 'Printing & delivery per card'),
      t('ডিজাইনার ফি, প্রতিটি বদলে আবার খরচ', 'Designer fee, extra for edits'),
      t(
        `${taka(prices.normal, 'bn')}–${taka(prices.premium, 'bn')} একবার পেমেন্ট, কোনো সাবস্ক্রিপশন নেই`,
        `${taka(prices.normal, 'en')}–${taka(prices.premium, 'en')} once, no subscription`,
      ),
    ],
    [
      t('খোলার অভিজ্ঞতা ও সংগীত', 'Opening motion & music'),
      '—',
      '—',
      t('দুয়ার/খাম খোলার অ্যানিমেশন, স্ক্র্যাচ তারিখ ও সংগীত', 'Signature opening animation, scratch date & music'),
    ],
    [
      t('উত্তর ও শুভেচ্ছা (RSVP)', 'Replies & wishes'),
      t('ফোনে বা মেসেজে ছড়ানো-ছিটানো', 'Scattered across phone calls'),
      t('চ্যাট বা আলাদা ফর্মে হারিয়ে যায়', 'Lost across chats and sheets'),
      t('সব অতিথির উত্তর ও গোপন শুভেচ্ছা এক ড্যাশবোর্ডে', 'All replies & private wishes in one dashboard'),
    ],
    [
      t('ভেন্যুর দিকনির্দেশনা', 'Directions'),
      t('শুধু ছাপানো ঠিকানা', 'Plain printed address'),
      t('শুধু ছবিতে লেখা ঠিকানা', 'Static address on image'),
      t('প্রতিটি অনুষ্ঠানের Google Maps ও ক্যালেন্ডার বাটন', 'Google Maps & calendar button for every event'),
    ],
    [
      t('পাঠানোর পর তথ্য বদলানো', 'Changes after sending'),
      t('আবার ছাপাতে হয়', 'Must reprint'),
      t('নতুন ফাইল আবার সবাইকে পাঠাতে হয়', 'Must resend a new file'),
      t('এডিট করলেই আগের লিংকে সাথে সাথে আপডেট হয়', 'Edit anytime; the exact same link updates live'),
    ],
    [
      t('বিদেশে থাকা আত্মীয়', 'Family abroad'),
      t('ডাকে পৌঁছাতে সপ্তাহ লেগে যায়', 'Takes weeks by post'),
      t('ছবি ঝাপসা বা ডাউনলোড ঝামেলা', 'Compressed image in chat'),
      t('এক ক্লিকেই যেকোনো দেশ থেকে স্পষ্ট খোলে', 'Opens crisp and live on any phone worldwide'),
    ],
  ];

  return (
    <section className={ex.compareSection} aria-labelledby="compare-title">
      <div className={ex.compareHead}>
        <span className={ex.eyebrow}>{t('শুধু একটি কার্ড নয়', 'MORE THAN A CARD')}</span>
        <h2 id="compare-title">
          {t('একবার পেমেন্ট। কোনো মাসিক খরচ নেই।', 'One payment. Nothing monthly.')}
        </h2>
        <p>
          {t(
            'ছাপানো কার্ড বা সাধারণ PDF-এর সাথে দাওয়াতের পার্থক্য এক নজরে দেখে নিন।',
            'See how Dawat compares with printed cards and static PDFs.',
          )}
        </p>
      </div>
      <div className={ex.tableWrap}>
        <table className={ex.table}>
          <thead>
            <tr>
              <th scope="col">{t('বিষয়', 'Feature')}</th>
              <th scope="col">{t('ছাপানো কার্ড', 'Printed cards')}</th>
              <th scope="col">{t('PDF বা ছবি', 'A PDF or image')}</th>
              <th scope="col" className={ex.dawatCol}>
                {t('দাওয়াত', 'Dawat')}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([feature, printed, pdf, dawat]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>{printed}</td>
                <td>{pdf}</td>
                <td className={ex.dawatCell}>
                  <Check size={15} aria-hidden="true" />
                  <span>{dawat}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
