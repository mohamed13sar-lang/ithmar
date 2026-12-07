import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && origin !== `https://${host}` && origin !== `http://${host}`) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const raw = await request.text();
  if (raw.length > 30_000) {
    return NextResponse.json({ error: 'Request too large' }, { status: 413 });
  }
  const data = await Promise.resolve().then(() => JSON.parse(raw)).catch(() => null);
  const isReport = data?.kind === 'report';
  const name = typeof data?.name === 'string' ? data.name.trim() : '';
  const email = typeof data?.email === 'string' ? data.email.trim() : '';
  const message = typeof data?.message === 'string' ? data.message.trim() : '';

  if (data?.website) return NextResponse.json({ ok: true });
  const validContact = name && name.length <= 120 && email.length <= 254 && /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email);
  if (!message || message.length > 4000 || (!isReport && !validContact)) {
    return NextResponse.json({ error: 'Invalid contact details' }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL } = process.env;
  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || 'contact@ithmar.gov.ma';
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL) {
    return NextResponse.json({ error: 'Email delivery is unavailable' }, { status: 503 });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [recipient],
        ...(isReport
          ? { subject: 'Ithmar Capital — Signalement anonyme', text: message }
          : {
              reply_to: email,
              subject: 'Ithmar Capital — Nouveau message du site',
              text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
            }),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return NextResponse.json({ ok: true });
    console.error('Contact email provider returned status', response.status);
  } catch {
    console.error('Contact email provider request failed');
  }

  return NextResponse.json({ error: 'Email delivery failed' }, { status: 502 });
}
