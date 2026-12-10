import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { PATHS, Path } from './content';

type PathId = Path['id'];

interface SkillSuit {
  numeral: string;
  suit: string;
  skills: string[];
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly year = new Date().getFullYear();

  /** Day or night. index.html sets the starting value before Angular loads. */
  protected readonly theme = signal<'day' | 'night'>(
    document.documentElement.dataset['theme'] === 'night' ? 'night' : 'day',
  );
  protected readonly paths = PATHS;

  /** The three cards in the order they lie on the table, shuffled for every visit. */
  protected readonly order = signal<Path[]>(shuffle(PATHS));

  /** The card being turned over right now. */
  protected readonly flippingId = signal<PathId | null>(null);
  protected readonly flipped = computed(() => this.paths.find((p) => p.id === this.flippingId()));

  /** The card the visitor drew. Null shows the table; set, it shows the main page. */
  protected readonly chosenId = signal<PathId | null>(cardInUrl());
  protected readonly chosen = computed(() => this.paths.find((p) => p.id === this.chosenId()));

  /** How long the turned card stays on the table before the main page opens (ms). */
  revealDelay = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 900 : 1700;

  /** Sun rays on the card back, in degrees. */
  protected readonly rays = Array.from({ length: 24 }, (_, i) => i * 15);

  private readonly hand = viewChild<ElementRef<HTMLElement>>('hand');
  private revealTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Browser back/forward moves between the table and a drawn card.
    const onPopState = () => this.showCard(cardInUrl());
    addEventListener('popstate', onPopState);
    destroyRef.onDestroy(() => {
      removeEventListener('popstate', onPopState);
      clearTimeout(this.revealTimer);
    });

    afterNextRender(() => {
      if (globalThis.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches) {
        destroyRef.onDestroy(this.followPointer());
      }
    });
  }

  protected readonly suits: SkillSuit[] = [
    {
      numeral: 'I',
      suit: 'Front-end',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'TypeScript',
        'Angular',
        'React',
        'Tailwind',
        'Storybook',
      ],
    },
    {
      numeral: 'II',
      suit: 'Back-end & Tools',
      skills: [
        'C#',
        'ASP.NET Core',
        'PostgreSQL',
        'MongoDB',
        'Docker',
        'Git & GitHub',
        'Azure DevOps',
      ],
    },
    {
      numeral: 'III',
      suit: 'Language & AI',
      skills: [
        'Python',
        'Java',
        'R',
        'NLP',
        'LLM evaluation',
        'Prompt design',
        'ComfyUI (learning)',
      ],
    },
    {
      numeral: 'IV',
      suit: 'Art & Design',
      skills: [
        'Fine art (B.F.A.)',
        'Painting, drawing & ink',
        'Animation',
        'Adobe Photoshop',
        'Figma',
        'Procreate',
        'Blender',
      ],
    },
    {
      numeral: 'V',
      suit: 'Tongues',
      skills: [
        'Mandarin (native)',
        'Taiwanese Hokkien (native)',
        'English (C1, professional)',
        'German (B2, telc B1 certified)',
      ],
    },
  ];

  /** Turn a card over, let the visitor see it, then open the main page. */
  protected flip(id: PathId): void {
    if (this.flippingId()) return;
    this.flippingId.set(id);
    this.revealTimer = setTimeout(() => {
      history.pushState(null, '', `?card=${id}`);
      this.showCard(id);
    }, this.revealDelay);
  }

  /** Back to the table, with the cards shuffled again. */
  protected chooseAnother(): void {
    if (this.chosenId() === null) return;
    history.pushState(null, '', location.pathname);
    this.showCard(null);
  }

  private showCard(id: PathId | null): void {
    clearTimeout(this.revealTimer);
    if (id === null) this.order.set(shuffle(PATHS));
    this.flippingId.set(null);
    this.chosenId.set(id);
    scrollTo?.(0, 0);
  }

  /**
   * Moves the palm-reading hand with the pointer. It writes straight to the element's style
   * so moving the mouse doesn't re-render the page. Returns a function that stops it.
   */
  private followPointer(): () => void {
    let lastX = 0;
    let settle: ReturnType<typeof setTimeout> | undefined;

    const move = (e: PointerEvent) => {
      const el = this.hand()?.nativeElement;
      if (!el) return;
      const target = e.target instanceof Element ? e.target : null;
      el.classList.toggle('show', !!target?.closest('.table') && !target?.closest('.nav'));
      el.classList.toggle('over', !!target?.closest('.choice'));
      el.style.setProperty('--x', `${e.clientX}px`);
      el.style.setProperty('--y', `${e.clientY}px`);
      // Lean the hand into the direction it moves, then let it straighten up.
      const tilt = Math.max(-14, Math.min(14, (e.clientX - lastX) * 0.9));
      el.style.setProperty('--tilt', `${tilt}deg`);
      lastX = e.clientX;
      clearTimeout(settle);
      settle = setTimeout(() => el.style.setProperty('--tilt', '0deg'), 120);
    };
    const press = (down: boolean) => () =>
      this.hand()?.nativeElement.classList.toggle('press', down);
    const hide = () => this.hand()?.nativeElement.classList.remove('show');
    const down = press(true);
    const up = press(false);

    document.addEventListener('pointermove', move);
    document.addEventListener('pointerdown', down);
    document.addEventListener('pointerup', up);
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      clearTimeout(settle);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }

  protected toggleTheme(): void {
    const next = this.theme() === 'day' ? 'night' : 'day';
    this.theme.set(next);
    document.documentElement.dataset['theme'] = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private browsing can block storage; the switch still works for this visit.
    }
  }
}

/** The card named in the address, as in ?card=artist, so a drawn card can be shared. */
function cardInUrl(): PathId | null {
  const id = new URLSearchParams(location.search).get('card');
  return PATHS.some((p) => p.id === id) ? (id as PathId) : null;
}

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
