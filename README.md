# Agriturismo la Virginia — sito Astro

Sito moderno di [lavirginia.it](https://www.lavirginia.it), ricostruito in **Astro**: camere con prenotazione via Resend, cucina tipica e vini d’importazione.

## Avvio

```bash
cp .env.example .env
npm install
npm run dev
```

Apri [http://localhost:4321](http://localhost:4321).

Per le email di prenotazione imposta in `.env`:

- `RESEND_API_KEY` — chiave da [resend.com/api-keys](https://resend.com/api-keys)
- `RESEND_FROM` — mittente su un dominio verificato (in sandbox: `onboarding@resend.dev`, consegna solo all’email dell’account Resend)
- `BOOKING_TO_EMAIL` — destinatario in locanda (es. `info@lavirginia.it`)

## Pagine

- `/` — Home (camere e cucina in evidenza, poi vini e territorio)
- `/stanze` — Camere e modulo prenotazione (`#prenota`)
- `/cucina` — Piatti tipici
- `/vini` — Crota e vini d’importazione
- `/territorio` — Itinerari
- `/galleria` — Galleria fotografica

Le richieste da `/stanze#prenota` partono verso `POST /api/prenota` e vengono inviate con Resend.
