// Esmeralda 3D del hero: una gema "talla esmeralda" (octágono escalonado)
// construida a mano en ogl, sin modelos externos. Las caras planas y el
// sombreado imitan el efecto "salón de espejos" de la talla escalonada:
// reflejos de un estudio de luces, refracción con un poco de dispersión y
// destellos por faceta. Gira despacio y se inclina hacia el cursor.
// Sin WebGL o con "reducir movimiento" se muestra una foto real de la gema.

import { useEffect, useRef, useState } from 'react'
import { Renderer, Camera, Transform, Program, Mesh, Geometry, Vec3 } from 'ogl'

// ------------------------------------------------------------- geometría
function octagon(w, d, c, s, sz = s) {
  const x = (w / 2) * s, z = (d / 2) * sz, cx = c * s, cz = c * sz
  return [
    [x - cx, z], [x, z - cz], [x, -(z - cz)], [x - cx, -z],
    [-(x - cx), -z], [-x, -(z - cz)], [-x, z - cz], [-(x - cx), z],
  ]
}

function buildGem() {
  const W = 1.5, D = 1.05, C = 0.24
  // [escala x, escala z, altura]
  const rings = [
    [0.66, 0.56, 0.28], // mesa
    [0.86, 0.82, 0.2],
    [1.0, 1.0, 0.1], // filetín arriba
    [1.0, 1.0, 0.05], // filetín abajo
    [0.78, 0.74, -0.3],
    [0.52, 0.42, -0.58],
    [0.3, 0.06, -0.78], // quilla
  ].map(([sx, sz, y]) => octagon(W, D, C, sx, sz).map(([x, z]) => [x, y, z]))

  const pos = [], nor = [], fac = []
  let face = 0
  const tri = (a, b, c) => {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    let n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]]
    const l = Math.hypot(...n) || 1
    n = n.map((v) => v / l)
    // que la normal apunte hacia afuera
    const cen = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3]
    if (n[0] * cen[0] + n[1] * (cen[1] - 0.0) + n[2] * cen[2] < 0) { n = n.map((v) => -v); [b, c] = [c, b] }
    for (const p of [a, b, c]) { pos.push(...p); nor.push(...n); fac.push(face) }
  }
  // mesa (abanico)
  const top = rings[0]
  const tc = [0, top[0][1], 0]
  for (let i = 0; i < 8; i++) tri(tc, top[i], top[(i + 1) % 8])
  face++
  // anillos escalonados
  for (let r = 0; r < rings.length - 1; r++) {
    const A = rings[r], B = rings[r + 1]
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      tri(A[i], B[i], B[j])
      tri(A[i], B[j], A[j])
      face++
    }
  }
  // cierre inferior
  const bot = rings[rings.length - 1]
  const bc = [0, bot[0][1] - 0.01, 0]
  for (let i = 0; i < 8; i++) tri(bc, bot[(i + 1) % 8], bot[i])
  return { position: new Float32Array(pos), normal: new Float32Array(nor), face: new Float32Array(fac) }
}

// --------------------------------------------------------------- shaders
const vertex = /* glsl */ `
attribute vec3 position;
attribute vec3 normal;
attribute float face;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 modelMatrix;
uniform mat3 normalMatrix;
varying vec3 vN;
varying vec3 vW;
varying float vFace;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vFace = face;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragment = /* glsl */ `
precision highp float;
uniform vec3 uCam;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uBright;
uniform vec3 uGold;
varying vec3 vN;
varying vec3 vW;
varying float vFace;

// vFace llega interpolado: se redondea para que toda la faceta use el mismo valor
float hash(float n) { n = floor(n + 0.5); return fract(sin(n * 12.9898 + 4.1414) * 437.5453); }

// Estudio de luces: caja de luz arriba, dos tiras laterales y un aro cálido.
float studio(vec3 d) {
  float top = smoothstep(0.55, 0.95, d.y);
  float stripL = smoothstep(0.08, 0.0, abs(d.x + 0.62)) * smoothstep(-0.4, 0.5, d.y);
  float stripR = smoothstep(0.06, 0.0, abs(d.x - 0.7)) * smoothstep(-0.2, 0.6, d.y);
  float rim = smoothstep(0.1, 0.0, abs(d.z + 0.85)) * 0.6;
  return top * 1.2 + stripL + stripR * 0.8 + rim;
}

