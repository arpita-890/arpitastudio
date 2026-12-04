import type { APIRoute } from 'astro';
import { GAMES, SITE_URL } from '../config';

const paths = ['/', '/privacy-policy/', ...GAMES.flatMap((g) => [`/${g.slug}/`, `/${g.slug}/privacy-policy/`])];

export const GET: APIRoute = () => {
  const urls = paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
