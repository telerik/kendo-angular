import '@progress/kendo-ui/kendo.pivotgrid.js';
import '@progress/kendo-ui/kendo.pivot.fieldmenu.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideZoneChangeDetection } from '@angular/core';

import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [provideZoneChangeDetection({ eventCoalescing: true })]
}).catch(err => console.error(err));
