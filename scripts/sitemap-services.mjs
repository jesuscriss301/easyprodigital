// Regenera el bloque del catálogo de servicios dentro de public/sitemap.xml
// a partir de src/data/catalog/catalogIndex.js. Idempotente: reemplaza lo que
// haya entre <!-- services-catalog:start --> y <!-- services-catalog:end -->
// (si no existen, los inserta antes del bloque de artículos).
// Las páginas `legacy` ya están en el sitemap con su propia entrada.
//
//   npm run sitemap:services
import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { NEW_DETAIL_SLUGS } from '../src/data/catalog/catalogIndex.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const sitemapPath = join(root, 'public', 'sitemap.xml')
const DOMAIN = 'https://easyprodigital.com'
const DATE = process.env.SITEMAP_DATE || '2026-12-05'

const enUrl = (slug) => `${DOMAIN}/services/${slug}/`
const esUrl = (slug) => `${DOMAIN}/es/services/${slug}/`
const alternates = (slug) => [
  ['en', enUrl(slug)],
  ['en-US', enUrl(slug)],
  ['en-CA', enUrl(slug)],
  ['es', esUrl(slug)],
  ['es-CO', esUrl(slug)],
  ['es-US', esUrl(slug)],
  ['x-default', enUrl(slug)],
]
const entry = (loc, slug) =>
  [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${DATE}</lastmod>`,
    '    <priority>0.8</priority>',
    ...alternates(slug).map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`),
    '  </url>',
  ].join('\n')

const block = NEW_DETAIL_SLUGS.flatMap((slug) => [entry(enUrl(slug), slug), entry(esUrl(slug), slug)]).join('\n')
const START = '  <!-- services-catalog:start -->'
const END = '  <!-- services-catalog:end -->'
let xml = readFileSync(sitemapPath, 'utf8')
const wrapped = `${START}\n${block}\n${END}`
if (xml.includes(START) && xml.includes(END)) {
  xml = xml.replace(new RegExp(`${START}[\\s\\S]*?${END}`), wrapped)
} else if (xml.includes('  <!-- articles:start -->')) {
  xml = xml.replace('  <!-- articles:start -->', `${wrapped}\n  <!-- articles:start -->`)
} else {
  xml = xml.replace('</urlset>', `${wrapped}\n</urlset>`)
}
writeFileSync(sitemapPath, xml)
console.log(`sitemap: ${NEW_DETAIL_SLUGS.length * 2} URLs de servicios del catálogo`)

// --- public/llms.txt: lista completa del catálogo para asistentes de IA ---
import { CATALOG, CATEGORIES, catalogPath } from '../src/data/catalog/catalogIndex.js'
const llmsPath = join(root, 'public', 'llms.txt')
const L_START = '<!-- services-catalog:start -->'
const L_END = '<!-- services-catalog:end -->'
const lines = [
  L_START,
  '## Catálogo completo de servicios / Full service catalog',
  '',
  'Cada servicio tiene página propia en español e inglés con beneficios, entregables, negocios para los que sirve, un caso ilustrativo y preguntas frecuentes.',
  '',
]
for (const cat of CATEGORIES) {
  lines.push(`### ${cat.es} / ${cat.en}`, '')
  for (const e of CATALOG.filter((x) => x.cat === cat.id)) {
    const p = catalogPath(e)
    lines.push(`- [${e.es.tech}](${DOMAIN}/es${p}) · [${e.en.tech}](${DOMAIN}${p}): ${e.es.name}.`)
  }
  lines.push('')
}
lines.push(L_END)
let llms = readFileSync(llmsPath, 'utf8')
const llmsBlock = lines.join('\n')
if (llms.includes(L_START) && llms.includes(L_END)) {
  llms = llms.replace(new RegExp(`${L_START}[\\s\\S]*?${L_END}`), llmsBlock)
} else if (llms.includes('## Precios')) {
  llms = llms.replace('## Precios', `${llmsBlock}\n\n## Precios`)
} else {
  llms = `${llms.trimEnd()}\n\n${llmsBlock}\n`
}
writeFileSync(llmsPath, llms)
console.log(`llms.txt: ${CATALOG.length} servicios del catálogo`)
