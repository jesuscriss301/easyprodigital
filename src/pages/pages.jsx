import { lazy } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/Reveal.jsx'
import SplitText from '../components/SplitText.jsx'
import LetterGlitch from '../components/LetterGlitch.jsx'
import {
  SiOpenjdk,
  SiSpring,
  SiPhp,
  SiLaravel,
  SiSymfony,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiMysql,
  SiDocker,
  SiPython,
  SiGithub,
} from 'react-icons/si'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { getServicePage, SOLUTION_SLUGS } from '../data/servicePages.js'
import { getNichePage, NICHE_SLUGS } from '../data/nichePages.js'
import { getCityPage, CITY_SLUGS } from '../data/cityPages.js'
import {
  CATALOG,
  CATEGORIES,
  CATALOG_LABELS,
  getCatalogEntry,
  catalogPath,
} from '../data/catalog/catalogIndex.js'

// Página de servicio del catálogo: va por partes. Cada categoría descarga
// solo su archivo de contenido, así una página de servicio no trae el texto
// de los ~90 servicios ni lo mete en el JS principal.
const CATEGORY_LOADERS = {
  software: [() => import('../data/catalog/software.js')],
  automation: [() => import('../data/catalog/automation.js')],
  apis: [() => import('../data/catalog/apis.js'), () => import('../data/catalog/apisMcp.js')],
  ai: [() => import('../data/catalog/ai.js')],
  data: [() => import('../data/catalog/data.js')],
  infra: [() => import('../data/catalog/infra.js')],
  security: [() => import('../data/catalog/security.js')],
  marketing: [() => import('../data/catalog/marketing.js')],
  support: [() => import('../data/catalog/support.js')],
  consulting: [() => import('../data/catalog/consulting.js')],
}
const DETAIL_BY_CATEGORY = Object.fromEntries(
  Object.entries(CATEGORY_LOADERS).map(([cat, loaders]) => [
    cat,
    lazy(() =>
      Promise.all([import('./ServiceDetail.jsx'), ...loaders.map((load) => load())]).then(
        ([detail, ...files]) => {
          const content = Object.assign({}, ...files.map((f) => f.default))
          const Detail = detail.default
          return { default: (props) => <Detail {...props} content={content} /> }
        }
      )
    ),
  ])
)
function ServiceDetail({ slug }) {
  const entry = getCatalogEntry(slug)
  const Detail = entry && DETAIL_BY_CATEGORY[entry.cat]
  return Detail ? <Detail slug={slug} /> : <NotFound />
}
import { PromoBanner } from '../components/Promo.jsx'
import CityGreeting from '../components/CityGreeting.jsx'
import HeroChat from '../components/HeroChat.jsx'
import useVisitorCity from '../components/useVisitorCity.js'
import { ListingCompare, FlowDiagram } from '../components/Visuals.jsx'
import { StoreCompare, SupportBlock } from '../components/ServiceBlocks.jsx'
import { ServiceIllustration } from '../components/ServiceIllustrations.jsx'
import { getListingCopy, getServiceVisuals } from '../data/serviceVisuals.js'
import { PROMO, PROMO_COPY, isPromoActive, discounted } from '../data/promo.js'

// Enlace de WhatsApp con el mensaje ya escrito (el visitante solo pulsa enviar).
function waLink(base, text) {
  return `${base}?text=${encodeURIComponent(text)}`
}

// Mercados a los que sirve el negocio (EE. UU., Canadá y Colombia).
const AREA_SERVED = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'Canada' },
  { '@type': 'Country', name: 'Colombia' },
]

/* Core stack shown in the About page's Logo Loop — mirrors the real stack
   listed across services/experience in profile data. Brand-accurate colors;
   the two "ink" ones (Symfony, GitHub) use the theme token so they flip
   correctly between light/dark mode instead of staying flat black. */
const STACK_LOGOS = [
  { node: <SiOpenjdk color="#437291" />, title: 'Java' },
  { node: <SiSpring color="#6DB33F" />, title: 'Spring Boot' },
  { node: <SiPhp color="#777BB4" />, title: 'PHP' },
  { node: <SiLaravel color="#FF2D20" />, title: 'Laravel' },
  { node: <SiSymfony color="var(--ink)" />, title: 'Symfony' },
  { node: <SiReact color="#61DAFB" />, title: 'React' },
  { node: <SiTypescript color="#3178C6" />, title: 'TypeScript' },
  { node: <SiNodedotjs color="#339933" />, title: 'Node.js' },
  { node: <SiMysql color="#4479A1" />, title: 'MySQL' },
  { node: <SiDocker color="#2496ED" />, title: 'Docker' },
  { node: <SiPython color="#3776AB" />, title: 'Python' },
  { node: <SiGithub color="var(--ink)" />, title: 'GitHub' },
]

/* Initials for the fallback monogram when there's no photo */
function initialsOf(name) {
  const parts = name.split(' ').filter(Boolean)
  return ((parts[0]?.[0] || '') + (parts[parts.length - 1]?.[0] || '')).toUpperCase()
}

/* Company "logo" badge for the experience cards. No real company logo
   files exist in the project (checked public/) and fetching/guessing
   official brand marks for former employers isn't reliable, so this
   generates a consistent initials badge instead — same idea as the avatar
   fallback above. Drop real files in public/logos/<company-slug>.png and
   swap this for an <img> if real logos become available. */
function companyBadge(company) {
  const clean = company.replace(/\(.*?\)/g, '').trim()
  const words = clean.split(/\s+/).filter((w) => !/^(de|del|la|y|s\.?a\.?s\.?)$/i.test(w))
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return clean.slice(0, 2).toUpperCase()
}

