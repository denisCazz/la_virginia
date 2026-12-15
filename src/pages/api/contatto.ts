import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recent = new Map<string, number[]>();

const SUBJECTS: Record<string, string> = {
  cena: 'Pranzo / Cena',
  soggiorno: 'Soggiorno',
  info: 'Informazioni',
};

const ERR = {
  it: {
    format: 'Richiesta non valida.',
    rate: 'Troppe richieste. Riprova tra un po’ o scrivici su WhatsApp.',
    name: 'Indica il tuo nome.',
    contact: 'Indica almeno email o telefono.',
    phone: 'Lasciaci un numero di telefono per confermare il tavolo.',
    email: 'L’email non sembra valida.',
    config: 'Modulo non ancora attivo: scrivici su WhatsApp o chiama lo +39 0175 259026.',
    send: 'Invio non riuscito. Scrivici su WhatsApp o chiama lo +39 0175 259026.',
  },
  en: {
    format: 'Invalid request.',
    rate: 'Too many requests. Try again later or message us on WhatsApp.',
    name: 'Please enter your name.',
    contact: 'Please give at least an email or a phone number.',
    phone: 'Please leave a phone number so we can confirm your table.',
    email: 'The email address does not look valid.',
    config: 'Form not active yet: message us on WhatsApp or call +39 0175 259026.',
    send: 'Sending failed. Message us on WhatsApp or call +39 0175 259026.',
  },
  fr: {
    format: 'Requête non valide.',
    rate: 'Trop de demandes. Réessayez plus tard ou écrivez-nous sur WhatsApp.',
    name: 'Indiquez votre nom.',
    contact: 'Indiquez au moins un e-mail ou un téléphone.',
    phone: 'Laissez un numéro de téléphone pour confirmer la table.',
    email: 'L’adresse e-mail ne semble pas valide.',
    config: 'Formulaire pas encore actif : écrivez-nous sur WhatsApp ou appelez le +39 0175 259026.',
    send: 'Échec de l’envoi. Écrivez-nous sur WhatsApp ou appelez le +39 0175 259026.',
  },
} as const;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(value: unknown, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  if (hits.length >= 8) {
    recent.set(ip, hits);
    return true;
  }
  hits.push(now);
  recent.set(ip, hits);
  return false;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: ERR.it.format }, 400);
  }

  const lang = (['it', 'en', 'fr'].includes(String(body.lang)) ? body.lang : 'it') as keyof typeof ERR;
  const e = ERR[lang];

  const ip = clientAddress || request.headers.get('x-forwarded-for') || 'unknown';
  if (isRateLimited(ip)) return json({ error: e.rate }, 429);
  if (clean(body.website)) return json({ ok: true });

  const name = clean(body.name, 80);
  const email = clean(body.email, 120).toLowerCase();
  const phone = clean(body.phone, 30);
  const subject = SUBJECTS[clean(body.subject, 20)] ?? SUBJECTS.info;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(clean(body.date, 10)) ? clean(body.date, 10) : '';
  const people = clean(body.people, 3).replace(/\D/g, '');
  const message = clean(body.message, 2000);
  const isTable = clean(body.kind, 10) === 'table';
  const meal = isTable ? (clean(body.meal, 10) === 'pranzo' ? 'Pranzo' : 'Cena') : '';
  const requestId = clean(body.requestId, 80) || crypto.randomUUID();

  if (name.length < 2) return json({ error: e.name }, 400);
  if (isTable && phone.replace(/\D/g, '').length < 6) return json({ error: e.phone }, 400);
  if (!email && !phone) return json({ error: e.contact }, 400);
  if (email && !EMAIL_RE.test(email)) return json({ error: e.email }, 400);

  const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  const from =
    import.meta.env.RESEND_FROM || process.env.RESEND_FROM || 'Agriturismo la Virginia <onboarding@resend.dev>';
  const to = import.meta.env.BOOKING_TO_EMAIL || process.env.BOOKING_TO_EMAIL || 'info@lavirginia.it';

  if (!apiKey) return json({ error: e.config }, 503);

  const dateLabel = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : '—';
  const waPhone = phone.replace(/[^\d+]/g, '');

  const text = [
    `Nuova richiesta dal sito (${lang.toUpperCase()})`,
    '',
    `Tipo: ${isTable ? `Tavolo · ${meal}` : subject}`,
    `Nome: ${name}`,
    `Email: ${email || '—'}`,
    `Telefono: ${phone || '—'}`,
    `Giorno: ${dateLabel}`,
    `Persone: ${people || '—'}`,
    '',
    'Messaggio:',
    message || '—',
    '',
    waPhone ? `Rispondi su WhatsApp: https://wa.me/${waPhone.replace(/^\+/, '').replace(/^(?!39)(3\d{8,9})$/, '39$1')}` : '',
  ].join('\n');

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send(
    {
      from,
      to: [to],
      ...(email ? { replyTo: email } : {}),
      subject: `${isTable ? `Tavolo ${meal.toLowerCase()}` : subject} · ${name}${date ? ` · ${dateLabel}` : ''}${people ? ` · ${people} pers.` : ''}`,
      text,
    },
    { idempotencyKey: `contact/${requestId}` }
  );

  if (error) {
    console.error('Resend contact error:', error.message);
    return json({ error: e.send }, 502);
  }

  return json({ ok: true, id: data?.id });
};
