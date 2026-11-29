// Lupa de cristal que revela la gema a color sobre la misma foto en gris.
// Versión propia del efecto "Glass Reveal" de React Bits Pro
// (pro.reactbits.dev/docs/components/glass-reveal): su código es de pago, así
// que se escribió desde cero en ogl con las mismas props y los mismos valores
// por defecto que muestra su página (size 0.6, distortion 1, aberration 0.01,
// waveFrequency 6, waveStrength 0.01, grain 0.02, grayscale 1, follow 0.85,
// returnToCenter). Agregado para La Gema: aro dorado de lupa de joyero
// (rim) y, cuando nadie la mueve, la lupa recorre sola la gema despacio
// (en celular no hay cursor), simulando una tasación.

import { useEffect, useRef, useState } from 'react'
import { Renderer, Program, Mesh, Triangle, Texture } from 'ogl'

const vertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }
`

const fragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;        // tamaño del canvas en px
uniform vec2 uImg;        // tamaño de la imagen en px
uniform vec2 uMouse;      // centro de la lupa (0-1, origen abajo-izquierda)
uniform float uTime;
uniform float uSize;
uniform float uSoftness;
uniform float uDistortion;
uniform float uAberration;
uniform float uWaveFreq;
uniform float uWaveStrength;
uniform float uWaveSpeed;
uniform float uGrain;
uniform float uGrainSpeed;
uniform float uGray;
uniform float uDim;
uniform vec3 uRim;
uniform vec3 uFallback;
uniform float uReady;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// object-fit: cover
vec2 coverUv(vec2 uv) {
  float rc = uRes.x / uRes.y, ri = uImg.x / uImg.y;
  vec2 s = rc > ri ? vec2(1.0, ri / rc) : vec2(rc / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}

vec3 tex(vec2 uv) { return texture2D(uTex, coverUv(clamp(uv, 0.0, 1.0))).rgb; }

void main() {
  vec2 uv = vUv;
  float R = uSize * 0.5 * min(uRes.x, uRes.y);        // radio en px
  vec2 dp = (uv - uMouse) * uRes;
  float d = length(dp) / R;                            // 0 centro, 1 borde
  float aa = 1.5 / R + uSoftness;
  float inside = 1.0 - smoothstep(1.0 - aa, 1.0, d);

  // Fuera: ola suave + grano, en gris y atenuado.
  vec2 o = uv;
  o.x += sin(uv.y * uWaveFreq * 6.2831 + uTime * uWaveSpeed) * uWaveStrength;
  o.y += cos(uv.x * uWaveFreq * 6.2831 + uTime * uWaveSpeed * 0.8) * uWaveStrength;
  float g = floor(uTime * uGrainSpeed);
  o += (vec2(hash(uv * 512.0 + g), hash(uv.yx * 512.0 - g)) - 0.5) * uGrain * 0.12;
  vec3 out_ = tex(o);
  float l = dot(out_, vec3(0.299, 0.587, 0.114));
  out_ = mix(out_, vec3(l), uGray) * (1.0 - uDim);

  // Dentro: aumento tipo lupa con franjas de color hacia el borde.
  float k = 1.0 - 0.42 * uDistortion * (1.0 - d * d);
  vec2 dir = uv - uMouse;
  float ab = uAberration * d * d;
  vec3 inn;
  inn.r = tex(uMouse + dir * k * (1.0 + ab * 6.0)).r;
  inn.g = tex(uMouse + dir * k).g;
  inn.b = tex(uMouse + dir * k * (1.0 - ab * 6.0)).b;
  // brillo de cristal arriba a la izquierda
  float glint = smoothstep(0.55, 0.0, length(dp / R - vec2(-0.42, 0.42))) * 0.18;
  inn += glint;

  vec3 col = mix(out_, inn, inside);

  // Aro metálico de la lupa.
  float ring = smoothstep(1.0 - aa, 1.0, d) * (1.0 - smoothstep(1.0 + 0.05, 1.0 + 0.05 + aa, d));
  float shade = 0.65 + 0.35 * dot(normalize(dp + 0.0001), normalize(vec2(-1.0, 1.0)));
  col = mix(col, uRim * shade, ring * 0.95);
  // sombra suave por fuera del aro
  float sh = smoothstep(1.06, 1.12, d) * (1.0 - smoothstep(1.12, 1.3, d));
  col *= 1.0 - 0.3 * sh;

  col = mix(uFallback, col, uReady);
  gl_FragColor = vec4(col, 1.0);
}
`

