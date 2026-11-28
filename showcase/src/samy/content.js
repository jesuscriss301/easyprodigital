// Contenido real de Samy Hilos ("Variedades y Detalles Samy"), tomado de su
// Instagram (@samy.hilos) en noviembre de 2026: bio, logo, historias
// destacadas y publicaciones. No se inventan precios, dirección, horarios,
// reseñas ni cifras: lo que no publican se resuelve con "pregunta por
// WhatsApp". Las fotos son capturas de sus propias publicaciones
// (ver public/images/samy-hilos/CREDITS.md).

const IMG = '/images/samy-hilos'

export const CONTACT = {
  // Su bio usa un enlace de mensaje de WhatsApp Business (wa.me/message/...),
  // que no deja precargar texto. Si el cliente comparte su número, ponlo en
  // `whatsappNumber` (ej. '57300...') y los botones abrirán el chat con el
  // mensaje ya escrito (referencia, color, producto).
  whatsappLink: 'https://wa.me/message/CF3AOHUKTCDGM1',
  whatsappNumber: '',
  city: 'Bogotá',
  instagram: 'https://www.instagram.com/samy.hilos/',
  threads: 'https://www.threads.com/@samy.hilos',
}

export const wa = (text) =>
  CONTACT.whatsappNumber
    ? `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`
    : CONTACT.whatsappLink

export const BRAND = {
  name: 'Samy Hilos',
  legal: 'Variedades y Detalles Samy',
  slogan: 'Calidad que teje con confianza',
  logo: `${IMG}/logo.webp`,
}

export const HERO = {
  eyebrow: 'Hilos e hilazas · Bogotá',
  titleStart: 'El hilo que tu taller necesita,',
  titleHighlight: 'en el color exacto',
  text:
    'Hilos para confección, hilos de bordado y metalizados, hilazas y más. Vendemos al detal y al por mayor desde Bogotá, con envíos a todo el país. Haz tu pedido por WhatsApp.',
  main: { src: `${IMG}/hilos-venus-nbzhida.webp`, w: 640, h: 640, alt: 'Conos de hilo para coser Venus y NB Zhida en colores café, rosado, blanco y morado en la vitrina de Samy Hilos' },
  small: { src: `${IMG}/hilos-metalizados.webp`, w: 640, h: 640, alt: 'Conos de hilo metalizado dorado, cobre y plata para bordar' },
  trust: [
    { value: 'Detal', label: 'y al por mayor' },
    { value: 'Envíos', label: 'a todo Colombia' },
    { value: 'Bogotá', label: 'nuestra sede' },
  ],
}

// Productos publicados en su Instagram (agosto–septiembre de 2026).
export const PRODUCTS = [
  {
    id: 'confeccion',
    name: 'Hilo para confección 120',
    text: '100% poliéster (spun polyester) para costuras resistentes en el taller. Elige el cono según tu volumen de producción.',
    chips: ['2.000 yds', '5.000 yds', '10.000 yds', '20.000 yds'],
    img: { src: `${IMG}/conos-confeccion-120.webp`, w: 640, h: 360, alt: 'Conos de hilo para confección 120 de 2.000, 5.000, 10.000 y 20.000 yardas' },
    ask: 'Hola Samy Hilos, quiero cotizar hilo para confección 120.',
  },
  {
    id: 'bordado',
    name: 'Hilo de bordado ZEUS',
    text: 'Hilo de bordar en conos de 5.000 yardas, para máquina bordadora. Varias referencias de color disponibles.',
    chips: ['5.000 yds', 'Máquina bordadora'],
    img: { src: `${IMG}/bordado-zeus-vitrina.webp`, w: 359, h: 640, alt: 'Conos de hilo de bordado ZEUS rosado, naranja, amarillo y verde en la vitrina' },
    ask: 'Hola Samy Hilos, quiero cotizar hilo de bordado ZEUS.',
  },
  {
    id: 'metalizados',
    name: 'Hilos metalizados',
    text: 'Para bordados, costuras decorativas y tejidos que necesitan brillo. Tonos dorado, cobre y plata.',
    chips: ['Dorado', 'Cobre', 'Plata'],
    img: { src: `${IMG}/hilos-metalizados.webp`, w: 640, h: 640, alt: 'Conos de hilo metalizado dorado, cobre y plata' },
    ask: 'Hola Samy Hilos, quiero cotizar hilos metalizados.',
  },
  {
    id: 'hilazas',
    name: 'Hilazas e hilos para coser',
    text: 'Conos para producción y hilo para coser Venus y NB Zhida en muchos colores. Pregunta por la referencia que buscas.',
    chips: ['Venus', 'NB Zhida', 'Por mayor'],
    img: { src: `${IMG}/hilazas-conos.webp`, w: 359, h: 640, alt: 'Conos grandes de hilaza verde, negra y blanca en bodega' },
    ask: 'Hola Samy Hilos, quiero cotizar hilazas e hilos para coser.',
  },
]

export const BRANDS = ['ZEUS', 'Venus', 'NB Zhida']

