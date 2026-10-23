import { NgFor, NgIf } from "@angular/common";
import { Component, ElementRef, OnDestroy, OnInit, ViewChild, signal } from "@angular/core";
import { Card } from "../../../model/card.model";
import { CardsService } from "../../../services/cards.service";
import { SearchService } from "../../../services/search.service";

@Component({
        selector:"cvstatic-stickybar",
        imports:[NgFor, NgIf],
        templateUrl:"./cvstatic-stickybar.component.html",
        styleUrl:'./cvstatic-stickybar.component.css'
})
export class CVStaticStickyBar implements OnInit, OnDestroy {

        private static readonly SCROLL_GAP = 16;

        readonly activeId = signal<string|null>(null);

        @ViewChild("searchBox")
        searchBox?:ElementRef<HTMLInputElement>;

        private observer?: IntersectionObserver;

        constructor(public cardsService : CardsService, public search : SearchService){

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

        onQuery(event:Event):void{
                this.search.setQuery((event.target as HTMLInputElement).value)
        }

        clearQuery():void{
                this.search.clear()
                if(this.searchBox!=null){
                        this.searchBox.nativeElement.value=""
                }
        }

        onKeydown(event:KeyboardEvent):void{
                if(event.key==="Escape"){
                        this.clearQuery()
                        return
                }
                if(event.key!=="/"){
                        return
                }
                const target = event.target as HTMLElement | null
                if(target!=null && (target.tagName==="INPUT" || target.tagName==="TEXTAREA")){
                        return
                }
                event.preventDefault()
                this.searchBox?.nativeElement.focus()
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
                this.observer?.disconnect()
                const visible = new Set<HTMLElement>()
                let line = 0
                this.observer = new IntersectionObserver((entries)=>{
                        for(let entry of entries){
                                if(entry.rootBounds!=null){
                                        line = entry.rootBounds.top
                                }
                                if(entry.isIntersecting){
                                        visible.add(entry.target as HTMLElement)
                                } else {
                                        visible.delete(entry.target as HTMLElement)
                                }
                        }
                        let best : HTMLElement | null = null
                        let bestDistance = Number.POSITIVE_INFINITY
                        for(let cardEl of visible){
                                let distance = Math.abs(cardEl.getBoundingClientRect().top - line)
                                if(distance < bestDistance){
                                        bestDistance = distance
                                        best = cardEl
                                }
                        }
                        if(best!=null){
                                this.activeId.set(best.id)
                        }
                }, {rootMargin:"-100px 0px -60% 0px"})
                for(let index=0; index<this.cardsService.cards.length; index++){
                        if(index===0){
                                continue
                        }
                        let cardEl : HTMLElement | null = document.getElementById(this.cardId(this.cardsService.cards[index]))
                        if(cardEl!=null){
                                this.observer.observe(cardEl)
                        }
                }
        }
}
