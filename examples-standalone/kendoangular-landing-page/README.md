# Kendo UI for Angular Landing Page Components

This project provides the embedded component demos for the [Kendo UI for Angular overview page](https://www.telerik.com/kendo-angular-ui). The homepage owns the tabs and headings; the app renders only the selected demo, using the Meridian theme.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open `http://localhost:4200/` for the default header demo. To preview a specific embed, use its existing hash route, such as `http://localhost:4200/#/overview/grid` or `http://localhost:4200/#/overview/layout`. The Layout demo has its own Drawer; it is not app-wide navigation.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
