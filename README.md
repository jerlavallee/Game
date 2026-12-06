# The Last Company

A static, mobile-first browser game under active development. Rules and authored catalogues are separate from the canvas/DOM presentation. No server account or external API is required; saves live in this browser.

## Build and run locally

Run `npm run build` to produce `dist/`. The build has no dependencies and copies the static app while retaining relative asset URLs, so it works both at a domain root and under a repository path such as `/Game/`. To preview the build, serve `dist/` with any static HTTP server and open its URL; opening `index.html` directly may block browser module loading.

## Automated checks

With Node.js 20 or newer, run `npm run build`, `npm test`, and `npm run check`. The project has no third-party dependencies.

The modular game is the active site at `index.html`. The previous single-file prototype is preserved at [`legacy-prototype.html`](legacy-prototype.html) and is not included in the production build.

## Publish with GitHub Pages

The workflow at `.github/workflows/pages.yml` builds the static site, runs the tests, and deploys `dist/` when code is pushed to the `main` branch (or when manually dispatched). To enable Pages after this repository is pushed to GitHub:

1. Open the repository’s **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push the approved changes to `main`, or run **Deploy game to GitHub Pages** from the **Actions** tab.
4. Open the URL shown by the successful `Deploy` job. For a project repository this is typically `https://<owner>.github.io/<repository>/`.

The workflow does not push code or alter repository settings. A successful Pages deployment verifies that the static artifact was built and published; it does not validate gameplay, combat balance, browser interactions, or mobile layout. Those checks remain outstanding in `IMPLEMENTATION_STATUS.md`.

## Save behavior

Run state and permanent Renown/unlocks use separate versioned local-storage keys. Saves are written at out-of-combat choices and before a battle. Mid-battle state is intentionally not saved; after a reload, return to preparation and start the encounter again.

## Specification

The source package, technical plan, open tuning defaults and implementation tracker are under [`docs/last-company/`](docs/last-company/).
