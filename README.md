# ShinyIV GO

A personal, static Pokémon GO shiny and 100 IV tracker with regional filtering. It has no build step or backend: your collection is stored in the browser with `localStorage`.

## Use locally

Open `index.html` in a modern browser, or serve the folder with any static file server.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` publishes the app whenever
the `main` branch is updated. It uploads only the three application files, so
browser-export backups and other repository files are not published.

To enable the first deployment, open **Settings → Pages** in GitHub and choose
**GitHub Actions** as the source. You can follow deployments from the
**Actions** tab. The site will be available at:

https://ahartness.github.io/shinyiv-go/

Catch data stays private to each browser/device. Use **Export** occasionally and
**Import** on another browser to move your collection.

The app uses public shiny sprites and the National Pokédex catalog from PokeAPI. All application code and collection storage are static/browser-side. If the catalog service is unavailable, the built-in Kanto and Johto list remains usable.
