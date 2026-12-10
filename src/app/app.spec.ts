import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  beforeEach(() => {
    history.replaceState(null, '', '/');
    // jsdom has no scrolling.
    window.scrollTo = () => undefined;
  });

  async function render() {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.revealDelay = 0;
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const cards = () => [...el.querySelectorAll<HTMLButtonElement>('.choice')];
    /** Turn over the card at this place on the table; returns the name revealed. */
    const flip = async (place: number) => {
      const card = cards()[place];
      card.click();
      fixture.detectChanges();
      const name = card.querySelector('.front .label')?.textContent?.trim();
      await new Promise((r) => setTimeout(r));
      fixture.detectChanges();
      return name!;
    };
    /** Turn over whichever card turns out to be this one. */
    const draw = async (name: string) => {
      const place = cards().findIndex((c) => c.textContent?.includes(name));
      return flip(place);
    };
    return { fixture, el, cards, flip, draw };
  }

  it('should welcome visitors with three face-down cards and nothing else', async () => {
    const { el, cards } = await render();
    expect(el.querySelector('h1')?.textContent).toContain("Welcome to Kai-Hui's portfolio");
    expect(cards().length).toBe(3);
    expect(cards().map((c) => c.getAttribute('aria-label'))).toEqual([
      'Card 1, face down',
      'Card 2, face down',
      'Card 3, face down',
    ]);
    const names = cards().map((c) => c.querySelector('.front .label')?.textContent?.trim());
    expect(names.sort()).toEqual(['Artist', 'Developer', 'Linguist']);
    expect(el.querySelector('#reading')).toBeNull();
    expect(el.querySelector('#about')).toBeNull();
  });

  it('should open the main page for whichever card is turned over', async () => {
    const { el, flip } = await render();
    const name = await flip(1);
    expect(el.querySelector('.choices')).toBeNull();
    expect(el.querySelector('#reading h2')?.textContent).toContain(`The ${name}`);
    expect(el.querySelector('#about')).not.toBeNull();
    expect(el.querySelector('#contact')).not.toBeNull();
    expect(location.search).toBe(`?card=${name.toLowerCase()}`);
  });

  it('should show art training and the Koojiu game for the Artist', async () => {
    const { el, draw } = await render();
    await draw('Artist');
    const reading = el.querySelector('#reading')!;
    expect(reading.textContent).toContain('Taipei National University of the Arts');
    const link = reading.querySelector<HTMLAnchorElement>('.entry-link');
    expect(link?.href).toBe('https://play.koojiu.com/gingerbread/');
    expect(reading.querySelector('.gallery')).toBeNull();
  });

  it('should show two roles for the Developer', async () => {
    const { el, draw } = await render();
    await draw('Developer');
    const entries = el.querySelectorAll('#reading .entry');
    expect(entries.length).toBe(2);
    expect(entries[0].textContent).toContain('Bosch Manufacturing Solutions');
    expect(entries[1].textContent).toContain('Crypto Arsenal');
    expect(el.querySelector('#reading .gallery')).toBeNull();
  });

  it('should let visitors go back and choose another card', async () => {
    const { fixture, el, cards, draw } = await render();
    await draw('Linguist');
    expect(el.querySelector('#reading')?.textContent).toContain('University of Tübingen');

    const again = [...el.querySelectorAll<HTMLButtonElement>('button')].find((b) =>
      b.textContent?.includes("I'd love to choose another card"),
    )!;
    again.click();
    fixture.detectChanges();
    expect(el.querySelector('#reading')).toBeNull();
    expect(cards().length).toBe(3);
    expect(location.search).toBe('');
  });

  it('should open straight onto a card named in the link', async () => {
    history.replaceState(null, '', '/?card=developer');
    const { el } = await render();
    expect(el.querySelector('#reading h2')?.textContent).toContain('The Developer');
  });

  it('should switch between day and night and remember the choice', async () => {
    document.documentElement.dataset['theme'] = 'day';
    localStorage.removeItem('theme');
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const toggle = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '.theme-toggle',
    )!;
    expect(toggle.getAttribute('aria-label')).toBe('Switch to night mode');

    toggle.click();
    fixture.detectChanges();
    expect(document.documentElement.dataset['theme']).toBe('night');
    expect(localStorage.getItem('theme')).toBe('night');
    expect(toggle.getAttribute('aria-label')).toBe('Switch to day mode');

    toggle.click();
    fixture.detectChanges();
    expect(document.documentElement.dataset['theme']).toBe('day');
  });
});
