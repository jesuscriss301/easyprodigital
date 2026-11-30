// Contenido real de La Gema Más Preciosa (@lagemamuzo), tomado de su
// Instagram (bio, historias destacadas y textos de sus publicaciones).
// No hay precios, años de experiencia, reseñas ni números inventados: lo que
// no está en su Instagram se deja como "escríbenos" o "se define al cotizar".

const IMG = '/images/la-gema-muzo'

const img = (file, w, h, alt) => ({ src: `${IMG}/${file}.webp`, w, h, alt })

export const BRAND = {
  name: 'La Gema Más Preciosa',
  short: 'La Gema',
  tagline: 'Esmeraldas de Muzo',
  logo: `${IMG}/logo-claro.webp`,
  logoW: 871,
  logoH: 393,
}

// WhatsApp de ventas que pasó Jesús (no aparece en su Instagram). wa() arma el
// enlace con un mensaje ya escrito. El mensaje directo de Instagram queda como
// segundo canal. (@zemar_muzo, que aparecía en su bio, ya no existe.)
export const CONTACT = {
  whatsapp: '573164985838',
  whatsappLabel: '316 498 5838',
  instagram: 'https://www.instagram.com/lagemamuzo/',
  dm: 'https://ig.me/m/lagemamuzo',
  handle: '@lagemamuzo',
  place: 'Muzo, Boyacá — Colombia',
}

