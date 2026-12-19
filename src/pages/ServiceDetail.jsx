/* ============================================================
   Página de un servicio del catálogo (src/data/catalog/).
   Secciones: título, lo que gana el negocio, qué recibe, para qué
   negocios sirve, caso de mejora en el tiempo, preguntas frecuentes y
   servicios relacionados. El servicio SaaS agrega el bloque "highlight"
   (compra tu SaaS con derecho al código).
   Va con React.lazy y recibe solo el contenido de su categoría (ver
   CATEGORY_LOADERS en pages.jsx).
   ============================================================ */
import { Link } from 'react-router-dom'
import { fitTitle, metaDescription } from '../data/articleSeo.js'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { PromoBanner } from '../components/Promo.jsx'
import { ServiceIllustration } from '../components/ServiceIllustrations.jsx'
import { getServiceVisuals } from '../data/serviceVisuals.js'
import {
  getCatalogEntry,
  catalogPath,
  CATALOG_LABELS,
  CATEGORIES,
} from '../data/catalog/catalogIndex.js'

const AREA_SERVED = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'Canada' },
  { '@type': 'Country', name: 'Colombia' },
]

// Página de ciudad (solo en español) que mejor acompaña a cada categoría del catálogo.
const CITY_LINK = {
  software: ['/software-a-la-medida/', 'Software a la medida en Colombia'],
  automation: ['/integracion-de-sistemas/', 'Integración de sistemas en Colombia'],
  apis: ['/integracion-de-sistemas/', 'Integración de sistemas en Colombia'],
  data: ['/integracion-de-sistemas/', 'Integración de sistemas en Colombia'],
  ai: ['/agentes-de-ia-para-empresas/', 'Agentes de IA para empresas en Colombia'],
  infra: ['/hosting-y-servidores/', 'Hosting y servidores en Colombia'],
  security: ['/ciberseguridad-para-pymes/', 'Ciberseguridad para pymes en Colombia'],
  marketing: ['/paginas-web-medellin/', 'Páginas web en Medellín'],
  support: ['/soporte-y-mantenimiento/', 'Soporte y mantenimiento en Colombia'],
  consulting: ['/consultoria-ia/', 'Consultoría en IA, servidores y equipos'],
}

function waLink(base, text) {
  return `${base}?text=${encodeURIComponent(text)}`
}

