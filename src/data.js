// ─────────────────────────────────────────────────────────────
//  MOCK DATA — replace everything here with the real content.
//  Names, loglines, laurels and contact info are all placeholders.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Alireza Zeinodini',
  first: 'Alireza',
  last: 'Zeinodini',
  role: 'Screenwriter',
  location: 'Toronto, Canada',
  email: 'hello@alirezazeinodini.ca',
  // shown over the hand-writing footage in the hero,
  // two screens of paragraphs; the first line of screen one is the large lead
  intro: [
    [
      'Life is a mysterious thing.',
      'Each of us sees it, hears it, interprets it, and speaks of it from our own unique perspective.',
      'Life as seen through the eyes of a lion, whose nature embodies ferocity and courage and who fears nothing, is vastly different from that of a gazelle, which may live nearby yet spends most of its life in fear of becoming prey.',
      'Geography, culture, family, and the circumstances we encounter shape us differently from one another, creating a unique life experience for each of us.',
    ],
    [
      'I am Alireza, and I am passionate about writing. I love writing about real lives and their bitter and sweet moments—stories that draw you in, allowing your mind and soul to become immersed in them, even if only for a little while, and inviting you to discover another side of life.',
      'Perhaps with a smile tinged with bitterness, or perhaps with a courage born of anger…',
    ],
  ],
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
