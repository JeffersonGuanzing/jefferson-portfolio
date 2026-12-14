# JeffersonPortfolio

Personal portfolio for Jefferson Guanzing, built with Angular 21 and prerendered to static HTML for deployment on Vercel.

## Development server

```bash
npm start
```

Open `http://localhost:4200/`. The application reloads automatically when source files change.

## Building

```bash
npm run build
```

The production build prerenders the page and writes static assets to `dist/jefferson-portfolio/browser/`.

## Running end-to-end tests

End-to-end tests use [Playwright](https://playwright.dev/) against the built static site.

```bash
npm run build
npm test
```

`playwright.config.ts` starts `scripts/serve-static.mjs`, which serves `dist/jefferson-portfolio/browser/` on port 4173. The suite covers navigation, section rendering, profile and contact links, the résumé PDF, console errors, and the page with JavaScript disabled.

## Continuous integration

`.github/workflows/ci.yml` runs `npm ci`, `npm run build`, installs Chromium for Playwright, and runs the E2E suite on every push and pull request.

## Additional resources

For Angular CLI command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
