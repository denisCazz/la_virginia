import type { PhotoId } from './gallery';

/** `photos` solo per le camere di cui abbiamo una foto vera (alt in i18n, galleria): le altre restano schede di testo. */
export const roomMeta: { id: RoomId; photos?: PhotoId[] }[] = [
  { id: 'suite-romantica', photos: ['camera-baldacchino', 'suite-righe'] },
  { id: 'leonardo' },
  { id: 'briganti' },
  { id: 'ruchin-biasina' },
  { id: 'doppia', photos: ['doppia-righe'] },
  { id: 'tripla' },
];

export type RoomId = 'suite-romantica' | 'leonardo' | 'briganti' | 'ruchin-biasina' | 'doppia' | 'tripla';

export const roomIds = roomMeta.map((room) => room.id);
