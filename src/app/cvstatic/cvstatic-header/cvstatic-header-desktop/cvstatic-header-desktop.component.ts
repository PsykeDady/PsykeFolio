import { NgFor } from "@angular/common";
import { Component, Input } from "@angular/core";
import { PersonalData } from "../../../../model/personal-data.model";

@Component({
        selector:"cvstatic-header-desktop",
        imports:[NgFor],
        templateUrl:"./cvstatic-header-desktop.component.html",
        styleUrls:["../cvstatic-header.component.css","./cvstatic-header-desktop.component.css"]
}) export class CVStaticHeaderDesktop {
	@Input()
	updated:string="";

	@Input()
	name:string="";

	@Input()
	description:string="";
	
	@Input("personal_data")
	personal_data:PersonalData[]= []

}
