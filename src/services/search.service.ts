import { Injectable, computed, signal } from "@angular/core";
import { Card } from "../model/card.model";
import { PersonalData } from "../model/personal-data.model";
import { CardsService } from "./cards.service";

@Injectable()
export class SearchService {

        private static readonly MIN_QUERY_LENGTH = 2;

        private readonly querySignal = signal("");

        readonly query = this.querySignal.asReadonly();

        readonly isActive = computed<boolean>(() =>
                this.normalize(this.querySignal()).length >= SearchService.MIN_QUERY_LENGTH
        );

        readonly matchCount = computed<number>(() => {
                if (!this.isActive()) {
                        return 0;
                }
                let count = 0;
                for (const card of this.cardsService.cards) {
                        if (this.matches(card.title)) {
                                count++;
                        }
                        for (const row of card.personal_data) {
                                if (!SearchService.isSeparator(row) && this.rowMatches(row)) {
                                        count++;
                                }
                        }
                }
                return count;
        });

        constructor(private readonly cardsService: CardsService) {

        }

        public setQuery(query: string): void {
                this.querySignal.set(query);
        }

        public clear(): void {
                this.querySignal.set("");
        }

        public matches(text: string | null | undefined): boolean {
                if (!this.isActive()) {
                        return true;
                }
                if (text == null || text.length === 0) {
                        return false;
                }
                return this.normalize(text).includes(this.normalize(this.querySignal()));
        }

        public rowVisible(row: PersonalData, cardTitle?: string): boolean {
                if (!this.isActive()) {
                        return true;
                }
                if (SearchService.isSeparator(row)) {
                        return true;
                }
                if (cardTitle != null && this.matches(cardTitle)) {
                        return true;
                }
                return this.rowMatches(row);
        }

        public cardVisible(card: Card): boolean {
                if (!this.isActive()) {
                        return true;
                }
                if (this.matches(card.title)) {
                        return true;
                }
                return card.personal_data.some(row => !SearchService.isSeparator(row) && this.rowMatches(row));
        }

        private rowMatches(row: PersonalData): boolean {
                const personal = row.personal;
                return this.matches(personal.key)
                        || this.matches(personal.value)
                        || this.matches(personal.others_label)
                        || (personal.others ?? []).some(other => this.matches(other));
        }

        private static isSeparator(row: PersonalData): boolean {
                return row === PersonalData.H_SEP || row === PersonalData.PBREAK || row === PersonalData.EMPTY;
        }

        private normalize(text: string): string {
                return text
                        .normalize("NFD")
                        .replace(/\p{Diacritic}/gu, "")
                        .toLowerCase()
                        .trim();
        }
}
