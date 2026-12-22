// Build con prerender: genera HTML estático real para cada
// página en español y en inglés (el blog, solo en español). Google y los buscadores con
// IA leen el contenido sin ejecutar JavaScript, y el navegador luego
// "hidrata" la página. También escribe el sitemap con hreflang.
import { build } from 'vite'
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrOut = join(root, '.ssr')

await build({ root, logLevel: 'warn' })
await build({ root, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: ssrOut, emptyOutDir: true } })

const { render, head, LANGS, PAGES, PAGE_KEYS, lastmodFor } = await import(pathToFileURL(join(ssrOut, 'entry-server.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const SITE = 'https://uchuva.easyprodigital.com'

for (const page of PAGE_KEYS) {
  for (const lang of LANGS.filter((l) => PAGES[page][l])) {
    const html = template
      .replace('<html lang="es">', `<html lang="${lang}">`)
      .replace('<!--app-head-->', head(page, lang))
      .replace('<!--app-html-->', render(page, lang))
    const dir = join(dist, PAGES[page][lang])
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
    console.log(`[build] ${PAGES[page][lang].padEnd(24)} ${html.length} bytes`)
  }
}

// sitemap.xml generado desde las mismas rutas (un <url> por página e idioma)
const alt = (page) => [
  ['es', PAGES[page].es], ['es-CO', PAGES[page].es],
  ['en', PAGES[page].en], ['en-US', PAGES[page].en],
  ['x-default', PAGES[page].es],
].filter(([, p]) => p).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p}" />`).join('\n')
const urls = PAGE_KEYS.flatMap((page) => LANGS.filter((l) => PAGES[page][l]).map((lang) =>
  `  <url>\n    <loc>${SITE}${PAGES[page][lang]}</loc>\n    <lastmod>${lastmodFor(page)}</lastmod>\n    <changefreq>${page === 'pricing' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${page === 'home' ? '1.0' : '0.8'}</priority>\n${alt(page)}\n  </url>`))
writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
rmSync(ssrOut, { recursive: true, force: true })
