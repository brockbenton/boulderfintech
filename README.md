# Boulder Fintech website

Astro + TypeScript. No UI framework, no Tailwind.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the built site
npm run check     # type-check .astro and .ts files
```

## Updating content
All text, links and lists live in `src/data/site.ts`: headings and copy for every page, team, committees,
conferences, partners, companies, socials, email, meeting time and the Join button.
Search it for `TODO` to find placeholders.

- Team photos: put images in `public/assets/team/` and set `photo` on the member. Optional `linkedin`, `x`, `website`.
- Company logos: drop an official SVG or transparent PNG in `public/assets/logos/` and set `logo` on the company.
  Tune `height` so logos look the same size. A company with `logo: null` shows as a text wordmark.
- Page photos: replace a file in `public/assets/photos/` or point an entry in `photos` at a new one.
- Conferences and partners: add one line each. Conferences are listed newest first.

## Layout
```
src/data/site.ts           all content
src/layouts/Base.astro     header, footer, meta tags
src/components/            Marquee (logo belt), ExternalLink (links that open a new tab)
src/pages/                 index (home), team, join
src/styles/global.css      all styling; tokens at the top
public/assets/             photos, team, logos, icons, mark.svg
```

The home page hero fades its top into one solid color (`--hero-tone` in the CSS, and `theme-color` in `Base.astro`)
so the browser's overscroll bounce blends in. If you change the hero photo, update that color to match its top edge.
