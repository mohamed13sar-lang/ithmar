'use client';

import { useEffect, useState } from 'react';

const copy = {
  fr: {
    brand: 'Ithmar Capital',
    location: 'Ithmar Capital - Maroc',
    title: ['Le site est', 'actuellement', 'en maintenance'],
    contact: 'Nous contacter',
    language: 'Langue',
  },
  en: {
    brand: 'Ithmar Capital',
    location: 'Ithmar Capital - Morocco',
    title: ['The website is', 'currently under', 'maintenance'],
    contact: 'Contact us',
    language: 'Language',
  },
  ar: {
    brand: 'إثمار كابيتال',
    location: 'إثمار كابيتال - المغرب',
    title: ['الموقع حالياً', 'قيد الصيانة'],
    contact: 'اتصلوا بنا',
    language: 'اللغة',
  },
} as const;

const languages = ['fr', 'en', 'ar'] as const;
const languageNames = { fr: 'Français', en: 'English', ar: 'العربية' };
const officialSite = 'https://www.ithmar.gov.ma/';

export default function Home() {
  const [language, setLanguage] = useState<(typeof languages)[number]>('fr');
  const content = copy[language];
  const direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title = `${content.brand} — ${content.title.join(' ')}`;
  }, [content, direction, language]);

  return (
    <main className="maintenance" lang={language} dir={direction}>
      <a className="brand" href={officialSite} aria-label={content.brand}>
        <img src="/ithmar-logo.png" alt="" />
      </a>
      <nav className="languages" aria-label={content.language} dir="ltr">
        {languages.map((option) => (
          <button
            key={option}
            type="button"
            lang={option}
            aria-label={languageNames[option]}
            aria-pressed={option === language}
            onClick={() => setLanguage(option)}
          >
            {option.toUpperCase()}
          </button>
        ))}
      </nav>
      <p className="location">{content.location}</p>
      <h1>
        {content.title.map((line) => <span key={line}>{line}</span>)}
      </h1>
      <a className="contact" href="https://www.ithmar.gov.ma/contact/">
        {content.contact}
      </a>
      <a className="official-link" href={officialSite} dir="ltr">ITHMAR.GOV.MA <span aria-hidden="true">↗</span></a>
    </main>
  );
}