// Referencias del catálogo "Hilo de Bordado ZEUS en 5.000 yardas" que
// publicaron el 23 de septiembre de 2026. El color en pantalla es aproximado
// (tomado de su foto del catálogo).
export const ZEUS_REFS = [
  { ref: 'BLACK', name: 'Negro', hex: '#1d1d1f' },
  { ref: 'Y049', name: 'Amarillo oro', hex: '#e9a21f' },
  { ref: 'WHITE', name: 'Blanco', hex: '#f4f4f2' },
  { ref: 'E007', name: 'Gris perla', hex: '#c4c9d1' },
  { ref: 'Z10', name: 'Verde limón', hex: '#c9ec1c' },
  { ref: 'R143', name: 'Rojo', hex: '#d1182b' },
  { ref: 'B076', name: 'Azul noche', hex: '#283a5a' },
]

export const CATALOG_IMG = { src: `${IMG}/catalogo-zeus.webp`, w: 480, h: 640, alt: 'Catálogo de hilo de bordado ZEUS 5.000 yardas con las referencias Black, Y049, White, E007, Z10, R143 y B076' }

export const AUDIENCE = [
  { icon: 'scissors', title: 'Talleres de confección', text: 'Hilo en conos grandes para producir todos los días sin quedarte corto.' },
  { icon: 'needle', title: 'Bordado a máquina', text: 'Hilo de bordar ZEUS y metalizados para logos, prendas y detalles.' },
  { icon: 'heart', title: 'Modistería y arreglos', text: 'El color que necesitas para una costura que no se note.' },
  { icon: 'sparkle', title: 'Tejido y manualidades', text: 'Hilazas y brillos para proyectos a mano y emprendimientos.' },
]

export const AUDIENCE_IMGS = [
  { src: `${IMG}/maquina-bordadora.webp`, w: 360, h: 640, alt: 'Máquina bordadora cargada con conos de hilo ZEUS de varios colores', label: 'Listo para la bordadora' },
  { src: `${IMG}/bordado-flores.webp`, w: 360, h: 640, alt: 'Bordado de flores azules con centro amarillo sobre tela clara', label: 'Para tus bordados' },
]

export const GALLERY = [
  { src: `${IMG}/vitrina-colores.webp`, w: 490, h: 580, alt: 'Vitrina con conos de hilo azules y verdes marcados con su número de color', label: 'Colores numerados' },
  { src: `${IMG}/referencias-zeus.webp`, w: 360, h: 325, alt: 'Torres de conos de hilo de bordado ZEUS en rosado, verde, azul y amarillo', label: 'Varias referencias' },
  { src: `${IMG}/hilos-venus-nbzhida.webp`, w: 640, h: 640, alt: 'Conos de hilo para coser Venus y NB Zhida', label: 'Venus y NB Zhida' },
  { src: `${IMG}/bordado-zeus-vitrina.webp`, w: 359, h: 640, alt: 'Conos de hilo de bordado ZEUS en la vitrina', label: 'Bordado ZEUS' },
  { src: `${IMG}/hilos-metalizados.webp`, w: 640, h: 640, alt: 'Hilos metalizados para bordar', label: 'Metalizados' },
  { src: `${IMG}/hilazas-conos.webp`, w: 359, h: 640, alt: 'Conos de hilaza en bodega', label: 'Hilazas en cono' },
]

export const STEPS = [
  { n: '01', title: 'Escríbenos', text: 'Por WhatsApp, con el producto, la referencia o una foto del color y la cantidad.' },
  { n: '02', title: 'Te cotizamos', text: 'Te confirmamos disponibilidad y precio, al detal o al por mayor.' },
  { n: '03', title: 'Pagas fácil', text: 'Transferencia a Bancolombia o con llave Bre-B. Te pasamos los datos por el chat.' },
  { n: '04', title: 'Recibes tu pedido', text: 'Despachamos a todo el país. En Bogotá coordinamos la entrega contigo.' },
]

export const FAQS = [
  { q: '¿Venden al detal o solo por mayor?', a: 'Las dos cosas: vendemos al detal y al por mayor. Escríbenos con la cantidad y te cotizamos.' },
  { q: '¿Hacen envíos fuera de Bogotá?', a: 'Sí, hacemos envíos nacionales. Te confirmamos el costo y el tiempo de entrega según tu ciudad.' },
  { q: '¿En qué presentaciones viene el hilo para confección 120?', a: 'En conos de 2.000, 5.000, 10.000 y 20.000 yardas.' },
  { q: '¿Qué referencias de hilo de bordado tienen?', a: 'Del hilo de bordado ZEUS de 5.000 yardas manejamos, entre otras, Black, Y049, White, E007, Z10, R143 y B076. Pregunta por el color que buscas.' },
  { q: '¿Cómo puedo pagar?', a: 'Por transferencia a Bancolombia o con llave Bre-B. Los datos te los damos por WhatsApp al confirmar el pedido.' },
  { q: '¿Cuánto cuesta cada hilo?', a: 'El precio depende del producto, la referencia y la cantidad. Mándanos tu pedido por WhatsApp y te respondemos con el valor.' },
]

export const DISCLOSURE = {
  heading: 'Esta es una maqueta de Easy Pro Digital',
  text:
    'Propuesta de página web hecha por Easy Pro Digital para Samy Hilos a partir de su Instagram público. Las fotos, el logo y los datos pertenecen a Variedades y Detalles Samy; el negocio no encargó ni aprobó esta maqueta. ¿Quieres una web así para tu negocio?',
  whatsappMessage: 'Hola Easy Pro Digital, vi la maqueta de Samy Hilos y quiero una web así para mi negocio.',
}
