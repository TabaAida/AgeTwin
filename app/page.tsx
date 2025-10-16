'use client';

import { useEffect, useMemo, useState } from 'react';
import { Logo } from '../components/Logo';
import AdSlot from '../components/AdSlot';
import { LangToggle } from '../components/LangToggle';
import { diffGregorian, gregorianToJD, jdToIslamicCivil, diffIslamicApprox, totalDaysBetween, totalHoursBetween } from '../lib/age';

type Lang = 'ar' | 'en';

const dict = {
  ar: {
    h1: 'حاسبة العمر — هجري ↔ ميلادي',
    intro: 'هذه حاسبة العمر تساعدك في حساب العمر بدقة بالتقويم الميلادي، مع تقدير تقريبي للتقويم الهجري المدني. الحساب الهجري تقريبي وقد يختلف يومًا عن بعض التقاويم الرسمية مثل أم القرى. هل تتساءل: كم عمري الآن؟ جرّب إدخال تاريخ ميلادك.',
    dob: 'تاريخ الميلاد',
    calc: 'احسب الآن',
    copy: 'نسخ النتيجة',
    share: 'مشاركة',
    gAge: 'العمر الميلادي',
    hAge: 'العمر الهجري (مدني تقريبي)',
    lived: 'إجمالي الأيام/الساعات',
    days: 'يومًا',
    months: 'أشهر',
    years: 'سنوات',
    totalDays: 'إجمالي الأيام',
    totalHours: 'إجمالي الساعات',
    disclaimer: 'ملاحظة: الحساب الهجري هنا مدني (حسابي) تقريبي وقد يختلف عن التقويمات الرسمية بيوم تقريبًا.',
    whatsapp: 'واتساب',
    x: 'إكس',
    privacy: 'الخصوصية',
    contact: 'اتصل بنا',
    cookies: 'قد يستخدم Google AdSense ملفات تعريف الارتباط للإعلانات المخصصة. راجع الخصوصية.'
  },
  en: {
    h1: 'Age Calculator — Hijri ↔ Gregorian',
    intro: 'This Arabic age calculator computes your age precisely in the Gregorian calendar, with an approximate civil Hijri age. The Hijri result is approximate and may differ by about one day from official calendars like Umm al-Qura.',
    dob: 'Date of birth',
    calc: 'Calculate',
    copy: 'Copy result',
    share: 'Share',
    gAge: 'Gregorian age',
    hAge: 'Hijri age (civil, approximate)',
    lived: 'Total days/hours',
    days: 'days',
    months: 'months',
    years: 'years',
    totalDays: 'Total days',
    totalHours: 'Total hours',
    disclaimer: 'Note: Hijri here is civil/arithmetical (approx.) and can differ by ~1 day from official calendars.',
    whatsapp: 'WhatsApp',
    x: 'X',
    privacy: 'Privacy',
    contact: 'Contact',
    cookies: 'Google AdSense may use cookies for personalized ads. See Privacy.'
  }
} as const;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agehijri.netlify.app';

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('ar');
  const [dob, setDob] = useState<string>('');
  const [result, setResult] = useState<string>('');

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    if (saved === 'ar' || saved === 'en') setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }, [lang]);

  const t = dict[lang];

  function onCalc() {
    if (!dob) return;
    const birth = new Date(dob + 'T00:00:00');
    const now = new Date();
    const g = diffGregorian(birth, now);

    const bjd = gregorianToJD(birth.getFullYear(), birth.getMonth() + 1, birth.getDate());
    const njd = gregorianToJD(now.getFullYear(), now.getMonth() + 1, now.getDate());
    const bH = jdToIslamicCivil(bjd);
    const nH = jdToIslamicCivil(njd);
    const h = diffIslamicApprox(bH, nH);

    const totalDays = totalDaysBetween(birth, now);
    const totalHours = totalHoursBetween(birth, now);

    const summary = lang === 'ar'
      ? `العمر الميلادي: ${g.y} ${t.years}، ${g.m} ${t.months}، ${g.d} ${t.days} — العمر الهجري: ${h.y} ${t.years}، ${h.m} ${t.months}، ${h.d} ${t.days}. ${t.totalDays}: ${totalDays} — ${t.totalHours}: ${totalHours}.`
      : `Gregorian age: ${g.y} ${t.years}, ${g.m} ${t.months}, ${g.d} ${t.days} — Hijri age: ${h.y} ${t.years}, ${h.m} ${t.months}, ${h.d} ${t.days}. ${t.totalDays}: ${totalDays} — ${t.totalHours}: ${totalHours}.`;
    setResult(summary);
  }

  function onCopy() {
    if (result) navigator.clipboard.writeText(result);
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://agetwin.example.com/';

  const waHref = useMemo(() => {
    const text = encodeURIComponent((result || t.h1) + ' ' + shareUrl);
    return `https://wa.me/?text=${text}`;
  }, [result, t.h1, shareUrl]);

  const xHref = useMemo(() => {
    const text = encodeURIComponent((result || t.h1) + ' ' + shareUrl);
    return `https://twitter.com/intent/tweet?text=${text}`;
  }, [result, t.h1, shareUrl]);

  const todayStr = new Date().toISOString().slice(0, 10);

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "AgeTwin — Arabic Age Calculator",
    url: SITE_URL + "/",
    description: "حاسبة العمر العربية: حساب العمر بالميلادي والهجري (تقريبي مدني).",
    inLanguage: "ar"
  };

  return (
    <main className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />
      <header className="header">
        <Logo />
        <div className="titles">
          <h1>{t.h1}</h1>
          <p className="subtitle">
            {lang === 'ar'
              ? 'حاسبة العمر — حساب العمر — كم عمري الآن — حساب العمر بالهجري — تحويل تاريخ الميلاد إلى هجري'
              : 'Arabic age calculator — Hijri age calculator — Gregorian to Hijri'}
          </p>
        </div>
        <LangToggle lang={lang} onToggle={() => setLang(lang === 'ar' ? 'en' : 'ar')} />
      </header>

      <section className="my-6">
        {/* Example Ad unit; replace slot with your own from AdSense dashboard */}
        <AdSlot slot="1234567890" />
      </section>

      <section className="card">
        <p className="intro">{t.intro}</p>
        <label htmlFor="dob" className="label">{t.dob}</label>
        <input
          id="dob"
          type="date"
          aria-label={t.dob}
          max={todayStr}
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="input"
        />
        <div className="actions">
          <button className="btn" onClick={onCalc}>{t.calc}</button>
          <button className="btn secondary" onClick={onCopy}>{t.copy}</button>
          <a className="btn outline" href={waHref} target="_blank" rel="noreferrer" aria-label={t.whatsapp}>{t.whatsapp}</a>
          <a className="btn outline" href={xHref} target="_blank" rel="noreferrer" aria-label={t.x}>{t.x}</a>
        </div>

        {result && (
          <div className="results" aria-live="polite">{result}</div>
        )}

        <p className="disclaimer">{t.disclaimer}</p>
      </section>

      <section className="my-6">
        <AdSlot slot="1234567890" />
      </section>

      <footer className="footer">
        <nav>
          <a href="/privacy/">{t.privacy}</a>
          <span>·</span>
          <a href="/contact/">{t.contact}</a>
        </nav>
        <small>{t.cookies}</small>
      </footer>
    </main>
  );
}


