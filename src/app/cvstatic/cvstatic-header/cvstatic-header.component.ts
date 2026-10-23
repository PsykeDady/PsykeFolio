import { NgFor } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { PersonalData } from "../../../model/personal-data.model";
import { PersonalDataService } from "../../../services/personal-data.service";

@Component({
        selector:"cvstatic-header",
        imports:[NgFor],
        templateUrl:"./cvstatic-header.component.html",
        styleUrl:"./cvstatic-header.component.css"
}) export class CVStaticHeader implements OnInit {
	updated:string="23/10/2026"
	name:string="";
	description:string="";
	personal_data:PersonalData[]=[]; 

	constructor(private personalDataService:PersonalDataService){}

	public ngOnInit(): void {
		if(this.personalDataService.personal_data && this.personalDataService.personal_data.length>1){
			for(let i of this.personalDataService.personal_data){
				if(i.personal.key==="name"){
					this.name=i.personal.value
				} else if (i.personal.key==="description"){
					this.description=i.personal.value
				} else {
					this.personal_data.push(i);
				}
			}
		}
	}
}
