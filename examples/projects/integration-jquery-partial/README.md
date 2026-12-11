# Add only what you need from the Kendo UI for jQuery suite within an Angular project

This Kendo UI for Angular sample project demonstrates how to add just the [Kendo UI for jQuery PivotGrid widget](https://demos.telerik.com/kendo-ui/pivotgrid/local-flat-data-binding) in Angular applications. It shows how only the required Kendo UI for jQuery widgets can be added to the Angular project. That approach helps to maintain a smaller bundle size.

The demo is referred to in the [Kendo UI for Angular official documentation](https://www.telerik.com/kendo-angular-ui/components) in the article on [Kendo UI for jQuery integration](https://www.telerik.com/kendo-angular-ui/components/framework/kendo-jquery/).

The application imports only the PivotGrid and its filtering module from `@progress/kendo-ui` in `src/main.ts`. jQuery is loaded globally through the workspace's `scripts` configuration. Use widget modules compatible with the installed Kendo theme rather than an older custom JavaScript bundle.

## Getting Started

1. Clone this repository by using your favorite Git client or by executing `git clone https://github.com/telerik/kendo-angular.git`.
1. Enter the examples directory by running `cd examples`.
1. Run `npm install` to install the project dependencies.
1. Enter the project directory by running `cd projects/integration-jquery-partial`.
1. Run `ng serve integration-jquery-partial`.
