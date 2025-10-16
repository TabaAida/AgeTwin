type Props = { lang: 'ar' | 'en'; onToggle: () => void };

export function LangToggle({ lang, onToggle }: Props) {
  return (
    <button className="lang-toggle" onClick={onToggle} aria-label="Toggle language">
      {lang === 'ar' ? 'EN' : 'AR'}
    </button>
  );
}


