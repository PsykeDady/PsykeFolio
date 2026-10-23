import { PersonalData } from '../model/personal-data.model';
import { CardsService } from './cards.service';
import { SearchService } from './search.service';

describe('SearchService', () => {
  const cardsService = new CardsService();
  const search = new SearchService(cardsService);

  const skillsCard = cardsService.cards.find(card => card.title === 'Skills');
  const educationCard = cardsService.cards.find(card => card.title === 'Istruzione');

  afterEach(() => {
    search.clear();
  });

  it('stays inactive for empty or too short queries', () => {
    expect(search.isActive()).toBe(false);

    search.setQuery('j');

    expect(search.isActive()).toBe(false);
    expect(search.matchCount()).toBe(0);
  });

  it('matches rows regardless of case and accents', () => {
    search.setQuery('attivita');

    expect(search.matches('Attività svolte:')).toBe(true);

    search.setQuery('CERTIFICAZIONE');

    expect(search.matches('Certificazione React.js')).toBe(true);
    expect(search.matches('Attività svolte:')).toBe(false);
  });

  it('hides rows that do not contain the term', () => {
    search.setQuery('java');

    const java = skillsCard?.personal_data.find(row => row.personal.key === 'Java (versioni da 6 a 14)');
    const python = skillsCard?.personal_data.find(row => row.personal.key === 'python (versione 3)');

    expect(java && search.rowVisible(java, 'Skills')).toBe(true);
    expect(python && search.rowVisible(python, 'Skills')).toBe(false);
  });

  it('keeps every row of a card whose title matches', () => {
    search.setQuery('skills');

    expect(skillsCard && search.cardVisible(skillsCard)).toBe(true);
    expect(skillsCard?.personal_data.every(row => search.rowVisible(row, 'Skills'))).toBe(true);
    expect(educationCard && search.cardVisible(educationCard)).toBe(false);
  });

  it('counts matching rows', () => {
    search.setQuery('inkscape');

    expect(search.matchCount()).toBe(1);
  });

  it('keeps separators visible so the layout does not collapse', () => {
    search.setQuery('java');

    expect(search.rowVisible(PersonalData.H_SEP)).toBe(true);
    expect(search.rowVisible(PersonalData.PBREAK)).toBe(true);
  });

  it('shows everything again after clearing', () => {
    search.setQuery('java');
    search.clear();

    expect(search.isActive()).toBe(false);
    expect(search.query()).toBe('');
    expect(search.cardVisible(educationCard!)).toBe(true);
  });
});
