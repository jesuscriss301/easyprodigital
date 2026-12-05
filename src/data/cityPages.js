// ============================================================
//  Páginas por ciudad y servicios locales — SOLO EN ESPAÑOL (Colombia).
//
//  Se pintan con NicheLanding (src/pages/pages.jsx) a través de CityPage.
//  A diferencia de las páginas de nicho, aquí sí tiene sentido una página por
//  ciudad: hay trabajo presencial en Medellín, Cúcuta y Bucaramanga. Las
//  landings de servicio con foco local (software, soporte, tiendas, hosting,
//  integraciones, agentes de IA y CRM) viven en este mismo archivo para
//  compartir el patrón y la lista de rutas ES_ONLY.
//
//  Reglas de contenido:
//  - Nada de cifras inventadas (clientes, porcentajes, años de experiencia).
//  - Los precios salen de src/data/pricing.js; no se escriben a mano.
//  - `areaServed` alimenta el JSON-LD (Service) con ciudades y municipios.
//
//  Para agregar una página: slug en CITY_SLUGS, bloque en `pages`, ruta en
//  src/App.jsx, en scripts/prerender.mjs (ROUTE_PATHS y ES_ONLY_PATHS) y en
//  public/sitemap.xml. La entrada del sitemap debe quedar fuera del bloque
//  <!-- articles:start --> / <!-- articles:end -->, que reescribe
//  scripts/sitemap-articles.mjs.
// ============================================================

import { pricing } from './pricing.js'

export const CITY_SLUGS = [
  'paginas-web-medellin',
  'consultoria-ia',
  'consultoria-ia-medellin',
  'consultoria-ia-cucuta',
  'consultoria-ia-bucaramanga',
  'software-a-la-medida',
  'soporte-y-mantenimiento',
  'tiendas-online',
  'integracion-de-sistemas',
  'agentes-de-ia-para-empresas',
  'crm-whatsapp',
  'hosting-y-servidores',
  'ciberseguridad-para-pymes',
]

// Los precios "desde" se leen de pricing.js, nunca se escriben a mano.
function pricingCategory(id) {
  return pricing.categories.find((category) => category.id === id)
}

function pricingItem(categoryId, itemId) {
  return pricingCategory(categoryId)?.items.find((item) => item.id === itemId)
}

function fromPrice(categoryId, itemId) {
  const item = pricingItem(categoryId, itemId)
  return item?.priceFrom ?? item?.setupFrom ?? null
}

function formatUsd(value) {
  return value == null ? '' : new Intl.NumberFormat('es-CO').format(value)
}

// pricing.js no tiene un ítem "software": la referencia "desde" es el sistema
// publicado más económico (Sistema de reservas), no un precio inventado.
const SOFTWARE_FROM = fromPrice('servicios-recurrentes', 'booking')
const N8N_FROM = fromPrice('servicios-recurrentes', 'n8n')
const STORE_BASIC = pricingItem('tienda-online', 'bagisto-basic')
const STORE_FULL = pricingItem('tienda-online', 'bagisto-full')
const STORE_MIGRATION = pricingItem('tienda-online', 'bagisto-migration')
const HOSTING = pricingItem('servicios-recurrentes', 'hosting-dokploy')
const DEVOPS = pricingItem('servicios-recurrentes', 'devops')
const STORE_HOSTING_PLANS = pricingCategory('tienda-online')?.recurring?.plans || []
const MAINTENANCE_PLANS = pricingCategory('sitios-web')?.recurring?.plans || []
const MAINTENANCE_FROM = MAINTENANCE_PLANS.length
  ? Math.min(...MAINTENANCE_PLANS.map((plan) => plan.price))
  : null
const MAINTENANCE_BASIC = MAINTENANCE_PLANS[0]
const MAINTENANCE_PRO = MAINTENANCE_PLANS[1]
const MAINTENANCE_ENTERPRISE = MAINTENANCE_PLANS[2]

function cityArea(name, department) {
  return {
    '@type': 'City',
    name,
    containedInPlace: { '@type': 'AdministrativeArea', name: department },
  }
}

function cityAreas(names, department) {
  return names.map((name) => cityArea(name, department))
}

const CONSULTING_INCLUDES = [
  'IA con los documentos de tu empresa: un asistente que responde con tus manuales y contratos, en tu propio servidor.',
  'Equipos para IA: qué tarjeta gráfica, memoria y almacenamiento comprar según lo que vas a usar.',
  'Servidores: archivos compartidos, copias de seguridad y sistemas internos en un solo equipo o en la nube.',
  'Equipos para empresas: computadores y estaciones de trabajo según el uso real, sin pagar de más.',
  'Redes de 10 Gb: tarjetas, switch y cableado para abrir archivos pesados del servidor sin esperar.',
  'Software: elegir o construir el sistema correcto e integrarlo con lo que ya usas.',
]

const CONSULTING_PROCESS = [
  {
    step: '01',
    title: 'Primera conversación',
    text: 'Por WhatsApp o videollamada, gratis. Me cuentas qué quieres resolver y cómo trabajan hoy.',
  },
  {
    step: '02',
    title: 'Reunión de cierre',
    text: 'En tu empresa. Revisamos el alcance, los tiempos y el presupuesto, y cierro la propuesta contigo.',
  },
  {
    step: '03',
    title: 'Toma de requerimientos',
    text: 'En tu empresa. Vemos procesos, equipos, red y espacio. De ahí sale el plan y la lista de compra.',
  },
  {
    step: '04',
    title: 'Construcción y configuración',
    text: 'A distancia. Monto el asistente, los servidores o la red y te muestro avances por WhatsApp.',
  },
  {
    step: '05',
    title: 'Pruebas del proceso',
    text: 'En tu empresa. Probamos con tus documentos y tus equipos antes de entregar.',
  },
  {
    step: '06',
    title: 'Entrega y capacitación',
    text: 'Te explico cómo se usa, dejo las indicaciones por escrito y respondo las dudas del equipo.',
  },
]

const CONSULTING_SHARED = {
  // Ilustración animada (ServiceIllustration). Se comparte en las 4 páginas de consultoría.
  illustration: 'infra',
  // Variante de soporte para instalaciones: sin planes de mantenimiento web.
  support: 'infra',
  includesTitle: 'Seis frentes de trabajo',
  includes: CONSULTING_INCLUDES,
  demoTitle: 'Mira un asistente de IA funcionando',
  demoCopy:
    'Uchuva es un asistente de WhatsApp que responde con la información del negocio: horarios, servicios, precios y preguntas frecuentes. Es un ejemplo real de cómo un asistente entrenado con tus documentos atiende a tus clientes.',
  demoUrl: 'https://uchuva.easyprodigital.com/',
  demoCta: 'Abrir el asistente',
  processTitle: 'Cómo trabajamos: en persona cuando importa',
  process: CONSULTING_PROCESS,
  pricingNote:
    'La consultoría empieza en $400.000 COP e incluye la visita, la toma de requerimientos y un informe con el plan y la lista de compra. El montaje y los equipos se cotizan aparte, por escrito.',
  pricingCta: 'Ver precios',
  ctaButton: 'Agendar conversación',
  ctaWhatsappLabel: 'Escríbeme por WhatsApp',
}

// Preguntas comunes a las páginas de ciudad. Cada ciudad agrega dos propias.
const CONSULTING_FAQ_BASE = [
  {
    q: '¿Cuánto cuesta la consultoría?',
    a: 'Empieza en $400.000 COP e incluye la visita, la toma de requerimientos y un informe con el plan y la lista de compra. El montaje y los equipos se cotizan aparte, por escrito.',
  },
  {
    q: '¿Mis datos se quedan dentro de la empresa?',
    a: 'Sí, cuando el asistente va en tu servidor: los documentos y las conversaciones no salen de tu red. Si elegimos la nube, se configura con tus cuentas y tus permisos.',
  },
  {
    q: '¿Necesito una tarjeta gráfica cara para usar IA?',
    a: 'No siempre. Depende de cuántas personas lo usan y de qué tan grande es el modelo. Para empezar, a veces basta un equipo modesto o la nube.',
  },
  {
    q: '¿Servidor propio o nube?',
    a: 'Los dos sirven. En la visita reviso cuánta información manejas, quién necesita acceso y qué tan sensible es, y te propongo la opción que mejor encaje.',
  },
  {
    q: '¿Vale la pena una red de 10 Gb en mi oficina?',
    a: 'Sí, si mueven archivos grandes del servidor o varias personas trabajan sobre los mismos archivos. Si el uso es ligero, no hace falta gastar en eso.',
  },
  {
    q: '¿Me ayudas a comprar los equipos?',
    a: 'Sí. Te doy la lista con alternativas y te acompaño en la compra para que no pagues de más ni compres algo que no vas a usar.',
  },
  {
    q: '¿Sirve para una empresa pequeña?',
    a: 'Sí. Una empresa pequeña suele notar rápido el ahorro de tiempo. Ajusto el plan al tamaño y al presupuesto.',
  },
  {
    q: '¿Capacitas a mi equipo?',
    a: 'Sí. En la entrega explico cómo se usa y dejo las indicaciones por escrito para que el equipo pueda trabajar sin depender de mí.',
  },
]