export default function ServiceDetail({ slug, content }) {
  const { lang, href, data } = useLanguage()
  const entry = getCatalogEntry(slug)
  // `content` = contenido de la categoría, lo inyecta pages.jsx al cargarla.
  const c = content?.[slug]?.[lang] || null
  if (!entry || !c) return null

  const L = CATALOG_LABELS[lang]
  const names = entry[lang]
  const { site, profile } = data
  const path = `/services/${slug}/`
  const category = CATEGORIES.find((k) => k.id === entry.cat)
  const visuals = entry.legacy ? getServiceVisuals(lang, slug) : null
  const related = entry.related.map(getCatalogEntry).filter(Boolean)
  const seoTitle = fitTitle(names.tech, L.seoSuffix)
  const pageUrl = site.domain + (lang === 'es' ? '/es' : '') + path

  return (
    <>
      <Seo
        title={seoTitle}
        description={metaDescription(c.pitch, 158)}
        path={path}
        // Las páginas nuevas aún no tienen tarjeta propia en /og/: usan la global.
        image={entry.legacy ? null : '/og-image.jpg'}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: names.tech,
              alternateName: names.name,
              serviceType: names.tech,
              category: category ? category[lang] : undefined,
              description: c.pitch,
              url: pageUrl,
              provider: { '@type': 'Person', name: profile.name, url: site.domain },
              areaServed: AREA_SERVED,
              audience: {
                '@type': 'BusinessAudience',
                audienceType: c.niches.map((n) => n[0]).join(', '),
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: c.faq.map(([q, a]) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: L.catalogTitle, item: site.domain + (lang === 'es' ? '/es' : '') + '/services/' },
                { '@type': 'ListItem', position: 2, name: names.tech, item: pageUrl },
              ],
            },
          ],
        }}
      />

      {/* 1. Título */}
      <div className="page-head container">
        <p className="eyebrow">
          <Link to={href('/services/')}>{category ? category[lang] : L.catalogTitle}</Link> · {names.tech}
        </p>
        <h1 className="section-title">{names.name}</h1>
        <p className="page-intro">{c.pitch}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={href('/contact/')}>{L.ctaButton}</Link>
          <a
            className="btn btn-ghost"
            href={waLink(profile.whatsapp, L.ctaWhatsappText(names.name))}
            target="_blank"
            rel="noopener noreferrer"
          >
            {L.ctaWhatsappLabel}
          </a>
        </div>
        <PromoBanner />
      </div>

      {visuals?.illustration && (
        <section className="first-section">
          <div className="container">
            <ServiceIllustration kind={visuals.illustration} />
          </div>
        </section>
      )}

      {/* Bloque destacado (solo SaaS: compra tu SaaS con derecho al código) */}
      {c.highlight && (
        <section className="first-section">
          <Reveal as="div" className="container service-highlight">
            <h2 className="section-title">{c.highlight.title}</h2>
            <p className="page-intro">{c.highlight.text}</p>
            <ul className="service-bullets">
              {c.highlight.points.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="service-text service-highlight-note">{c.highlight.note}</p>
          </Reveal>
        </section>
      )}

      {/* 2. Lo que gana el negocio */}
      <section className={c.highlight || visuals?.illustration ? '' : 'first-section'}>
        <Reveal as="div" className="container service-detail">
          <div>
            <h2 className="service-title">{L.prosTitle}</h2>
          </div>
          <ul className="service-bullets">
            {c.pros.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 3. Qué recibe el cliente */}
      <section>
        <Reveal as="div" className="container service-detail">
          <div>
            <h2 className="service-title">{L.getsTitle}</h2>
          </div>
          <ul className="service-bullets">
            {c.gets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 4. Para qué negocios sirve, con ejemplos */}
      <section>
        <div className="container">
          <h2 className="section-title">{L.nichesTitle}</h2>
          <Reveal as="div" className="cap-grid">
            {c.niches.map(([name, example]) => (
              <div className="cap" key={name}>
                <h3>{name}</h3>
                <p>{example}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Cómo mejora un negocio con el tiempo (caso ilustrativo) */}
      <section>
        <div className="container">
          <h2 className="section-title">{L.caseTitle}</h2>
          <p className="page-intro">{c.case.biz}</p>
          <Reveal as="ol" className="niche-steps">
            {c.case.steps.map(([when, text]) => (
              <li className="niche-step" key={when}>
                <span className="niche-step-num">{when}</span>
                <p className="niche-step-text">{text}</p>
              </li>
            ))}
          </Reveal>
          <p className="niche-pricing-note">{L.caseNote}</p>
        </div>
      </section>

      {/* Preguntas frecuentes (también van al JSON-LD para buscadores e IA) */}
      <section>
        <div className="container">
          <h2 className="section-title">{L.faqTitle}</h2>
          <Reveal as="div" className="faq-list">
            {c.faq.map(([q, a]) => (
              <details className="faq-item" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Otros servicios que le pueden servir */}
      {related.length > 0 && (
        <section>
          <div className="container">
            <h2 className="section-title">{L.relatedTitle}</h2>
            <Reveal as="div" className="cap-grid">
              {related.map((r) => (
                <Link className="cap cap-link" key={r.slug} to={href(catalogPath(r))}>
                  <p className="cap-kicker">{r[lang].tech}</p>
                  <h3>{r[lang].name}</h3>
                  <span className="cap-more">{L.learnMore}</span>
                </Link>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section>
        <div className="container">
          <h2 className="section-title">{L.ctaTitle}</h2>
          <p className="page-intro">{L.ctaCopy}</p>
          <div className="cta-row">
            <a
              className="btn btn-primary"
              href={waLink(profile.whatsapp, `${L.ctaWhatsappText(names.name)} (${path})`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <Link className="btn btn-ghost" to={href('/contact/')}>{L.ctaButton}</Link>
          </div>
          {lang === 'es' && CITY_LINK[entry.cat] && (
            <p className="service-city-link">
              Atiendo en persona en Medellín, Cúcuta y Bucaramanga:{' '}
              <Link to={href(CITY_LINK[entry.cat][0])}>{CITY_LINK[entry.cat][1]}</Link>
            </p>
          )}
        </div>
      </section>
    </>
  )
}
