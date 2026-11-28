import { useEffect, useState } from 'react'
import Seo from '../components/Seo.jsx'
import BendingMarquee from '../components/BendingMarquee.jsx'
import Reveal from '../components/Reveal.jsx'
import { Icon } from '../components/icons.jsx'

import SewingThread from '../samy/SewingThread.jsx'
import ColorCard from '../samy/ColorCard.jsx'
import { THEME, themeVars } from '../samy/theme.js'
import {
  CONTACT, wa, BRAND, HERO, PRODUCTS, BRANDS, AUDIENCE, AUDIENCE_IMGS,
  GALLERY, STEPS, FAQS, DISCLOSURE,
} from '../samy/content.js'
import '../samy/samy.css'

// Maqueta para un prospecto concreto (Samy Hilos — Variedades y Detalles
// Samy, venta de hilos e hilazas en Bogotá) armada desde su Instagram: no
// tiene web. Página propia en español (no DemoPage), ruta fuera de
// demos/index.js y sin indexar. Efecto protagonista: un hilo con aguja que
// se cose solo en el hero (SewingThread). Acento: costuras punteadas que
// "caminan" al pasar el mouse por las tarjetas, y la carta de colores ZEUS.

const EPD_WHATSAPP = 'https://wa.me/573238816434'

const NAV = [
  { href: '#productos', label: 'Productos' },
  { href: '#colores', label: 'Colores' },
  { href: '#galeria', label: 'Galería' },
  { href: '#como-pedir', label: 'Cómo pedir' },
  { href: '#contacto', label: 'Contacto' },
]

const PEDIDO_MSG = 'Hola Samy Hilos, quiero hacer un pedido.'

