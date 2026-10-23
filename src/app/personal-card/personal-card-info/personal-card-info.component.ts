import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from "@angular/common";
import { Component,Input } from "@angular/core";
import { PersonalData } from "../../../model/personal-data.model";
import { HighlightPipe } from "../../../pipe/highlight.pipe";
import { LevelPipe } from "../../../pipe/levels.pipe";
import { MarkdownPipe } from "../../../pipe/markdown.pipe";
import { SearchService } from "../../../services/search.service";

@Component({
        selector:"personal-card-info",
        imports:[NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, HighlightPipe, LevelPipe, MarkdownPipe],
        templateUrl:"./personal-card-info.component.html",
        styleUrl:'./personal-card-info.component.css'
}) export class PersonalCardInfo {
        @Input()
        personalData: PersonalData[]=[]

        @Input()
        cardTitle:string=""

        @Input()
        columns:number=1

        PersonalData: typeof PersonalData = PersonalData ;

        constructor(public search:SearchService){

        }

        percentinfo(value:string):number{
                return 25*parseInt(value);
        }
}
