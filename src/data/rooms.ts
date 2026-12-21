/** `image` solo per le camere di cui abbiamo una foto vera: le altre restano schede di testo. */
export const roomMeta: { id: RoomId; image?: string }[] = [
  { id: 'suite-romantica', image: '/images/camera-baldacchino.webp' },
  { id: 'leonardo' },
  { id: 'briganti' },
  { id: 'ruchin-biasina' },
  { id: 'doppia' },
  { id: 'tripla' },
];

export type RoomId = 'suite-romantica' | 'leonardo' | 'briganti' | 'ruchin-biasina' | 'doppia' | 'tripla';

export const roomIds = roomMeta.map((room) => room.id);
