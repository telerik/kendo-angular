import { Component } from '@angular/core';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { KENDO_PDFEXPORT } from '@progress/kendo-angular-pdf-export';
import { InvoiceRow } from './invoice-row';
import { invoiceData } from './invoice-data';
import { InvoiceComponent } from './invoice.component';

@Component({
  selector: 'app-root',
  imports: [KENDO_BUTTONS, KENDO_PDFEXPORT, InvoiceComponent],
  template: `
    <div class="example-config">
      <button kendoButton (click)="pdf.saveAs('invoice.pdf')">
        Save As PDF...
      </button>
    </div>

    <kendo-pdf-export #pdf paperSize="A4" margin="2cm">
      <app-invoice [data]="data"></app-invoice>
    </kendo-pdf-export>
  `,
  styles: [`
    @font-face {
      font-family: 'DejaVu Sans';
      src: url('../assets/DejaVuSans.ttf') format('truetype');
    }

    kendo-pdf-export {
      font-family: "DejaVu Sans", "Arial", sans-serif;
      font-size: 12px;
    }
  `]
})
export class AppComponent {
  data: InvoiceRow[] = invoiceData;
}
