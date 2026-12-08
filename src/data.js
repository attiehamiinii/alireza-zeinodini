// ─────────────────────────────────────────────────────────────
//  MOCK DATA — replace everything here with the real content.
//  Names, loglines, laurels and contact info are all placeholders.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Alireza Zeinodini',
  first: 'ALIREZA',
  last: 'ZEINODINI',
  role: 'Screenwriter',
  location: 'Toronto, Canada',
  email: 'hello@alirezazeinodini.ca',
  heroLines: ['Stories that', 'refuse to stay', 'on the page.'],
  bio: [
    'I write character-driven genre features and limited series — stories where one small, human decision collides with something much bigger than the person making it.',
    'Born between two languages and now writing in a third, I am drawn to characters who live in the gap: immigrants, night-shift workers, people who hear what others miss. Every script starts as a single image and a single question.',
  ],
  stats: [
    { value: 9, label: 'Finished scripts' },
    { value: 4, label: 'Competition laurels' },
    { value: 2, label: 'Shorts produced' },
    { value: 6, label: 'Available to read' },
  ],
  laurels: [
    { place: 'Finalist', name: 'Northern Lights Script Lab', year: '2026' },
    { place: 'Semi-finalist', name: 'Lakeshore Screenplay Awards', year: '2026' },
    { place: 'Quarter-finalist', name: 'Maple & Reel Feature Contest', year: '2025' },
    { place: 'Fellow', name: 'Harbourfront Writers’ Room', year: '2025' },
  ],
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'IMDbPro', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
}

export const projects = [
  {
    id: 'last-mile',
    title: 'The Last Mile of Night',
    genre: ['Thriller'],
    format: 'Feature',
    pages: 108,
    year: 2026,
    status: 'Option available',
    logline:
      'A night-shift highway dispatcher realizes the voice begging for help on her radio is calling from a road that was closed twenty years ago.',
    comps: 'Locke meets The Fog',
    motif: 'road',
    palette: ['#0b1026', '#3b2a5c', '#ff8a3d'],
  },
  {
    id: 'salt',
    title: 'Salt Between Us',
    genre: ['Drama'],
    format: 'Feature',
    pages: 102,
    year: 2026,
    status: 'Competition finalist',
    logline:
      'When a proud grandmother and her estranged granddaughter inherit a failing salt-cod cannery in Newfoundland, they have one winter to save it — or each other.',
    comps: 'Nomadland meets Brooklyn',
    motif: 'door',
    palette: ['#0e1a22', '#2f5560', '#f2c98a'],
  },
  {
    id: 'quiet-frequency',
    title: 'Quiet Frequency',
    genre: ['Sci-Fi', 'Mystery'],
    format: 'Limited series · 6 × 50′',
    pages: 64,
    year: 2025,
    status: 'Pilot + series bible',
    logline:
      'In a city that bans sound after dark, a deaf sound engineer discovers the silence is hiding a signal from the future.',
    comps: 'Severance meets A Quiet Place',
    motif: 'city',
    palette: ['#060b1a', '#14335a', '#36e0c4'],
  },
  {
    id: 'lighthouse-nine',
    title: 'Lighthouse Nine',
    genre: ['Horror'],
    format: 'Feature',
    pages: 96,
    year: 2025,
    status: 'Seeking producer',
    logline:
      'Three weeks into a lighthouse restoration, a crew of strangers finds the lamp still turns every night — and counts them as it does.',
    comps: 'The Lighthouse meets Midsommar',
    motif: 'lighthouse',
    palette: ['#08101a', '#1d3446', '#e8f1ff'],
  },
  {
    id: 'dust-saffron',
    title: 'Dust & Saffron',
    genre: ['Adventure', 'Road movie'],
    format: 'Feature',
    pages: 112,
    year: 2025,
    status: 'Available to read',
    logline:
      'Two rival spice smugglers race a monsoon across Rajasthan, carrying a crate worth more than either can afford to open.',
    comps: 'Wages of Fear meets Paper Moon',
    motif: 'dunes',
    palette: ['#2a0f12', '#a8341c', '#ffc857'],
  },
  {
    id: 'seat-14c',
    title: 'Seat 14C',
    genre: ['Comedy'],
    format: 'Feature',
    pages: 98,
    year: 2024,
    status: 'Available to read',
    logline:
      'A fear-of-flying wedding planner is trapped on a fourteen-hour flight with the entire wedding party — all of whom still think the wedding is happening.',
    comps: 'Bridesmaids meets Airplane!',
    motif: 'plane',
    palette: ['#10192e', '#4b6cb7', '#ffd1a3'],
  },
]
