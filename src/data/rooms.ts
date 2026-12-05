export const roomMeta = [
  { id: 'suite-romantica' as const, image: '/images/galleria-3.webp' },
  { id: 'leonardo' as const, image: '/images/camera-leonardo.webp' },
  { id: 'briganti' as const, image: '/images/camera-briganti.webp' },
  { id: 'ruchin-biasina' as const, image: '/images/camera-ruchin.webp' },
  { id: 'doppia' as const, image: '/images/galleria-5.webp' },
  { id: 'tripla' as const, image: '/images/galleria-1.webp' },
];

export type RoomId = (typeof roomMeta)[number]['id'];

export const roomIds = roomMeta.map((room) => room.id);
