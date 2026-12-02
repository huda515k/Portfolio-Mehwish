# Mehwish Shafiq: research portfolio

Vite + React site for Mehwish Shafiq, computational biologist.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy to Vercel
Import the repo in Vercel. It detects Vite automatically (build `npm run build`, output `dist`).

## Editing content
All text, links and publications live in `src/data.js`. Components only read from it.

## Structure
- `src/components/UmapHero.jsx`: animated single-cell UMAP in the hero (PBMC3K-style clusters, decorative layout)
- `src/components/Volcano.jsx`: schematic volcano plot for OncoNexa (synthetic points, labelled as such)
- `src/components/Molecule.jsx`: rotating, draggable eugenol molecule for MOLE-AI
- `src/styles.css`: design tokens (H&E stain palette) and layout

`vite.preview.config.js` only builds a single-file preview and can be deleted.
