// Una sola paleta, la del logo real de Samy Hilos (muestreada de su foto de
// perfil de Instagram): ciruela profundo de "Samy" (#311545) para textos,
// rosa de "HILAZAS" y del aro del logo para botones (#b8456c, 5.1:1 con
// blanco) y turquesa de "HILOS" como acento (#2f7f7a). Fondo crema rosado,
// como el fondo pastel del logo. El amarillo de los carretes va solo en
// detalles decorativos.

export const THEME = {
  primary: '#b8456c',
  primaryDark: '#8f2f52',
  accent: '#2f7f7a',
  spool: '#f2c14e',
  bg: '#fff8fa',
  surface: '#ffffff',
  ink: '#311545',
  muted: '#6f5a72',
  line: '#f1dde6',
  headingFont: "'Fredoka', system-ui, sans-serif", // redondeada como "HILOS · HILAZAS"
  bodyFont: "'Nunito Sans', system-ui, sans-serif",
  scriptFont: "'Dancing Script', cursive", // la letra a mano de "Samy"
  googleFontsHref:
    'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito+Sans:wght@400;600;700;800&family=Dancing+Script:wght@700&display=swap',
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
    '--sh-spool': t.spool,
    '--sh-script': t.scriptFont,
  }
}
