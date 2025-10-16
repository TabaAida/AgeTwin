import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agehijri.netlify.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'AgeTwin — حاسبة العمر (هجري ↔ ميلادي)', template: '%s — AgeTwin' },
  description: 'حاسبة العمر — حساب العمر بالهجري والميلادي مع توضيح أن التقويم الهجري المستخدم تقويم مدني تقريبي.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL + '/',
    title: 'AgeTwin — حاسبة العمر (هجري ↔ ميلادي)',
    description: 'حاسبة العمر العربية: حساب العمر بالهجري والميلادي (تقويم هجري مدني تقريبي).',
    images: [SITE_URL + '/og-default.png']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgeTwin — Arabic Age Calculator (Hijri ↔ Gregorian)',
    description: 'Arabic age calculator with Hijri civil approximation and Gregorian age.',
    images: [SITE_URL + '/og-default.png']
  },
  icons: { icon: '/favicon.ico', other: [{ rel: 'manifest', url: '/site.webmanifest' }] }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AgeTwin",
    url: SITE_URL + "/",
    description: "حاسبة العمر بالهجري والميلادي — Arabic age calculator (Hijri ↔ Gregorian).",
    inLanguage: "ar"
  };
  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "AgeTwin — Hijri & Gregorian Age Calculator",
    applicationCategory: "CalculatorApplication",
    operatingSystem: "All",
    url: SITE_URL + "/"
  };
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Google AdSense integration: global loader */}
        {process.env.NODE_ENV === 'production' ? (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2571147225025713"
            crossOrigin="anonymous"
          />
        ) : (
          <script dangerouslySetInnerHTML={{ __html: "console.log('AdSense disabled in dev');" }} />
        )}
        <meta name="theme-color" content="#0f172a" />
        <meta
  name="google-site-verification"
  content="RuNIqrZVKKvxk5YoYiDlLehOf4B4YUru5hKGyvoBeSM"
/>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}


