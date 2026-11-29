import { useEffect, useState } from 'react'
import Seo from '../components/Seo.jsx'
import BendingMarquee from '../components/BendingMarquee.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/icons.jsx'

import EmeraldGem from '../gema/EmeraldGem.jsx'
import GlassReveal from '../gema/GlassReveal.jsx'
import { THEME, themeVars } from '../gema/theme.js'
import {
  BRAND, CONTACT, HERO, JEWELS, SETS, APPRAISAL, STONES, MUZO, STEPS, FAQS, DISCLOSURE,
} from '../gema/content.js'
import '../gema/gema.css'

// Maqueta para un prospecto concreto (La Gema Más Preciosa, esmeraldas
// naturales de Muzo) armada desde su Instagram: página propia en español,
// fuera del registro de demos/index.js y sin indexar. Efectos protagonistas:
// la esmeralda 3D del hero (EmeraldGem) y la lupa de gemólogo sobre la foto
// de tasación (GlassReveal). El resto es una joyería oscura de lujo, con
// dorado para los detalles y brillo al pasar sobre las fotos.

const EPD_WHATSAPP = 'https://wa.me/573238816434'

const NAV = [
  { href: '#joyas', label: 'Joyas' },
  { href: '#tasacion', label: 'Tasación' },
  { href: '#esmeraldas', label: 'Esmeraldas' },
  { href: '#muzo', label: 'Muzo' },
  { href: '#contacto', label: 'Contacto' },
]