export const wa = (msg = 'Hola, quiero información sobre sus esmeraldas y joyas.') =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`

export const HERO = {
  eyebrow: 'Directamente desde Muzo, Boyacá',
  titleStart: 'Esmeraldas naturales de Muzo,',
  titleHighlight: 'joyas con historia y origen',
  text:
    'Anillos, dijes, topos y piezas únicas en oro con esmeralda colombiana. Belleza, exclusividad y el carácter de una gema que nunca pasa desapercibida.',
  trust: [
    { value: 'Naturales', label: 'Esmeraldas de Muzo' },
    { value: 'Oro', label: 'y esmeralda colombiana' },
    { value: 'Tú eliges', label: 'la gema y el diseño' },
  ],
}

// Categorías = sus historias destacadas (Anillos, Topos y Aretes, Dijes,
// Esmeraldas).
export const JEWELS = [
  { id: 'anillo-gota', cat: 'Anillos', name: 'Anillo y dije en gota', text: 'Esmeralda talla pera abrazada por oro.', img: img('anillo-gota-y-dije', 748, 751, 'Anillo y dije de oro con esmeralda talla pera') },
  { id: 'churumbela', cat: 'Anillos', name: 'Churumbela de esmeraldas', text: 'Una línea de esmeraldas redondas en oro.', img: img('anillo-churumbela', 749, 751, 'Anillo churumbela de oro con esmeraldas redondas') },
  { id: 'anillo-corazon', cat: 'Anillos', name: 'Anillo corazón', text: 'Esmeralda en corazón con detalle de brillantes.', img: img('anillo-corazon', 749, 751, 'Anillo de oro con esmeralda en forma de corazón') },
  { id: 'set-corazon', cat: 'Sets', name: 'Set corazón', text: 'Cadena, dije y topos a juego.', img: img('set-corazon', 559, 559, 'Set de cadena de oro, dije y topos con esmeraldas en corazón') },
  { id: 'dije-cordon', cat: 'Dijes', name: 'Dije en cordón', text: 'Esmeralda cojín montada en oro.', img: img('dije-cordon', 488, 488, 'Dije de oro con esmeralda en cordón negro') },
  { id: 'dijes-bruto', cat: 'Dijes', name: 'Dijes de esmeralda en bruto', text: 'El cristal tal como sale de la roca.', img: img('dijes-en-bruto', 421, 421, 'Dos dijes con cristal de esmeralda en bruto en cordón') },
  { id: 'topo-corazon', cat: 'Topos y aretes', name: 'Topos y aretes', text: 'Piezas pequeñas para todos los días.', img: img('topo-y-dije-corazon', 421, 421, 'Topo de esmeralda y arete con esmeralda en corazón') },
  { id: 'cadena', cat: 'Dijes', name: 'Dije con cristal y argollas', text: 'Cristal de esmeralda con argollas de oro.', img: img('cadena-y-argollas', 563, 563, 'Dije de oro con cristal de esmeralda, argollas y cadena') },
]

// Texto de su publicación de sets.
export const SETS = {
  title: 'Tres sets, mil formas de lucirlos',
  text: 'Lágrima o talla esmeralda. Dije + topos, o anillo + aretes. Esmeraldas naturales de Muzo, y tú eliges el diseño.',
  cta: 'Escríbenos SET por WhatsApp y te mostramos tus opciones.',
  options: ['Lágrima', 'Talla esmeralda', 'Dije + topos', 'Anillo + aretes'],
  img: img('anillo-pera-halo', 421, 421, 'Anillo con esmeralda pera y halo, junto a dijes de esmeralda'),
}

// Sección de "tasación": lupa de cristal sobre la gema.
export const APPRAISAL = {
  image: `${IMG}/tasacion-caja.webp`,
  alt: 'Esmeralda ovalada en caja de gemólogo',
  checks: [
    { title: 'Color', text: 'El verde intenso y vivo que hizo famosa a la esmeralda de Muzo.' },
    { title: 'Transparencia', text: 'Las inclusiones son el "jardín" de la esmeralda natural: cuentan su origen.' },
    { title: 'Talla', text: 'Esmeralda, pera, oval, corazón o cojín: cada talla cambia cómo entra la luz.' },
    { title: 'Origen', text: 'Pregúntanos por la procedencia y la documentación de tu gema antes de elegir.' },
  ],
}

export const STONES = [
  img('lote-esmeraldas', 562, 562, 'Lote de esmeraldas talladas de varias formas'),
  img('talla-en-mano', 561, 561, 'Esmeralda talla esmeralda sobre la mano'),
  img('trio-guantes', 421, 421, 'Tres esmeraldas en caja de gemólogo sostenida con guantes'),
  img('cristal-bruto', 749, 751, 'Cristal de esmeralda en bruto entre los dedos'),
  img('bruto-y-peras', 421, 396, 'Esmeraldas en bruto y dos esmeraldas talla pera'),
  img('cajas-gemologo', 421, 421, 'Esmeraldas sueltas en cajas de gemólogo'),
  img('cristal-en-dedos', 421, 421, 'Esmeralda tallada entre los dedos'),
  img('esmeraldas-en-mano', 421, 421, 'Puñado de esmeraldas en bruto en la palma'),
]

export const MUZO = {
  title: 'Muzo, capital mundial de la esmeralda',
  text: 'Nuestras esmeraldas vienen de Muzo, en el occidente de Boyacá. De la roca a la talla y de la talla a la joya: cada pieza lleva el origen de su tierra.',
  panorama: img('muzo-panoramica', 1200, 643, 'Vista panorámica del pueblo de Muzo, Boyacá, entre montañas'),
  steps: [
    { n: '01', title: 'La roca', text: 'La esmeralda nace en vetas de calcita dentro de la montaña.', img: img('esmeralda-en-roca', 421, 415, 'Esmeralda incrustada en roca de veta') },
    { n: '02', title: 'La gema', text: 'Se selecciona y se talla para sacar su mejor verde.', img: img('esmeralda-suelta', 517, 517, 'Esmeralda talla esmeralda suelta') },
    { n: '03', title: 'La joya', text: 'Se monta en oro en la pieza que tú eliges.', img: img('anillo-en-mano', 420, 420, 'Anillo de oro con esmeralda puesto en la mano') },
  ],
}

export const STEPS = [
  { n: '1', title: 'Escríbenos', text: 'Mándanos un WhatsApp con la pieza o la idea que tienes.' },
  { n: '2', title: 'Elige tu gema', text: 'Te mostramos esmeraldas disponibles: talla, tamaño y color.' },
  { n: '3', title: 'Elige el diseño', text: 'Anillo, dije, topos o set. Tú decides cómo lucirla.' },
  { n: '4', title: 'Recíbela', text: 'Acordamos los detalles de pago y entrega por WhatsApp.' },
]

export const FAQS = [
  { q: '¿Las esmeraldas son naturales?', a: 'Sí. Trabajamos esmeraldas naturales de Muzo, Boyacá. Escríbenos y te contamos el detalle de cada gema.' },
  { q: '¿Puedo elegir el diseño de la joya?', a: 'Sí. Eliges la esmeralda (por ejemplo lágrima o talla esmeralda) y la pieza: dije, topos, anillo o aretes.' },
  { q: '¿Cuánto cuesta una joya?', a: 'Depende de la esmeralda, su tamaño y el diseño. Escríbenos por WhatsApp y te mostramos opciones.' },
  { q: '¿Venden esmeraldas sueltas?', a: 'Sí, también mostramos esmeraldas sueltas para montar o coleccionar. Pregúntanos por las disponibles.' },
  { q: '¿Sirven como regalo?', a: 'Una esmeralda es un regalo que dura toda la vida: grados, aniversarios, Navidad o cualquier día.' },
]

export const DISCLOSURE = {
  heading: '¿Esta web es real?',
  text: 'Es una maqueta hecha por Easy Pro Digital para mostrarle a La Gema Más Preciosa cómo podría verse su sitio. Las fotos, textos y la marca son del negocio y se tomaron de su Instagram público; el negocio no encargó ni aprobó esta propuesta.',
  whatsappMessage: 'Hola, vi la maqueta de La Gema Más Preciosa y quiero una web así para mi negocio.',
}