function Avatar({ size = 'lg' }) {
  const { data } = useLanguage()
  const { profile } = data
  return (
    <div className="avatar-frame">
      {/* Small, cheap grid (~200 cells) — no perf impact even with the loop
          running; hard-cut (no smooth transitions) both for a crisper
          "glitch" look and to keep it lightweight. */}
      <div className="avatar-frame-bg" aria-hidden="true">
        <LetterGlitch
          glitchColors={['#0c2f5e', '#117ead', '#3ab1e8', '#c6f135']}
          glitchSpeed={90}
          smooth={false}
          centerVignette={false}
          outerVignette={false}
          characters="01"
        />
      </div>
      {profile.photo ? (
        <img
          className={`avatar avatar-${size}`}
          src={profile.photo}
          alt={profile.name}
          width="160"
          height="160"
        />
      ) : (
        <div className={`avatar avatar-${size} avatar-fallback`} aria-hidden="true">
          {initialsOf(profile.name)}
        </div>
      )}
    </div>
  )
}

/* ============ reusable blocks ============ */

function ProjectList({ items }) {
  const { t, data } = useLanguage()
  return (
    <Reveal as="div" className="project-list">
      {items.map((p) => {
        const hasActions = Boolean(p.repo)
        const Tag = p.url && !hasActions ? 'a' : 'div'
        const linkProps = Tag === 'a'
          ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' }
          : {}
        return (
          <Tag key={p.id} className="project" {...linkProps}>
            <div className="project-top">
              <span className="project-year">{p.year}</span>
              <span className="project-type">{p.type}</span>
              {p.private === false
                ? <span className="tag tag-public">{t.common.public}</span>
                : p.private && <span className="tag">{t.common.private}</span>}
            </div>
            <div className="project-body">
              <h3 className="project-name">
                {p.name}
                {Tag === 'a' && <span className="arrow" aria-hidden="true">↗</span>}
              </h3>
              <p className="project-summary">{p.summary}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
              {p.demo && (
                <p className="project-demo">
                  <a
                    href={waLink(data.profile.whatsapp, t.common.demoAccessText + p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.common.demoAccess}
                  </a>
                </p>
              )}
              {hasActions && (
                <div className="project-actions">
                  {p.url && (
                    <a className="btn btn-primary" href={p.url} target="_blank" rel="noopener noreferrer">
                      {t.common.viewLiveProject}
                    </a>
                  )}
                  <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noopener noreferrer">
                    {t.common.viewCode}
                  </a>
                </div>
              )}
            </div>
          </Tag>
        )
      })}
    </Reveal>
  )
}

function buildPersonJsonLd({ profile, site, education }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: site.domain,
    jobTitle: profile.role,
    email: profile.email,
    ...(profile.photo ? { image: site.domain + profile.photo } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Medellín',
      addressCountry: 'CO',
    },
    alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
    sameAs: [
      profile.linkedin,
      profile.tiktok,
      profile.github,
      profile.instagram,
      profile.facebook,
      profile.x,
      profile.reddit,
    ].filter(Boolean),
  }
}


/* Marca + sitio: la gente busca "easy digital pro", "easypro", "easy pro digital".
   alternateName le dice a Google que todas esas escrituras son la misma marca. */
const BRAND_ALIASES = ['Easy Digital Pro', 'EasyPro Digital', 'Easy Pro Digital', 'EasyPro', 'EasyDigitalPro']

function buildHomeJsonLd(data) {
  const { profile, site } = data
  const person = buildPersonJsonLd(data)
  delete person['@context']
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'Organization',
        '@id': site.domain + '/#organization',
        name: 'EasyPro Digital',
        alternateName: BRAND_ALIASES,
        url: site.domain,
        logo: site.domain + '/logo.svg',
        email: profile.email,
        founder: { '@type': 'Person', name: profile.name },
        areaServed: ['CO', 'ES', 'US'],
        sameAs: [profile.linkedin, profile.github, profile.tiktok, profile.instagram, profile.facebook].filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': site.domain + '/#website',
        name: 'EasyPro Digital',
        alternateName: BRAND_ALIASES,
        url: site.domain,
        publisher: { '@id': site.domain + '/#organization' },
      },
    ],
  }
}

