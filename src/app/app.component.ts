import { Component } from '@angular/core';

import { CVStatic } from './cvstatic/cvstatic.component';

@Component({
        selector: 'app-root',
        imports: [CVStatic],
        templateUrl: './app.component.html',
        styleUrl: './app.component.css'
})
export class AppComponent {
	title = 'PsykeFolio';
}
