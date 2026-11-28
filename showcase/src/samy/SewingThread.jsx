import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../components/motionUtils.js'

// Hilo que se "cose" solo a lo ancho del hero: una hebra rosada que se va
// dibujando con un rizo en el medio, una costura punteada turquesa debajo y
// una aguja que avanza en la punta. SVG puro (sin canvas ni librerías) para
// que vaya fluido en el celular. El primer render (y el de quien pidió
// movimiento reducido) ya trae el dibujo completo y la aguja en su sitio; la
// animación solo arranca en el cliente.

const THREAD =
  'M -60 600 C 140 520, 300 690, 500 610 S 800 500, 905 585 C 965 640, 1060 655, 1045 590 C 1030 530, 940 545, 975 615 S 1230 700, 1420 640'
const STITCH =
  'M -60 640 C 140 560, 300 730, 500 650 S 800 540, 905 625 S 1160 720, 1460 690'
const DUR = '3.4s'

function Needle() {
  // Dibujada mirando a +x: animateMotion con rotate="auto" la alinea con el hilo.
  return (
    <g>
      <path d="M-46 -2.6 L14 -1 L30 0 L14 1 L-46 2.6 Z" fill="url(#sh-needle)" />
      <ellipse cx="-38" cy="0" rx="5" ry="1.2" fill="#fff8fa" />
    </g>
  )
}

export default function SewingThread() {
  const motionRef = useRef(null)
  const rootRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = rootRef.current
    root.classList.add('is-sewing')
    try { motionRef.current?.beginElement() } catch { /* SMIL no disponible: queda estático */ }
  }, [])

  return (
    <svg ref={rootRef} className="sh-thread" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sh-needle" x1="0" x2="1">
          <stop offset="0" stopColor="#8c93a3" />
          <stop offset="0.6" stopColor="#e8ebf1" />
          <stop offset="1" stopColor="#9aa1b0" />
        </linearGradient>
      </defs>
      <path className="sh-thread-stitch" d={STITCH} pathLength="1" />
      <path className="sh-thread-line" d={THREAD} pathLength="1" />
      <g className="sh-thread-needle">
        {/* Posición final cuando no hay animación */}
        <g className="sh-needle-static" transform="translate(1420 640) rotate(-17)"><Needle /></g>
        <g className="sh-needle-moving">
          <animateMotion ref={motionRef} dur={DUR} begin="indefinite" fill="freeze" rotate="auto" path={THREAD} />
          <Needle />
        </g>
      </g>
    </svg>
  )
}
