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
- `/azienda-agricola` — Azienda agricola e prodotti artigianali
- `/bottega` — Prodotti per categoria (`src/data/shop.ts`, testi in `src/i18n/shop.ts`) con lista da inviare su WhatsApp, senza pagamento online
- `/territorio` — Itinerari
- `/galleria` — Galleria fotografica con lightbox (foto e gruppi in `src/data/gallery.ts`, testi e alt in `src/i18n/copy.ts`)

Le richieste da `/stanze#prenota` partono verso `POST /api/prenota` e vengono inviate con Resend.
Il modulo contatti in home (`/#contatti`) invia a `POST /api/contatto`, con le stesse variabili Resend.

## Contatti rapidi e conversioni

- Numeri, email e WhatsApp sono in `src/data/contact.ts` (WhatsApp: `393333636303`).
- Barra fissa in basso (WhatsApp · Chiama · Prenota), banda CTA a fine pagina, link WhatsApp nelle hero e nei form con messaggio precompilato.
- Ogni CTA ha un attributo `data-cta`: al click viene inviato un evento `cta_click` a `dataLayer`/`gtag`, se presenti (Google Tag Manager / GA4).

## SEO, statistiche e recensioni

- `site` in `astro.config.mjs` è `https://www.lavirginia.it`: usato per canonical, Open Graph, dati strutturati e `/sitemap.xml`.
- Dati strutturati schema.org (`LodgingBusiness` + `Restaurant`) in `src/layouts/BaseLayout.astro`.
- Statistiche: imposta `PUBLIC_PLAUSIBLE_DOMAIN` e/o `PUBLIC_GA_ID` **in fase di build** (nel Dockerfile sono `ARG`). GA4 parte in Consent Mode senza cookie.
- Recensioni: aggiungi testi reali in `src/data/reviews.ts`; la sezione compare in home e in `/stanze` solo se la lista non è vuota.
- Immagini: ogni foto in `public/images` ha la versione `.webp` e `-800.webp` (mobile); i `.jpg` restano per le anteprime social. Solo foto della Virginia, niente immagini di repertorio; le confezioni sono in `public/images/prodotti` (`<id>.webp` e `<id>-480.webp`).
- Video della home: `public/video/casa.mp4` (orizzontale) e `casa-mobile.mp4` (verticale), senza audio, con la prima immagine in `.webp`. Ripresa dall’alto generata con AI dalla foto aerea vera della casa.
