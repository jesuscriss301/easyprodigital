// Una sola paleta, la de la marca: fondo verde casi negro (como el interior
// de la mina y el estuche), verde esmeralda de sus gemas para los botones,
// oro de los montajes como acento y el azul de la mariposa del logo en
// detalles. Textos en crema, como la letra del logo sobre fondo oscuro.

export const THEME = {
  primary: '#2fd39a', // verde esmeralda; texto oscuro encima (contraste > 9:1)
  primaryDark: '#1aa673',
  accent: '#d8b46a', // oro de los montajes
  butterfly: '#4f7fe8', // azul de la mariposa
  bg: '#06120e',
  surface: '#0c1f18',
  ink: '#f3ecdc',
  muted: '#aebdb3',
  line: '#1d3a2e',
  headingFont: "'Cormorant Garamond', Georgia, serif",
  bodyFont: "'Jost', system-ui, sans-serif",
  googleFontsHref:
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@400;500;600&display=swap',
}

export function themeVars(t = THEME) {
  return {
    '--demo-primary': t.primary,
    '--demo-primary-dark': t.primaryDark,
    '--demo-accent': t.accent,
    '--demo-bg': t.bg,
    '--demo-surface': t.surface,
    '--demo-ink': t.ink,
    '--demo-muted': t.muted,
    '--demo-line': t.line,
    '--demo-font-heading': t.headingFont,
    '--demo-font-body': t.bodyFont,
    '--gm-gold': t.accent,
    '--gm-butterfly': t.butterfly,
  }
}
