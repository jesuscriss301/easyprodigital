// Une el contenido largo de todas las categorías del catálogo.
// Solo lo importa ServiceDetail.jsx (carga diferida): no entra en el JS principal.
import software from './software.js'
import automation from './automation.js'
import apis from './apis.js'
import apisMcp from './apisMcp.js'
import ai from './ai.js'
import data from './data.js'
import infra from './infra.js'
import security from './security.js'
import marketing from './marketing.js'
import support from './support.js'
import consulting from './consulting.js'

export const CATALOG_CONTENT = {
  ...software,
  ...automation,
  ...apis,
  ...apisMcp,
  ...ai,
  ...data,
  ...infra,
  ...security,
  ...marketing,
  ...support,
  ...consulting,
}

export function getCatalogContent(slug, lang) {
  const block = CATALOG_CONTENT[slug]
  return block ? block[lang] || null : null
}
