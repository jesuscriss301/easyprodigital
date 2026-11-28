import { useState } from 'react'
import { ZEUS_REFS, CATALOG_IMG, wa } from './content.js'

// Carta de colores del hilo de bordado ZEUS (referencias reales de su
// catálogo). Al tocar una muestra, el cono grande toma ese color y el botón
// pide esa referencia por WhatsApp.

function Spool({ color }) {
  return (
    <svg className="sh-spool" viewBox="0 0 200 260" role="img" aria-label="Cono de hilo de bordado en el color elegido">
      <defs>
        <pattern id="sh-wind" width="6" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="6" height="4" fill="transparent" />
          <rect y="0" width="6" height="1.2" fill="rgba(255,255,255,0.22)" />
          <rect y="2.4" width="6" height="0.8" fill="rgba(0,0,0,0.12)" />
        </pattern>
        <linearGradient id="sh-shade" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(0,0,0,0.28)" />
          <stop offset="0.35" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="0.7" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.3)" />
        </linearGradient>
      </defs>
      {/* base y tapa celestes, como los conos ZEUS */}
      <ellipse cx="100" cy="238" rx="78" ry="16" fill="#5fb7e8" />
      <rect x="22" y="222" width="156" height="16" fill="#7cc8f0" />
      <ellipse cx="100" cy="222" rx="78" ry="16" fill="#a6dcf7" />
      <path d="M46 214 L64 46 Q100 34 136 46 L154 214 Q100 232 46 214 Z" style={{ fill: color, transition: 'fill .3s ease' }} />
      <path d="M46 214 L64 46 Q100 34 136 46 L154 214 Q100 232 46 214 Z" fill="url(#sh-wind)" />
      <path d="M46 214 L64 46 Q100 34 136 46 L154 214 Q100 232 46 214 Z" fill="url(#sh-shade)" />
      <rect x="76" y="20" width="48" height="26" rx="6" fill="#7cc8f0" />
      <ellipse cx="100" cy="20" rx="24" ry="7" fill="#b9e5fa" />
      <ellipse cx="100" cy="20" rx="9" ry="3" fill="#3d8fc0" />
    </svg>
  )
}

export default function ColorCard() {
  const [sel, setSel] = useState(ZEUS_REFS[4])
  return (
    <div className="sh-colors">
      <div className="sh-colors-stage">
        <Spool color={sel.hex} />
        <div className="sh-colors-info" aria-live="polite">
          <span className="sh-colors-ref">Ref. {sel.ref}</span>
          <strong>{sel.name}</strong>
          <span>Hilo de bordado ZEUS · 5.000 yardas</span>
        </div>
      </div>
      <div className="sh-colors-side">
        <div className="sh-swatches" role="radiogroup" aria-label="Referencias de color">
          {ZEUS_REFS.map((c) => (
            <button key={c.ref} type="button" role="radio" aria-checked={sel.ref === c.ref}
              className={`sh-swatch${sel.ref === c.ref ? ' is-active' : ''}`}
              onClick={() => setSel(c)}>
              <span className="sh-swatch-dot" style={{ background: c.hex }} />
              <span className="sh-swatch-ref">{c.ref}</span>
            </button>
          ))}
        </div>
        <p className="sh-colors-note">Los colores en pantalla son aproximados. Si buscas un tono exacto, mándanos una foto de la tela o la muestra.</p>
        <a href={wa(`Hola Samy Hilos, quiero el hilo de bordado ZEUS referencia ${sel.ref} (5.000 yardas).`)}
          target="_blank" rel="noopener noreferrer" className="demo-btn demo-btn-primary">
          Pedir la referencia {sel.ref}
        </a>
        <figure className="sh-colors-catalog">
          <img src={CATALOG_IMG.src} width={CATALOG_IMG.w} height={CATALOG_IMG.h} alt={CATALOG_IMG.alt} loading="lazy" decoding="async" />
          <figcaption>Catálogo publicado en nuestro Instagram</figcaption>
        </figure>
      </div>
    </div>
  )
}
