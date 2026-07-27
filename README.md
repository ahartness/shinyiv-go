# ShinyIV GO

A personal, static Pokémon GO shiny and 100 IV tracker with regional filtering. It has no build step or backend: your collection is stored in the browser with `localStorage`.

## Use locally

Open `index.html` in a modern browser, or serve the folder with any static file server.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In **Settings → Pages**, select **Deploy from a branch**.
3. Choose your main branch and the repository root, then save.

GitHub Pages will publish the site at its assigned Pages URL. Catch data stays private to each browser/device. Use **Export** occasionally and **Import** on another browser to move your collection.

The app uses public shiny sprites and the National Pokédex catalog from PokeAPI. All application code and collection storage are static/browser-side. If the catalog service is unavailable, the built-in Kanto and Johto list remains usable.
