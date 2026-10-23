import { TestBed } from '@angular/core/testing';

import { AppComponent } from './app.component';
import { CardsService } from '../services/cards.service';
import { PersonalDataService } from '../services/personal-data.service';
import { SearchService } from '../services/search.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [CardsService, PersonalDataService, SearchService],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render header and cards', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('cvstatic-header')).toBeTruthy();
    expect(compiled.querySelector('cvstatic-stickybar')).toBeTruthy();
    expect(compiled.textContent).toContain('Davide Galati');
    expect(compiled.textContent).toContain('Stato attuale e contatti');
  });
});
