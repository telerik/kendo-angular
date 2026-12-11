# Example Projects

This folder contains example projects from the [official Kendo UI for Angular documentation](http://www.telerik.com/kendo-angular-ui/components) in a shared [Angular CLI workspace](https://angular.io/guide/file-structure).

Additional sample applications that cannot use the same workspace are located in the [`examples-standalone`](../examples-standalone) folder.

## Starting Projects

The instructions for getting up and running with each sample project can be found in its `README.md` file in the [`projects` folder](./projects).


## Supported Projects and Validation

This Angular 21 workspace contains `pdf-embedded-fonts`, `integration-jquery`, and `integration-jquery-partial`. Use Node.js 22.12 or later in the Node.js 22 release line.

Run `npm ci`, `npm run lint`, and `npm run build-all` from this directory to validate all three projects. The general-examples CI job runs the same commands.

## Creating a New Project

1. Create a new sample application by running `ng generate application <application-name>`.
1. In `angular.json`, add the Kendo UI Default theme to the `styles` section of the application.

## Further Help

To get more help on the Angular CLI, use `ng help` or check out the [Angular CLI `README.md` file](https://github.com/angular/angular-cli/blob/master/README.md).