void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(uCam - vW);
  float ndv = max(dot(N, V), 0.0);

  // Interior: refracción con leve dispersión (cada canal con su índice).
  vec3 rr = refract(-V, N, 1.0 / 1.55);
  vec3 rg = refract(-V, N, 1.0 / 1.58);
  vec3 rb = refract(-V, N, 1.0 / 1.61);
  vec3 inner = vec3(studio(rr), studio(rg), studio(rb));

  // Cada faceta "prende" a su ritmo: el salón de espejos de la talla.
  float f = hash(vFace + 1.0);
  float flash = pow(0.5 + 0.5 * sin(uTime * (0.6 + f * 0.9) + f * 6.2831 + dot(N, vec3(2.0, 1.0, 3.0))), 6.0);

  vec3 body = mix(uDeep, uBright, clamp(inner.g * 0.8 + f * 0.45 - 0.15, 0.0, 1.0));
  body += uBright * inner * 0.35;
  body += vec3(0.75, 1.0, 0.88) * flash * 0.55;

  // Reflejo externo + Fresnel.
  vec3 R = reflect(-V, N);
  float refl = studio(R);
  float fres = pow(1.0 - ndv, 3.0);
  vec3 col = body * (0.6 + 0.5 * ndv);
  col += uBright * 0.18 * smoothstep(0.6, 1.0, ndv); // brillo interno verde
  col += vec3(0.85, 1.0, 0.93) * refl * (0.06 + fres * 0.8);
  col += uGold * fres * 0.12;

  // Destello fino tipo estrella sobre la mesa y las aristas.
  float spark = pow(max(dot(R, normalize(vec3(-0.35, 0.85, 0.4))), 0.0), 220.0);
  col += vec3(1.0) * spark * 2.2;

  col = col / (1.0 + col * 0.35); // tono suave
  gl_FragColor = vec4(col, 1.0);
}
`

const hex = (h) => {
  const n = parseInt(h.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export default function EmeraldGem({
  fallback,
  fallbackAlt = '',
  deep = '#013d22',
  bright = '#22e08e',
  gold = '#d8b46a',
  className = '',
}) {
  const wrap = useRef(null)
  const [mode, setMode] = useState('pending') // 'gl' | 'img'

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 2), alpha: true, antialias: true, premultipliedAlpha: false })
    } catch {
      setMode('img'); return
    }
    const gl = renderer.gl
    if (!gl) { setMode('img'); return }
    setMode('gl')
    gl.clearColor(0, 0, 0, 0)
    gl.canvas.setAttribute('aria-hidden', 'true')
    el.appendChild(gl.canvas)

    const camera = new Camera(gl, { fov: 32 })
    camera.position.set(0, 0.25, 5.2)
    camera.lookAt([0, 0, 0])
    const scene = new Transform()
    const g = buildGem()
    const geometry = new Geometry(gl, {
      position: { size: 3, data: g.position },
      normal: { size: 3, data: g.normal },
      face: { size: 1, data: g.face },
    })
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uCam: { value: new Vec3(0, 0.25, 5.2) },
        uTime: { value: 0 },
        uDeep: { value: hex(deep) },
        uBright: { value: hex(bright) },
        uGold: { value: hex(gold) },
      },
    })
    const pivot = new Transform()
    pivot.setParent(scene)
    const gem = new Mesh(gl, { geometry, program })
    gem.setParent(pivot)
    pivot.rotation.x = 0.62
    pivot.rotation.z = -0.18
    gem.rotation.y = 0.6

    const resize = () => {
      const r = el.getBoundingClientRect()
      renderer.setSize(Math.max(1, r.width), Math.max(1, r.height))
      camera.perspective({ aspect: Math.max(1, r.width) / Math.max(1, r.height) })
      // que quepa también en pantallas angostas
      const k = Math.min(1, (r.width / Math.max(1, r.height)) * 1.15) * 1.35
      pivot.scale.set(k)
      renderer.render({ scene, camera })
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const tilt = { x: 0, y: 0 }, aim = { x: 0, y: 0 }
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMove = (e) => {
      aim.x = (e.clientX / window.innerWidth - 0.5) * 2
      aim.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (fine) window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let spin = 0.6
    let last = performance.now()
    const t0 = last
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      spin += dt * 0.35
      tilt.x += (aim.x - tilt.x) * 0.06
      tilt.y += (aim.y - tilt.y) * 0.06
      // la mesa mira hacia la cámara y la gema gira sobre su propio eje
      pivot.rotation.x = 0.62 + tilt.y * 0.22 + Math.sin((now - t0) / 1700) * 0.05
      pivot.rotation.z = -0.18 + tilt.x * 0.12
      pivot.position.y = Math.sin((now - t0) / 1400) * 0.05
      gem.rotation.y = spin + tilt.x * 0.4
      program.uniforms.uTime.value = (now - t0) / 1000
      renderer.render({ scene, camera })
    }
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) }
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !reduce) start()
      else { cancelAnimationFrame(raf); renderer.render({ scene, camera }) }
    })
    io.observe(el)
    resize()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      gl.canvas.remove()
    }
  }, [deep, bright, gold])

  return (
    <div ref={wrap} className={`gm-gem ${className}`}>
      {mode === 'img' && fallback && <img src={fallback} alt={fallbackAlt} className="gm-gem-fallback" />}
    </div>
  )
}
