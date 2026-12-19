// Genera public/sitemap-cambios.xml: un sitemap pequeño con SOLO las páginas
// que cambiaron desde un punto de referencia, para enviarlo en Search Console
// (Sitemaps) y que Google vuelva a rastrearlas pronto.
//
// Uso (desde la raíz del proyecto, después de hacer los cambios):
//   npm run sitemap:cambios -- --since 2026-12-05     (fecha: cambios posteriores a ese día)
//   npm run sitemap:cambios -- --since main           (cualquier rama, etiqueta o commit)
//   npm run sitemap:cambios                           (por defecto: HEAD~1, el último commit)
//
// Opciones:
//   --dry                 muestra el resultado sin escribir el archivo
//   --incluir-globales    si cambió algo que toca todo el sitio (estilos, layout,
//                         componentes comunes) incluye todas las URLs del sitemap
//
// Cómo decide qué página cambió:
//   - Lee los cambios de git (incluye lo que aún no está en un commit).
//   - Artículos, servicios del catálogo, nichos y páginas de ciudad: mira en qué
//     bloque (slug) cayó el cambio y marca solo esa página, en español e inglés.
//   - Plantillas de un grupo (ServiceDetail.jsx, Article.jsx...): marca todo el grupo.
//   - Cambios globales: se avisan, y solo entran con --incluir-globales.
//
// Limitaciones: la fecha <lastmod> es la del último commit que tocó ese archivo
// (o la de hoy si el cambio aún no está en un commit). Si en un mismo archivo
// cambió otra página, puede quedar con una fecha un poco más reciente que la real.
// Si el archivo de datos tiene una estructura nueva y no se encuentra el bloque,
// se marca el grupo completo (mejor de más que de menos).
//
// El archivo queda en public/, así que se publica con el siguiente despliegue.
// Envía https://easyprodigital.com/sitemap-cambios.xml en Search Console > Sitemaps
// DESPUÉS de que el despliegue termine.
import { execFileSync } from 'child_process'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const DOMAIN = 'https://easyprodigital.com'
const OUT = join(root, 'public', 'sitemap-cambios.xml')

const args = process.argv.slice(2)
const has = (name) => args.includes(name)
const opt = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const git = (...a) =>
  execFileSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 })

// ---------- 1. Punto de comparación ----------
const since = opt('--since', 'HEAD~1')
let base
try {
  base = /^\d{4}-\d{2}-\d{2}$/.test(since)
    ? git('rev-list', '-1', `--before=${since} 23:59:59`, 'HEAD').trim()
    : git('rev-parse', '--verify', since).trim()
} catch {
  base = ''
}
if (!base) {
  console.error(`No encontré un punto de comparación para "${since}". Usa una fecha (2026-12-05), una rama o un commit.`)
  process.exit(1)
}

// ---------- 2. Universo de URLs: las del sitemap principal ----------
const sitemap = readFileSync(join(root, 'public', 'sitemap.xml'), 'utf8')
const allUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.startsWith(DOMAIN))
const pathOf = (u) => u.slice(DOMAIN.length)
const urlsWhere = (test) => allUrls.filter((u) => test(pathOf(u)))
const noLang = (p) => p.replace(/^\/es(?=\/|$)/, '') || '/'

// Una clave (slug) puede ser un servicio, un artículo o una página de ciudad.
function urlsForSlug(slug) {
  const wanted = new Set(
    ['/services/', '/blog/', '/'].flatMap((prefix) => [`${prefix}${slug}/`, `/es${prefix}${slug}/`]),
  )
  return urlsWhere((p) => wanted.has(p))
}

// ---------- 3. Qué archivo afecta a qué páginas ----------
const catalogFile = /^src\/data\/catalog\/(?!catalogIndex)[a-zA-Z]+\.js$/
const STATIC_PATHS = ['/', '/about/', '/services/', '/pricing/', '/portfolio/', '/faq/', '/contact/', '/blog/']
const staticUrls = () => urlsWhere((p) => STATIC_PATHS.includes(noLang(p)))
const servicesAll = () => urlsWhere((p) => noLang(p).startsWith('/services/'))
const blogAll = () => urlsWhere((p) => noLang(p).startsWith('/blog/'))

