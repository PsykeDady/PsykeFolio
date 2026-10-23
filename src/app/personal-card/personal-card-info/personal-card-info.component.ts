import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from "@angular/common";
import { Component,Input } from "@angular/core";
import { PersonalData } from "../../../model/personal-data.model";
import { LevelPipe } from "../../../pipe/levels.pipe";
import { MarkdownPipe } from "../../../pipe/markdown.pipe";

@Component({
        selector:"personal-card-info",
        imports:[NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, LevelPipe, MarkdownPipe],
        templateUrl:"./personal-card-info.component.html",
        styleUrl:'./personal-card-info.component.css'
}) export class PersonalCardInfo {
	@Input()
	personalData: PersonalData[]=[]

	PersonalData: typeof PersonalData = PersonalData ;

	percentinfo(value:string):number{
		return 25*parseInt(value);
	}
}
