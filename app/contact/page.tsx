export const metadata = {
  title: 'اتصل بنا — AgeTwin',
  description: 'تواصل معنا بخصوص اقتراحات أو ملاحظات على AgeTwin.'
};

export default function ContactPage() {
  return (
    <main className="container narrow">
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Contact — AgeTwin', url: 'https://agetwin.example.com/contact/' })}
      </script>
      <h1>اتصل بنا</h1>
      <p>يسعدنا تواصلكم للاقتراحات والملاحظات. راسلونا عبر البريد: contact@example.com</p>
      <hr />
      <h2>Contact (EN)</h2>
      <p>We welcome your feedback. Email us at: contact@example.com</p>
    </main>
  );
}


