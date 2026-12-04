# Arpita Studio website

Built with [Astro](https://astro.build). Outputs a fully static site.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/ locally
```

- `src/config.ts`: contact/privacy emails and the list of games (add a game here and it appears on the home page)
- `src/layouts/Base.astro`: shared `<head>`, fonts and global styles
- `src/pages/`: `index.astro` (home) and `privacy-policy.astro` (served at `/privacy-policy/`)
- `public/assets/`: images, served as-is at `/assets/...`
