/**
 * Recensioni reali degli ospiti (Google, TripAdvisor, Booking…).
 * La sezione compare sul sito solo quando qui c'è almeno una recensione.
 * Inserire solo testi autentici, citando la fonte.
 */
export type Review = {
  author: string;
  text: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  source: 'Google' | 'TripAdvisor' | 'Booking' | 'Facebook';
  date?: string;
};

export const reviews: Review[] = [
  {
    author: 'Daniela, Genova',
    text: 'Camera perfetta con romantico letto a baldacchino, ottima cena con materie prime eccellenti e colazione con squisite torte fatte in casa. Il proprietario, Gianfranco, ci ha accolto cordialmente. Consigliatissimo.',
    source: 'TripAdvisor',
    date: '2025-04',
  },
  {
    author: 'tizianap68, Torino',
    text: 'Tutto quello che mangerete qui è fatto in casa e preparato con cura e passione. Un ottimo menù degustazione con una lista di vini del territorio e un prezzo che vi sorprenderà.',
    source: 'TripAdvisor',
    date: '2023-04',
  },
  {
    author: 'morenopomaro, Torino',
    text: 'Cibo eccellente, proveniente dal lavoro del titolare. Camere tranquille e pulitissime. Consiglio da intenditore: prenotare per tempo, con la bella stagione si rischia di non trovare posto.',
    source: 'TripAdvisor',
    date: '2024-05',
  },
];

/** Voto medio e numero di recensioni, es. { rating: 4.7, count: 210, source: 'Google' }. */
export const reviewSummary: { rating: number; count: number; source: string } | null = { rating: 4.6, count: 247, source: 'TripAdvisor' };

/** Link alla pagina con tutte le recensioni (es. scheda Google). */
export const reviewsUrl = '';
