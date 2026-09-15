export const roomMeta = [
  { id: 'suite-romantica' as const, image: '/images/galleria-3.jpg' },
  { id: 'leonardo' as const, image: '/images/camera-leonardo.jpg' },
  { id: 'briganti' as const, image: '/images/camera-briganti.jpg' },
  { id: 'ruchin-biasina' as const, image: '/images/camera-ruchin.jpg' },
  { id: 'doppia' as const, image: '/images/galleria-5.jpg' },
  { id: 'tripla' as const, image: '/images/galleria-1.jpg' },
];

export type RoomId = (typeof roomMeta)[number]['id'];

export const roomIds = roomMeta.map((room) => room.id);
