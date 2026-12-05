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

export const reviews: Review[] = [];

/** Voto medio e numero di recensioni, es. { rating: 4.7, count: 210, source: 'Google' }. */
export const reviewSummary: { rating: number; count: number; source: string } | null = null;

/** Link alla pagina con tutte le recensioni (es. scheda Google). */
export const reviewsUrl = '';
