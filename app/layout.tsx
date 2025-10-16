import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://agetwin.example.com'),
  title: {
    default: 'AgeTwin — حاسبة العمر (هجري ↔ ميلادي)',
    template: '%s — AgeTwin'
  },
  description: 'حاسبة العمر — حساب العمر بالهجري والميلادي مع توضيح أن التقويم الهجري المستخدم تقويم مدني تقريبي.',
  alternates: {
    canonical: '/' 
  },
  openGraph: {
    type: 'website',
    url: 'https://agetwin.example.com/',
    title: 'AgeTwin — حاسبة العمر (هجري ↔ ميلادي)',
    description: 'حاسبة العمر العربية: حساب العمر بالهجري والميلادي (تقويم هجري مدني تقريبي).',
    images: ['/og-default.png']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgeTwin — Arabic Age Calculator (Hijri ↔ Gregorian)',
    description: 'Arabic age calculator with Hijri civil approximation and Gregorian age.',
    images: ['/og-default.png']
  },
  icons: {
    icon: '/favicon.ico',
    other: [{ rel: 'manifest', url: '/site.webmanifest' }]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* AdSense (enable after approval)
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=YOUR-CLIENT-ID" crossOrigin="anonymous"></script>
        */}
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body>{children}</body>
    </html>
  );
}