function useGoogleFont(href) {
  useEffect(() => {
    if (!href || document.querySelector(`link[href="${href}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'; link.href = href
    document.head.appendChild(link)
  }, [href])
}

export default function GemaPage() {
  const [menu, setMenu] = useState(false)
  useGoogleFont(THEME.googleFontsHref)

  return (
    <div className="demo-root gm-root" style={themeVars(THEME)}>
      <Seo
        title="La Gema Más Preciosa — esmeraldas naturales de Muzo | Maqueta Easy Pro Digital"
        description="Joyas en oro con esmeraldas naturales de Muzo, Boyacá: anillos, dijes, topos y sets; maqueta de Easy Pro Digital."
        path="/la-gema-muzo/"
        robots="noindex, nofollow"
      />
      <a href="#contenido" className="gm-skip">Saltar al contenido</a>

      {/* ---------------------------------------------------------- nav */}
      <nav className="demo-nav gm-nav">
        <div className="demo-nav-inner">
          <a href="#inicio" className="gm-brand" onClick={() => setMenu(false)} aria-label={BRAND.name}>
            <img src={BRAND.logo} alt={BRAND.name} width={BRAND.logoW} height={BRAND.logoH} />
          </a>
          <ul className={`demo-nav-links${menu ? ' is-open' : ''}`}>
            {NAV.map((l) => <li key={l.href}><a href={l.href} onClick={() => setMenu(false)}>{l.label}</a></li>)}
            <li className="demo-nav-cta-mobile-item">
              <a href={CONTACT.dm} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary" onClick={() => setMenu(false)}>
                <Icon name="instagram" width="18" height="18" /> Escríbenos
              </a>
            </li>
          </ul>
          <a href={CONTACT.dm} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary demo-nav-cta">
            <Icon name="instagram" width="18" height="18" /> Escríbenos
          </a>
          <button type="button" className={`demo-nav-toggle${menu ? ' is-open' : ''}`} aria-label="Menú"
            aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <BendingMarquee lang="es" />

      <main id="contenido">
        {/* --------------------------------------------------------- hero */}
        <header id="inicio" className="demo-hero gm-hero">
          <div className="demo-container gm-hero-grid">
            <Reveal className="gm-hero-copy">
              <span className="demo-eyebrow">{HERO.eyebrow}</span>
              <h1>
                {HERO.titleStart} <span className="gm-hl">{HERO.titleHighlight}</span>
              </h1>
              <p className="gm-hero-text">{HERO.text}</p>
              <div className="demo-hero-actions">
                <a href="#joyas" className="demo-btn demo-btn-primary">Ver joyas</a>
                <a href={CONTACT.dm} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-outline">
                  <Icon name="instagram" width="18" height="18" /> Escríbenos por Instagram
                </a>
              </div>
              <dl className="gm-trust">
                {HERO.trust.map((x) => (
                  <div key={x.label}><dt>{x.value}</dt><dd>{x.label}</dd></div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="gm-hero-visual">
              <EmeraldGem
                className="gm-hero-gem"
                fallback="/images/la-gema-muzo/esmeralda-suelta.webp"
                fallbackAlt="Esmeralda talla esmeralda"
              />
              <span className="gm-hero-tag">Talla esmeralda · Muzo</span>
            </Reveal>
          </div>
        </header>

        {/* --------------------------------------------------------- joyas */}
        <section id="joyas" className="demo-section">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Joyas</span>
              <h2>Anillos, dijes, topos y sets</h2>
              <p>Piezas en oro con esmeraldas naturales. Pregunta por cualquiera por mensaje directo.</p>
            </Reveal>
            <div className="gm-jewels">
              {JEWELS.map((j) => (
                <Reveal as="article" key={j.id} className="gm-jewel">
                  <div className="gm-shine">
                    <img src={j.img.src} width={j.img.w} height={j.img.h} alt={j.img.alt} loading="lazy" decoding="async" />
                  </div>
                  <div className="gm-jewel-body">
                    <span className="gm-jewel-cat">{j.cat}</span>
                    <h3>{j.name}</h3>
                    <p>{j.text}</p>
                    <a href={CONTACT.dm} target="_blank" rel="noopener noreferrer" className="gm-jewel-link">
                      Preguntar por esta pieza <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- sets */}
        <section className="demo-section demo-section--alt">
          <div className="demo-container gm-sets">
            <Reveal className="gm-sets-media">
              <div className="gm-shine">
                <img src={SETS.img.src} width={SETS.img.w} height={SETS.img.h} alt={SETS.img.alt} loading="lazy" decoding="async" />
              </div>
            </Reveal>
            <Reveal className="gm-sets-copy">
              <span className="demo-eyebrow">Sets</span>
              <h2>{SETS.title}</h2>
              <p>{SETS.text}</p>
              <ul className="gm-chips">
                {SETS.options.map((o) => <li key={o}>{o}</li>)}
              </ul>
              <p className="gm-sets-cta">{SETS.cta}</p>
              <a href={CONTACT.dm} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary">
                <Icon name="instagram" width="18" height="18" /> Escribir SET por DM
              </a>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------ tasación */}
        <section id="tasacion" className="demo-section">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Tasación</span>
              <h2>Mira la gema como la mira un gemólogo</h2>
              <p>Pasa la lupa sobre la esmeralda: así se revisan su color, su limpieza y su talla.</p>
            </Reveal>
            <div className="gm-appraisal-grid">
              <Reveal className="gm-appraisal-wrap">
                <GlassReveal
                  image={APPRAISAL.image}
                  alt={APPRAISAL.alt}
                  rimColor={THEME.accent}
                  fallbackColor={THEME.bg}
                  waveStrength={0.006}
                  className="gm-appraisal"
                >
                  <span className="gm-glass-hint">Mueve la lupa</span>
                </GlassReveal>
              </Reveal>
              <Reveal className="gm-checks-wrap">
                <ol className="gm-checks">
                  {APPRAISAL.checks.map((c, i) => (
                    <li key={c.title} className="gm-check">
                      <span className="gm-check-n">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3>{c.title}</h3>
                        <p>{c.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------- esmeraldas */}
        <section id="esmeraldas" className="demo-section demo-section--alt">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Esmeraldas</span>
              <h2>Esmeraldas sueltas para montar o coleccionar</h2>
              <p>
                Esmeraldas naturales de Muzo, listas para tu diseño.{' '}
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Más fotos en nuestro Instagram</a>.
              </p>
            </Reveal>
            <div className="gm-stones">
              {STONES.map((s, i) => (
                <Reveal
                  as="figure"
                  key={s.src}
                  className={`gm-stone gm-shine${i === 0 || i === 3 ? ' gm-stone--tall' : ''}`}
                >
                  <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- muzo */}
        <section id="muzo" className="demo-section">
          <div className="demo-container">
            <Reveal className="gm-muzo-panorama">
              <img src={MUZO.panorama.src} width={MUZO.panorama.w} height={MUZO.panorama.h} alt={MUZO.panorama.alt} loading="lazy" decoding="async" />
              <div className="gm-muzo-overlay">
                <h2>{MUZO.title}</h2>
                <p>{MUZO.text}</p>
              </div>
            </Reveal>
            <div className="gm-muzo-steps">
              {MUZO.steps.map((s) => (
                <Reveal as="article" key={s.n} className="gm-muzo-step">
                  <div className="gm-shine">
                    <img src={s.img.src} width={s.img.w} height={s.img.h} alt={s.img.alt} loading="lazy" decoding="async" />
                  </div>
                  <div className="gm-muzo-step-body">
                    <span className="gm-muzo-step-n">{s.n}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------- cómo comprar */}
        <section className="demo-section demo-section--alt">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Cómo comprar</span>
              <h2>Tu esmeralda en 4 pasos</h2>
            </Reveal>
            <ol className="gm-steps">
              {STEPS.map((s) => (
                <Reveal as="li" key={s.n} className="gm-step">
                  <span className="gm-step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ----------------------------------------------------- preguntas */}
        <section className="demo-section">
          <div className="demo-container gm-faq-wrap">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Preguntas frecuentes</span>
              <h2>Lo que más nos preguntan</h2>
            </Reveal>
            <div className="gm-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------- contacto */}
        <section id="contacto" className="demo-section demo-section--alt">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Contacto</span>
              <h2>Escríbenos y te mostramos opciones</h2>
            </Reveal>
            <div className="gm-contact">
              <div className="gm-contact-cards">
                <a className="gm-contact-card gm-contact-card--dm" href={CONTACT.dm} target="_blank" rel="noopener noreferrer">
                  <span className="gm-contact-icon"><Icon name="instagram" width="24" height="24" /></span>
                  <span className="gm-contact-text">
                    <small>Instagram</small>
                    <strong>Mensaje directo en Instagram</strong>
                    <span className="gm-contact-handle">{CONTACT.handle}</span>
                  </span>
                  <span className="gm-contact-arrow" aria-hidden="true">→</span>
                </a>
                <a className="gm-contact-card" href={CONTACT.jewelry} target="_blank" rel="noopener noreferrer">
                  <span className="gm-contact-icon"><Icon name="sparkle" width="24" height="24" /></span>
                  <span className="gm-contact-text">
                    <small>Nuestra joyería</small>
                    <strong>{CONTACT.jewelryHandle}</strong>
                    <span className="gm-contact-sub">Joyería con historia y origen</span>
                  </span>
                </a>
                <div className="gm-contact-card">
                  <span className="gm-contact-icon"><Icon name="mapPin" width="24" height="24" /></span>
                  <span className="gm-contact-text">
                    <small>Origen</small>
                    <strong>{CONTACT.place}</strong>
                  </span>
                </div>
              </div>
              <aside className="gm-contact-panel">
                <img src={BRAND.logo} alt={`Logo de ${BRAND.name}`} width={BRAND.logoW} height={BRAND.logoH} loading="lazy" decoding="async" />
                <p className="gm-contact-quote">Este es un regalo que te va a durar toda la vida.</p>
              </aside>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- aviso */}
        <section id="want-this" className="demo-section demo-section--tight">
          <div className="demo-container">
            <Reveal as="div" className="demo-disclosure">
              <h3>{DISCLOSURE.heading}</h3>
              <p>{DISCLOSURE.text}</p>
              <div className="demo-cta-actions">
                <a href={`${EPD_WHATSAPP}?text=${encodeURIComponent(DISCLOSURE.whatsappMessage)}`} className="demo-btn demo-btn-primary" target="_blank" rel="noopener noreferrer">Quiero una web así</a>
                <a href="https://easyprodigital.com/es/" className="demo-btn demo-btn-outline">Ver más trabajos</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="demo-footer">
        <p>© {new Date().getFullYear()} {BRAND.name} — Maqueta hecha por{' '}
          <a href="https://easyprodigital.com" target="_blank" rel="noopener noreferrer">Easy Pro Digital</a>.</p>
      </footer>

      <a href={CONTACT.dm} target="_blank" rel="noopener noreferrer" className="gm-ig-float" aria-label="Escribir a La Gema por Instagram">
        <Icon name="instagram" width="26" height="26" />
      </a>
      <a href="#want-this" className="demo-badge"><span className="dot" /> <span className="demo-badge-label">Web demo</span></a>
    </div>
  )
}
