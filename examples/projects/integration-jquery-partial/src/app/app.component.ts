import { Component, ViewChild, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { products } from './products';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit, OnDestroy {
    @ViewChild('pivot', { static: false }) pivot: ElementRef<HTMLDivElement>;

    private pivotGrid?: kendo.ui.PivotGrid;

    ngAfterViewInit() {
        this.pivotGrid = new kendo.ui.PivotGrid(this.pivot.nativeElement, {
            filterable: true,
            columnWidth: 120,
            height: 570,
            dataSource: {
                data: products,
                schema: {
                    model: {
                        fields: {
                            ProductName: { type: 'string' },
                            UnitPrice: { type: 'number' },
                            UnitsInStock: { type: 'number' },
                            Discontinued: { type: 'boolean' },
                            CategoryName: { field: 'Category.CategoryName' }
                        }
                    },
                    cube: {
                        dimensions: {
                            ProductName: { caption: 'All Products' },
                            CategoryName: { caption: 'All Categories' },
                            Discontinued: { caption: 'Discontinued' }
                        },
                        measures: {
                            Sum: { field: 'UnitPrice', format: '{0:c}', aggregate: 'sum' },
                            Average: { field: 'UnitPrice', format: '{0:c}', aggregate: 'average' }
                        }
                    }
                },
                columns: [{ name: 'CategoryName', expand: true }, { name: 'ProductName' }],
                rows: [{ name: 'Discontinued', expand: true }],
                measures: ['Sum']
            }
        });
    }

    ngOnDestroy(): void {
        this.pivotGrid?.destroy();
    }
}
