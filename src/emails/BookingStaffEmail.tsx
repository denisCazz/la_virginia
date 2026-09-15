import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Tailwind,
  pixelBasedPreset,
} from 'react-email';

export interface BookingEmailProps {
  guestName: string;
  email: string;
  phone: string;
  room: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  message: string;
}

const row = (label: string, value: string) => (
  <Text className="m-0 mb-2 text-sm text-slate-800">
    <strong className="text-emerald-900">{label}:</strong> {value}
  </Text>
);

export default function BookingStaffEmail({
  guestName,
  email,
  phone,
  room,
  checkIn,
  checkOut,
  nights,
  guests,
  message,
}: BookingEmailProps) {
  return (
    <Html lang="it">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                forest: '#0c2f24',
                cream: '#f7f3eb',
                accent: '#c45c26',
              },
            },
          },
        }}
      >
        <Head />
        <Body className="bg-cream font-sans">
          <Preview>Nuova richiesta di soggiorno da {guestName}</Preview>
          <Container className="mx-auto max-w-xl p-5">
            <Heading as="h1" className="m-0 mb-2 text-3xl font-normal text-forest">
              Agriturismo la Virginia
            </Heading>
            <Text className="m-0 mb-6 text-sm tracking-widest text-accent">
              NUOVA PRENOTAZIONE
            </Text>
            <Section className="border-none border-t border-solid border-emerald-900/20 pt-5">
              <Heading as="h2" className="m-0 mb-4 text-xl font-normal text-forest">
                Richiesta di soggiorno
              </Heading>
              {row('Ospite', guestName)}
              {row('Email', email)}
              {row('Telefono', phone || '—')}
              {row('Camera', room)}
              {row('Arrivo', checkIn)}
              {row('Partenza', checkOut)}
              {row('Notti', String(nights))}
              {row('Ospiti', String(guests))}
            </Section>
            {message ? (
              <Section className="mt-4 border-none border-t border-solid border-emerald-900/20 pt-4">
                <Text className="m-0 mb-2 text-sm text-emerald-900">
                  <strong>Note</strong>
                </Text>
                <Text className="m-0 text-sm text-slate-800">{message}</Text>
              </Section>
            ) : null}
            <Hr className="border-solid border-emerald-900/20" />
            <Text className="m-0 text-xs text-stone-500">
              Messaggio inviato dal sito · via Valle Po 70, Revello (CN)
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

BookingStaffEmail.PreviewProps = {
  guestName: 'Giulia Ferrero',
  email: 'giulia@example.com',
  phone: '333 1234567',
  room: 'Camera di Leonardo',
  checkIn: '12 ottobre 2026',
  checkOut: '14 ottobre 2026',
  nights: 2,
  guests: 2,
  message: 'Arriviamo nel tardo pomeriggio. Se possibile, camera quieta.',
} satisfies BookingEmailProps;
