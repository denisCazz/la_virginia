import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
  Tailwind,
  pixelBasedPreset,
} from 'react-email';

export interface BookingGuestEmailProps {
  guestName: string;
  room: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function BookingGuestEmail({
  guestName,
  room,
  checkIn,
  checkOut,
  guests,
}: BookingGuestEmailProps) {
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
          <Preview>Abbiamo ricevuto la tua richiesta di soggiorno</Preview>
          <Container className="mx-auto max-w-xl p-5">
            <Heading as="h1" className="m-0 mb-2 text-3xl font-normal text-forest">
              La Virginia
            </Heading>
            <Text className="m-0 mb-6 text-sm tracking-widest text-accent">
              RICHIESTA RICEVUTA
            </Text>
            <Text className="text-base text-slate-800">
              Ciao {guestName}, la tua richiesta è arrivata in locanda.
            </Text>
            <Text className="text-base text-slate-800">
              Camera: {room}
              <br />
              Arrivo: {checkIn}
              <br />
              Partenza: {checkOut}
              <br />
              Ospiti: {guests}
            </Text>
            <Text className="text-base text-slate-800">
              Ti confermeremo disponibilità e tariffe al più presto. Per urgenze puoi
              chiamare lo 0175 259026.
            </Text>
            <Hr className="border-solid border-emerald-900/20" />
            <Text className="m-0 text-xs text-stone-500">
              Agriturismo la Virginia · via Valle Po 70, 12036 Revello (CN)
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

BookingGuestEmail.PreviewProps = {
  guestName: 'Giulia Ferrero',
  room: 'Camera di Leonardo',
  checkIn: '12 ottobre 2026',
  checkOut: '14 ottobre 2026',
  guests: 2,
} satisfies BookingGuestEmailProps;
