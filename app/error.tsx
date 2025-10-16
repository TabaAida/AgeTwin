'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="ar" dir="rtl">
      <body>
        <main className="container narrow">
          <h1>حدث خطأ</h1>
          <p>نأسف! حدث خطأ غير متوقع. حاول التحديث.</p>
          <div className="actions">
            <button className="btn" onClick={() => reset()}>إعادة المحاولة</button>
            <a className="btn outline" href="/">العودة للصفحة الرئيسية</a>
          </div>
        </main>
      </body>
    </html>
  );
}