let CITY_SLUGS = []
let NICHE_SLUGS = []
try {
  const read = (f) => readFileSync(join(root, f), 'utf8')
  const list = (src, name) =>
    [...(src.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\]`))?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1])
  CITY_SLUGS = list(read('src/data/cityPages.js'), 'CITY_SLUGS')
  NICHE_SLUGS = list(read('src/data/nichePages.js'), 'NICHE_SLUGS')
} catch {
  /* si cambia la estructura, se usan los grupos por ruta */
}
const cityAll = () => urlsWhere((p) => CITY_SLUGS.some((s) => noLang(p) === `/${s}/`))
const nicheAll = () => urlsWhere((p) => NICHE_SLUGS.some((s) => noLang(p) === `/services/${s}/`))

// Reglas por archivo. `key`: expresión que reconoce el inicio de un bloque con su
// slug; `group`: páginas que se marcan cuando se toca el archivo completo o no se
// encontró el bloque. `global: true`: afecta a todo el sitio.
const RULES = [
  { match: /^src\/data\/articles\.js$/, key: /^ {4}slug: '([^']+)'/, group: blogAll, label: 'artículos' },
  { match: /^src\/data\/articleSeo\.js$/, key: /^ {2}'([a-z0-9-]+)': \{/, group: blogAll, label: 'títulos de artículos' },
  { match: catalogFile, key: /^ {2}'([a-z0-9-]+)': \{/, group: servicesAll, label: 'servicios del catálogo' },
  { match: /^src\/data\/catalog\/catalogIndex\.js$/, key: /^ {2}\['([a-z0-9-]+)',/, group: servicesAll, label: 'índice del catálogo' },
  { match: /^src\/data\/nichePages\.js$/, key: /^ {2}'([a-z0-9-]+)': \{/, group: nicheAll, label: 'páginas de nicho' },
  { match: /^src\/data\/cityPages\.js$/, key: /^ {2}'([a-z0-9-]+)': \{/, group: cityAll, label: 'páginas de ciudad' },
  { match: /^src\/data\/servicePages\.js$/, key: /^ {2}'([a-z0-9-]+)': \{/, group: servicesAll, label: 'servicios principales' },
  { match: /^src\/pages\/(ServiceDetail\.jsx)$|^src\/components\/Service(Blocks|Illustrations)\.jsx$|^src\/data\/service(Blocks|Visuals)\.js$/, group: servicesAll, label: 'plantilla de servicios' },
  { match: /^src\/pages\/Article\.jsx$|^src\/data\/article(Picks|Index)\.js$/, group: blogAll, label: 'plantilla de artículos' },
  { match: /^src\/data\/(pricing|pricing\.en|promo)\.js$/, group: () => [...staticUrls(), ...cityAll(), ...nicheAll()], label: 'precios y promo' },
  { match: /^src\/pages\/pages\.jsx$|^src\/i18n\//, group: () => [...staticUrls(), ...cityAll(), ...nicheAll()], label: 'páginas estáticas, nichos y ciudades' },
]
const isSrc = (f) => f.startsWith('src/') || f === 'index.html'

// ---------- 4. Cambios de git ----------
const diff = git('diff', '-U0', '--no-color', base)
const hunks = {}
let current = null
for (const line of diff.split('\n')) {
  if (line.startsWith('+++ ')) {
    const p = line.slice(4).trim()
    current = p === '/dev/null' ? null : p.replace(/^b\//, '')
    if (current) hunks[current] ??= []
    continue
  }
  const m = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/)
  if (m && current) {
    const start = Number(m[1])
    const count = m[2] === undefined ? 1 : Number(m[2])
    hunks[current].push([start, count === 0 ? start : start + count - 1])
  }
}
for (const f of git('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean)) {
  hunks[f] ??= []
}
const uncommitted = new Set(git('diff', '--name-only', 'HEAD').split('\n').filter(Boolean))
for (const f of git('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean)) uncommitted.add(f)

const today = new Date().toISOString().slice(0, 10)
const lastDate = (file) =>
  uncommitted.has(file) ? today : git('log', '-1', '--format=%cs', `${base}..HEAD`, '--', file).trim() || today

// ---------- 5. Cálculo de páginas cambiadas ----------
const changed = new Map() // url -> { date, why }
const mark = (urls, date, why) => {
  for (const u of urls) {
    const prev = changed.get(u)
    if (!prev || date > prev.date) changed.set(u, { date, why: prev ? `${prev.why}; ${why}` : why })
    else if (!prev.why.includes(why)) prev.why += `; ${why}`
  }
}
const globals = []

for (const [file, ranges] of Object.entries(hunks)) {
  if (!isSrc(file)) continue
  const rule = RULES.find((r) => r.match.test(file))
  if (!rule) {
    globals.push(file)
    continue
  }
  const date = lastDate(file)
  let slugs = new Set()
  if (rule.key && existsSync(join(root, file)) && ranges.length) {
    const lines = readFileSync(join(root, file), 'utf8').split('\n')
    for (const [start, end] of ranges) {
      for (let i = Math.min(start, lines.length) - 1; i >= 0; i--) {
        const m = lines[i].match(rule.key)
        if (m) {
          slugs.add(m[1])
          break
        }
      }
      for (let i = start - 1; i < Math.min(end, lines.length); i++) {
        const m = lines[i].match(rule.key)
        if (m) slugs.add(m[1])
      }
    }
  }
  const hit = [...slugs].flatMap(urlsForSlug)
  if (hit.length) mark(hit, date, `${rule.label} (${file.split('/').pop()})`)
  else mark(rule.group(), date, `${rule.label}, archivo completo (${file.split('/').pop()})`)
}

if (globals.length) {
  if (has('--incluir-globales')) {
    mark(allUrls, today, 'cambio global')
  } else {
    console.warn(
      `Aviso: ${globals.length} archivo(s) cambian todo el sitio y NO se incluyeron (usa --incluir-globales si quieres):\n  ` +
        globals.slice(0, 12).join('\n  ') +
        (globals.length > 12 ? `\n  ... y ${globals.length - 12} más` : ''),
    )
  }
}

// ---------- 6. Salida ----------
const entries = [...changed.entries()].sort(([a], [b]) => a.localeCompare(b))
console.log(`Comparando contra ${base.slice(0, 7)} (${since}): ${entries.length} página(s) cambiada(s).`)
const byWhy = new Map()
for (const [, v] of entries) {
  for (const why of new Set(v.why.split('; '))) byWhy.set(why, (byWhy.get(why) ?? 0) + 1)
}
console.log('Páginas afectadas por cada cambio (una página puede salir en varios):')
for (const [why, n] of [...byWhy].sort((a, b) => b[1] - a[1]).slice(0, 14)) console.log(`  ${String(n).padStart(4)}  ${why}`)

if (!entries.length) {
  console.log('No hay páginas cambiadas; no se escribió ningún archivo.')
  process.exit(0)
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<!-- Generado por scripts/sitemap-cambios.mjs. No editar a mano: npm run sitemap:cambios -->',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.flatMap(([loc, v]) => ['  <url>', `    <loc>${loc}</loc>`, `    <lastmod>${v.date}</lastmod>`, '  </url>']),
  '</urlset>',
  '',
].join('\n')

if (has('--dry')) {
  console.log('(--dry) No se escribió public/sitemap-cambios.xml. Primeras URLs:')
  for (const [u, v] of entries.slice(0, 8)) console.log(`  ${v.date}  ${u}`)
} else {
  writeFileSync(OUT, xml)
  console.log('Escrito public/sitemap-cambios.xml. Después del despliegue, envíalo en Search Console > Sitemaps.')
}