const pages = {
  'paginas-web-medellin': {
    serviceType: 'Diseño de páginas web para negocios',
    illustration: 'web',
    storeCompare: true,
    audienceType: 'Negocios y pymes de Medellín y el Valle de Aburrá',
    seoTitle:
      'Páginas Web en Medellín para Negocios — Precio Publicado | EasyPro Digital',
    seoDescription:
      'Diseño de páginas web en Medellín con WhatsApp integrado, listas para Google, precio fijo desde 450 USD, demos en vivo.',
    eyebrow: 'Para negocios de Medellín y el Valle de Aburrá',
    title: 'Páginas web en Medellín que te traen clientes por Google y WhatsApp',
    intro:
      'Tu negocio puede existir, pero si en Google no aparece, el cliente llama al de al lado. Necesitas una página que trabaje 24 horas, hecha por quien la programa y con precio fijo.',
    problemTitle: 'Lo que pasa cuando tu negocio no aparece en Google',
    problems: [
      'Te buscan y encuentran a la competencia, aunque tu trabajo sea mejor.',
      'Te piden "¿tienes página?" y no tienes cómo mostrar tu trabajo en un solo lugar.',
      'Solo te encuentran quienes ya te siguen en Instagram.',
      'Respondes lo mismo todo el día por WhatsApp: precios, horario y dirección.',
      'Tienes una web vieja que no se ve bien en el celular.',
    ],
    includesTitle: 'Qué incluye tu página web',
    includes: [
      'Diseño pensado para celular, donde está la mayoría de tus clientes.',
      'Botón de WhatsApp a la vista en cada pantalla.',
      'Ficha de Google conectada y zona de servicio escrita en la página.',
      'Secciones de servicios, fotos y precios.',
      'Pagos en línea con pasarelas colombianas (Wompi, ePayco, PSE) si los necesitas.',
      'Carga rápida y lista para que Google y las IA la lean.',
      'Dominio, hosting y código a tu nombre.',
    ],
    demoTitle: 'Mira páginas reales antes de decidir',
    demoCopy:
      'Más de 20 ejemplos navegables por tipo de negocio. Ábrelos en tu celular y mira cómo se vería el tuyo.',
    demoUrl: 'https://demos.easyprodigital.com/',
    demoCta: 'Abrir los ejemplos',
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Vivo en Medellín. Me reúno contigo en persona en el Valle de Aburrá o por videollamada, como te quede más fácil.',
    areas: [
      {
        region: 'Medellín',
        places: ['El Poblado', 'Laureles', 'Belén', 'Robledo', 'San Javier', 'Centro'],
      },
      {
        region: 'Valle de Aburrá',
        places: ['Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana'],
      },
      { region: 'Oriente cercano', places: ['Rionegro'] },
    ],
    faqTitle: 'Lo que preguntan los negocios de Medellín',
    faq: [
      {
        q: '¿Cuánto cuesta una página web en Medellín?',
        a: 'Desde 450 USD, con precio fijo por escrito antes de empezar. En la página de precios están los paquetes y lo que incluye cada uno.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'De una a dos semanas desde que tengo tus textos y fotos. Si no tienes los textos, te ayudo a ordenarlos.',
      },
      {
        q: '¿Trabajas solo con negocios de Medellín?',
        a: 'No. Trabajo con negocios de otras ciudades y países. Lo que cambia es que en Medellín puedo reunirme contigo en persona.',
      },
      {
        q: '¿Mi página va a salir en Google?',
        a: 'Tu página queda lista para Google y conectada a tu ficha. Nadie honesto puede garantizarte el primer lugar: eso depende de tu competencia y de tu constancia.',
      },
      {
        q: '¿Puedo editarla yo después?',
        a: 'Sí. Te dejo el panel para editar textos, fotos y precios, y te explico cómo hacerlo. Si prefieres, también puedo hacer los cambios por ti.',
      },
      {
        q: '¿Qué pasa si no me gusta el diseño?',
        a: 'La ves funcionando antes de publicar. Si algo no te gusta, lo ajustamos en dos rondas de cambios sobre la web real.',
      },
      {
        q: '¿Puedo cobrar en línea?',
        a: 'Sí, si lo necesitas. Se conectan pasarelas colombianas como Wompi, ePayco o PSE, con las condiciones de tu cuenta.',
      },
      {
        q: '¿Por qué no hacerla yo en Wix o con IA?',
        a: 'Puedes. La diferencia es que una página hecha aquí queda lista para Google, carga rápido en celular y tiene textos pensados para que te escriban. Si ya tienes una, la reviso y te digo qué cambiar.',
      },
    ],
    ctaTitle: '¿Quieres una página que te traiga clientes?',
    ctaCopy:
      'Cuéntame qué hace tu negocio, en qué zona estás y qué necesitas mostrar. Te envío un precio cerrado y un plazo.',
    ctaButton: 'Empezar mi página',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, vi tu página de páginas web en Medellín y quiero una para mi negocio de ___ en ___.',
    processTitle: 'Cómo trabajamos',
    process: [
      {
        step: '01',
        title: 'Hablamos',
        text: 'Gratis, por WhatsApp. Me cuentas qué hace tu negocio, a quién le vendes y qué necesitas mostrar.',
      },
      {
        step: '02',
        title: 'La ves primero',
        text: 'Te muestro una versión funcionando con tu marca y tus servicios, para que la revises con calma.',
      },
      {
        step: '03',
        title: 'Ajustamos',
        text: 'Dos rondas de cambios sobre la web real, no sobre una imagen.',
      },
      {
        step: '04',
        title: 'Sale al aire',
        text: 'Dominio, hosting y ficha de Google conectados, todo a tu nombre.',
      },
    ],
    pricingNote:
      'Las páginas web empiezan en 450 USD, con precio cerrado por escrito antes de empezar.',
    pricingCta: 'Ver precios',
    areaServed: cityAreas(
      ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      'Antioquia',
    ),
  },

  'consultoria-ia': {
    ...CONSULTING_SHARED,
    serviceType: 'Consultoría en inteligencia artificial, servidores y equipos',
    audienceType: 'Empresas y pymes de Medellín, Cúcuta y Bucaramanga',
    seoTitle:
      'Consultoría en IA, Servidores y Equipos para Empresas | EasyPro Digital',
    seoDescription:
      'Consultoría en IA para empresas de Medellín, Cúcuta y Bucaramanga: documentos, servidores, equipos, redes de 10 Gb y software. Desde $400.000.',
    eyebrow: 'Consultoría presencial en Medellín, Cúcuta y Bucaramanga',
    title: 'Pon la inteligencia artificial a trabajar en tu empresa, sin regalar tus datos',
    intro:
      'Te asesoro, te ayudo a comprar lo justo y lo dejo funcionando. Voy en persona en los momentos clave y la consultoría empieza en $400.000 COP.',
    problemTitle: 'Lo que suele frenar un proyecto de IA',
    problems: [
      'Sabes que la IA puede ahorrarte tiempo, pero no sabes por dónde empezar.',
      'Te da miedo subir contratos o datos de clientes a internet.',
      'Te ofrecen equipos caros y no sabes si los necesitas.',
      'Tu red y tus computadores se quedan cortos cuando mueven archivos pesados.',
      'Tienes sistemas sueltos que no se hablan entre sí.',
    ],
    areasTitle: 'Dónde voy en persona',
    areasIntro:
      'Trabajo con empresas de Medellín, Cúcuta y Bucaramanga. En cada ciudad voy en los momentos clave y el resto lo avanzamos por videollamada y WhatsApp.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'Rionegro'],
      },
      {
        region: 'Cúcuta y su área metropolitana',
        places: ['Cúcuta', 'Villa del Rosario', 'Los Patios', 'El Zulia'],
      },
      {
        region: 'Bucaramanga y su área metropolitana',
        places: ['Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta'],
      },
    ],
    faqTitle: 'Lo que preguntan las empresas',
    faq: [
      CONSULTING_FAQ_BASE[0],
      {
        q: '¿Vienes a mi empresa?',
        a: 'Sí. Voy en los momentos clave: para cerrar la propuesta, tomar los requerimientos y probar todo antes de entregar. El resto lo avanzamos por videollamada y WhatsApp.',
      },
      CONSULTING_FAQ_BASE[1],
      CONSULTING_FAQ_BASE[2],
      CONSULTING_FAQ_BASE[3],
      CONSULTING_FAQ_BASE[4],
      CONSULTING_FAQ_BASE[5],
      CONSULTING_FAQ_BASE[6],
      CONSULTING_FAQ_BASE[7],
      {
        q: '¿Qué pasa si ya tengo equipos?',
        a: 'Los reviso y aprovecho lo que sirve. Solo propongo cambiar lo que de verdad limita el trabajo.',
      },
    ],
    ctaTitle: '¿Quieres usar IA en tu empresa?',
    ctaCopy:
      'Cuéntame qué proceso quieres mejorar y en qué ciudad estás. Te digo por dónde empezar y qué hace falta comprar.',
    ctaWhatsappText: 'Hola Jesús, quiero una consultoría de IA para mi empresa en ___.',
    areaServed: [
      ...cityAreas(['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'Rionegro'], 'Antioquia'),
      ...cityAreas(['Cúcuta', 'Villa del Rosario', 'Los Patios', 'El Zulia'], 'Norte de Santander'),
      ...cityAreas(['Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta'], 'Santander'),
    ],
  },

  'consultoria-ia-medellin': {
    ...CONSULTING_SHARED,
    serviceType: 'Consultoría en IA, servidores y equipos',
    audienceType: 'Empresas y pymes de Medellín y el Valle de Aburrá',
    seoTitle:
      'Consultoría en IA y Servidores en Medellín — Presencial | EasyPro Digital',
    seoDescription:
      'Consultoría presencial en Medellín: IA con los documentos de tu empresa, servidores, equipos y redes de 10 Gb. Desde $400.000. Primera conversación gratis.',
    eyebrow: 'Para empresas de Medellín y su área metropolitana',
    title: 'Consultoría en IA, servidores y equipos en Medellín, en persona',
    intro:
      'Vivo en Medellín. Puedo pasar por tu empresa en el Valle de Aburrá, ver cómo trabajan y dejar la IA, los servidores y los equipos funcionando. Trabajo con pymes de servicios, diseño y manufactura.',
    problemTitle: 'Lo que frena a las empresas de Medellín que quieren usar IA',
    problems: [
      'La IA suena útil, pero en la empresa nadie tiene claro qué proceso conviene mejorar primero.',
      'Te preocupa subir contratos o datos de clientes a herramientas que no controlas.',
      'Te ofrecen servidores y equipos caros sin revisar cuántas personas los van a usar.',
      'Los archivos de diseño o producción pesan y la red actual hace esperar a todo el equipo.',
      'Los sistemas están sueltos y toca copiar datos de un lado a otro para poder trabajar.',
    ],
    areasTitle: 'Dónde trabajo en Medellín',
    areasIntro:
      'Vivo en Medellín y me muevo por todo el Valle de Aburrá. Si estás por fuera, coordinamos por videollamada y voy cuando el proyecto lo necesita.',
    areas: [
      {
        region: 'Medellín',
        places: ['El Poblado', 'Laureles', 'Belén', 'Robledo', 'San Javier', 'Centro'],
      },
      {
        region: 'Valle de Aburrá',
        places: ['Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Rionegro'],
      },
    ],
    faqTitle: 'Lo que preguntan las empresas de Medellín',
    faq: [
      ...CONSULTING_FAQ_BASE,
      {
        q: '¿Puedes venir a mi oficina en Medellín?',
        a: 'Sí. En Medellín y el Valle de Aburrá paso por tu empresa para cerrar la propuesta, tomar requerimientos y probar el proceso antes de entregar.',
      },
      {
        q: '¿Trabajas con empresas del Valle de Aburrá?',
        a: 'Sí. Atiendo Envigado, Itagüí, Sabaneta, Bello, La Estrella y Rionegro, además de Medellín.',
      },
    ],
    ctaTitle: '¿Quieres usar IA en tu empresa de Medellín?',
    ctaCopy:
      'Cuéntame qué proceso quieres mejorar y qué equipos tienes hoy. Te respondo con un plan claro y la lista de compra.',
    ctaWhatsappText: 'Hola Jesús, quiero una consultoría de IA para mi empresa en Medellín.',
    areaServed: cityAreas(
      ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Rionegro'],
      'Antioquia',
    ),
  },

  'consultoria-ia-cucuta': {
    ...CONSULTING_SHARED,
    serviceType: 'Consultoría en IA, servidores y equipos',
    audienceType: 'Comercio y empresas de Cúcuta y su área metropolitana',
    seoTitle:
      'Consultoría en IA y Servidores en Cúcuta — Presencial | EasyPro Digital',
    seoDescription:
      'Consultoría presencial en Cúcuta: IA con los documentos de tu empresa, servidores, equipos y redes de 10 Gb. Desde $400.000. Primera conversación gratis.',
    eyebrow: 'Para empresas de Cúcuta y su área metropolitana',
    title: 'Consultoría en IA, servidores y equipos en Cúcuta, en persona',
    intro:
      'Soy de Norte de Santander y estudié Ingeniería de Sistemas en la UFPS. Viajo a Cúcuta en los momentos clave del proyecto y el resto lo avanzamos por videollamada y WhatsApp. Trabajo con comercio y empresas del área metropolitana y de la frontera.',
    problemTitle: 'Lo que frena a las empresas de Cúcuta que quieren usar IA',
    problems: [
      'Quieres usar IA en el comercio o en la empresa, pero no sabes qué tarea vale la pena delegar primero.',
      'Los datos de clientes y proveedores se mueven por WhatsApp y correo, sin un lugar seguro donde quedarse.',
      'Te ofrecen equipos importados caros y no sabes cuáles de verdad necesitas para empezar.',
      'La red de la oficina se queda corta cuando varios mueven facturas, fotos o archivos pesados.',
      'Cada área tiene su propio programa y la información no se comparte con facilidad.',
    ],
    areasTitle: 'Dónde trabajo en Cúcuta',
    areasIntro:
      'Viajo a Cúcuta para cerrar la propuesta, tomar requerimientos y probar antes de entregar. El resto lo avanzamos a distancia.',
    areas: [
      {
        region: 'Cúcuta y su área metropolitana',
        places: ['Cúcuta', 'Villa del Rosario', 'Los Patios', 'El Zulia'],
      },
    ],
    faqTitle: 'Lo que preguntan las empresas de Cúcuta',
    faq: [
      ...CONSULTING_FAQ_BASE,
      {
        q: '¿Cada cuánto vienes a Cúcuta?',
        a: 'En los momentos clave de tu proyecto: el cierre, la toma de requerimientos y las pruebas. El resto lo avanzamos a distancia.',
      },
      {
        q: '¿Trabajas con empresas fuera de Cúcuta?',
        a: 'Sí. Cubro Villa del Rosario, Los Patios y El Zulia, y también atiendo empresas de otras ciudades a distancia.',
      },
    ],
    ctaTitle: '¿Quieres usar IA en tu empresa de Cúcuta?',
    ctaCopy:
      'Cuéntame qué proceso quieres mejorar y cómo trabajan hoy. Te respondo con un plan claro y la lista de compra.',
    ctaWhatsappText: 'Hola Jesús, quiero una consultoría de IA para mi empresa en Cúcuta.',
    areaServed: cityAreas(
      ['Cúcuta', 'Villa del Rosario', 'Los Patios', 'El Zulia'],
      'Norte de Santander',
    ),
  },

  'consultoria-ia-bucaramanga': {
    ...CONSULTING_SHARED,
    serviceType: 'Consultoría en IA, servidores y equipos',
    audienceType: 'Comercio, salud, calzado y empresas de servicios de Bucaramanga',
    seoTitle:
      'Consultoría en IA y Servidores en Bucaramanga — Presencial | EasyPro Digital',
    seoDescription:
      'Consultoría presencial en Bucaramanga: IA con tus documentos, servidores, equipos y redes de 10 Gb. Desde $400.000. Primera conversación gratis.',
    eyebrow: 'Para empresas de Bucaramanga y su área metropolitana',
    title: 'Consultoría en IA, servidores y equipos en Bucaramanga, en persona',
    intro:
      'Conozco el área metropolitana de Bucaramanga y viajo en los momentos clave del proyecto. Trabajo con comercio, salud, calzado y empresas de servicios que quieren usar IA sin regalar sus datos.',
    problemTitle: 'Lo que frena a las empresas de Bucaramanga que quieren usar IA',
    problems: [
      'Sabes que la IA puede ayudarte con inventarios, pedidos o documentos, pero no hay un plan claro.',
      'Te da desconfianza que la información de pacientes o clientes termine en una herramienta externa.',
      'Comprar una tarjeta gráfica o un servidor sin asesoría puede salir caro y quedar sin uso.',
      'En temporada alta la red y los computadores se vuelven lentos con los archivos del taller o la oficina.',
      'El software de ventas, el de inventario y el de contabilidad no comparten información.',
    ],
    areasTitle: 'Dónde trabajo en Bucaramanga',
    areasIntro:
      'Viajo a Bucaramanga para cerrar la propuesta, tomar requerimientos y probar antes de entregar. El resto lo avanzamos a distancia.',
    areas: [
      {
        region: 'Bucaramanga y su área metropolitana',
        places: ['Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta'],
      },
    ],
    faqTitle: 'Lo que preguntan las empresas de Bucaramanga',
    faq: [
      ...CONSULTING_FAQ_BASE,
      {
        q: '¿Cada cuánto vienes a Bucaramanga?',
        a: 'En los momentos clave de tu proyecto: el cierre, la toma de requerimientos y las pruebas. El resto lo avanzamos a distancia.',
      },
      {
        q: '¿Trabajas con empresas de Floridablanca, Girón y Piedecuesta?',
        a: 'Sí. Esas zonas hacen parte del área metropolitana que atiendo, igual que Bucaramanga.',
      },
    ],
    ctaTitle: '¿Quieres usar IA en tu empresa de Bucaramanga?',
    ctaCopy:
      'Cuéntame qué proceso quieres mejorar y cómo trabajan hoy. Te respondo con un plan claro y la lista de compra.',
    ctaWhatsappText: 'Hola Jesús, quiero una consultoría de IA para mi empresa en Bucaramanga.',
    areaServed: cityAreas(
      ['Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta'],
      'Santander',
    ),
  },

  'software-a-la-medida': {
    serviceType: 'Desarrollo de software a la medida',
    audienceType: 'Empresas y pymes de Colombia',
    seoTitle:
      'Software a la Medida para Empresas en Colombia — Precio Publicado | EasyPro Digital',
    seoDescription: `Software a la medida para empresas en Colombia: deja los Excel y centraliza pedidos, inventario y reportes. Precio de referencia desde ${SOFTWARE_FROM} USD, con código y datos tuyos.`,
    illustration: 'system',
    eyebrow: 'Para empresas que ya no caben en Excel',
    title: 'Software a la medida: deja el Excel y ten todo tu negocio en un solo lugar',
    intro:
      'Si tu operación vive en varios archivos y nadie sabe en qué va cada pedido, un sistema hecho a tu forma de trabajar te devuelve el control. Empiezas con una versión pequeña que ya resuelve lo urgente, y el código queda a tu nombre.',
    problemTitle: 'Señales de que tu operación ya no cabe en Excel',
    problems: [
      'La información está repartida en varios Excel y cuadernos, y cada área tiene su propia versión de la verdad.',
      'El programa genérico no se adapta a tu forma de trabajar y terminaste trabajando como el programa quiere.',
      'Pagas licencias mensuales por funciones que nadie usa, pero te faltan las que sí necesitas.',
      'Copiar datos de un lado a otro a mano produce errores y te quita horas cada semana.',
      'Nadie sabe en qué va cada pedido: para responder toca preguntar por WhatsApp o abrir tres archivos.',
    ],
    includesTitle: 'Qué incluye tu software a la medida',
    includes: [
      'Un sistema hecho a cómo trabajas: primero entendemos tu proceso y después lo construimos, no al revés.',
      'Usuarios y permisos: cada persona ve y hace solo lo que le corresponde.',
      'Reportes que salen del mismo sistema, sin volver a armar el Excel.',
      'Acceso desde el celular y el computador, con la misma información.',
      'El código y los datos son tuyos, en tu repositorio y tu servidor.',
      'Empieza con una versión pequeña que ya resuelve lo urgente y crece por fases.',
    ],
    demoTitle: 'Mira un sistema real funcionando',
    demoCopy:
      'Turnero es mi sistema de turnos virtuales: la empresa configura sus sucursales y servicios, y el cliente sigue su turno desde el celular. Ábrelo y pruébalo. También hice la integración con MIPRES del Ministerio de Salud para el reporte de prescripciones y construí una tienda Bagisto con punto de venta que comparte el inventario entre el local y la tienda en línea.',
    demoUrl: 'https://turnero.easyprodigital.com/',
    demoCta: 'Abrir Turnero',
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de encargar un software',
    faq: [
      {
        q: '¿Cuánto cuesta un software a la medida?',
        a: `Depende del alcance, pero el precio se cierra por escrito antes de empezar. La referencia publicada más baja para un sistema es ${SOFTWARE_FROM} USD (sistema de reservas); tu primera versión se cotiza según lo que necesites.`,
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Una primera versión que resuelve lo urgente suele tomar semanas, no meses. El plazo queda en la propuesta; prefiero entregar por fases antes que prometer todo de una vez.',
      },
      {
        q: '¿Puedo empezar con algo pequeño?',
        a: 'Sí, es lo que recomiendo: una versión que ya resuelve lo urgente, usuarios reales y luego se amplía. Así no pagas por funciones que todavía no necesitas.',
      },
      {
        q: '¿El código y los datos son míos?',
        a: 'Sí. El código queda en tu repositorio y los datos en tu servidor o tu nube. Si algún día quieres cambiar de proveedor, te llevas todo.',
      },
      {
        q: '¿Se integra con los programas que ya uso?',
        a: 'Sí, si tienen una forma de conectarse o si los datos se pueden importar. Revisamos tus programas actuales antes de proponer y te digo con honestidad qué se puede y qué no.',
      },
      {
        q: '¿Sirve para mi sector?',
        a: 'He entregado software para salud, minería, hotelería y comercio. Lo importante no es el sector sino entender tu proceso; si tu caso no es lo mío, te lo digo desde el principio.',
      },
      {
        q: '¿Qué pasa si el local se queda sin internet?',
        a: 'El sistema funciona por internet, así que necesitas conexión. Si el local se queda sin red, definimos qué pasa con las ventas o los turnos en ese momento antes de construir.',
      },
      {
        q: '¿Qué pasa después de la entrega?',
        a: 'Te capacito, dejo las indicaciones por escrito y puedes seguir con un plan de soporte mensual. No desaparezco después de entregar.',
      },
    ],
    ctaTitle: '¿Quieres dejar el Excel atrás?',
    ctaCopy:
      'Cuéntame cómo trabajas hoy y qué te está costando más. Te digo qué haría en la primera versión y te envío un precio cerrado.',
    ctaButton: 'Empezar mi sistema',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero un software a la medida para mi negocio. Hoy trabajamos con Excel y ___.',
    processTitle: 'Cómo construimos tu sistema',
    process: [
      {
        step: '01',
        title: 'Hablamos del proceso',
        text: 'Me cuentas cómo trabajas hoy, quién usa la información y qué te está costando más.',
      },
      {
        step: '02',
        title: 'Lo dibujamos',
        text: 'Armamos el flujo de un pedido o de una tarea, de principio a fin, y decidimos qué entra en la primera versión.',
      },
      {
        step: '03',
        title: 'Construyo una versión pequeña',
        text: 'Lo urgente primero: lo que ya te quita tiempo o te hace perder pedidos. La ves funcionando y la pruebas.',
      },
      {
        step: '04',
        title: 'La probamos con tu equipo',
        text: 'Usuarios reales hacen tareas reales. Ajustamos antes de ampliar.',
      },
      {
        step: '05',
        title: 'Entrega y siguiente fase',
        text: 'Te capacito, dejo las indicaciones por escrito y decidimos qué agregar después.',
      },
    ],
    pricingNote: `Un software a la medida se cotiza por escrito según el alcance. La referencia publicada más baja para un sistema es ${SOFTWARE_FROM} USD (sistema de reservas); la primera versión de tu software se define contigo.`,
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo construyo: Java (Spring Boot) o PHP (Laravel/Symfony) en el servidor, React/TypeScript en la pantalla, MySQL y Docker. Si el proyecto lo necesita, IA con OpenAI, Claude o Gemini.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'soporte-y-mantenimiento': {
    serviceType: 'Soporte y mantenimiento de páginas web y software',
    audienceType: 'Negocios y empresas de Colombia',
    seoTitle:
      'Soporte y Mantenimiento de Páginas Web y Software en Colombia | EasyPro Digital',
    seoDescription: `Soporte y mantenimiento de webs y software en Colombia: copias, actualizaciones, respuesta por WhatsApp en minutos y planes desde ${MAINTENANCE_FROM} USD/mes.`,
    illustration: 'infra',
    support: 'normal',
    eyebrow: 'Para que tu web no se quede sola',
    title: 'Soporte y mantenimiento: tu web y tu sistema funcionando, y alguien que responde',
    intro:
      'Una web caída o un sistema con errores te cuesta clientes. Yo me encargo de las copias, las actualizaciones y los arreglos, y te respondo por WhatsApp. Si la web o el sistema no lo construí yo, primero lo reviso.',
    problemTitle: 'Cuando nadie se hace cargo de tu web',
    problems: [
      'La web se cae y nadie contesta; pasan las horas y sigues sin saber qué pasó.',
      'Los plugins están desactualizados y eso abre la puerta a un hackeo.',
      'No hay copias de seguridad, así que un error puede borrar meses de trabajo.',
      'Un cambio pequeño tarda semanas porque el proveedor no responde.',
      'El que hizo la web ya no está y nadie tiene las claves.',
    ],
    includesTitle: 'Qué incluye el soporte',
    includes: [
      'Copias de seguridad automáticas y una forma clara de restaurar la última versión buena.',
      'Actualizaciones de seguridad de plugins, librerías y servidor.',
      'Respuesta por WhatsApp en minutos y solución en menos de 24 horas para lo que se puede arreglar a distancia.',
      'Horas de mejoras cada mes para textos, secciones y ajustes.',
      'También reviso webs y sistemas que no hice yo: primero una revisión y luego te digo qué necesita.',
    ],
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan sobre el mantenimiento',
    faq: [
      {
        q: '¿Cuánto cuesta el mantenimiento?',
        a: `El plan ${MAINTENANCE_BASIC.name} empieza en ${MAINTENANCE_BASIC.price} USD/mes e incluye ${MAINTENANCE_BASIC.features[0]} de trabajo y copias automáticas. El ${MAINTENANCE_PRO.name} cuesta ${MAINTENANCE_PRO.price} USD/mes con ${MAINTENANCE_PRO.features[0]} y SEO más reportes; el ${MAINTENANCE_ENTERPRISE.name}, ${MAINTENANCE_ENTERPRISE.price} USD/mes con ${MAINTENANCE_ENTERPRISE.features[0]}, prioridad y desarrollo.`,
      },
      {
        q: '¿En cuánto tiempo responden?',
        a: 'Te respondo por WhatsApp en minutos. Lo que se puede arreglar a distancia queda resuelto en menos de 24 horas; si hace falta una visita, coordinamos el día.',
      },
      {
        q: '¿Trabajas con webs que no hiciste tú?',
        a: 'Sí. Primero hago una revisión para ver cómo está, qué riesgo tiene y qué falta. Después te propongo el plan o el arreglo, sin compromiso.',
      },
      {
        q: '¿Qué pasa si mi web se cae?',
        a: 'Me escribes con una captura o el enlace. Reviso la causa, restauro la última copia buena si hace falta y te cuento qué pasó y cómo evitar que se repita.',
      },
      {
        q: '¿Las copias de seguridad son automáticas?',
        a: 'Sí, quedan programadas. También probamos que se puedan restaurar: una copia que nunca se probó no sirve.',
      },
      {
        q: '¿Incluye cambios de contenido?',
        a: 'Sí, cada plan tiene horas mensuales para textos, fotos, secciones y ajustes. Si es un proyecto nuevo, se cotiza aparte por escrito.',
      },
      {
        q: '¿Puedo cancelar cuando quiera?',
        a: 'Sí, es mensual. Al cancelar te dejo las claves, las copias y todo a tu nombre para que puedas seguir con otro proveedor.',
      },
      {
        q: '¿También cuidas un software a la medida?',
        a: 'Sí. Reviso el servidor, las actualizaciones y los errores, y hago los ajustes que vayan saliendo. Si el sistema lo construí yo, con más razón.',
      },
    ],
    ctaTitle: '¿Quieres que alguien responda por tu web?',
    ctaCopy:
      'Cuéntame qué está fallando o qué cambio necesitas. Te respondo con lo que veo y, si no la construí yo, te digo primero qué hay que revisar.',
    ctaButton: 'Pedir una revisión',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, necesito soporte para mi página web o mi sistema. Lo que pasa es ___.',
    processTitle: 'Cómo funciona el soporte',
    process: [
      {
        step: '01',
        title: 'Me escribes',
        text: 'Cuéntame qué pasa, con una captura o el enlace. Te respondo por WhatsApp en minutos.',
      },
      {
        step: '02',
        title: 'Reviso',
        text: 'Miro la web, el servidor y las copias. Si no la construí yo, esta revisión inicial es la base de la propuesta.',
      },
      {
        step: '03',
        title: 'Te propongo',
        text: 'Te digo qué necesita: una actualización, una restauración, un cambio o un plan mensual.',
      },
      {
        step: '04',
        title: 'Lo dejo funcionando',
        text: 'Arreglo lo urgente en menos de 24 horas si se puede hacer a distancia; si necesita visita, la coordinamos.',
      },
      {
        step: '05',
        title: 'Seguimos',
        text: 'Cada mes tienes horas para mejoras y un resumen claro de lo que se hizo.',
      },
    ],
    pricingNote: `El mantenimiento empieza en ${MAINTENANCE_FROM} USD/mes. Abajo están los planes con las horas y lo que incluye cada uno; si tu web o tu sistema necesita otra cosa, se cotiza por escrito.`,
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo construyo: Docker y copias de seguridad en el servidor, actualizaciones de PHP/WordPress o React según lo que ya tengas, y revisión de logs y rendimiento.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'tiendas-online': {
    serviceType: 'Diseño y desarrollo de tiendas online',
    audienceType: 'Comercios y marcas que quieren vender en línea en Colombia',
    seoTitle:
      'Diseño de Tiendas Online en Colombia con Pagos PSE y Wompi | EasyPro Digital',
    seoDescription: `Tiendas online en Colombia con pagos PSE, Wompi, ePayco y PayU, envíos, inventario y punto de venta. Precio desde ${STORE_BASIC.priceFrom} USD.`,
    illustration: 'store',
    storeCompare: true,
    eyebrow: 'Para vender sin depender del horario del local',
    title: 'Tiendas online: muestra tus productos a más gente y vende aunque estés cerrado',
    intro:
      'Tu catálogo puede estar abierto cuando el local está cerrado. Una tienda en línea con pagos colombianos y el mismo inventario del punto de venta te deja vender a cualquier hora y atender mejor.',
    problemTitle: 'Lo que frena tus ventas hoy',
    problems: [
      'Mandas fotos y precios uno por uno por WhatsApp y se te va el día respondiendo lo mismo.',
      'Pierdes ventas de noche y los fines de semana porque no hay dónde comprar.',
      'El inventario está desordenado entre el local y las redes, y terminas vendiendo lo que no tienes.',
      'Las plataformas te cobran una comisión mensual fija, aunque vendas poco.',
    ],
    includesTitle: 'Qué incluye tu tienda en línea',
    includes: [
      'Catálogo con fotos, precios, variantes y stock.',
      'Pagos con pasarelas colombianas (PSE, Wompi, ePayco, PayU) y envíos.',
      'Panel para subir productos, cambiar precios y ver pedidos sin depender de nadie.',
      'Punto de venta para el local con el mismo inventario de la tienda (Bagisto).',
      'Diseño a tu marca, rápido y claro en el celular.',
      'Capacitación para que tu equipo administre la tienda.',
    ],
    demoTitle: 'Mira una tienda Bagisto con punto de venta',
    demoCopy:
      'Esta es mi tienda de demostración sobre Bagisto: catálogo, pagos y pedidos, más un punto de venta que usa el mismo inventario. Ábrela y mira cómo se administra.',
    demoUrl: 'https://store.easyprodigital.com/',
    demoCta: 'Abrir la tienda demo',
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de abrir una tienda',
    faq: [
      {
        q: '¿Cuánto cuesta una tienda online?',
        a: `La tienda básica empieza en ${formatUsd(STORE_BASIC.priceFrom)} USD, con catálogo, tema a tu marca, una pasarela y capacitación. La completa cuesta ${formatUsd(STORE_FULL.priceFrom)} USD y la migración desde otra plataforma ${formatUsd(STORE_MIGRATION.priceFrom)} USD. El precio final se cierra por escrito según tu catálogo y tus pagos.`,
      },
      {
        q: '¿Puedo cobrar con PSE, Wompi, ePayco o PayU?',
        a: 'Sí. Se integra la pasarela que tengas o te ayudo a elegir. Las condiciones y comisiones son de tu cuenta con la pasarela, no las invento ni las escondo.',
      },
      {
        q: '¿La tienda y el local comparten inventario?',
        a: 'Sí, con el punto de venta de Bagisto: una venta en el local descuenta el mismo stock que ve la tienda en línea.',
      },
      {
        q: '¿Cuánto tarda?',
        a: `La básica suele estar en ${STORE_BASIC.delivery} desde que tengo los productos y las fotos; la completa, en ${STORE_FULL.delivery}. El plazo queda por escrito antes de empezar.`,
      },
      {
        q: '¿Puedo subir productos yo?',
        a: 'Sí. Te dejo el panel configurado y te capacito para que subas productos, cambies precios y veas pedidos sin depender de mí.',
      },
      {
        q: '¿Qué pasa con los envíos?',
        a: 'Se configuran las zonas, los costos y las transportadoras que uses. Si vendes fuera de Colombia, se revisa caso por caso.',
      },
      {
        q: '¿Necesito pagar mensualidad a la plataforma?',
        a: 'Bagisto es código abierto y no cobra mensualidad de plataforma. Pagas el desarrollo y el hosting; la pasarela cobra lo suyo por transacción.',
      },
      {
        q: '¿Puedo migrar mi tienda actual?',
        a: 'Sí, si estás en Shopify, WooCommerce o Wix. Se migran productos, clientes y pedidos, y se rediseña el tema a tu marca.',
      },
    ],
    ctaTitle: '¿Quieres vender cuando el local está cerrado?',
    ctaCopy:
      'Cuéntame qué vendes, cuántos productos tienes y cómo cobras hoy. Te digo qué tienda te conviene y te envío un precio cerrado.',
    ctaButton: 'Empezar mi tienda',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero una tienda online para mi negocio. Vendo ___ y hoy cobro por ___.',
    processTitle: 'Cómo montamos tu tienda',
    process: [
      {
        step: '01',
        title: 'Revisamos tu catálogo',
        text: 'Vemos cuántos productos tienes, cómo los tienes hoy y qué pasa con el inventario del local.',
      },
      {
        step: '02',
        title: 'Elegimos pagos y envíos',
        text: 'Definimos qué pasarela usas y cómo calculas los envíos.',
      },
      {
        step: '03',
        title: 'Montamos la tienda',
        text: 'Diseño a tu marca, productos cargados y punto de venta conectado al mismo inventario.',
      },
      {
        step: '04',
        title: 'Probamos una compra completa',
        text: 'Del producto al pago y a la entrega, con tus medios reales.',
      },
      {
        step: '05',
        title: 'Te capacito',
        text: 'Tu equipo aprende a subir productos, cambiar precios y gestionar pedidos.',
      },
    ],
    pricingNote: `Las tiendas online empiezan en ${formatUsd(STORE_BASIC.priceFrom)} USD. La tienda completa cuesta ${formatUsd(STORE_FULL.priceFrom)} USD y la migración desde otra plataforma ${formatUsd(STORE_MIGRATION.priceFrom)} USD; el precio final se cierra por escrito según tu catálogo y tus pagos.`,
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo construyo: Bagisto sobre Laravel y MySQL, tema en Tailwind, pagos con Wompi, ePayco, PSE o PayU, y Docker para el despliegue.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'integracion-de-sistemas': {
    serviceType: 'Integración de sistemas y APIs',
    audienceType: 'Empresas y pymes de Colombia',
    seoTitle:
      'Integración de Sistemas y APIs para Empresas en Colombia | EasyPro Digital',
    seoDescription:
      'Integración de sistemas y APIs para empresas en Colombia: conecta tu tienda, facturación, CRM, WhatsApp y pagos, y deja de pasar datos a mano.',
    illustration: 'system',
    eyebrow: 'Para dejar de pasar datos a mano',
    title: 'Que tus sistemas se hablen entre sí y dejes de pasar datos a mano',
    intro:
      'Cuando un dato toca escribirlo dos veces, alguien lo va a escribir mal. Conecto tus herramientas para que la información pase sola de un sistema a otro, con menos errores y sin depender de una persona.',
    problemTitle: 'Señales de que tus sistemas no se hablan',
    problems: [
      'Copias datos de un programa a otro y lo haces varias veces al día.',
      'Digitas a mano y aparecen errores que después toca buscar y corregir.',
      'Los pedidos llegan por WhatsApp y hay que pasarlos al sistema uno por uno.',
      'La facturación no se conecta con ventas, así que la misma información se repite.',
      'Los reportes se arman a mano en Excel y cada área tiene su propia versión.',
    ],
    includesTitle: 'Qué incluye tu integración',
    includes: [
      'Conecto tu tienda, tu sistema de facturación, tu CRM, WhatsApp y tus pasarelas de pago (los medios con los que cobras en línea: Wompi, ePayco, PSE).',
      'Integraciones con entidades y servicios externos. Por ejemplo, la integración con MIPRES del Ministerio de Salud para el reporte de prescripciones y el control de dispensación.',
      'Intercambio de archivos XML o JSON: cada sistema entrega y recibe los datos en el formato que ya usa.',
      'Automatizaciones que mueven datos solas, con n8n, para que nadie tenga que copiar y pegar.',
      'Avisos cuando algo falla: si un dato no llega o una conexión se cae, te enteras a tiempo.',
      'Pruebas con datos reales y documentación de qué se conectó y cómo se mantiene.',
    ],
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de integrar',
    faq: [
      {
        q: '¿Qué sistemas se pueden conectar?',
        a: 'Casi cualquier sistema que tenga una forma de intercambiar datos: una API (una puerta para que dos programas se pidan datos), una base de datos o archivos XML o JSON. Eso incluye tiendas, facturación, CRM, WhatsApp, pasarelas de pago y servicios externos. Si un sistema no permite conectarse, te lo digo antes de empezar.',
      },
      {
        q: '¿Necesito cambiar mis programas actuales?',
        a: 'No. La idea es conectar lo que ya usas, no reemplazarlo. Si un programa no tiene forma de conectarse o ya está obsoleto, te propongo la salida más simple y te explico por qué.',
      },
      {
        q: '¿Qué pasa si un sistema se cae?',
        a: 'La integración se diseña para que los demás sistemas sigan funcionando. Si uno se cae, guardo lo pendiente y lo reintento cuando vuelva. También configuro avisos para que te enteres y no lo descubras por un cliente.',
      },
      {
        q: '¿Mis datos están seguros?',
        a: 'Se usan credenciales con los permisos mínimos, conexiones cifradas y solo los datos que hacen falta. La información sigue en tus sistemas; yo no me quedo con una copia. Las claves quedan en tus cuentas.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: `Depende de cuántos sistemas haya que conectar y de lo que haga falta. El precio se cierra por escrito antes de empezar, con una propuesta a precio fijo. Las automatizaciones con n8n tienen referencia publicada desde ${N8N_FROM} USD por flujo.`,
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Depende del número de sistemas y de la facilidad para conectarlos. La propuesta incluye el plazo y se entrega por partes, para que veas resultados antes de terminar.',
      },
      {
        q: '¿Pueden conectar con la DIAN o facturación electrónica?',
        a: 'Sí. Se integra con el proveedor de facturación electrónica que uses. La conexión con la DIAN la hace ese proveedor; yo conecto tus ventas, tus clientes y tus pagos con él para que no vuelvas a digitar la misma información.',
      },
      {
        q: '¿Qué soporte tengo después?',
        a: 'Te respondo por WhatsApp en minutos y lo que se puede arreglar a distancia queda resuelto en menos de 24 horas. Después de la entrega puedes seguir con el plan de soporte y mantenimiento, con avisos y revisiones.',
      },
    ],
    ctaTitle: '¿Quieres que tus sistemas trabajen juntos?',
    ctaCopy:
      'Cuéntame qué programas usas y en qué paso se te va más tiempo. Te digo qué se puede conectar y te envío una propuesta a precio fijo.',
    ctaButton: 'Revisar mi integración',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero integrar mis sistemas. Hoy uso ___ y paso datos a mano entre ___.',
    processTitle: 'Cómo hacemos la integración',
    process: [
      {
        step: '01',
        title: 'Revisamos qué usas',
        text: 'Hacemos la lista de programas, quién los usa y por dónde se pasan los datos hoy.',
      },
      {
        step: '02',
        title: 'Definimos qué se mueve',
        text: 'Decidimos qué dato va de un sistema a otro, cuándo y cuál manda.',
      },
      {
        step: '03',
        title: 'Conectamos lo urgente',
        text: 'Empiezo por el paso que más tiempo te quita y lo pruebo con datos reales.',
      },
      {
        step: '04',
        title: 'Probamos los errores',
        text: 'Reviso qué pasa si un sistema no responde o si un dato llega incompleto.',
      },
      {
        step: '05',
        title: 'Entrega y avisos',
        text: 'Queda documentado y con alertas para que no dependas de revisar todo a mano.',
      },
    ],
    pricingNote: `Cada integración se cotiza por escrito según el alcance, con una propuesta a precio fijo antes de empezar. Las automatizaciones con n8n tienen referencia publicada desde ${N8N_FROM} USD por flujo; el valor final depende de cuántos sistemas haya que conectar.`,
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo construyo: APIs REST (la forma en que dos programas se piden datos), webhooks (avisos automáticos entre sistemas), n8n, Java (Spring Boot) o PHP (Laravel/Symfony), MySQL y Docker. Si un sistema no tiene API, reviso si se puede conectar por base de datos o por archivos XML o JSON.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'agentes-de-ia-para-empresas': {
    serviceType: 'Agentes de IA para empresas',
    audienceType: 'Empresas y pymes de Colombia',
    seoTitle:
      'Agentes de IA para Empresas en Colombia: Atienden, Buscan y Responden | EasyPro Digital',
    seoDescription:
      'Agentes de IA para empresas en Colombia: responden con tus documentos, atienden por WhatsApp o tu web y hacen tareas como agendar o cotizar.',
    illustration: 'ai',
    eyebrow: 'Para que tu equipo deje de repetirse',
    title: 'Un agente de IA que atiende, busca y responde por tu equipo',
    intro:
      'Un agente de IA no es solo un chat que responde. Es un asistente que busca en tus documentos, consulta tus sistemas y hace tareas como agendar, cotizar o registrar un pedido. Tú decides hasta dónde llega y cuándo pasa la conversación a una persona.',
    problemTitle: 'Lo que se repite todos los días',
    problems: [
      'El equipo responde lo mismo todo el día: horarios, precios, servicios y cómo comprar.',
      'La información está regada en documentos, correos y carpetas, y cada persona responde distinto.',
      'Los clientes escriben fuera de horario y se pierden porque nadie alcanza a contestar.',
      'Da miedo que la IA invente una respuesta y deje mal al negocio.',
      'Da miedo entregar los datos de la empresa a una herramienta que no controlas.',
    ],
    includesTitle: 'Qué incluye tu agente de IA',
    includes: [
      'Un agente que responde con los documentos de tu empresa. Eso es RAG: primero busca en tus archivos y después contesta con lo que encontró, no de memoria.',
      'Conectado a WhatsApp, a tu web o a tus sistemas, para atender donde ya están tus clientes.',
      'Acciones: agendar una cita, armar una cotización, registrar un pedido y pasar la conversación a una persona.',
      'Límites claros para que no invente: responde solo con lo que está en tus documentos y, si no lo sabe, pasa a un humano.',
      'Opción de IA en tu propio servidor: los documentos y las conversaciones no salen de tu red.',
      'Medición de qué preguntan los clientes: las preguntas repetidas te dicen qué falta en tu web o en tus procesos.',
    ],
    demoTitle: 'Mira un agente de IA funcionando',
    demoCopy:
      'Uchuva es el asistente de WhatsApp de EasyPro: responde con la información del negocio (horarios, servicios, precios y preguntas frecuentes) y pasa la conversación a una persona cuando no sabe algo. Ábrelo y pruébalo.',
    demoUrl: 'https://uchuva.easyprodigital.com/',
    demoCta: 'Abrir el asistente',
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de usar IA',
    faq: [
      {
        q: '¿Qué diferencia hay entre un chatbot y un agente de IA?',
        a: 'Un chatbot sigue un menú de opciones. Un agente entiende la pregunta, busca en tus documentos y tus sistemas, y hace tareas como agendar o registrar un pedido. Si no sabe algo, pasa la conversación a una persona.',
      },
      {
        q: '¿La IA se inventa cosas?',
        a: 'Puede pasar si se le deja responder de memoria. Por eso la limito a tus documentos: si la respuesta no está ahí, no la responde y pasa a un humano. También revisamos juntos las preguntas difíciles antes de publicarlo.',
      },
      {
        q: '¿Dónde quedan mis datos?',
        a: 'En tus cuentas y tus servidores. Si eliges IA en tu propio servidor, los documentos y las conversaciones no salen de tu red. Con modelos en la nube, revisamos las condiciones del proveedor antes de contratar.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'La consultoría empieza en $400.000 COP e incluye la toma de requerimientos (presencial en Medellín o por videollamada) y un informe con el plan. La implementación se cotiza según el alcance, con propuesta a precio fijo por escrito antes de empezar.',
      },
      {
        q: '¿Necesito comprar servidores?',
        a: 'No siempre. Se puede empezar con modelos en la nube y pasar a un servidor propio cuando el uso o la privacidad lo justifiquen. En la consultoría revisamos qué necesitas de verdad y qué no.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Depende de cuántos documentos haya que ordenar y de cuántos sistemas haya que conectar. La primera versión se entrega por fases y el plazo queda por escrito en la propuesta.',
      },
      {
        q: '¿Lo puedo probar antes?',
        a: 'Sí. Uchuva está en línea para que lo pruebes, y también podemos hacer una prueba pequeña con tus propios documentos antes de decidir.',
      },
      {
        q: '¿Qué soporte hay?',
        a: 'Te respondo por WhatsApp en minutos y lo que se puede arreglar a distancia queda resuelto en menos de 24 horas. Puedes seguir con un plan de soporte para ajustar respuestas y revisar cómo se está usando.',
      },
    ],
    ctaTitle: '¿Quieres que la IA atienda lo repetido?',
    ctaCopy:
      'Cuéntame qué preguntas repite tu equipo y qué información tienes. Te propongo un agente pequeño, con límites claros, y te envío el precio por escrito.',
    ctaButton: 'Probar un agente',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero un agente de IA para mi empresa. Responde sobre ___ y atiende por ___.',
    processTitle: 'Cómo montamos tu agente',
    process: [
      {
        step: '01',
        title: 'Revisamos las preguntas',
        text: 'Leo las conversaciones y las dudas que más repite tu equipo.',
      },
      {
        step: '02',
        title: 'Ordenamos la información',
        text: 'Dejamos claros los documentos que el agente puede usar y los que no.',
      },
      {
        step: '03',
        title: 'Construimos el agente',
        text: 'Conecto los documentos, el canal y las acciones que necesitas.',
      },
      {
        step: '04',
        title: 'Probamos con casos reales',
        text: 'Hacemos preguntas difíciles y revisamos cuándo debe pasar a una persona.',
      },
      {
        step: '05',
        title: 'Medimos y ajustamos',
        text: 'Te muestro qué preguntan y ajustamos las respuestas con lo que falta.',
      },
    ],
    pricingNote:
      'La consultoría empieza en $400.000 COP e incluye la toma de requerimientos (presencial en Medellín o por videollamada) y un informe con el plan. La implementación de un agente se cotiza por escrito según el alcance, con propuesta a precio fijo antes de empezar.',
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo construyo: APIs de OpenAI, Claude o Gemini; modelos abiertos como DeepSeek o Qwen en tu servidor; RAG con una base de datos que busca en tus documentos; WhatsApp Business API; n8n y Python.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'crm-whatsapp': {
    serviceType: 'CRM con WhatsApp para pymes',
    audienceType: 'Pymes y equipos de venta en Colombia',
    seoTitle:
      'CRM con WhatsApp para Pymes: Ningún Cliente sin Seguimiento | EasyPro Digital',
    seoDescription:
      'CRM con WhatsApp para pymes: todas las conversaciones en una bandeja, etapas, recordatorios y seguimiento automático. Ningún cliente se queda sin respuesta.',
    illustration: 'funnel',
    eyebrow: 'Para que ninguna conversación se pierda',
    title: 'Todos tus clientes de WhatsApp en un solo lugar, con seguimiento automático',
    intro:
      'Si atiendes por WhatsApp con varios celulares, tarde o temprano una conversación se pierde. Un CRM (la ficha de cada cliente con su historial) con WhatsApp junta todo en una bandeja, ordena a cada cliente por etapa y te recuerda a quién hay que escribirle. Sin depender de la memoria de cada asesor.',
    problemTitle: 'Cuando el WhatsApp del negocio se vuelve un desorden',
    problems: [
      'Las conversaciones se pierden entre varios celulares y nadie sabe quién atendió a quién.',
      'No saber quién está pendiente de respuesta y quién ya fue atendido.',
      'Las cotizaciones quedan enviadas y nadie las sigue hasta cerrar la venta.',
      'Los clientes compran una vez y no vuelven porque nadie les escribió después.',
      'No saber de dónde vienen las ventas ni qué conversaciones terminan en pedido.',
    ],
    includesTitle: 'Qué incluye tu CRM con WhatsApp',
    includes: [
      'Una sola bandeja con todas las conversaciones, sin importar el celular o el asesor.',
      'Etiquetas y etapas: nuevo, cotizado, ganado y las que necesite tu negocio.',
      'Un asistente que responde lo básico al instante y pasa la conversación a una persona cuando hace falta.',
      'Recordatorios y mensajes de seguimiento, respetando las reglas de WhatsApp Business: para escribir fuera de la ventana de 24 horas se usan plantillas aprobadas.',
      'Reportes simples: cuántas conversaciones hay, cuántas cotizaciones van y cuántas ventas se cerraron.',
      'Conexión con tu web y tu tienda para que los mensajes y los pedidos lleguen al mismo lugar.',
    ],
    demoTitle: 'Mira el asistente de WhatsApp funcionando',
    demoCopy:
      'Uchuva es el asistente de WhatsApp de EasyPro: contesta con la información del negocio, resuelve las preguntas repetidas y pasa a una persona cuando no sabe algo. Es la misma pieza que puede atender el primer contacto de tu CRM.',
    demoUrl: 'https://uchuva.easyprodigital.com/',
    demoCta: 'Abrir el asistente',
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de ordenar WhatsApp',
    faq: [
      {
        q: '¿Funciona con mi número actual?',
        a: 'Sí. El número se mantiene y cambia la forma de conectarlo. Revisamos tu caso antes de mover nada para no perder conversaciones ni clientes.',
      },
      {
        q: '¿Necesito WhatsApp Business API?',
        a: 'Para varios asesores en el mismo número y para automatizar, sí. Es la versión de WhatsApp para empresas. Te explico el trámite y te ayudo a hacerlo.',
      },
      {
        q: '¿Varios asesores pueden usar el mismo número?',
        a: 'Sí. Todos ven la misma bandeja y cada conversación queda asignada a una persona, con su etapa y su historial. Así no se responde dos veces ni se queda nadie sin respuesta.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Depende del número de asesores, de las conexiones y de las automatizaciones. La propuesta se entrega por escrito con precio fijo antes de empezar. Los mensajes de Meta se cobran aparte.',
      },
      {
        q: '¿Meta cobra por los mensajes?',
        a: 'Meta cobra algunas conversaciones según su tipo y el país. No es un costo mío y no lo escondo: te explico el costo antes de empezar y lo revisamos con tus volúmenes reales.',
      },
      {
        q: '¿Mis datos son míos?',
        a: 'Sí. Las conversaciones, los contactos y las etiquetas quedan en tu cuenta y en tu base de datos. Si algún día quieres cambiar de proveedor, te llevas todo.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Depende de cuántos asesores haya y de las conexiones con tu web o tu tienda. Se entrega por fases y el plazo queda por escrito en la propuesta.',
      },
      {
        q: '¿Qué soporte hay?',
        a: 'Te respondo por WhatsApp en minutos y lo que se puede arreglar a distancia queda resuelto en menos de 24 horas. Después puedes seguir con un plan de soporte para ajustes y reportes.',
      },
    ],
    ctaTitle: '¿Quieres que ningún cliente quede sin respuesta?',
    ctaCopy:
      'Cuéntame cuántos asesores atienden y cómo llevan el seguimiento hoy. Te digo qué cambiaría en tu caso y te envío la propuesta por escrito.',
    ctaButton: 'Ordenar mi WhatsApp',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero un CRM con WhatsApp. Hoy atendemos con ___ y se nos pierden ___.',
    processTitle: 'Cómo montamos tu CRM',
    process: [
      {
        step: '01',
        title: 'Revisamos cómo atiendes',
        text: 'Vemos cuántas personas responden, desde qué celulares y qué se está perdiendo.',
      },
      {
        step: '02',
        title: 'Definimos etapas',
        text: 'Acordamos qué significa nuevo, cotizado y ganado para tu negocio.',
      },
      {
        step: '03',
        title: 'Conectamos WhatsApp',
        text: 'Conectamos el número a WhatsApp Business API, preparamos las plantillas y el asistente.',
      },
      {
        step: '04',
        title: 'Probamos con tu equipo',
        text: 'Los asesores atienden conversaciones reales y ajustamos roles y avisos.',
      },
      {
        step: '05',
        title: 'Entrega y seguimiento',
        text: 'Te capacito, dejamos los reportes y revisamos qué mejorar cada mes.',
      },
    ],
    pricingNote:
      'El CRM se cotiza por escrito según el alcance: número de asesores, conexiones y automatizaciones. Antes de empezar tienes una propuesta a precio fijo. Los mensajes de Meta se cobran aparte, según su tarifa y el país.',
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo construyo: WhatsApp Business API, n8n para las automatizaciones, MySQL, panel en React y conexión con tu web o tu tienda.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'hosting-y-servidores': {
    serviceType: 'Hosting y servidores administrados',
    audienceType: 'Empresas y pymes de Colombia',
    seoTitle:
      'Hosting y Servidores para Empresas en Colombia, con Soporte Directo | EasyPro Digital',
    seoDescription: `Hosting y servidores para empresas en Colombia: certificado automático, copias de seguridad, publicación desde GitHub y migración. Desde ${HOSTING.monthlyFrom} USD/mes.`,
    illustration: 'infra',
    support: 'normal',
    eyebrow: 'Para que tu web no dependa de la suerte',
    title: 'Tu web y tus sistemas siempre en línea, con alguien que responde cuando algo falla',
    intro:
      'Un hosting barato sale caro cuando la página se pone lenta, se cae un viernes o nadie contesta el correo de soporte. Yo monto y administro el servidor donde viven tu web y tus sistemas, con copias de seguridad y con alguien del otro lado que responde cuando algo no funciona.',
    problemTitle: 'Señales de que tu hosting te está costando clientes',
    problems: [
      'La web se cae y nadie responde; pasan las horas y sigues sin saber qué pasó.',
      'El hosting barato se pone lento justo cuando llegan visitas, y el cliente se va antes de que cargue.',
      'No hay copias de seguridad, así que un error o un borrado puede llevarse meses de trabajo.',
      'El proveedor no ayuda con nada técnico: te manda a leer un foro y ahí termina el soporte.',
      'No sabes dónde están tus archivos, quién tiene las claves ni quién puede entrar al servidor.',
    ],
    includesTitle: 'Qué incluye tu hosting y tu servidor',
    includes: [
      'Hosting administrado con certificado de seguridad automático para que la web abra por HTTPS sin que tengas que renovarlo a mano.',
      'Copias de seguridad programadas y una forma clara de restaurar la última versión buena cuando algo sale mal.',
      'Montaje en tu propio servidor o en la nube, según lo que ya tengas y lo que necesites controlar.',
      'Publicación automática desde GitHub: cada cambio aprobado se sube al servidor sin copiar archivos a mano.',
      'Documentación de cómo operar: dónde está cada cosa, cómo se publica, cómo se restaura una copia y quién tiene acceso.',
      'Migración desde tu hosting actual, con pruebas antes de cambiar el dominio y una franja de poco tráfico para el traslado.',
    ],
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y me reúno en persona en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de cambiar de hosting',
    faq: [
      {
        q: '¿Cuánto cuesta?',
        a: `El hosting administrado va de ${HOSTING.monthlyFrom} a ${HOSTING.monthlyTo} USD/mes según cuántos sitios alojas: Starter para 1 sitio, Business para 3 y Pro para 10, con los backups incluidos. La configuración única en tu servidor cuesta entre ${DEVOPS.priceFrom} y ${DEVOPS.priceTo} USD y toma ${DEVOPS.delivery}. Si tienes tienda, los planes de hosting Starter, Growth y Scale van de ${STORE_HOSTING_PLANS[0].price} a ${STORE_HOSTING_PLANS[2].price} USD/mes. El precio final queda por escrito antes de empezar.`,
      },
      {
        q: '¿Pueden migrar mi web sin que se caiga?',
        a: 'Se planifica para que la web siga en línea: se copia y se prueba en el servidor nuevo, se revisan correos, formularios y pagos, y el cambio de dominio se hace en una franja de poco tráfico. Ningún traslado es mágico, pero el objetivo es que el visitante no note el cambio. Si algo falla, se vuelve a la copia anterior y se corrige antes de reintentar.',
      },
      {
        q: '¿Qué pasa si se cae?',
        a: 'Me escribes por WhatsApp y te respondo en minutos. Reviso qué pasó, restauro la última copia buena si hace falta y lo que se puede arreglar a distancia queda resuelto en menos de 24 horas. Si la falla es del proveedor de infraestructura, te acompaño en el reporte y en el seguimiento.',
      },
      {
        q: '¿Las claves y el dominio quedan a mi nombre?',
        a: 'Sí. El dominio, las cuentas y los accesos quedan a tu nombre, y yo trabajo con permisos sobre ellos. Al terminar te entrego la lista de accesos y las claves, y si algún día quieres cambiar de proveedor te llevas todo.',
      },
      {
        q: '¿Hacen copias de seguridad?',
        a: 'Sí, van incluidas en el hosting y quedan programadas. También probamos que se puedan restaurar: una copia que nunca se probó no sirve. Si tu web o tu sistema necesita una frecuencia distinta, se define en la propuesta.',
      },
      {
        q: '¿Sirve para WordPress?',
        a: 'Sí, si tu WordPress se puede alojar en el servidor. La mayoría de temas y plugins entran, pero algunos dependen de una versión de PHP o de extensiones que hay que revisar. Antes de migrar miro el sitio, el PHP y los plugins, y te digo si entra tal cual o qué hay que ajustar.',
      },
      {
        q: '¿Puedo tener el servidor en mi oficina?',
        a: 'Sí. Si quieres el servidor en tu oficina, reviso el equipo, la red, el respaldo eléctrico y la conexión para ver si aguanta. Ese trabajo entra por la consultoría de IA y servidores, donde definimos si te conviene un equipo propio o la nube.',
        link: { to: '/consultoria-ia/', label: 'Ver consultoría de IA y servidores' },
      },
      {
        q: '¿Tengo que firmar permanencia?',
        a: 'Los planes son mensuales y antes de empezar conversamos el alcance, lo que incluye y el tiempo que necesitas. Así sabes qué estás pagando y por qué. Si tu situación cambia, lo hablamos y ajustamos el plan.',
      },
    ],
    ctaTitle: '¿Quieres dejar de depender de un hosting que no responde?',
    ctaCopy:
      'Cuéntame qué web o sistema tienes, dónde está hoy y qué te está fallando. Te digo si vale la pena migrar y te envío la propuesta por escrito.',
    ctaButton: 'Revisar mi hosting',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero mejorar el hosting de mi web. Hoy está en ___ y me pasa ___.',
    processTitle: 'Cómo montamos tu hosting',
    process: [
      {
        step: '01',
        title: 'Revisamos qué tienes',
        text: 'Vemos la web, los sistemas, el dominio, los correos y el hosting actual. También quién tiene las claves.',
      },
      {
        step: '02',
        title: 'Elegimos dónde va',
        text: 'Decidimos si va en tu servidor, en tu nube o en uno que yo administro, según control, costo y mantenimiento.',
      },
      {
        step: '03',
        title: 'Montamos y probamos',
        text: 'Configuro Dokploy, Traefik y el certificado automático, dejo la publicación desde GitHub y pruebo todo en un entorno aparte.',
      },
      {
        step: '04',
        title: 'Migramos con cuidado',
        text: 'Copio la web, verifico correos, formularios y pagos, y cambio el dominio en una franja de poco tráfico.',
      },
      {
        step: '05',
        title: 'Documentamos y acompañamos',
        text: 'Te entrego el manual de operación y los accesos a tu nombre, y quedo pendiente para lo que salga.',
      },
    ],
    pricingNote: `El hosting administrado va de ${HOSTING.monthlyFrom} a ${HOSTING.monthlyTo} USD/mes, con backups incluidos y planes para 1, 3 o 10 sitios. La configuración inicial cuesta entre ${DEVOPS.priceFrom} y ${DEVOPS.priceTo} USD y toma ${DEVOPS.delivery}. Si es una tienda, el hosting Starter, Growth y Scale va de ${STORE_HOSTING_PLANS[0].price} a ${STORE_HOSTING_PLANS[2].price} USD/mes.`,
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué lo trabajo: Dokploy y Traefik con certificado SSL automático, Docker, publicación desde GitHub, copias de seguridad programadas y monitoreo. Si tu web es WordPress, PHP o React, se aloja según lo que necesite.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },

  'ciberseguridad-para-pymes': {
    serviceType: 'Ciberseguridad para pymes',
    audienceType: 'Pymes de Medellín y de Colombia',
    seoTitle:
      'Ciberseguridad para Pymes en Colombia: Protege tu Web, tus Servidores y tus Datos | EasyPro Digital',
    seoDescription:
      'Reviso accesos, actualizaciones, copias y datos personales de tu web y tu servidor. Ciberseguridad para pymes en Medellín y toda Colombia.',
    illustration: 'infra',
    support: 'normal',
    eyebrow: 'Para pymes de Medellín y de todo Colombia',
    title: 'Protege tu web, tus servidores y los datos de tus clientes antes de que algo pase',
    intro:
      'La mayoría de incidentes en pymes no vienen de ataques sofisticados, sino de cosas básicas: contraseñas repetidas, sistemas sin actualizar, copias de seguridad que nunca se probaron, accesos de empleados que ya se fueron. Eso se puede arreglar con método y sin gastar una fortuna.',
    problemTitle: 'Señales de que tu seguridad está en riesgo',
    problems: [
      'No sabes quién tiene acceso a tu web, tu correo o tu servidor.',
      'La web o los plugins llevan meses sin actualizar.',
      'Nunca has probado restaurar una copia de seguridad.',
      'Los datos de clientes llegan por formularios sin autorización ni protección.',
      'Un empleado abre un correo falso y se llevan las claves.',
    ],
    includesTitle: 'Qué incluye el servicio',
    includes: [
      'Diagnóstico de seguridad de tu web, tu servidor y tus cuentas: accesos, actualizaciones, contraseñas, doble factor y configuración, con un informe en lenguaje claro y prioridades.',
      'Refuerzo de servidores y webs: certificado de seguridad, firewall, cierre de puertos que no se usan y actualizaciones.',
      'Copias de seguridad automáticas y probadas, con un plan de recuperación.',
      'Protección de datos personales en tu web según la Ley 1581 de 2012, en la parte técnica: formularios con autorización, enlace a tu política de tratamiento, datos protegidos en tránsito y accesos mínimos. La política de tratamiento la valida tu abogado.',
      'Desarrollo seguro en el software que te construyo: permisos por rol, contraseñas guardadas de forma segura y validación de lo que entra a los formularios.',
      'Charla práctica para tu equipo sobre correos falsos y contraseñas.',
      'Acompañamiento si ocurre un incidente: restaurar desde copias, cambiar accesos y revisar qué pasó.',
      'Te explico con claridad qué cubre este servicio y qué necesita un especialista certificado, para que no pagues por algo que no te están dando.',
    ],
    areasTitle: 'Dónde trabajo',
    areasIntro:
      'Trabajo desde Medellín y puedo ir a tu empresa en el Valle de Aburrá. Con el resto de Colombia lo hacemos por videollamada y WhatsApp, con los mismos entregables.',
    areas: [
      {
        region: 'Medellín y el Valle de Aburrá',
        places: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
      },
      {
        region: 'Colombia, a distancia',
        places: ['Todo el país, por videollamada y WhatsApp'],
      },
    ],
    faqTitle: 'Lo que preguntan antes de revisar su seguridad',
    faq: [
      {
        q: '¿Mi negocio es muy pequeño para preocuparse por esto?',
        a: 'No. Justo las pymes son las que más sienten un incidente: un correo falso, una web caída o datos de clientes expuestos cuestan ventas y confianza. No necesitas el sistema de una empresa grande; necesitas lo básico bien hecho y revisado con método.',
      },
      {
        q: '¿Qué revisa el diagnóstico?',
        a: 'Reviso tu web, tu servidor y tus cuentas: quién tiene acceso, cómo se guardan las contraseñas, si el doble factor está activo, qué actualizaciones faltan, cómo están configurados el firewall y el certificado, si las copias se pueden restaurar y cómo se tratan los datos personales de los formularios. Al final recibes un informe en lenguaje claro, con lo urgente primero y lo que puede esperar.',
      },
      {
        q: '¿Qué pide la Ley 1581 a mi página web?',
        a: 'La Ley 1581 de 2012 aplica a quien trate datos personales en Colombia. Toda empresa debe tener una política de tratamiento disponible para los titulares, pedir la autorización del titular y aplicar medidas de seguridad. La inscripción en el Registro Nacional de Bases de Datos de la Superintendencia de Industria y Comercio solo es obligatoria para sociedades y entidades sin ánimo de lucro con activos totales superiores a 100.000 UVT; las empresas por debajo de ese umbral igual deben cumplir la ley. Esto es información general, no asesoría legal.',
      },
      {
        q: '¿Hacen pruebas de intrusión?',
        a: 'No hago pruebas de intrusión formales ni auditorías certificadas: soy desarrollador full-stack, no auditor certificado. Lo que hago es revisar y reforzar la base técnica. Si tu empresa necesita una auditoría certificada o pruebas de intrusión formales, te recomiendo un especialista certificado; yo dejo lista la base para que esa auditoría salga bien.',
      },
      {
        q: '¿Qué pasa si ya me hackearon?',
        a: 'Te ayudo a restaurar desde las copias de seguridad, cambiar los accesos y revisar qué pasó. Escríbeme por WhatsApp y te respondo en minutos para empezar por lo urgente: cortar el acceso y recuperar el servicio.',
      },
      {
        q: '¿Cada cuánto debo revisar la seguridad?',
        a: 'Una revisión completa al menos una vez al año, y una mirada rápida cada mes a actualizaciones, accesos y copias. Si cambias de personal, de hosting o de proveedor, conviene revisar de nuevo. El seguimiento mensual entra en los planes de soporte y mantenimiento.',
      },
      {
        q: '¿Sirve para WordPress?',
        a: 'Sí. WordPress necesita lo mismo que cualquier web: actualizaciones al día, plugins revisados, accesos mínimos, doble factor, copias que se puedan restaurar y formularios con autorización. También reviso la configuración del servidor donde vive. Si el sitio tiene algo hecho a la medida, lo reviso igual.',
      },
      {
        q: '¿Mis datos quedan seguros contigo?',
        a: 'Trabajo con los accesos mínimos necesarios y no me quedo con tus claves. Al terminar te entrego el inventario de accesos y cambiamos las contraseñas que usé. Si en algún momento necesitas que alguien más revise el trabajo, te dejo la documentación para que pueda hacerlo.',
      },
    ],
    ctaTitle: '¿Quieres saber por dónde empezar a proteger tu empresa?',
    ctaCopy:
      'Cuéntame qué web, servidores y cuentas tienes. Te digo qué revisar primero y te envío una propuesta a precio fijo por escrito.',
    ctaButton: 'Revisar mi seguridad',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText:
      'Hola Jesús, quiero revisar la seguridad de la web y los sistemas de mi empresa.',
    processTitle: 'Cómo protegemos tu empresa',
    process: [
      {
        step: '01',
        title: 'Conversación',
        text: 'Gratis, por WhatsApp. Me cuentas qué tienes y qué te preocupa; te digo si puedo ayudarte y qué necesitas.',
      },
      {
        step: '02',
        title: 'Diagnóstico',
        text: 'Reviso tu web, tu servidor y tus cuentas. Puede ser presencial en Medellín o a distancia, según donde estés.',
      },
      {
        step: '03',
        title: 'Informe con prioridades',
        text: 'Te entrego un documento en lenguaje claro con qué arreglar primero, por qué y qué puede esperar.',
      },
      {
        step: '04',
        title: 'Refuerzo',
        text: 'Aplicamos los cambios: accesos, actualizaciones, firewall, copias y protección de datos en los formularios.',
      },
      {
        step: '05',
        title: 'Prueba de recuperación',
        text: 'Restauramos una copia de seguridad para comprobar que sirve y que el plan de recuperación funciona.',
      },
      {
        step: '06',
        title: 'Seguimiento mensual opcional',
        text: 'Si quieres, el seguimiento entra en los planes de soporte y mantenimiento, con revisión de accesos y copias.',
      },
    ],
    pricingNote:
      'El diagnóstico y el refuerzo se cotizan según el tamaño de tu web, tus servidores y tus cuentas, con propuesta a precio fijo por escrito antes de empezar. El seguimiento mensual entra en los planes de soporte y mantenimiento.',
    pricingCta: 'Ver precios',
    builtWith:
      'Con qué trabajo: revisión de accesos y permisos, gestor de contraseñas, doble factor, actualizaciones, firewall, certificado SSL, copias de seguridad con prueba de restauración y desarrollo seguro. Si tu web es WordPress, PHP o React, se revisa según lo que tenga.',
    areaServed: [
      ...cityAreas(
        ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'Copacabana', 'Rionegro'],
        'Antioquia',
      ),
      { '@type': 'Country', name: 'Colombia' },
    ],
  },
}

/** Contenido de una página por ciudad. Solo existe en español. */
export function getCityPage(slug) {
  return pages[slug] || null
}
