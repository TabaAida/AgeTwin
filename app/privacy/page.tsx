export const metadata = {
  title: 'الخصوصية — AgeTwin',
  description: 'سياسة الخصوصية لموقع AgeTwin.'
};

export default function PrivacyPage() {
  return (
    <main className="container narrow">
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Privacy — AgeTwin', url: 'https://agetwin.example.com/privacy/' })}
      </script>
      <h1>الخصوصية</h1>
      <p>نحترم خصوصيتك. لا نستخدم واجهات برمجة خارجية للحساب. قد تستخدم Google AdSense ملفات تعريف الارتباط للإعلانات المخصصة.</p>
      <hr />
      <h2>Privacy (EN)</h2>
      <p>We respect your privacy. No external APIs are used for calculations. Google AdSense may use cookies for personalized ads.</p>
    </main>
  );
}


