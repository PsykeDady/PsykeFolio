import { NgClass, NgFor, NgIf, NgStyle, NgSwitch, NgSwitchCase, NgSwitchDefault } from "@angular/common";
import { Component,Input } from "@angular/core";
import { PersonalData } from "../../../model/personal-data.model";
import { LevelPipe } from "../../../pipe/levels.pipe";
import { MarkdownPipe } from "../../../pipe/markdown.pipe";

@Component({
        selector:"personal-card-info",
        imports:[NgClass, NgFor, NgIf, NgStyle, NgSwitch, NgSwitchCase, NgSwitchDefault, LevelPipe, MarkdownPipe],
        templateUrl:"./personal-card-info.component.html",
        styleUrl:'./personal-card-info.component.css'
}) export class PersonalCardInfo {
	@Input()
	personalData: PersonalData[]=[]

	PersonalData: typeof PersonalData = PersonalData ;

	percentinfo(value:string, revert?:true):number{
		let percent=25*parseInt(value);
		percent=revert?100-percent:percent
		return percent;
	} 

	generateLinear(value:string):{
					[klass: string]: any;
				} | null | undefined {
		let nvalue:number = this.percentinfo(value);
		return nvalue==100? {'backgroundColor':'var(--secondary-dark-color)'} :
					nvalue==0? {'backgroundColor':'var(--secondary-light-color)'}:
					{'background':`linear-gradient(to right, var(--secondary-dark-color) 0%, var(--secondary-dark-color) ${nvalue}%, var(--secondary-light-color) 0%,var(--secondary-light-color) 100%)`};
	}
}