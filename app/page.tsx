'use client';

import { useState } from 'react';

const copy = {
  fr: {
    title: ['Le site est', 'actuellement', 'en maintenance'],
    contact: 'Nous contacter',
    language: 'Langue',
  },
  en: {
    title: ['The website is', 'currently under', 'maintenance'],
    contact: 'Contact us',
    language: 'Language',
  },
  ar: {
    title: ['الموقع حالياً', 'قيد الصيانة'],
    contact: 'اتصلوا بنا',
    language: 'اللغة',
  },
} as const;

const languages = ['fr', 'en', 'ar'] as const;
const officialSite = 'https://www.ithmar.gov.ma/';

export default function Home() {
  const [language, setLanguage] = useState<(typeof languages)[number]>('fr');
  const content = copy[language];

  return (
    <main className="maintenance" lang={language}>
      <a className="brand" href={officialSite} aria-label="Ithmar Capital">
        <img src="/ithmar-logo.png" alt="" />
      </a>
      <nav className="languages" aria-label={content.language}>
        {languages.map((option) => (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={option === language}
            onClick={() => setLanguage(option)}
          >
            {option.toUpperCase()}
          </button>
        ))}
      </nav>
      <h1 dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {content.title.map((line) => <span key={line}>{line}</span>)}
      </h1>
      <a className="contact" href="https://www.ithmar.gov.ma/contact/">
        {content.contact}
      </a>
      <a className="official-link" href={officialSite}>ITHMAR.GOV.MA <span aria-hidden="true">↗</span></a>
    </main>
  );
}
