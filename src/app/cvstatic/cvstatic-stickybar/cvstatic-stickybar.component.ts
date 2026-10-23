import { NgFor, NgIf } from "@angular/common";
import { Component, OnDestroy, OnInit, signal } from "@angular/core";
import { Card } from "../../../model/card.model";
import { CardsService } from "../../../services/cards.service";

@Component({
        selector:"cvstatic-stickybar",
        imports:[NgFor, NgIf],
        templateUrl:"./cvstatic-stickybar.component.html",
        styleUrl:'./cvstatic-stickybar.component.css'
})
export class CVStaticStickyBar implements OnInit, OnDestroy {

        private static readonly SCROLL_GAP = 16;

        readonly activeId = signal<string|null>(null);

        private observer?: IntersectionObserver;

        constructor(public cardsService : CardsService){

        }

        public ngOnInit(): void {
                queueMicrotask(()=>this.observeCards())
        }

        public ngOnDestroy(): void {
                this.observer?.disconnect()
        }

        cardId(card:Card):string{
                return `card-${card.title.split(' ').join('-')}`
        }

        scrollToTop(event?:Event):void{
                event?.preventDefault()
                window.scrollTo({top:0, behavior:this.scrollBehavior()})
        }

        scrollToCard(card:Card):void{
                let cardEl : HTMLElement | null = document.getElementById(this.cardId(card))
                if(cardEl==null){
                        return;
                }
                window.scrollTo({top:this.cardTop(cardEl), behavior:this.scrollBehavior()})
        }

        private cardTop(cardEl:HTMLElement):number{
                let nav : HTMLElement | null = document.querySelector("nav.cv-nav")
                let offset : number = (nav?.offsetHeight ?? 0) + CVStaticStickyBar.SCROLL_GAP
                let top : number = cardEl.getBoundingClientRect().top + window.scrollY - offset
                return top<0?0:top
        }

        private scrollBehavior():ScrollBehavior{
                return typeof matchMedia==="function" && matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"
        }

        private observeCards():void{
                if(typeof IntersectionObserver==="undefined"){
                        return;
                }
                this.observer = new IntersectionObserver((entries)=>{
                        let best : IntersectionObserverEntry | null = null
                        for(let entry of entries){
                                if(entry.isIntersecting && (best==null || entry.boundingClientRect.top < best.boundingClientRect.top)){
                                        best = entry
                                }
                        }
                        if(best!=null){
                                this.activeId.set(best.target.id)
                        }
                }, {rootMargin:"-72px 0px -60% 0px"})
                for(let card of this.cardsService.cards){
                        let cardEl : HTMLElement | null = document.getElementById(this.cardId(card))
                        if(cardEl!=null){
                                this.observer.observe(cardEl)
                        }
                }
        }
}
