import { Component, Input } from '@angular/core';
import { Card } from '../../model/card.model';

import { PersonalCardInfo } from './personal-card-info/personal-card-info.component';

@Component({
        selector:"personal-card",
        imports:[PersonalCardInfo],
        templateUrl:'./personal-card.component.html',
        styleUrl:'./personal-card.component.css',
        host:{'[class.no-print-break]':'!card.printBreakAfter'}
})
export class PersonalCard{

        @Input()
        card:Card=new Card("","",[]); 

        get cardId():string{
                return `card-${this.card.title.split(' ').join('-')}`
        }

}
