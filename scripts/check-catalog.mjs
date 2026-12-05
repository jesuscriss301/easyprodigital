// Valida el catálogo de servicios: cada servicio con página propia tiene
// contenido completo en inglés y español, los relacionados existen y no hay
// contenido huérfano.  Uso:  node scripts/check-catalog.mjs
import { CATALOG, DETAIL_SLUGS, getCatalogEntry } from '../src/data/catalog/catalogIndex.js'
import { CATALOG_CONTENT } from '../src/data/catalog/content.js'

const errors = []
const warn = []
const slugs = new Set()
for (const s of CATALOG) {
  if (slugs.has(s.slug)) errors.push(`slug repetido: ${s.slug}`)
  slugs.add(s.slug)
  for (const r of s.related) {
    if (!getCatalogEntry(r)) errors.push(`${s.slug}: relacionado inexistente "${r}"`)
    if (r === s.slug) errors.push(`${s.slug}: se relaciona consigo mismo`)
  }
}
const isStr = (v) => typeof v === 'string' && v.trim().length > 0
for (const slug of DETAIL_SLUGS) {
  const block = CATALOG_CONTENT[slug]
  if (!block) { errors.push(`${slug}: sin contenido`); continue }
  for (const lang of ['es', 'en']) {
    const c = block[lang]
    const p = `${slug}.${lang}`
    if (!c) { errors.push(`${p}: falta el bloque`); continue }
    if (!isStr(c.pitch)) errors.push(`${p}: pitch vacío`)
    else if (c.pitch.length > 200) warn.push(`${p}: pitch largo (${c.pitch.length})`)
    for (const k of ['pros', 'gets']) {
      if (!Array.isArray(c[k]) || c[k].length < 3 || !c[k].every(isStr)) errors.push(`${p}: ${k} incompleto`)
    }
    if (!Array.isArray(c.niches) || c.niches.length < 2 || !c.niches.every((n) => n.length === 2 && n.every(isStr))) errors.push(`${p}: niches incompleto`)
    if (!c.case || !isStr(c.case.biz) || !Array.isArray(c.case.steps) || c.case.steps.length < 3 || !c.case.steps.every((s) => s.length === 2 && s.every(isStr))) errors.push(`${p}: case incompleto`)
    if (!Array.isArray(c.faq) || c.faq.length < 1 || !c.faq.every((f) => f.length === 2 && f.every(isStr))) errors.push(`${p}: faq incompleto`)
    if (/%/.test(JSON.stringify(c.case))) warn.push(`${p}: el caso tiene porcentajes, revisar que sea ilustrativo`)
  }
}
for (const slug of Object.keys(CATALOG_CONTENT)) {
  if (!DETAIL_SLUGS.includes(slug)) errors.push(`${slug}: contenido sin entrada en catalogIndex.js`)
}
warn.forEach((w) => console.warn('aviso:', w))
if (errors.length) {
  errors.forEach((e) => console.error('error:', e))
  process.exit(1)
}
console.log(`Catálogo OK: ${CATALOG.length} servicios, ${DETAIL_SLUGS.length} con página propia.`)