function useGoogleFont(href) {
  useEffect(() => {
    if (!href || document.querySelector(`link[href="${href}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'; link.href = href
    document.head.appendChild(link)
  }, [href])
}

function WaIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
    </svg>
  )
}

function ThreadsIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.7 11.1l-.4-.2c-.2-3.3-2-5.2-5.1-5.2h-.1c-1.8 0-3.3.8-4.3 2.2l1.7 1.2c.7-1.1 1.8-1.3 2.6-1.3 1 0 1.8.3 2.3.9.4.4.6 1 .7 1.7-.8-.1-1.7-.2-2.6-.1-2.6.1-4.3 1.7-4.2 3.8.1 1.1.6 2 1.5 2.6.8.5 1.8.8 2.8.7 1.4-.1 2.5-.6 3.2-1.6.6-.7.9-1.7 1-2.9.7.4 1.2 1 1.5 1.6.5 1.1.5 2.9-1 4.4-1.3 1.3-2.8 1.8-5.1 1.8-2.5 0-4.4-.8-5.6-2.4-1.2-1.5-1.8-3.6-1.8-6.3s.6-4.8 1.8-6.3C7.4 3.8 9.3 3 11.8 3c2.5 0 4.5.8 5.8 2.4.6.8 1.1 1.7 1.4 2.8l2-.5c-.4-1.4-1-2.6-1.8-3.6C17.5 2 15 1 11.8 1 8.6 1 6.1 2 4.5 4.1 3 5.9 2.3 8.5 2.2 11.8v.1c.1 3.3.8 5.9 2.3 7.7 1.6 2.1 4.1 3.1 7.3 3.1 2.9 0 4.9-.8 6.6-2.4 2.2-2.2 2.1-4.9 1.4-6.6-.5-1.1-1.4-2-2.1-2.6zm-5 4.7c-1.1.1-2.3-.4-2.3-1.4 0-.8.6-1.6 2.3-1.7h.6c.6 0 1.2.1 1.8.2-.2 2.4-1.3 2.8-2.4 2.9z" />
    </svg>
  )
}

export default function SamyPage() {
  const [menu, setMenu] = useState(false)
  useGoogleFont(THEME.googleFontsHref)

  return (
    <div className="demo-root sh-root" style={themeVars(THEME)}>
      <Seo
        title="Samy Hilos — hilos e hilazas en Bogotá | Maqueta Easy Pro Digital"
        description="Propuesta de web para Samy Hilos (Variedades y Detalles Samy): hilos para confección, hilo de bordado ZEUS, metalizados e hilazas al detal y por mayor en Bogotá, con envíos nacionales. Maqueta de Easy Pro Digital."
        path="/samy-hilos/"
        robots="noindex, nofollow"
      />
      <a href="#contenido" className="sh-skip">Saltar al contenido</a>

      {/* ---------------------------------------------------------- nav */}
      <nav className="demo-nav sh-nav">
        <div className="demo-nav-inner">
          <a href="#inicio" className="sh-brand" onClick={() => setMenu(false)}>
            <img src={BRAND.logo} alt="" width="300" height="300" />
            <span><b>Samy</b> Hilos</span>
          </a>
          <ul className={`demo-nav-links${menu ? ' is-open' : ''}`}>
            {NAV.map((l) => <li key={l.href}><a href={l.href} onClick={() => setMenu(false)}>{l.label}</a></li>)}
            <li className="demo-nav-cta-mobile-item">
              <a href={wa(PEDIDO_MSG)} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary" onClick={() => setMenu(false)}>Hacer pedido</a>
            </li>
          </ul>
          <a href={wa(PEDIDO_MSG)} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary demo-nav-cta">
            <WaIcon size={18} /> Hacer pedido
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
        <header id="inicio" className="demo-hero sh-hero">
          <SewingThread />
          <div className="demo-container sh-hero-grid">
            <Reveal className="sh-hero-copy">
              <span className="demo-eyebrow">{HERO.eyebrow}</span>
              <h1>
                {HERO.titleStart} <span className="sh-hl">{HERO.titleHighlight}</span>
              </h1>
              <p className="sh-hero-text">{HERO.text}</p>
              <div className="demo-hero-actions">
                <a href={wa(PEDIDO_MSG)} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary">
                  <WaIcon /> Pedir por WhatsApp
                </a>
                <a href="#productos" className="demo-btn demo-btn-outline">Ver productos</a>
              </div>
              <dl className="sh-trust">
                {HERO.trust.map((x) => (
                  <div key={x.label}><dt>{x.value}</dt><dd>{x.label}</dd></div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="sh-hero-visual">
              <div className="sh-hero-photo sh-stitch">
                <img src={HERO.main.src} width={HERO.main.w} height={HERO.main.h} alt={HERO.main.alt} fetchpriority="high" />
              </div>
              <div className="sh-hero-photo-small">
                <img src={HERO.small.src} width={HERO.small.w} height={HERO.small.h} alt={HERO.small.alt} />
              </div>
              <span className="sh-hero-chip"><Icon name="car" width="16" height="16" /> Envíos a todo el país</span>
              <span className="sh-hero-chip sh-hero-chip--2">{BRAND.slogan}</span>
            </Reveal>
          </div>
        </header>

        {/* ---------------------------------------------------- productos */}
        <section id="productos" className="demo-section demo-section--alt">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Productos</span>
              <h2>Hilos para producir, bordar y crear</h2>
              <p>El precio depende de la referencia y la cantidad. Escríbenos por WhatsApp y te cotizamos al detal o al por mayor.</p>
            </Reveal>
            <div className="sh-products">
              {PRODUCTS.map((p) => (
                <Reveal key={p.id} className="sh-product sh-stitch">
                  <div className="sh-product-img">
                    <img src={p.img.src} width={p.img.w} height={p.img.h} alt={p.img.alt} loading="lazy" decoding="async" />
                  </div>
                  <div className="sh-product-body">
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <ul className="sh-chips">
                      {p.chips.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                    <a href={wa(p.ask)} target="_blank" rel="noopener noreferrer" className="sh-link">
                      Cotizar <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="sh-brands">
              <span>Marcas que manejamos</span>
              {BRANDS.map((b) => <strong key={b}>{b}</strong>)}
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------ colores */}
        <section id="colores" className="demo-section sh-colors-section">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Carta de colores</span>
              <h2>Elige tu referencia de bordado</h2>
              <p>Toca un color del hilo de bordado ZEUS y pídelo directo por WhatsApp.</p>
            </Reveal>
            <Reveal><ColorCard /></Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------- para quién */}
        <section className="demo-section demo-section--alt">
          <div className="demo-container sh-audience-grid">
            <div>
              <Reveal className="demo-section-head sh-left">
                <span className="demo-eyebrow">Para quién</span>
                <h2>Insumos para la confección y el bordado</h2>
                <p>Atendemos a talleres que producen todos los días y a quien cose en casa.</p>
              </Reveal>
              <div className="sh-audience">
                {AUDIENCE.map((a) => (
                  <Reveal key={a.title} className="sh-audience-item">
                    <span className="sh-audience-icon"><Icon name={a.icon} width="22" height="22" /></span>
                    <div><h3>{a.title}</h3><p>{a.text}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="sh-audience-photos">
              {AUDIENCE_IMGS.map((p) => (
                <Reveal as="figure" key={p.src} className="sh-figure sh-stitch">
                  <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
                  <figcaption>{p.label}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ galería */}
        <section id="galeria" className="demo-section">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Galería</span>
              <h2>Así se ve nuestra vitrina</h2>
              <p>Más fotos y novedades en nuestro <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
            </Reveal>
            <div className="sh-gallery">
              {GALLERY.map((g) => (
                <Reveal as="figure" key={g.src} className="sh-figure sh-stitch">
                  <img src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" decoding="async" />
                  <figcaption>{g.label}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------- cómo pedir */}
        <section id="como-pedir" className="demo-section demo-section--alt">
          <div className="demo-container">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Cómo pedir</span>
              <h2>Tu pedido en 4 puntadas</h2>
            </Reveal>
            <ol className="sh-steps">
              {STEPS.map((s) => (
                <Reveal as="li" key={s.n} className="sh-step sh-stitch">
                  <span className="sh-step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------------------------------------------- mayoristas */}
        <section className="demo-section demo-section--tight">
          <div className="demo-container">
            <Reveal className="sh-banner">
              <div>
                <h2>¿Tienes taller o confección?</h2>
                <p>Compra al por mayor y recibe tu pedido en cualquier ciudad de Colombia.</p>
              </div>
              <a href={wa('Hola Samy Hilos, quiero información para comprar al por mayor.')} target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-light">
                <WaIcon /> Cotizar por mayor
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------- preguntas */}
        <section className="demo-section">
          <div className="demo-container sh-faq-wrap">
            <Reveal className="demo-section-head">
              <span className="demo-eyebrow">Preguntas frecuentes</span>
              <h2>Lo que más nos preguntan</h2>
            </Reveal>
            <div className="sh-faq">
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
              <h2>Pide desde cualquier lugar del país</h2>
            </Reveal>
            <div className="sh-contact">
              <div className="sh-contact-cards">
                <a className="sh-contact-card is-wa" href={wa(PEDIDO_MSG)} target="_blank" rel="noopener noreferrer">
                  <WaIcon size={24} />
                  <span><small>WhatsApp · pedidos y cotizaciones</small>Escríbenos ahora</span>
                </a>
                <div className="sh-contact-card">
                  <Icon name="mapPin" width="24" height="24" />
                  <span><small>Sede</small>{CONTACT.city} — pregunta la dirección por WhatsApp</span>
                </div>
                <div className="sh-contact-card">
                  <Icon name="car" width="24" height="24" />
                  <span><small>Envíos</small>A todo Colombia</span>
                </div>
                <div className="sh-contact-card">
                  <Icon name="shieldCheck" width="24" height="24" />
                  <span><small>Pagos</small>Transferencia Bancolombia o llave Bre-B</span>
                </div>
                <div className="sh-contact-social">
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Samy Hilos"><Icon name="instagram" width="22" height="22" /></a>
                  <a href={CONTACT.threads} target="_blank" rel="noopener noreferrer" aria-label="Threads de Samy Hilos"><ThreadsIcon /></a>
                </div>
              </div>
              <div className="sh-contact-panel sh-stitch">
                <img src={BRAND.logo} alt={`Logo de ${BRAND.legal}: Samy Hilos & Hilazas`} width="300" height="300" loading="lazy" />
                <p className="sh-script">{BRAND.slogan}</p>
                <p>{BRAND.legal}</p>
              </div>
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
        <p>© {new Date().getFullYear()} {BRAND.legal} — Maqueta hecha por{' '}
          <a href="https://easyprodigital.com" target="_blank" rel="noopener noreferrer">Easy Pro Digital</a>.</p>
      </footer>

      <a href={wa(PEDIDO_MSG)} target="_blank" rel="noopener noreferrer" className="sh-wa-float" aria-label="Escribir a Samy Hilos por WhatsApp">
        <WaIcon size={28} />
      </a>
      <a href="#want-this" className="demo-badge"><span className="dot" /> <span className="demo-badge-label">Web demo</span></a>
    </div>
  )
}
