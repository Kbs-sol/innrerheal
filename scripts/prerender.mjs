import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = process.cwd();
const dist = resolve(root, 'dist');
const origin = 'https://innerheal-usgqcpk4.manus.space';
const heroIllustration = `${origin}/manus-storage/public/async-images/rmDcn9bQRVwX99xdyIjGyA/image-1.webp`;
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const routeFile = path => path === '/' ? 'index.html' : path === '/404.html' ? '404.html' : join(path.replace(/^\//, ''), 'index.html');
const safeJson = value => JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026');

const vite = await createServer({
  configFile: resolve(root, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error'
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const { routeDefinitions, publicRouteDefinitions, getRoute, getStructuredData } = await vite.ssrLoadModule('/src/InnerhealPages.jsx');
  const shell = await readFile(resolve(dist, 'index.html'), 'utf8');

  for (const route of routeDefinitions) {
    const pagePath = route.path;
    const markup = renderToString(React.createElement(App, { path: pagePath === '/404.html' ? '/404.html' : pagePath }));
    const robots = route.noindex ? 'noindex, nofollow' : 'index, follow';
    const canonical = `${origin}${pagePath === '/404.html' ? '/' : pagePath}`;
    const ogType = route.article ? 'article' : 'website';
    const structuredData = getStructuredData(pagePath).map(item => `<script type="application/ld+json">${safeJson(item)}</script>`).join('\n    ');
    let html = shell
      .replace(/<title>[^<]*<\/title>/i, `<title>${esc(route.title)}</title>`)
      .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i, `<meta name="description" content="${esc(route.description)}" />`)
      .replace(/<div id="root"><\/div>/, `<div id="root" data-prerendered="true">${markup}</div>`);
    const keywords = route.noindex ? '' : '<meta name="keywords" content="therapy in Hyderabad, therapist Banjara Hills, couples therapy Hyderabad, individual therapy Hyderabad, sound healing Hyderabad, counselling Hyderabad" />';
    const extra = `\n    <meta name="robots" content="${robots}" />\n    ${keywords}\n    <link rel="canonical" href="${esc(canonical)}" />\n    <meta property="og:type" content="${ogType}" />\n    <meta property="og:site_name" content="Innerheal Therapy" />\n    <meta property="og:title" content="${esc(route.title)}" />\n    <meta property="og:description" content="${esc(route.description)}" />\n    <meta property="og:url" content="${esc(canonical)}" />\n    <meta property="og:image" content="${heroIllustration}" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${esc(route.title)}" />\n    <meta name="twitter:description" content="${esc(route.description)}" />\n    <meta name="twitter:image" content="${heroIllustration}" />\n    ${structuredData}\n`;
    html = html.replace('</head>', `${extra}  </head>`);
    const output = resolve(dist, routeFile(pagePath));
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
  }

  const sitemapRows = publicRouteDefinitions.map(route => `  <url><loc>${esc(`${origin}${route.path}`)}</loc><changefreq>${route.path.includes('/journal/') ? 'monthly' : 'weekly'}</changefreq><priority>${route.path === '/' ? '1.0' : route.article ? '0.7' : '0.8'}</priority></url>`).join('\n');
  await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRows}\n</urlset>\n`, 'utf8');
  await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${origin}/sitemap.xml\n`, 'utf8');
  console.log(`Prerendered ${routeDefinitions.length} routes; sitemap includes ${publicRouteDefinitions.length} public pages.`);
} finally {
  await vite.close();
}
