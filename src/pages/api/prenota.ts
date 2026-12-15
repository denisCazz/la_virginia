import type { APIRoute } from 'astro';
import { createElement } from 'react';
import { Resend } from 'resend';
import { roomMeta, roomIds, type RoomId } from '../../data/rooms';
import { copy } from '../../i18n/copy';
import BookingStaffEmail from '../../emails/BookingStaffEmail';
import BookingGuestEmail from '../../emails/BookingGuestEmail';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recent = new Map<string, number[]>();

type Payload = {
  guestName?: string;
  email?: string;
  phone?: string;
  room?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string | number;
  message?: string;
  website?: string;
  requestId?: string;
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(value: unknown, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(date: Date) {
  return date.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (hits.length >= 8) {
    recent.set(ip, hits);
    return true;
  }
  hits.push(now);
  recent.set(ip, hits);
  return false;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Formato non valido.' }, 400);
  }

  const ip = clientAddress || request.headers.get('x-forwarded-for') || 'unknown';
  if (isRateLimited(ip)) {
    return json({ error: 'Troppe richieste. Riprova tra un po’ o chiamaci.' }, 429);
  }

  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Richiesta non valida.' }, 400);
  }

  if (clean(body.website)) {
    return json({ ok: true });
  }

  const guestName = clean(body.guestName, 80);
  const email = clean(body.email, 120).toLowerCase();
  const phone = clean(body.phone, 30);
  const roomId = clean(body.room, 40);
  const checkInRaw = clean(body.checkIn, 10);
  const checkOutRaw = clean(body.checkOut, 10);
  const guests = Number(body.guests);
  const message = clean(body.message, 2000);
  const requestId = clean(body.requestId, 80) || crypto.randomUUID();

  const checkIn = parseDate(checkInRaw);
  const checkOut = parseDate(checkOutRaw);
  const room = roomMeta.find((item) => item.id === roomId);
  const roomName = room ? copy.it.stanze.rooms[room.id].name : 'Nessuna preferenza';

  if (guestName.length < 2) return json({ error: 'Indica nome e cognome.' }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: 'Indica un’email valida.' }, 400);
  // Room is optional: guests often don't know which one they want.
  if (roomId && !roomIds.includes(roomId as RoomId)) {
    return json({ error: 'Camera non valida.' }, 400);
  }
  if (!checkIn || !checkOut) return json({ error: 'Indica le date di soggiorno.' }, 400);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (checkIn < today) return json({ error: 'La data di arrivo non è valida.' }, 400);
  if (checkOut <= checkIn) {
    return json({ error: 'La partenza deve essere successiva all’arrivo.' }, 400);
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 6) {
    return json({ error: 'Indica il numero di ospiti (da 1 a 6).' }, 400);
  }

  const nights = Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000);
  const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  const from =
    import.meta.env.RESEND_FROM ||
    process.env.RESEND_FROM ||
    'Agriturismo la Virginia <onboarding@resend.dev>';
  const to =
    import.meta.env.BOOKING_TO_EMAIL ||
    process.env.BOOKING_TO_EMAIL ||
    'info@lavirginia.it';

  if (!apiKey) {
    return json(
      {
        error:
          'Prenotazioni email non ancora configurate. Chiama lo +39 0175 259026 oppure scrivi a info@lavirginia.it.',
      },
      503
    );
  }

  const resend = new Resend(apiKey);
  const staffProps = {
    guestName,
    email,
    phone,
    room: roomName,
    checkIn: formatDate(checkIn),
    checkOut: formatDate(checkOut),
    nights,
    guests,
    message,
  };

  const { data, error } = await resend.emails.send(
    {
      from,
      to: [to],
      replyTo: email,
      subject: `Richiesta disponibilità: ${roomName} · ${guestName}`,
      react: createElement(BookingStaffEmail, staffProps),
    },
    { idempotencyKey: `booking/${requestId}` }
  );

  if (error) {
    console.error('Resend booking error:', error.message);
    return json({ error: 'Invio non riuscito. Prova a chiamarci allo +39 0175 259026.' }, 502);
  }

  const { error: guestError } = await resend.emails.send(
    {
      from,
      to: [email],
      subject: 'Abbiamo ricevuto la tua richiesta · La Virginia',
      react: createElement(BookingGuestEmail, {
        guestName,
        room: roomName,
        checkIn: formatDate(checkIn),
        checkOut: formatDate(checkOut),
        guests,
      }),
    },
    { idempotencyKey: `booking-confirm/${requestId}` }
  );

  if (guestError) {
    console.error('Resend guest confirm error:', guestError.message);
  }

  return json({ ok: true, id: data?.id });
};
