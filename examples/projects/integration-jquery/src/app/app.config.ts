import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';

import { OtherComponent } from './other.component';
import { TestDatePickerComponent } from './test-date-picker.component';
import { TestDiagramComponent } from './test-diagram.component';
import { TestEditorComponent } from './test-editor.component';
import { TestGanttComponent } from './test-gantt.component';
import { TestGridComponent } from './test-grid.component';
import { TestSchedulerComponent } from './test-scheduler.component';
import { TestSliderComponent } from './test-slider.component';
import { TestSplitterComponent } from './test-splitter.component';
import { TestSpreadsheetComponent } from './test-spreadsheet.component';

const routes: Routes = [
  { path: 'other', component: OtherComponent },
  { path: 'k1-date-picker', component: TestDatePickerComponent },
  { path: 'k1-editor', component: TestEditorComponent },
  { path: 'k2-slider', component: TestSliderComponent },
  { path: 'k1-scheduler', component: TestSchedulerComponent },
  { path: 'k1-gantt', component: TestGanttComponent },
  { path: 'k1-diagram', component: TestDiagramComponent },
  { path: 'k2-grid', component: TestGridComponent },
  { path: 'k1-splitter', component: TestSplitterComponent },
  { path: 'k1-spreadsheet', component: TestSpreadsheetComponent },
  { path: '', redirectTo: '/k1-diagram', pathMatch: 'full' },
  { path: '**', component: TestDatePickerComponent }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};
