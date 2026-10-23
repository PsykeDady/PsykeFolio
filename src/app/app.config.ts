import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';

import { CardsService } from '../services/cards.service';
import { PersonalDataService } from '../services/personal-data.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    CardsService,
    PersonalDataService,
  ],
};
