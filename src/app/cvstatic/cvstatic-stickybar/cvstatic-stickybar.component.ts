import { NgFor, NgIf } from "@angular/common";
import { Component } from "@angular/core";
import { Card } from "../../../model/card.model";
import { CardsService } from "../../../services/cards.service";

@Component({
        selector:"cvstatic-stickybar",
        imports:[NgFor, NgIf],
        templateUrl:"./cvstatic-stickybar.component.html",
        styleUrl:'./cvstatic-stickybar.component.css'
})
export class CVStaticStickyBar {

        private static readonly SCROLL_GAP = 16;

        constructor(public cardsService : CardsService){

        }

        scrollToCard(card:Card):void{
                let cardEl : HTMLElement | null = document.getElementById(`card-${card.title.split(' ').join('-')}`)
                if(cardEl==null){
                        return;
                }
                window.scrollTo({top:this.cardTop(cardEl), behavior:"smooth"})
        }

        private cardTop(cardEl:HTMLElement):number{
                let nav : HTMLElement | null = document.querySelector("nav.sticky-top")
                let offset : number = (nav?.offsetHeight ?? 0) + CVStaticStickyBar.SCROLL_GAP
                let top : number = cardEl.getBoundingClientRect().top + window.scrollY - offset
                return top<0?0:top
        }
}