const hex = (h) => {
  const n = parseInt(h.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export default function GlassReveal({
  image,
  alt = '',
  size = 0.6,
  softness = 0,
  distortion = 1,
  aberration = 0.01,
  waveFrequency = 6,
  waveStrength = 0.01,
  waveSpeed = 1,
  grain = 0.02,
  grainSpeed = 10,
  grayscale = 1,
  dim = 0,
  follow = 0.85,
  returnToCenter = true,
  rimColor = '#d8b46a',
  fallbackColor = '#171717',
  paused = false,
  dpr = 1.5,
  className = '',
  children,
}) {
  const wrap = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    let renderer
    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, dpr), alpha: false, antialias: false })
    } catch {
      setFailed(true)
      return
    }
    const gl = renderer.gl
    if (!gl) { setFailed(true); return }
    gl.canvas.setAttribute('aria-hidden', 'true')
    el.prepend(gl.canvas)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const texture = new Texture(gl, { generateMipmaps: false })
    const uniforms = {
      uTex: { value: texture },
      uRes: { value: [1, 1] },
      uImg: { value: [1, 1] },
      uMouse: { value: [0.5, 0.5] },
      uTime: { value: 0 },
      uSize: { value: size },
      uSoftness: { value: softness },
      uDistortion: { value: distortion },
      uAberration: { value: aberration },
      uWaveFreq: { value: waveFrequency },
      uWaveStrength: { value: waveStrength },
      uWaveSpeed: { value: waveSpeed },
      uGrain: { value: grain },
      uGrainSpeed: { value: grainSpeed },
      uGray: { value: grayscale },
      uDim: { value: dim },
      uRim: { value: hex(rimColor) },
      uFallback: { value: hex(fallbackColor) },
      uReady: { value: 0 },
    }
    const program = new Program(gl, { vertex, fragment, uniforms })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      texture.image = img
      uniforms.uImg.value = [img.naturalWidth, img.naturalHeight]
      uniforms.uReady.value = 1
      draw()
    }
    img.onerror = () => setFailed(true)
    img.src = image

    const resize = () => {
      const r = el.getBoundingClientRect()
      renderer.setSize(Math.max(1, r.width), Math.max(1, r.height))
      uniforms.uRes.value = [Math.max(1, r.width), Math.max(1, r.height)]
      draw()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const pos = [0.5, 0.5]
    const target = [0.5, 0.5]
    let hovering = false
    let lastMove = 0

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target[0] = (e.clientX - r.left) / r.width
      target[1] = 1 - (e.clientY - r.top) / r.height
      hovering = true
      lastMove = performance.now()
    }
    const onLeave = () => { hovering = false }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerdown', onMove)
    el.addEventListener('pointerleave', onLeave)

    function draw() { renderer.render({ scene: mesh }) }

    const isTouch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let raf = 0
    let visible = false
    const t0 = performance.now()
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const t = (now - t0) / 1000
      if (!paused) uniforms.uTime.value = t
      // Sin cursor (o tras 2,5 s quieto en celular): la lupa recorre la gema.
      const idle = !hovering || (now - lastMove > 2500 && isTouch)
      if (idle && returnToCenter) {
        target[0] = 0.5 + Math.sin(t * 0.45) * 0.17
        target[1] = 0.5 + Math.sin(t * 0.32 + 1.2) * 0.14
      }
      const f = 1 - follow
      pos[0] += (target[0] - pos[0]) * f
      pos[1] += (target[1] - pos[1]) * f
      uniforms.uMouse.value = [pos[0], pos[1]]
      draw()
    }
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(tick)
      else draw()
    }, { threshold: 0 })
    io.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      gl.canvas.remove()
    }
  }, [image, size, softness, distortion, aberration, waveFrequency, waveStrength, waveSpeed, grain, grainSpeed, grayscale, dim, follow, returnToCenter, rimColor, fallbackColor, paused, dpr])

  return (
    <div ref={wrap} className={`gm-glass ${className}`} role="img" aria-label={alt}>
      {failed && <img className="gm-glass-fallback" src={image} alt="" />}
      {children}
    </div>
  )
}
