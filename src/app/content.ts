/**
 * Everything the three cards reveal. Edit the text here; the page updates itself.
 */

export interface Entry {
  heading: string;
  place: string;
  period?: string;
  details: string[];
  /** Optional link shown under the details, e.g. a live project or a repository. */
  link?: { label: string; href: string };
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
      'Before I wrote code, I painted. Fine art taught me composition, colour and visual hierarchy, and that training still shapes every interface I build.',
    entries: [
      {
        heading: 'B.F.A. Fine Arts (Painting)',
        place: 'Taipei National University of the Arts, Taiwan',
        period: 'Sep 2016 – Sep 2020',
        details: [
          'Trained in composition, colour and visual hierarchy across painting, drawing and ink painting.',
          'Studied animation, making short animated works with attention to motion, timing and rhythm.',
          'Designed portfolio layouts and prepared artwork for print and web in Adobe Photoshop.',
          'Co-organised and curated exhibitions, coordinating artists and setup to meet fixed opening dates.',
        ],
      },
      {
        heading: 'Koojiu Game: Interactive Colouring Web Game',
        place: 'Personal project',
        details: [
          'Hand-illustrated and coded a browser game with drag-and-drop decorating, CSS animations and PNG/PDF export.',
          'Built with vanilla JavaScript and Canvas.',
        ],
        link: { label: 'Play the game', href: 'https://play.koojiu.com/gingerbread/' },
      },
      {
        heading: 'Creative AI',
        place: 'Ongoing practice',
        details: [
          'Learning ComfyUI and exploring image workflows, bringing a painter’s eye to prompt design.',
        ],
      },
    ],
    // Add artworks here once the images are in public/media/art/, for example:
    // gallery: [{ title: 'Harbour', medium: 'Oil on canvas', year: '2019', src: 'media/art/harbour.jpg' }],
  },
  {
    id: 'developer',
    numeral: 'II',
    name: 'Developer',
    art: 'code',
    intro:
      'I build across the stack with a designer’s eye: Angular and React on the front, C# and ASP.NET Core behind it, and code a team can keep working on.',
    entries: [
      {
        heading: 'Software Developer (Internship)',
        place: 'Bosch Manufacturing Solutions · Stuttgart',
        period: 'Aug 2025 – Jan 2026',
        details: [
          'Developed and extended front-end components with Angular and TypeScript.',
          'Built backend features with C# and ASP.NET Core, including database integration with PostgreSQL and MongoDB.',
          'Analysed and fixed bugs across the full stack and optimised existing features.',
          'Gathered requirements and moderated alignment meetings within international development teams.',
          'Wrote and maintained technical documentation, and deployed applications with Docker.',
        ],
      },
      {
        heading: 'Web3 Front-end Engineer (Internship)',
        place: 'Crypto Arsenal · Remote, part-time',
        period: 'Feb 2025 – Jan 2026',
        details: [
          'Built and maintained a component library of basic and composite UI components.',
          'Developed website components with React, TypeScript and Tailwind, documented in Storybook.',
          'Worked in agile sprints: planning, Scrum meetings, reviews and implementation.',
          'Managed code with Git: branches, pull requests and code reviews.',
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
      'Computational linguistics is where language meets code. It taught me to think about what machines understand, and what they miss.',
    entries: [
      {
        heading: 'B.A. International Studies in Computational Linguistics (ISCL)',
        place: 'Eberhard Karls Universität Tübingen, Germany',
        period: 'Oct 2022 – Sep 2026',
        details: [
          'Programming and scripting in Python and Java.',
          'Machine learning, neural networks and NLP: a solid foundation for evaluating and working with AI tools.',
          'Built several websites for different use cases with HTML, CSS and JavaScript.',
        ],
      },
      {
        heading: 'Bachelor’s Thesis: LLMs and Taiwanese Proverbs',
        place: 'University of Tübingen',
        details: [
          'Evaluated four large language models on 468 Taiwanese proverbs.',
          'Built the datasets, designed the prompts and automated scoring with BERTScore.',
          'Ran statistical analyses (Friedman, Wilcoxon, McNemar) in Python.',
        ],
        link: {
          label: 'Data and analyses on GitHub',
          href: 'https://github.com/yangkathyde/bachelor-thesis-taiwanese-proverbs',
        },
      },
      {
        heading: 'Student Research Assistant: Lexical Tones in Mandarin',
        place: 'University of Tübingen',
        period: 'Feb 2024 – Apr 2024',
        details: [
          'Cleaned and analysed large spontaneous-speech datasets in R, including outlier filtering.',
          'Presented results in structured tables and charts.',
        ],
      },
    ],
  },
];
