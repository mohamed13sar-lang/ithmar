'use client';

import Image from 'next/image';
import { type FormEvent, useEffect, useRef, useState } from 'react';

const copy = {
  fr: {
    brand: 'Ithmar Capital',
    location: 'Ithmar Capital - Maroc',
    title: ['Le site est', 'actuellement', 'en maintenance'],
    contact: 'Nous contacter',
    language: 'Langue',
    form: { name: 'Nom', email: 'Adresse e-mail', message: 'Message', send: 'Envoyer', sending: 'Envoi…', close: 'Fermer', success: 'Votre message a été envoyé.', error: 'L’envoi a échoué. Veuillez réessayer.' },
  },
  en: {
    brand: 'Ithmar Capital',
    location: 'Ithmar Capital - Morocco',
    title: ['The website is', 'currently under', 'maintenance'],
    contact: 'Contact us',
    language: 'Language',
    form: { name: 'Name', email: 'Email address', message: 'Message', send: 'Send', sending: 'Sending…', close: 'Close', success: 'Your message has been sent.', error: 'Your message could not be sent. Please try again.' },
  },
  ar: {
    brand: 'إثمار كابيتال',
    location: 'إثمار كابيتال - المغرب',
    title: ['الموقع حالياً', 'قيد الصيانة'],
    contact: 'اتصلوا بنا',
    language: 'اللغة',
    form: { name: 'الاسم', email: 'البريد الإلكتروني', message: 'الرسالة', send: 'إرسال', sending: 'جارٍ الإرسال…', close: 'إغلاق', success: 'تم إرسال رسالتك.', error: 'تعذّر إرسال رسالتك. يُرجى المحاولة مرة أخرى.' },
  },
} as const;

const languages = ['fr', 'en', 'ar'] as const;
const languageNames = { fr: 'Français', en: 'English', ar: 'العربية' };

export default function Home() {
  const [language, setLanguage] = useState<(typeof languages)[number]>('fr');
  const content = copy[language];
  const direction = language === 'ar' ? 'rtl' : 'ltr';
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function openForm() {
    setStatus('idle');
    dialog.current?.showModal();
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error('Contact request failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title = `${content.brand} — ${content.title.join(' ')}`;
  }, [content, direction, language]);

  return (
    <main className="maintenance" lang={language} dir={direction}>
      <Image
        className="brand"
        src="/logo-ithmar.png"
        alt={content.brand}
        width={1600}
        height={537}
        sizes="(max-width: 700px) 130px, 160px"
        priority
      />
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
      <button className="contact" type="button" aria-haspopup="dialog" disabled={status === 'sending'} onClick={openForm}>
        {content.contact}
      </button>
      <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-title">
        <button className="contact-close" type="button" aria-label={content.form.close} onClick={() => dialog.current?.close()}>×</button>
        <h2 id="contact-title">{content.contact}</h2>
        <form onSubmit={sendMessage}>
          <label>{content.form.name}<input name="name" autoComplete="name" maxLength={120} required /></label>
          <label>{content.form.email}<input name="email" type="email" autoComplete="email" dir="ltr" maxLength={254} required /></label>
          <label>{content.form.message}<textarea name="message" rows={5} maxLength={4000} required /></label>
          <input className="contact-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="contact-submit" type="submit" disabled={status === 'sending'}>{content.form.send}</button>
          <p role="status">{status === 'sending' && content.form.sending}{status === 'success' && content.form.success}{status === 'error' && content.form.error}</p>
        </form>
      </dialog>
    </main>
  );
}
