// Genuine Google reviews, word for word, as shown on the Google/Meta ad pages (src/landing/google.html).
// Shown on the home page. Add new ones here from the Google Business Profile; keep the wording exact.
export interface Review { name: string; initials: string; text: string }

export const REVIEWS: Review[] = [
  {
    name: 'Katia L.',
    initials: 'KL',
    text: 'I cannot sing enough praise for Sunshine Tiny Houses. Their product is excellent, their service and attention to detail was extraordinary, and we trusted them completely. Such a pleasure to do business with and a beautiful home as a final result. They went over and above. Highly recommended.',
  },
  {
    name: 'Taleah C.',
    initials: 'TC',
    text: "Absolutely loved working with Mitch and his team. Communication was always on point, incredibly responsive and full of knowledge. Big thanks to the team for the wonderful workmanship. We wouldn't hesitate to have them complete another project for us.",
  },
  {
    name: 'James S.',
    initials: 'JS',
    text: 'It was an absolute pleasure working with the team. Nothing was a problem for them. Their attention to detail, input and after-sales service was fantastic. I would highly recommend engaging Sunshine Tiny Houses.',
  },
];
