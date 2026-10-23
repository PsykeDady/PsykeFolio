import { Card } from '../../../model/card.model';
import { CardsService } from '../../../services/cards.service';
import { CVStaticStickyBar } from './cvstatic-stickybar.component';

describe('CVStaticStickyBar', () => {
  const service = new CardsService();
  const bar = new CVStaticStickyBar(service);
  const card = new Card('Esperienze Lavorative', 'fa fa-briefcase', []);

  const addCardElement = (id: string, top: number): HTMLElement => {
    const el = document.createElement('div');
    el.id = id;
    document.body.appendChild(el);
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect);
    return el;
  };

  const setScrollY = (value: number): void => {
    Object.defineProperty(window, 'scrollY', { value, configurable: true });
  };

  afterEach(() => {
    document.body.innerHTML = '';
    setScrollY(0);
    vi.restoreAllMocks();
  });

  it('builds the DOM id of a card', () => {
    expect(bar.cardId(card)).toBe('card-Esperienze-Lavorative');
  });

  it('scrolls to the absolute card position in a single jump', () => {
    addCardElement('card-Esperienze-Lavorative', 500);
    setScrollY(200);
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    bar.scrollToCard(card);

    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(scrollTo).toHaveBeenCalledWith({ top: 684, behavior: 'smooth' });
  });

  it('subtracts the sticky navbar height from the target position', () => {
    addCardElement('card-Esperienze-Lavorative', 500);
    const nav = document.createElement('nav');
    nav.className = 'cv-nav';
    Object.defineProperty(nav, 'offsetHeight', { value: 60 });
    document.body.appendChild(nav);
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    bar.scrollToCard(card);

    expect(scrollTo).toHaveBeenCalledWith({ top: 424, behavior: 'smooth' });
  });

  it('clamps the target position to zero', () => {
    addCardElement('card-Esperienze-Lavorative', 10);
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    bar.scrollToCard(card);

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('does nothing when the card is not rendered', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    bar.scrollToCard(card);

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('scrolls back to the top when the brand is clicked', () => {
    setScrollY(2400);
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const event = new MouseEvent('click', { cancelable: true });

    bar.scrollToTop(event);

    expect(event.defaultPrevented).toBe(true);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('survives environments without IntersectionObserver', () => {
    expect(() => bar.ngOnInit()).not.toThrow();
    expect(bar.activeId()).toBeNull();
  });
});
