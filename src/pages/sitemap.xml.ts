import type { APIRoute } from 'astro';
import { getHreflangAlternates } from '../i18n';
import { nearbySlugs } from '../data/nearby';
import { site as siteInfo } from '../data/site';

const fixedPaths = [
  '/', '/tokachi-map/', '/about/', '/guide/', '/access/', '/food/', '/faq/', '/ticket/',
  '/aikoku-kofuku/', '/photos/', '/credits/', '/privacy/', '/parking/',
  '/hours-shops/', '/bus-access/', '/kofuku-to-aikoku/', '/photo-spots/',
  '/winter-visit/', '/privacy-policy/', '/terms-of-service/', '/cookie-settings/',
];

export const GET: APIRoute = ({ site }) => {
  const paths = [...fixedPaths, ...nearbySlugs.map((slug) => `/nearby/${slug}/`)];
  const entries = paths.flatMap((path) => {
    const alternates = getHreflangAlternates(path, site?.href ?? siteInfo.url);
    const links = alternates.map(({ hreflang, href }) =>
      `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`).join('');
    return alternates.filter(({ hreflang }) => hreflang !== 'x-default').map(({ href }) =>
      `  <url><loc>${href}</loc>${links}</url>`);
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
