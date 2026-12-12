# Portfolio

Static personal site. Astro, plain CSS, Markdown. No client framework.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

## Open items

Search for `TODO` to find them. In project pages they are HTML comments, so they do not show on the site.

- `src/data/site.ts`: the CV link is hidden until `public/cv.pdf` exists. The CV on file has a phone number, so publish a version without it. Also the optional `currently` line (the section stays hidden while it is empty).
- `src/content/projects/*.md`: write the commented-out sections. `assemblyguard` and `surgical-action-forecasting` are `draft: true` (not built); set `draft: false` and fill in `year` and `links` to publish them.
- `public/og.png`: the social image, 1200×630. Re-render it if the name or tagline changes.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it with GitHub Pages. The custom domain (`rzamirzayev.com`) is set in the repository's Pages settings. DNS lives at Spaceship: four `A` records for the apex pointing at GitHub's Pages addresses and a `CNAME` for `www`. See GitHub's custom domain docs for the current addresses.

## Editing content

- **Project:** add `src/content/projects/<slug>.md`. Frontmatter: `title`, `summary`, optional `year`, `order`, `links`, `draft`. Images referenced from the Markdown with a relative path are optimised at build time.
- **Figures and videos:** put the files in `public/media/` and write `<figure>` HTML in the Markdown, with `width`/`height` set and `alt` (images) or `aria-label` (videos). Files there are not optimised, so compress them first. Add `data-loop` to a `<video>` to make it play only while visible.
- **Note:** add `src/content/notes/<slug>.md` with `title`, `summary` and `date`. The Notes link appears in the header once one exists.
- Colours, spacing and font families are the tokens at the top of `src/styles/global.css`. Changing a font also means changing its imports and preloads in `src/layouts/Base.astro`.