/* ============ Home ============ */
export function Home() {
  const { lang, href, data, t } = useLanguage()
  const { profile, services, projects } = data
  const steps = getServicePage(lang, SOLUTION_SLUGS[0]).process
  const city = useVisitorCity()
  const whatsappText = city
    ? `${t.home.whatsappText}${t.home.whatsappCitySuffix.replace('{city}', city)}`
    : t.home.whatsappText

  return (
    <>
      <Seo
        title={t.home.seoTitle}
        description={t.home.seoDescription}
        path="/"
        jsonLd={buildHomeJsonLd(data)}
      />
      <Reveal as="div" className="hero container hero--with-chat" immediate>
        <div className="hero-copy">
          <CityGreeting />
          <p className="eyebrow">{t.home.heroEyebrow}</p>
          <h1>{t.home.heroTitle}</h1>
          <p className="hero-tagline">{t.home.heroTagline}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to={href('/contact/')}>{t.home.ctaAudit}</Link>
            <a
              className="btn btn-ghost"
              href={waLink(profile.whatsapp, whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.home.ctaWhatsapp}
            </a>
          </div>
          <p className="hero-proof">
            <img
              className="hero-proof-photo"
              src="/photo-jesus-cristancho-sq.webp"
              alt={profile.name}
              width="44"
              height="44"
              decoding="async"
            />
            <span>{t.home.heroProof}</span>
          </p>
          <PromoBanner className="promo-banner--hero" />
        </div>
        <HeroChat />
      </Reveal>

      <section>
        <div className="container">
          <p className="eyebrow">{t.home.problemsEyebrow}</p>
          <h2 className="section-title">{t.home.problemsTitle}</h2>
          <Reveal as="div" className="cap-grid">
            {t.home.problems.map((p) => (
              <div className="cap" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="solutions">
        <div className="container">
          <p className="eyebrow">{t.home.solutionsEyebrow}</p>
          <h2 className="section-title">{t.home.solutionsTitle}</h2>
          <Reveal as="div" className="cap-grid">
            {SOLUTION_SLUGS.map((slug) => {
              const c = getServicePage(lang, slug)
              return (
                <Link className="cap cap-link" key={slug} to={href(`/services/${slug}/`)}>
                  <p className="cap-kicker">{c.eyebrow}</p>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <span className="cap-more">{t.common.readMore}</span>
                </Link>
              )
            })}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">{getListingCopy(lang).title}</h2>
          <ListingCompare copy={getListingCopy(lang)} />
        </div>
      </section>

      <section>
        <div className="container">
          <p className="eyebrow">{t.home.stepsEyebrow}</p>
          <h2 className="section-title">{t.home.stepsTitle}</h2>
          <Reveal as="ol" className="niche-steps">
            {steps.map((st) => (
              <li className="niche-step" key={st.step}>
                <span className="niche-step-num">{st.step}</span>
                <h3 className="niche-step-title">{st.title}</h3>
                <p className="niche-step-text">{st.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="eyebrow">{t.home.servicesEyebrow}</p>
          <SplitText
            tag="h2"
            className="section-title"
            text={t.home.servicesTitle}
            textAlign="left"
            splitType="chars"
            delay={30}
            duration={0.8}
          />
          <Reveal as="div" className="cap-grid">
            {services.map((s) => (
              <Link className="cap cap-link" key={s.id} to={href(`/services/${s.id}/`)}>
                <p className="cap-kicker">{s.title}</p>
                <h3>{getServicePage(lang, s.id)?.title || s.title}</h3>
                <p>{s.short}</p>
                <span className="cap-more">{t.common.readMore}</span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="portfolio-intro">
            <div>
              <p className="eyebrow">{t.home.portfolioEyebrow}</p>
              <h2 className="section-title">{t.home.portfolioTitle}</h2>
            </div>
            <Link className="btn btn-ghost" to={href('/portfolio/')}>{t.home.portfolioViewAll}</Link>
          </div>
          <p className="portfolio-copy">{t.home.portfolioCopy}</p>
          <ProjectList items={projects.slice(0, 3)} />
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta-bg">
          <LetterGlitch
            glitchColors={['#12406b', '#117ead', '#3ab1e8', '#c6f135']}
            glitchSpeed={110}
            centerVignette
            outerVignette
            smooth={false}
            fontSize={26}
            charWidth={20}
            charHeight={34}
          />
        </div>
        <div className="container home-cta-content">
          <p className="eyebrow">{t.home.contactEyebrow}</p>
          <h2 className="section-title">{t.home.contactTitle}</h2>
          <p className="page-intro">{t.home.contactCopy}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to={href('/contact/')}>{t.home.ctaAudit}</Link>
            <a
              className="btn btn-ghost"
              href={waLink(profile.whatsapp, t.home.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.home.ctaWhatsapp}
            </a>
          </div>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </section>
    </>
  )
}

/* Etiquetas cortas para la sección "En tu ciudad y servicios en español". */
const CITY_LINK_LABELS = {
  'paginas-web-medellin': 'Páginas web en Medellín',
  'consultoria-ia': 'Consultoría en IA para empresas',
  'consultoria-ia-medellin': 'Consultoría en IA en Medellín',
  'consultoria-ia-cucuta': 'Consultoría en IA en Cúcuta',
  'consultoria-ia-bucaramanga': 'Consultoría en IA en Bucaramanga',
  'software-a-la-medida': 'Software a la medida',
  'soporte-y-mantenimiento': 'Soporte y mantenimiento',
  'tiendas-online': 'Tiendas online',
  'integracion-de-sistemas': 'Integración de sistemas',
  'agentes-de-ia-para-empresas': 'Agentes de IA para empresas',
  'crm-whatsapp': 'CRM con WhatsApp',
  'hosting-y-servidores': 'Hosting y servidores',
  'ciberseguridad-para-pymes': 'Ciberseguridad para pymes',
}

/* ============ Services ============ */
export function Services() {
  const { lang, href, data, t } = useLanguage()
  const { profile, services, site } = data
  const areaServed = AREA_SERVED

  return (
    <>
      <Seo
        title={t.services.seoTitle}
        description={t.services.seoDescription}
        path="/services/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'Easy Pro Digital — Jesús Manuel Cristancho',
          url: site.domain + '/services/',
          founder: { '@type': 'Person', name: profile.name },
          areaServed,
          makesOffer: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.short },
          })),
        }}
      />
      <div className="page-head container">
        <p className="eyebrow">{t.services.eyebrow}</p>
        <h1 className="section-title">{t.services.title}</h1>
        <p className="page-intro">{t.services.intro}</p>
        <PromoBanner />
      </div>
      <section className="first-section">
        <div className="container">
          <h2 className="section-title">{t.services.solutionsTitle}</h2>
          <Reveal as="div" className="cap-grid">
            {SOLUTION_SLUGS.map((slug) => {
              const c = getServicePage(lang, slug)
              return (
                <Link className="cap cap-link" key={slug} to={href(`/services/${slug}/`)}>
                  <p className="cap-kicker">{c.eyebrow}</p>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <span className="cap-more">{t.services.learnMore}</span>
                </Link>
              )
            })}
          </Reveal>
        </div>
      </section>
      <section>
        <div className="container">
          <h2 className="section-title">{t.services.nicheTitle}</h2>
          <Reveal as="div" className="cap-grid">
            <Link className="cap cap-link" to={href('/services/google-business-profile-setup/')}>
              <h3>{t.nicheGoogleBusiness.title}</h3>
              <p>{t.nicheGoogleBusiness.intro}</p>
              <span className="cap-more">{t.services.learnMore}</span>
            </Link>
            <Link className="cap cap-link" to={href('/services/real-estate-website-design/')}>
              <h3>{t.nicheRealEstate.title}</h3>
              <p>{t.nicheRealEstate.intro}</p>
              <span className="cap-more">{t.services.learnMore}</span>
            </Link>
            {NICHE_SLUGS.map((slug) => {
              const n = getNichePage(lang, slug)
              if (!n) return null
              return (
                <Link className="cap cap-link" key={slug} to={href(`/services/${slug}/`)}>
                  <h3>{n.title}</h3>
                  <p>{n.intro}</p>
                  <span className="cap-more">{t.services.learnMore}</span>
                </Link>
              )
            })}
          </Reveal>
        </div>
      </section>
      <section id="catalogo">
        <div className="container">
          <h2 className="section-title">{CATALOG_LABELS[lang].catalogTitle}</h2>
          <p className="page-intro">{CATALOG_LABELS[lang].catalogIntro}</p>
          {CATEGORIES.map((cat) => (
            <div className="catalog-group" key={cat.id}>
              <h3 className="catalog-group-title">{cat[lang]}</h3>
              <Reveal as="div" className="cap-grid">
                {CATALOG.filter((e) => e.cat === cat.id).map((e) => (
                  <Link className="cap cap-link" key={e.slug} to={href(catalogPath(e))}>
                    <p className="cap-kicker">{e[lang].tech}</p>
                    <h3>{e[lang].name}</h3>
                    <span className="cap-more">{CATALOG_LABELS[lang].learnMore}</span>
                  </Link>
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      {lang === 'es' && (
        <section>
          <div className="container">
            <h2 className="section-title">En tu ciudad y servicios en español</h2>
            <p className="page-intro">
              Páginas con precios, zonas y ejemplos para tu ciudad o para el servicio que necesitas.
            </p>
            <Reveal as="div" className="cap-grid">
              {CITY_SLUGS.map((slug) => {
                const c = getCityPage(slug)
                if (!c) return null
                return (
                  <Link className="cap cap-link" key={slug} to={href(`/${slug}/`)}>
                    <p className="cap-kicker">{c.eyebrow}</p>
                    <h3>{CITY_LINK_LABELS[slug]}</h3>
                  </Link>
                )
              })}
            </Reveal>
          </div>
        </section>
      )}
      <div className="container">
        <p className="eyebrow">{t.services.techEyebrow}</p>
        <h2 className="section-title">{t.services.techTitle}</h2>
      </div>
      {services.map((s) => (
        <section key={s.id} id={s.id}>
          <Reveal as="div" className="container service-detail">
            <div>
              <h2 className="service-title">
                <Link to={href(`/services/${s.id}/`)}>{s.title}</Link>
              </h2>
              <p className="service-text">{s.detail}</p>
              <div className="cap-stack">
                {s.stack.map((techName) => (
                  <span className="tag" key={techName}>{techName}</span>
                ))}
              </div>
              <p className="niche-pricing-note">
                <Link to={href(`/services/${s.id}/`)}>{t.services.learnMore}</Link>
              </p>
            </div>
            <ul className="service-bullets">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </Reveal>
        </section>
      ))}
      <section>
        <div className="container">
          <h2 className="section-title">{t.services.ctaTitle}</h2>
          <Link className="btn btn-primary" to={href('/contact/')}>{t.services.ctaButton}</Link>
        </div>
      </section>
    </>
  )
}

/* ============ Pricing ============ */
function formatPrice(n) {
  // 1.500 → "1,500" (comma-thousand for USD readability)
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

function Amount({ from, to, symbol }) {
  if (from != null && to != null && from !== to) {
    return (
      <>
        {symbol}{formatPrice(from)}<span className="pricing-sep">–</span>{symbol}{formatPrice(to)}
      </>
    )
  }
  return <>{symbol}{formatPrice(from ?? to)}</>
}

function PriceRange({ from, to, currency = 'USD' }) {
  const { lang } = useLanguage()
  if (from == null && to == null) return null
  const symbol = currency === 'USD' ? '$' : ''
  const suffix = currency === 'USD' ? ' USD' : ` ${currency}`
  const promo = isPromoActive()
  const copy = PROMO_COPY[lang] ?? PROMO_COPY.en
  return (
    <span className="pricing-amount">
      {promo && (
        <>
          <s className="pricing-was">
            <span className="sr-only">{copy.was}: </span>
            <Amount from={from} to={to} symbol={symbol} />
          </s>
          <span className="sr-only">{copy.now}: </span>
        </>
      )}
      <Amount
        from={promo ? discounted(from) : from}
        to={promo ? discounted(to) : to}
        symbol={symbol}
      />
      <span className="pricing-currency">{suffix}</span>
    </span>
  )
}

function CategoryIcon({ name }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'store') {
    return (
      <svg {...common}>
        <path d="M3 9l1.5-4h15L21 9" />
        <path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9" />
        <path d="M9 20v-6h6v6" />
        <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      </svg>
    )
  }
  if (name === 'gear') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9c.36.16.68.4.92.71" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  )
}

function PricingCard({ item, labels, href }) {
  const isRecurring = item.setupFrom != null || item.monthlyFrom != null
  return (
    <div className={`pricing-card${item.featured ? ' pricing-card--featured' : ''}`}>
      {item.featured && (
        <span className="pricing-badge">{labels.popular}</span>
      )}
      <div className="pricing-card-head">
        <h3 className="pricing-card-name">{item.name}</h3>
        <p className="pricing-card-tagline">{item.tagline}</p>
      </div>

      <div className="pricing-price-block">
        {isPromoActive() && <span className="pricing-promo-tag">-{PROMO.percent}%</span>}
        {isRecurring ? (
          <>
            {item.setupFrom != null && (
              <div className="pricing-price-row">
                <span className="pricing-price-label">{labels.setup}</span>
                <PriceRange from={item.setupFrom} to={item.setupTo} currency={item.currency} />
              </div>
            )}
            {item.monthlyFrom != null && (
              <div className="pricing-price-row">
                <span className="pricing-price-label">{labels.from}</span>
                <span className="pricing-monthly">
                  <PriceRange from={item.monthlyFrom} to={item.monthlyTo} currency={item.currency} />
                  <span className="pricing-per">{labels.monthly}</span>
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="pricing-price-row">
            <span className="pricing-price-label">{labels.from}</span>
            <PriceRange from={item.priceFrom} to={item.priceTo} currency={item.currency} />
          </div>
        )}
      </div>

      {item.delivery && (
        <p className="pricing-delivery">
          <span className="pricing-delivery-label">{labels.delivery}:</span> {item.delivery}
        </p>
      )}

      <p className="pricing-includes-label">{labels.includes}</p>
      <ul className="pricing-features">
        {item.features.map((f) => (
          <li key={f}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Link
        className={`btn ${item.featured ? 'btn-primary' : 'btn-ghost'} pricing-cta`}
        to={`${href('/contact/')}?service=${encodeURIComponent(item.id)}`}
      >
        {labels.quote}
      </Link>
    </div>
  )
}

function RecurringPlanTable({ block, labels, t }) {
  const title = block.titleKey ? labels[block.titleKey] : block.title
  return (
    <div className="pricing-recurring">
      <h3 className="pricing-recurring-title">{title}</h3>
      <div className="pricing-recurring-grid">
        {block.plans.map((plan) => (
          <div key={plan.name} className="pricing-plan">
            <p className="pricing-plan-name">{plan.name}</p>
            <p className="pricing-plan-price">
              <PriceRange from={plan.price} currency={plan.currency} />
              <span className="pricing-per">{labels.monthly}</span>
            </p>
            <ul className="pricing-plan-features">
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Pricing() {
  const { lang, href, data, t } = useLanguage()
  const { pricing, site, profile, services } = data
  const { labels } = pricing

  return (
    <>
      <Seo
        title={t.pricingMeta.seoTitle}
        description={t.pricingMeta.seoDescription}
        path="/pricing/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'PriceSpecification',
          name: pricing.title,
          url: site.domain + '/pricing/',
          priceCurrency: 'USD',
          provider: { '@type': 'Person', name: profile.name },
        }}
      />
      <div className="page-head container">
        <p className="eyebrow">{pricing.eyebrow}</p>
        <h1 className="section-title">{pricing.title}</h1>
        <p className="page-intro">{pricing.intro}</p>
        <nav className="pricing-nav" aria-label={pricing.eyebrow}>
          {pricing.categories.map((c) => (
            <a key={c.id} className="pricing-nav-pill" href={`#${c.id}`}>
              <CategoryIcon name={c.icon} />
              <span>{c.label}</span>
            </a>
          ))}
        </nav>
        <PromoBanner full />
        <p className="pricing-currency-note">{pricing.currencyNote}</p>
      </div>

      {pricing.categories.map((category, i) => (
        <section key={category.id} id={category.id} className={i === 0 ? 'first-section pricing-section' : 'pricing-section'}>
          <div className="container">
            <div className="pricing-category-head">
              <span className="pricing-category-icon" aria-hidden="true">
                <CategoryIcon name={category.icon} />
              </span>
              <div>
                <p className="eyebrow">{pricing.tabs[category.tab]}</p>
                <h2 className="section-title pricing-category-title">{category.label}</h2>
                {category.note && <p className="pricing-category-note">{category.note}</p>}
              </div>
            </div>

            <Reveal as="div" className="pricing-grid">
              {category.items.map((item) => (
                <PricingCard key={item.id} item={item} labels={labels} href={href} />
              ))}
            </Reveal>

            {category.recurring && (
              <RecurringPlanTable block={category.recurring} labels={labels} t={t} />
            )}
          </div>
        </section>
      ))}

      <section className="home-cta">
        <div className="home-cta-bg">
          <LetterGlitch
            glitchColors={['#12406b', '#117ead', '#3ab1e8', '#c6f135']}
            glitchSpeed={110}
            centerVignette
            outerVignette
            smooth={false}
            fontSize={26}
            charWidth={20}
            charHeight={34}
          />
        </div>
        <div className="container home-cta-content">
          <p className="eyebrow">{labels.quoteCustom}</p>
          <h2 className="section-title">{pricing.ctaTitle}</h2>
          <p className="pricing-cta-copy">{pricing.ctaCopy}</p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={waLink(
                data.profile.whatsapp,
                lang === 'es'
                  ? 'Hola Jesús, quiero una cotización de página web para mi negocio.'
                  : 'Hi Jesús, I would like a website quote for my business.'
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              {lang === 'es' ? 'Pedir cotización por WhatsApp' : 'Get a quote on WhatsApp'}
            </a>
            <Link className="btn btn-ghost" to={href('/contact/')}>{labels.quoteCustomCta}</Link>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============ Portfolio ============ */
export function Portfolio() {
  const { data, t } = useLanguage()
  const { projects, nicheDemos } = data

  return (
    <>
      <Seo
        title={t.portfolio.seoTitle}
        description={t.portfolio.seoDescription}
        path="/portfolio/"
      />
      <div className="page-head container">
        <p className="eyebrow">{t.portfolio.eyebrow}</p>
        <h1 className="section-title">{t.portfolio.title}</h1>
        <p className="page-intro">{t.portfolio.intro}</p>
      </div>
      <section className="first-section">
        <div className="container">
          <div className="portfolio-summary">
            <div className="portfolio-summary-card">
              <p className="eyebrow">{t.portfolio.focusEyebrow}</p>
              <h2>{t.portfolio.focusTitle}</h2>
              <p>{t.portfolio.focusCopy}</p>
            </div>
            <ul className="portfolio-stats">
              <li><strong>+50</strong><span>{t.portfolio.statDelivered}</span></li>
              <li><strong>{t.portfolio.statFocusValue}</strong><span>{t.portfolio.statFocusLabel}</span></li>
              <li><strong>{t.portfolio.statEndToEndValue}</strong><span>{t.portfolio.statEndToEndLabel}</span></li>
            </ul>
          </div>
          <ProjectList items={projects} />
        </div>
      </section>

      {nicheDemos && nicheDemos.length > 0 && (
        <section>
          <div className="container">
            <p className="eyebrow">{t.portfolio.nicheEyebrow}</p>
            <h2 className="section-title">{t.portfolio.nicheTitle}</h2>
            <p className="page-intro">{t.portfolio.nicheIntro}</p>
            <Reveal as="div" className="niche-demo-grid">
              {nicheDemos.map((d) => (
                <a
                  key={d.slug}
                  className="niche-demo-card"
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="tag">{d.niche}</span>
                  <h3>{d.brand}</h3>
                  <p>{d.summary}</p>
                  <span className="niche-demo-cta">{t.portfolio.nicheCta}</span>
                </a>
              ))}
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}

/* ============ About ============ */
export function About() {
  const { href, data, t } = useLanguage()
  const { profile, experience, education } = data

  return (
    <>
      <Seo
        title={t.about.seoTitle}
        description={t.about.seoDescription}
        path="/about/"
        jsonLd={buildPersonJsonLd(data)}
      />
      <div className="page-head container">
        <p className="eyebrow">{t.about.eyebrow}</p>
        <h1 className="section-title">{t.about.title}</h1>
      </div>
      <section className="first-section">
        <div className="container about-grid">
          <div className="about-side">
            <Avatar size="lg" />
            <dl className="about-facts">
              <div className="fact"><dt>{t.about.factName}</dt><dd>{profile.name}</dd></div>
              <div className="fact"><dt>{t.about.factBase}</dt><dd>{profile.location}</dd></div>
              <div className="fact"><dt>{t.about.factTimezone}</dt><dd>{profile.timezoneLabel}{t.about.timezoneSuffix}</dd></div>
              <div className="fact"><dt>{t.about.factWorkingWith}</dt><dd>{t.about.workingWithValue}</dd></div>
              <div className="fact">
                <dt>{t.about.factGithub}</dt>
                <dd>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    {profile.github.replace('https://', '')}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="about-copy">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="eyebrow">{t.about.businessEyebrow}</p>
          <h2 className="section-title">{t.about.businessTitle}</h2>
          <div className="about-copy">
            {t.about.businessCopy.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="hero-actions">
            <Link className="btn btn-primary" to={href('/contact/')}>{t.about.businessCta}</Link>
            <a
              className="btn btn-ghost"
              href={waLink(profile.whatsapp, t.home.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.about.businessWhatsapp}
            </a>
          </div>
        </div>
      </section>

      <section className="first-section">
        <div className="container about-grid">
            <div className="stack-loop">
              <p className="eyebrow">{t.about.stackEyebrow}</p>
              <div className="stack-carousel" role="list" aria-label={t.about.stackEyebrow}>
                {STACK_LOGOS.map((item) => (
                  <div className="stack-carousel-item" role="listitem" key={item.title}>
                    <span className="stack-carousel-icon">{item.node}</span>
                    <span className="stack-carousel-label">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="eyebrow">{t.about.experienceEyebrow}</p>
          <h2 className="section-title">{t.about.experienceTitle}</h2>
          <Reveal as="div" className="experience-cards">
            {experience.map((job) => (
              <div className="experience-card" key={job.company + job.period}>
                <div className="experience-card-head">
                  {job.logo ? (
                    <span className="experience-card-logo experience-card-logo--image">
                      <img src={job.logo} alt="" loading="lazy" />
                    </span>
                  ) : (
                    <span className="experience-card-logo experience-card-logo--initials" aria-hidden="true">
                      {companyBadge(job.company)}
                    </span>
                  )}
                  <div className="experience-card-titles">
                    <h3>{job.role}</h3>
                    <p className="experience-card-company">{job.company}</p>
                  </div>
                  <span className="experience-card-period">{job.period}</span>
                </div>
                <ul className="experience-card-bullets">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="eyebrow">{t.about.educationEyebrow}</p>
          <h2 className="section-title">{t.about.educationTitle}</h2>
          <dl className="about-facts education-facts">
            {education.map((e) => (
              <div className="fact" key={e.title}>
                <dt>{e.title}</dt>
                <dd>{e.school} · {e.period}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}

/* ============ Contact ============ */
export function Contact() {
  const { data, t } = useLanguage()
  const { profile } = data

  return (
    <>
      <Seo
        title={t.contact.seoTitle}
        description={t.contact.seoDescription}
        path="/contact/"
      />
      <div className="page-head container">
        <p className="eyebrow">{t.contact.eyebrow}</p>
        <h1 className="section-title">{t.contact.title}</h1>
      </div>
      <section className="first-section contact">
        <div className="container contact-grid">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact-links">
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

/* ============ FAQ ============ */
export function Faq() {
  const { t } = useLanguage()
  const { items } = t.faq

  return (
    <>
      <Seo
        title={t.faq.seoTitle}
        description={t.faq.seoDescription}
        path="/faq/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
      <div className="page-head container">
        <p className="eyebrow">{t.faq.eyebrow}</p>
        <h1 className="section-title">{t.faq.title}</h1>
        <p className="page-intro">{t.faq.intro}</p>
      </div>
      <section className="first-section">
        <Reveal as="div" className="container faq-list">
          {items.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </Reveal>
      </section>
    </>
  )
}

/* ============ Niche / service landing (shared layout) ============ */
function NicheLanding({ c, path, serviceType, audienceType, slug, esOnly = false, areaServed = null }) {
  const { lang, href, data } = useLanguage()
  const visuals = slug ? getServiceVisuals(lang, slug) : null
  const illustrationKind = visuals?.illustration || c.illustration || null
  const storeCompare = visuals?.storeCompare || c.storeCompare
  const supportVariant = c.support === 'infra' ? 'infra' : undefined
  const { site, profile } = data
  const served = areaServed || AREA_SERVED

  return (
    <>
      <Seo
        title={c.seoTitle}
        description={c.seoDescription}
        path={path}
        esOnly={esOnly}
        image={esOnly ? '/og-image.jpg' : null}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: c.title,
              serviceType,
              description: c.seoDescription,
              url: site.domain + (esOnly ? '/es' + path : path),
              provider: { '@type': 'Person', name: profile.name, url: site.domain },
              areaServed: served,
              audience: { '@type': 'Audience', audienceType },
            },
            {
              '@type': 'FAQPage',
              mainEntity: c.faq.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ],
        }}
      />

      <div className="page-head container">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1 className="section-title">{c.title}</h1>
        <p className="page-intro">{c.intro}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={href('/contact/')}>{c.ctaButton}</Link>
          {c.ctaWhatsappLabel && (
            <a
              className="btn btn-ghost"
              href={waLink(profile.whatsapp, c.ctaWhatsappText)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaWhatsappLabel}
            </a>
          )}
        </div>
        <PromoBanner />
      </div>

      {illustrationKind && (
        <section className="first-section">
          <div className="container">
            <ServiceIllustration kind={illustrationKind} />
          </div>
        </section>
      )}

      <section className="first-section">
        <Reveal as="div" className="container service-detail">
          <div>
            <h2 className="service-title">{c.problemTitle}</h2>
          </div>
          <ul className="service-bullets">
            {c.problems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section>
        <Reveal as="div" className="container service-detail">
          <div>
            <h2 className="service-title">{c.includesTitle}</h2>
          </div>
          <ul className="service-bullets">
            {c.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {storeCompare && (
        <section>
          <Reveal as="div" className="container">
            <StoreCompare />
          </Reveal>
        </section>
      )}

      {visuals?.flow && (
        <section>
          <div className="container">
            <h2 className="section-title">{visuals.flow.title}</h2>
            <FlowDiagram steps={visuals.flow.steps} caption={visuals.flow.caption} />
          </div>
        </section>
      )}

      {visuals?.listing && (
        <section>
          <div className="container">
            <h2 className="section-title">{visuals.listing.title}</h2>
            <ListingCompare copy={visuals.listing} />
          </div>
        </section>
      )}

      {c.demoUrl && (
        <section>
          <Reveal as="div" className="container niche-demo">
            <h2 className="service-title">{c.demoTitle}</h2>
            <p className="service-text">{c.demoCopy}</p>
            <a
              className="btn btn-primary"
              href={c.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.demoCta}
            </a>
          </Reveal>
        </section>
      )}

      {c.areas?.length > 0 && (
        <section>
          <Reveal as="div" className="container niche-areas">
            <h2 className="service-title">{c.areasTitle}</h2>
            {c.areasIntro && <p className="service-text">{c.areasIntro}</p>}
            <dl className="niche-areas-list">
              {c.areas.map((a) => (
                <div className="niche-areas-row" key={a.region}>
                  <dt>{a.region}</dt>
                  <dd>{a.places.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>
      )}

      <section>
        <div className="container">
          <h2 className="section-title">{c.processTitle}</h2>
          <Reveal as="ol" className="niche-steps">
            {c.process.map((s) => (
              <li className="niche-step" key={s.step}>
                <span className="niche-step-num">{s.step}</span>
                <h3 className="niche-step-title">{s.title}</h3>
                <p className="niche-step-text">{s.text}</p>
              </li>
            ))}
          </Reveal>
          <PromoBanner />
          <p className="niche-pricing-note">
            {c.pricingNote} <Link to={href('/pricing/')}>{c.pricingCta}</Link>
          </p>
        </div>
      </section>

      <section>
        <Reveal as="div" className="container">
          <SupportBlock variant={supportVariant} />
        </Reveal>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">{c.faqTitle}</h2>
          <Reveal as="div" className="faq-list">
            {c.faq.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>
                  {item.a}
                  {item.link && (
                    <>
                      {' '}
                      <Link to={href(item.link.to)}>{item.link.label}</Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {c.builtWith && (
        <section>
          <div className="container">
            <p className="niche-pricing-note">{c.builtWith}</p>
          </div>
        </section>
      )}

      <section>
        <div className="container">
          <h2 className="section-title">{c.ctaTitle}</h2>
          <p className="page-intro">{c.ctaCopy}</p>
          <div className="cta-row">
            <a
              className="btn btn-primary"
              href={waLink(profile.whatsapp, `${c.ctaWhatsappText} (${path})`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <Link className="btn btn-ghost" to={href('/contact/')}>{c.ctaButton}</Link>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============ Una página por servicio (datos en src/data/servicePages.js) ============ */
export function ServiceLanding({ slug }) {
  const { lang } = useLanguage()
  // Si el servicio ya está en el catálogo, se pinta con el diseño nuevo
  // (ServiceDetail) y conserva su URL.
  const entry = getCatalogEntry(slug)
  if (entry && !entry.existingPath) return <ServiceDetail slug={slug} />
  const c = getServicePage(lang, slug)
  if (!c) return <NotFound />
  return (
    <NicheLanding
      c={c}
      path={`/services/${slug}/`}
      serviceType={c.serviceType}
      audienceType={c.audienceType}
      slug={slug}
    />
  )
}

/* ============ Servicios nuevos del catálogo (src/data/catalog/) ============ */
export function CatalogService({ slug }) {
  return <ServiceDetail slug={slug} />
}

/* ============ Páginas por nicho (datos en src/data/nichePages.js) ============ */
export function NichePage({ slug }) {
  const { lang } = useLanguage()
  const c = getNichePage(lang, slug)
  if (!c) return <NotFound />
  return (
    <NicheLanding
      c={c}
      path={`/services/${slug}/`}
      serviceType={c.serviceType}
      audienceType={c.audienceType}
    />
  )
}

/* ============ Páginas por ciudad, solo en español ============ */
export function CityPage({ slug }) {
  const { lang } = useLanguage()
  const c = getCityPage(slug)
  if (lang === 'en') {
    return <Navigate to={`/es/${slug}/`} replace />
  }
  if (!c) return <NotFound />
  return (
    <NicheLanding
      c={c}
      path={`/${slug}/`}
      serviceType={c.serviceType}
      audienceType={c.audienceType}
      esOnly
      areaServed={c.areaServed}
    />
  )
}

export function RealEstateWebsites() {
  const { t } = useLanguage()
  return (
    <NicheLanding
      c={t.nicheRealEstate}
      path="/services/real-estate-website-design/"
      serviceType="Real estate website design"
      audienceType="Real estate agents and brokers"
    />
  )
}

/* ============ Service landing: Google Business Profile ============ */
export function GoogleBusinessProfileService() {
  const { t } = useLanguage()
  return (
    <NicheLanding
      c={t.nicheGoogleBusiness}
      path="/services/google-business-profile-setup/"
      serviceType="Google Business Profile setup and optimization"
      audienceType="Local businesses"
      slug="google-business-profile-setup"
    />
  )
}

/* ============ Legal (Privacy / Terms / Cookies) ============ */
export function Legal({ kind }) {
  const { data, t } = useLanguage()
  const { profile, site } = data
  const meta = t.legal.meta[kind]
  const content = t.legal.content[kind]
  const intro = kind === 'privacy' ? content.intro(profile.name, site.domain) : content.intro(site.domain)

  return (
    <>
      <Seo
        title={`${meta.title} | Easy Pro Digital`}
        description={`${meta.title} ${t.legal.seoDescriptionSuffix}`}
        path={meta.path}
      />
      <div className="page-head container">
        <p className="eyebrow">{t.legal.eyebrow}</p>
        <h1 className="section-title">{meta.title}</h1>
      </div>
      <section className="first-section">
        <div className="container legal-copy">
          <p>{intro}</p>
          {content.sections.map((section) => (
            <div key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.title}-${index}`}>{paragraph}</p>
              ))}
            </div>
          ))}
          <p>
            <strong>{t.legal.effectiveDateLabel}</strong> {content.effectiveDate}
          </p>
          <p>
            {t.legal.questionsPrefix}{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </div>
      </section>
    </>
  )
}

/* ============ 404 ============ */
export function NotFound() {
  const { href, t } = useLanguage()
  return (
    <>
      <Seo
        title={t.notFound.seoTitle}
        description={t.notFound.seoDescription}
        path="/404"
        noindex
      />
      <section className="first-section notfound">
        <div className="container">
          <p className="notfound-code" aria-hidden="true">404</p>
          <h1 className="section-title">{t.notFound.title}</h1>
          <p className="page-intro">{t.notFound.intro}</p>
          <Link className="btn btn-primary" to={href('/')}>{t.notFound.goHome}</Link>
        </div>
      </section>
    </>
  )
}
