import { NgFor, NgIf } from "@angular/common";
import { Component } from "@angular/core";
import { Card } from "../../model/card.model";
import { CardsService } from "../../services/cards.service";
import { SearchService } from "../../services/search.service";

import { CVStaticHeader } from "./cvstatic-header/cvstatic-header.component";
import { CVStaticStickyBar } from "./cvstatic-stickybar/cvstatic-stickybar.component";
import { CvStaticQrcodeComponent } from "./qrcode/cvstatic.qrcode.component";
import { PersonalCard } from "../personal-card/personal-card.component";

@Component({
        selector:"cvstatic",
        imports:[NgFor, NgIf, CVStaticHeader, CVStaticStickyBar, CvStaticQrcodeComponent, PersonalCard],
        templateUrl:"./cvstatic.component.html",
        styleUrls:["./cvstatic.component.css"]
}) export class CVStatic {
        cards:Card[]=[];
        constructor(cardService:CardsService, public search:SearchService){
                this.cards=cardService.cards;
        }
}
