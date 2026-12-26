# juscxnn.github.io

Justin Chua's site. An illustrated portfolio built with Astro and exported as a static site.

Live: https://justinxa.com (Vercel) · https://juscxnn.github.io (GitHub Pages)

## Routes

- `/` — The print room. City layers, work stamps, notes, press and a print maker. The homepage lives in `src/pages/index.astro` and its assets in `public/`.
- `/climb/` — Old bookmarks redirect to the homepage.
- `/about/` — the flat spec sheet (SEO + no-JS version of the same content).
- `/studies/` — essay index + long-form studies.
- `/write/` — private composer (password-gated) committing studies via the GitHub API. The
  page hash lives in `src/pages/write.astro`.

## Commands

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output in dist/
npm run preview
```

## Structure

- `src/data/site.ts` — links, email, handle.
- `public/content.js` — Projects, city captions and journal entries.
- `public/journey.js`, `public/studio.js` and `public/paper.js` — City scroll, print maker and animated illustrations.
- `src/integrations/pwa.ts` — `astro:build:done` hook that emits `dist/sw.js` with a
  content-hashed precache list. Every deploy produces a new cache and deletes the old one.
- `public/manifest.webmanifest`, `public/icons/*` — install assets.

## Deploy

Push to `main`:

- **GitHub Pages** — `.github/workflows/deploy.yml` (`withastro/action@v3`, Node 22).
- **Vercel** — project `juscxnn-github-io` is git-linked; `justinxa.com` points at it.

After deploying, reload once so the new service worker takes over; the generated `sw.js`
precaches the fresh build and drops the previous cache on activate.
