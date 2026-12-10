/**
 * Everything the three cards reveal. Edit the text here; the page updates itself.
 * Lines marked TODO are placeholders waiting for your real details.
 */

export interface Entry {
  heading: string;
  place: string;
  period?: string;
  details: string[];
}

export interface Artwork {
  title: string;
  medium?: string;
  year?: string;
  /** Image path under public/, e.g. 'media/art/harbour.jpg'. Empty shows a frame placeholder. */
  src?: string;
}

export interface Path {
  id: 'artist' | 'developer' | 'linguist';
  numeral: string;
  name: string;
  /** Placeholder engraving drawn on the card until `image` is set. */
  art: 'brush' | 'code' | 'eye';
  /** Your ComfyUI card art, e.g. 'media/cards/artist.png'. */
  image?: string;
  intro: string;
  entries: Entry[];
  gallery?: Artwork[];
}

export const PATHS: Path[] = [
  {
    id: 'artist',
    numeral: 'I',
    name: 'Artist',
    art: 'brush',
    intro:
      'Before I wrote code, I painted. Fine art training taught me composition, colour and patience, and it still shapes every interface I build.',
    entries: [
      {
        heading: 'Bachelor of Fine Arts',
        place: 'Taipei National University of the Arts, Taiwan',
        period: '', // TODO: years, e.g. '2012 – 2016'
        details: [
          'Studied oil painting, watercolor, drawing, Chinese ink painting and calligraphy.',
          // TODO: exhibitions, awards or notable projects
        ],
      },
      {
        heading: 'Creative AI',
        place: 'Independent practice',
        details: [
          'Making images with ComfyUI and FLUX, including the card art on this site.',
          'Bringing a painter’s eye to prompt design and image workflows.',
        ],
      },
    ],
    // TODO: put your images in public/media/art/ and fill in src, title, medium and year.
    gallery: [
      { title: 'Artwork I', medium: 'Oil on canvas' },
      { title: 'Artwork II', medium: 'Watercolor' },
      { title: 'Artwork III', medium: 'Chinese ink' },
      { title: 'Artwork IV', medium: 'Calligraphy' },
      { title: 'Artwork V', medium: 'Drawing' },
      { title: 'Artwork VI', medium: 'ComfyUI / FLUX' },
    ],
  },
  {
    id: 'developer',
    numeral: 'II',
    name: 'Developer',
    art: 'code',
    intro:
      'I build front ends that feel considered: clear structure, careful detail and code a team can keep working on.',
    entries: [
      {
        heading: 'Web3 Front-end Engineer (Intern)',
        place: 'Company name', // TODO: company
        period: '', // TODO: dates
        details: [
          'Built front-end features in an agile team.',
          // TODO: what you built, the stack you used, results
        ],
      },
      {
        heading: 'Role title', // TODO: role at your second company
        place: 'Company name', // TODO: company
        period: '', // TODO: dates
        details: [
          'What you worked on.', // TODO
        ],
      },
    ],
  },
  {
    id: 'linguist',
    numeral: 'III',
    name: 'Linguist',
    art: 'eye',
    intro:
      'Computational linguistics is where language meets code. It’s how I learned to think about what machines understand, and what they miss.',
    entries: [
      {
        heading: 'BA International Studies in Computational Linguistics (ISCL)',
        place: 'University of Tübingen, Germany',
        period: '', // TODO: years
        details: [
          'Programming in Java and Python, natural language processing and linguistic theory.',
          // TODO: thesis, projects, research assistant work, courses you're proud of
        ],
      },
    ],
  },
];
