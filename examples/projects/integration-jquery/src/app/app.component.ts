import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';

declare var kendo: any;

@Component({
    imports: [RouterLink, RouterOutlet, KENDO_BUTTONS],
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent  {
    constructor() {
        if (window !== undefined) {
            (window as any).$ = kendo.jQuery;
        }
    }
}
