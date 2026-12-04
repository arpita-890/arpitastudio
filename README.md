# Arpita Studio website

Built with [Astro](https://astro.build). Outputs a fully static site.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/ locally
```

- `src/config.ts`: contact/privacy emails and the list of games. Adding a game creates its home-page card, its own page at `/<slug>/` and sitemap entries. Also give it a privacy policy: see `src/policies/index.ts`.
- `src/layouts/Base.astro`: shared `<head>` (SEO, Open Graph, JSON-LD), fonts and global styles
- `src/layouts/PolicyLayout.astro`: shared look of every privacy policy page
- `src/policies/`: each app's own privacy policy text (`<Name>Policy.astro`) and contents list (`<slug>.ts`). The same text shows at the bottom of the app page and on `/<slug>/privacy-policy/`. Keep it in step with the app's Data safety form in Play Console.
- `src/pages/`: `index.astro` (home), `privacy-policy.astro` (studio policy at `/privacy-policy/`), `[slug]/index.astro` (app page), `<slug>/privacy-policy.astro` (standalone app policy page), `sitemap.xml.ts`
- `public/assets/`: images, served as-is at `/assets/...`
