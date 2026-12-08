# AetherForge · The Velum

One-page studio and game site. React 19 + Tailwind CSS 4, built with Vite, deployed to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # serve the built site
```

## Put it on GitHub Pages

1. Create a new repo on GitHub (e.g. `aetherforge-site`) and push this folder to its `main` branch:
   ```bash
   git init && git add . && git commit -m "AetherForge site"
   git branch -M main
   git remote add origin https://github.com/<you>/aetherforge-site.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
   The site appears at `https://<you>.github.io/aetherforge-site/`.

`vite.config.js` uses `base: "./"`, so the build works under any repo name and on a custom domain later
(add a `public/CNAME` file containing your domain).

## Where to edit

| What | File |
|---|---|
| Game copy: features, star systems, crew, Resonances | `src/data.js` |
| "Coming soon to Steam" badge (swap for a wishlist link later) | `SteamSoon` in `src/App.jsx` |
| Sections and layout | `src/App.jsx` |
| Colours, fonts, HUD panel and button styles | `src/index.css` (`@theme` block) |
| Images | `public/images/` |

## Before you go public

- The studio paragraph in the Studio section is sample copy.
- Copy comes from `steam_store_page.md`; features that were still marked [CHECK] there (combat, Resonance unlocks) are worded loosely.
