// ─────────────────────────────────────────────────────────────
//  MOCK DATA — replace everything here with the real content.
//  Names, loglines, laurels and contact info are all placeholders.
// ─────────────────────────────────────────────────────────────

import shortButPureCover from './assets/short-but-pure.png'
import parallaxCover from './assets/parallax.png'
import canadianNightsCover from './assets/canadian-nights.png'

export const site = {
  name: 'Alireza Zeinodini',
  first: 'Alireza',
  last: 'Zeinodini',
  role: 'Screenwriter',
  location: 'Toronto, Canada',
  email: 'alireza.script.ca@gmail.com',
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
}

// the About bio repeats the hero's second intro screen ("I am Alireza…")
site.bio = site.intro[1]

export const projects = [
  {
    id: 'short-but-pure',
    title: 'Short but Pure',
    genre: ['Romantic Drama', 'Social Drama'],
    status: 'Option available',
    logline: 'A journey toward a new life. An unexpected love that changes everything.',
    synopsis: [
      'A man from the Middle East embarks on a perilous journey to Europe in search of a better life. Along the way, he faces unforeseen challenges that test his resilience and determination.',
      'When he unexpectedly falls in love in Greece, his journey takes an emotional turn. Torn between his hopes for a new beginning and the feelings he never anticipated, he begins to question whether to continue the journey he once believed was his only way forward.',
    ],
    themes: ['Love', 'Migration', 'Belonging', 'Sacrifice', 'Human Connection'],
    cover: shortButPureCover,
    motif: 'road',
    palette: ['#0b1026', '#3b2a5c', '#ff8a3d'],
  },
  {
    id: 'parallax',
    title: 'Parallax',
    genre: ['Psychological Drama', 'Mystery'],
    status: 'Option available',
    logline: 'The road ends. The truth begins.',
    synopsis: [
      'Following a devastating car accident, a man finds himself stranded on an isolated road. Unable to restart his vehicle or contact anyone, he sets out on foot in search of help.',
      'Through the dense fog, an unexpectedly illuminated house catches his attention. As he approaches, his struggle for survival gradually unfolds into a mysterious journey that challenges his perception of reality and reveals deeper truths about life itself.',
    ],
    themes: ['Reality', 'Perception', 'Survival', 'Duality', 'Human Existence'],
    cover: parallaxCover,
    // keep the walking figure in the portrait poster crop
    posterPosition: 'object-[50%_center]',
    motif: 'door',
    palette: ['#0e1a22', '#2f5560', '#f2c98a'],
  },
  {
    id: 'canadian-nights',
    title: 'Canadian Nights',
    genre: ['Ensemble Comedy', 'TV Series'],
    status: 'Option available',
    logline: 'Different cultures. Different stories. One place to call home.',
    synopsis: [
      'A group of immigrants from different cultural backgrounds unexpectedly become neighbours while searching for a place to call home in Canada.',
      'Despite their contrasting personalities, traditions, and lifestyles, their everyday encounters lead to amusing misunderstandings, unexpected friendships, and memorable adventures. As their lives become increasingly intertwined, they discover the humour, warmth, and unexpected joys of building a new life together.',
    ],
    themes: ['Immigration', 'Cultural Diversity', 'Friendship', 'Community', 'Belonging'],
    cover: canadianNightsCover,
    motif: 'city',
    palette: ['#0c1222', '#3a2d5c', '#ffb347'],
  },
]
