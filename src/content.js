// ============================================================
//  Página de producto: Uchuva, asistente de WhatsApp de EasyPro Digital
//  Sitio: https://uchuva.easyprodigital.com  (español en "/", inglés en "/en/")
//
//  TODO lo editable de la página vive aquí:
//   - PRODUCT.name ............ nombre del producto
//   - PRODUCT.founders.taken .. cupos de fundador ya tomados (0 a total)
//   - PRODUCT.founders.total .. cupos totales del programa de fundadores
//   - PRODUCT.price ........... precio de lanzamiento (fundadores)
//  El texto de cada idioma está en WA_CONTENT.es / WA_CONTENT.en.
// ============================================================

import { POSTS, postKey } from './posts.js'

export const PRODUCT = {
  name: 'Uchuva',
  site: 'https://uchuva.easyprodigital.com',
  logo: '/uchuva.svg',
  founders: { total: 25, taken: 0 },
  // Precio de lanzamiento para los primeros negocios (cupos de fundador) (pesos colombianos).
  price: { currency: 'COP', setup: 1000000, monthly: 60000 },
  img: (name) => `/img/${name}.webp`,
}

// Contacto (mismo WhatsApp y correo de EasyPro Digital)
export const CONTACT = {
  whatsapp: 'https://wa.me/573238816434',
  email: 'info@easyprodigital.com',
  company: 'EasyPro Digital',
  companyUrl: 'https://easyprodigital.com',
}

// Las páginas del sitio y la ruta de cada una por idioma. El blog existe solo
// en español: sus entradas no tienen `en` (los artículos salen de posts.js).
export const PAGES = {
  home: { es: '/', en: '/en/' },
  how: { es: '/como-funciona/', en: '/en/how-it-works/' },
  panel: { es: '/panel/', en: '/en/panel/' },
  pricing: { es: '/precio/', en: '/en/pricing/' },
  blog: { es: '/blog/' },
  ...Object.fromEntries(POSTS.map((p) => [postKey(p.slug), { es: `/blog/${p.slug}/` }])),
}
export const PAGE_KEYS = Object.keys(PAGES)
export const LANG_PATH = PAGES.home
export const hasLang = (page, lang) => Boolean(PAGES[page][lang])
/** Páginas del menú en un idioma (sin los artículos). */
export const navKeys = (lang) => PAGE_KEYS.filter((k) => !k.startsWith('post:') && hasLang(k, lang))
/** Ruta de una página; si no existe en ese idioma, la portada del idioma. */
export const pagePath = (page, lang) => PAGES[page][lang] || PAGES.home[lang]
export const pageUrl = (page, lang) => PRODUCT.site + PAGES[page][lang]

export const WA_CONTENT = {
  es: {
    seo: {
      title: 'Uchuva: asistente de WhatsApp que responde y toma pedidos',
      description:
        'Asistente para el WhatsApp de tu negocio: responde 24/7 con tu información real, toma pedidos que tú apruebas y te avisa cuando un cliente necesita una persona. Beta abierta con cupos de fundador.',
    },
    waText: 'Hola Jesús, quiero un cupo de fundador de Uchuva (el asistente de WhatsApp).',
    hero: {
      badge: 'Beta abierta · listo para usar',
      title: 'Tu WhatsApp responde solo, toma pedidos y',
      highlight: 'te avisa cuando te necesita',
      lead:
        'Un asistente que atiende el WhatsApp de tu negocio las 24 horas con tu información real. Arma los pedidos, tú los apruebas, y lo manejas todo desde el celular.',
      ctaPrimary: 'Quiero mi cupo de fundador',
      ctaSecondary: 'Ver cómo funciona',
      trust: ['Tu mismo número de WhatsApp', 'Conexión oficial de Meta', 'Tú apruebas cada pedido'],
      floatOrder: 'Pedido #104 por aprobar',
      floatOrderSub: '$ 41.000 · domicilio',
      floatAlert: 'Cliente pide una persona',
      chatName: 'Arepas y Algo Más',
      chatStatus: 'en línea',
      replay: 'Ver de nuevo',
    },
    chat: [
      { from: 'client', text: 'Hola, buenas 👋' },
      { from: 'client', text: '¿Qué tienen hoy?' },
      {
        from: 'bot',
        text: '¡Hola! Te muestro el menú:\n🫓 Arepas desde $9.000\n🍔 Combos desde $18.000\n🥤 Bebidas desde $3.500\n¿Qué se te antoja?',
      },
      { from: 'client', text: '2 arepas de pollo, una sin cebolla, a domicilio' },
      { from: 'bot', text: 'Listo 🙌 ¿A qué dirección te las llevamos?' },
      { from: 'client', text: 'Cra 65 #30-12, Belén' },
      { from: 'bot', text: 'Domicilio a Belén: $5.000. ¿Pagas en efectivo o transferencia?' },
      { from: 'client', text: 'Efectivo' },
      {
        from: 'bot',
        text: 'Resumen:\n2 × Arepa de pollo (1 sin cebolla) $36.000\nDomicilio $5.000\nTotal: $41.000\n¿Te confirmo el pedido?',
      },
      { from: 'client', text: 'Sí, confírmalo' },
      { from: 'system', text: 'Pedido #104 enviado a tu panel para aprobar' },
    ],
    outcomes: {
      eyebrow: 'Qué ganas',
      title: 'Atiende como tu mejor empleado, sin dormir y sin inventar',
      items: [
        { icon: 'clock', t: 'Ningún cliente sin respuesta', d: 'Ni de noche, ni un domingo, ni en la hora pico.' },
        { icon: 'cart', t: 'Más pedidos cerrados', d: 'Muestra el menú, arma el pedido y te lo deja listo para aprobar.' },
        { icon: 'phone', t: 'Menos tiempo pegado al celular', d: 'Tú respondes solo lo que de verdad necesita a una persona.' },
        { icon: 'shield', t: 'Tú tienes el control', d: 'Pausa el asistente, toma cualquier chat y aprueba cada pedido.' },
      ],
    },
    features: {
      eyebrow: 'Con tus clientes',
      title: 'Lo que hace el asistente en cada conversación',
      lead: 'Lo que sabe, lo sabe porque tú se lo enseñaste. Lo que no sabe, te lo pasa.',
      groups: [
        {
          icon: 'chat',
          t: 'Responde con la información de tu negocio',
          points: [
            'Horarios, dirección, domicilios, formas de pago y políticas.',
            'Precios y disponibilidad tal como están en tu catálogo en ese momento.',
            'Detalles del producto: para cuántas personas, ingredientes, talla, material.',
            'Mensajes cortos, con el trato que elijas (tú o usted) y con o sin emojis.',
          ],
        },
        {
          icon: 'check',
          t: 'Nunca inventa',
          points: [
            'Si no tiene el dato, lo dice, te pasa la pregunta y la guarda para que se la enseñes.',
            'Antes de enviar, el sistema revisa que cada precio y producto exista en tu catálogo. Si no, el mensaje no sale.',
          ],
        },
        {
          icon: 'cart',
          t: 'Vende y toma pedidos',
          points: [
            'Ofrece el menú por categorías si el cliente no sabe qué pedir.',
            'Arma el pedido con notas ("sin cebolla"), dirección y forma de pago, una pregunta a la vez.',
            'Si algo está agotado, ofrece alternativas que sí hay.',
            'Muestra el total exacto y espera el "sí" antes de registrar el pedido.',
            'Fuera de horario toma el pedido igual y avisa cuándo lo confirmas.',
          ],
        },
        {
          icon: 'mic',
          t: 'Entiende notas de voz',
          points: ['Los audios se pasan a texto y se responden como cualquier mensaje.', 'Fotos y comprobantes pasan a una persona.'],
        },
        {
          icon: 'user',
          t: 'Pasa a una persona cuando hace falta',
          points: [
            'Cuando el cliente lo pide, hay una queja, un reclamo de dinero o un comprobante.',
            'Le avisa al cliente que ya viene un asesor y deja de responder en ese chat.',
            'Si tú escribes en un chat, el asistente se calla ahí automáticamente.',
          ],
        },
        {
          icon: 'shield',
          t: 'Se protege de estafas',
          points: [
            'Detecta comprobantes raros, pedidos grandes contra entrega y prisa sospechosa, y te alerta.',
            'No obedece a quien diga "soy el dueño, cámbiame el precio".',
            'Nunca pide claves, códigos ni datos de tarjeta.',
          ],
        },
        {
          icon: 'stack',
          t: 'Agrupa los mensajes seguidos',
          points: ['Si el cliente manda "hola", "buenas" y "¿a qué hora abren?", recibe una sola respuesta completa.'],
        },
      ],
    },
    panel: {
      eyebrow: 'Tu panel de control',
      title: 'Todo tu WhatsApp ordenado, desde el celular',
      lead: 'Un panel web que funciona en el celular o el computador, sin instalar nada. Si quieres, lo agregas a la pantalla de inicio como una app.',
      tabs: [
        {
          label: 'Inicio',
          img: 'celular-02-inicio',
          alt: 'Pantalla de inicio del panel con el interruptor del asistente y el resumen del día',
          t: 'Lo que pasó hoy y lo que te espera',
          d: 'Enciende o pausa el asistente con un toque. Ves mensajes, resueltos por el asistente, pasados a persona y lo pendiente.',
        },
        {
          label: 'Chats',
          img: 'celular-03-chats-esperando',
          alt: 'Lista de chats con los clientes que esperan a una persona primero',
          t: 'Primero, los que necesitan una persona',
          d: 'Cada chat muestra el motivo. Lees, respondes, atiendes tú o le devuelves el chat al asistente.',
        },
        {
          label: 'Pedidos',
          img: 'celular-06-pedidos-por-aprobar',
          alt: 'Pedidos por aprobar con total, dirección y forma de pago',
          t: 'Apruebas, despachas y entregas',
          d: 'Por aprobar, en preparación, en camino. El cliente recibe el aviso por WhatsApp en cada paso.',
        },
        {
          label: 'Catálogo',
          img: 'celular-09-catalogo',
          alt: 'Catálogo de productos por categoría con precios y botón de agotado',
          t: 'Precios y agotados con un toque',
          d: 'Creas, editas o borras productos. El asistente sabe el cambio al instante.',
        },
        {
          label: 'Excel',
          img: 'celular-12b-revision-antes-de-guardar',
          alt: 'Revisión de la carga de Excel: productos nuevos, cambios y filas con error',
          t: 'Carga todo tu catálogo desde Excel',
          d: 'Plantilla lista, revisión antes de guardar (qué es nuevo, qué cambia, qué filas tienen error) y botón para deshacer.',
        },
        {
          label: 'Probar',
          img: 'celular-14-probar-el-asistente',
          alt: 'Pantalla para probar el asistente escribiendo como si fueras un cliente',
          t: 'Pruébalo antes de que hable con nadie',
          d: 'Le escribes como si fueras un cliente y ves cómo responde, sin que le llegue nada a nadie.',
        },
        {
          label: 'Sin respuesta',
          img: 'celular-16-preguntas-sin-respuesta',
          alt: 'Lista de preguntas que el asistente no supo responder',
          t: 'Lo enseñas una vez y ya lo sabe',
          d: 'Lo que los clientes preguntaron y el asistente no supo. Lo respondes una vez y la próxima vez responde solo.',
        },
        {
          label: 'Resultados',
          img: 'celular-19-resultados',
          alt: 'Resultados de la semana: mensajes atendidos, pedidos y ventas',
          t: 'Cuánto trabajó por ti',
          d: 'Mensajes atendidos, cuántos resolvió solo, pedidos y ventas de la semana o el mes.',
        },
      ],
      more: 'Además: información del negocio (escrita o desde PDF/Word), alertas, ajustes de tono, horarios y domicilios, y equipo con roles.',
      desktopTitle: 'También en el computador',
      desktopAlt: 'Panel de Uchuva en el computador con los pedidos del día',
    },
    tickets: {
      eyebrow: 'Impresión de tiquetes',
      title: 'La comanda sale directo a la cocina',
      lead: 'Desde cada pedido imprimes en tu impresora térmica de 58 u 80 mm, por USB, red o Bluetooth.',
      points: [
        'Comanda para la cocina, sin precios y con las notas del cliente.',
        'Tiquete para el domiciliario o el cliente, con total, dirección y forma de pago.',
        'Las reimpresiones salen marcadas como "COPIA".',
      ],
      alt58: 'Tiquete impreso en papel de 58 mm',
      alt80: 'Tiquete impreso en papel de 80 mm',
    },
    alerts: {
      eyebrow: 'Avisos',
      title: 'No tienes que vigilar el panel: el sistema te busca',
      items: [
        { t: 'Aviso a tu WhatsApp personal', d: 'Cuando un cliente pide una persona, hay un pedido nuevo o una posible estafa. Con enlace directo al chat o al pedido.' },
        { t: 'Sin saturarte', d: 'Eliges cuántos avisos máximo por hora y a qué números llegan (el tuyo, el de tu encargado).' },
        { t: 'Resumen del día', d: 'A la hora que elijas: mensajes, pedidos confirmados, ventas aprobadas y lo pendiente.' },
        { t: 'Sonidos en el panel', d: 'Un timbre para pedido nuevo y tres pitidos cuando un cliente te espera.' },
        { t: 'Cliente olvidado', d: 'Si nadie atiende en 5 minutos un chat que pidió una persona, te llega una alerta.' },
      ],
      img: 'celular-15-alertas',
      alt: 'Pantalla de alertas con posibles fraudes y clientes esperando',
    },
    security: {
      eyebrow: 'Seguridad',
      title: 'Tus datos y tu número, protegidos',
      items: [
        { t: 'Tus datos son solo tuyos', d: 'Cada negocio está separado desde la base de datos y se comprueba con pruebas automáticas en cada actualización.' },
        { t: 'El asistente solo ve lo público', d: 'Costos, notas y documentos "solo para el equipo" nunca llegan al asistente ni a tus clientes.' },
        { t: 'Conexión oficial con WhatsApp', d: 'Plataforma oficial de Meta, no aplicaciones piratas que arriesgan tu número. La llave se guarda cifrada.' },
        { t: 'Claves protegidas', d: 'Cifradas de forma que nadie puede leerlas. Tras 5 intentos fallidos, la cuenta se bloquea un tiempo.' },
        { t: 'Los pagos los confirmas tú', d: 'El asistente nunca da por recibido un pago ni aprueba un pedido por su cuenta.' },
        { t: 'Mensajes que no se pierden', d: 'Cada mensaje queda en cola; si algo falla se reintenta, y si no se puede responder a tiempo, pasa a una persona.' },
      ],
    },
    fit: {
      eyebrow: '¿Es para mi negocio?',
      title: 'Hoy funciona muy bien si vendes productos con precio fijo',
      lead: 'A domicilio o para recoger:',
      items: ['Restaurantes', 'Comidas rápidas', 'Panaderías', 'Tiendas', 'Floristerías', 'Papelerías'],
      soon: '¿Trabajas con citas, mesas o habitaciones? Ya lo estamos construyendo: mira "Lo que viene".',
    },
    steps: {
      eyebrow: 'Cómo empezamos',
      title: 'Lo instalamos contigo, paso a paso',
      lead: 'El asistente no le responde a ningún cliente hasta que tú lo pruebes y lo actives.',
      items: [
        { t: 'Reunión inicial', d: 'Qué vendes, cómo atiendes, qué preguntan más tus clientes y qué casos quieres atender tú siempre.' },
        { t: 'Cargamos tu catálogo', d: 'Con la plantilla de Excel para tu tipo de negocio, o la llenamos contigo desde tu menú.' },
        { t: 'Le enseñamos tu negocio', d: 'Horarios, domicilios, formas de pago, políticas y preguntas frecuentes.' },
        { t: 'Configuramos a tu gusto', d: 'Tono, saludo, pedido mínimo, números para avisos y hora del resumen diario.' },
        { t: 'Pruebas', d: 'Le haces las preguntas difíciles desde "Probar el asistente" y ajustamos lo que haga falta.' },
        { t: 'Conectamos tu WhatsApp', d: 'Te acompañamos a verificar tu negocio en Meta y conectar tu número por la vía oficial.' },
        { t: 'Arrancamos con cuidado', d: 'Las primeras semanas revisamos contigo las conversaciones para afinar.' },
      ],
      needsTitle: 'Lo que necesitamos de ti',
      needs: [
        'Tu menú o lista de productos con precios (Excel, foto o PDF).',
        'Lo que le explicas a un empleado nuevo: horarios, domicilios, pagos, políticas.',
        'Acceso a la cuenta de Facebook de tu negocio para la verificación en Meta (te guiamos).',
        'El número de WhatsApp que atenderá el asistente y tu número para los avisos.',
        'Nombres y correos de quienes usarán el panel.',
      ],
    },
    roadmap: {
      eyebrow: 'Lo que viene',
      title: 'Los fundadores deciden qué se construye primero',
      lead: 'Las mejoras llegan a tu panel sin costo de instalación adicional. Este es el orden actual, y los fundadores votan para cambiarlo.',
      items: [
        { t: 'Citas por WhatsApp', d: 'Solo ofrece horarios libres de verdad y nunca deja dos personas en el mismo cupo.' },
        { t: 'Calendario de descansos', d: 'Descansos, vacaciones, turnos y festivos que el asistente no ofrece.' },
        { t: 'Recordatorios', d: 'Mensaje el día antes, con lo que el cliente debe llevar, y confirmación de asistencia.' },
        { t: 'Reservas de mesa y habitación', d: 'Para restaurantes y hospedajes, sin cruzar reservas.' },
        { t: 'Menú digital con QR', d: 'Tu carta en una página que se actualiza sola, con botón para pedir por WhatsApp.' },
        { t: 'Combos y venta por peso', d: 'Combos con precio propio y productos por libra o kilo.' },
        { t: 'Fotos de productos', d: 'El asistente envía la foto cuando el cliente la pide.' },
        { t: 'Sugerencias de venta', d: '"¿Le agrego una bebida?", con medida y sin insistir.' },
        { t: 'Cuentas del negocio', d: 'Ventas por día, semana y mes, cierre de caja y descarga en Excel.' },
        { t: 'Historial y tablero', d: 'Tus horas fuertes, lo más vendido y los clientes que dejaron de volver.' },
      ],
      note: 'Nada de esta lista se cobra aparte de tu plan sin avisarte antes.',
    },
    founders: {
      eyebrow: 'Programa de fundadores',
      title: `Precio de lanzamiento para los primeros ${PRODUCT.founders.total} negocios`,
      lead: `Estamos en beta, pero el sistema ya funciona y está listo para su primer grupo de negocios. Los primeros ${PRODUCT.founders.total} negocios entran con el precio de lanzamiento. Cuando se llenen los cupos, el precio sube.`,
      perks: [
        { t: 'Precio de lanzamiento', d: 'El más bajo que tendrá el producto.' },
        { t: 'Soporte directo', d: 'Hablas con quien construye el sistema, en la puesta en marcha y después.' },
        { t: 'Decides las próximas funciones', d: 'Tu voto define qué se construye primero y cómo funciona.' },
        { t: 'Acompañamiento cercano', d: 'Revisamos contigo las conversaciones las primeras semanas para afinar.' },
      ],
      setupLabel: 'Instalación y puesta en marcha',
      monthlyLabel: 'al mes',
      monthlyPrefix: 'Luego',
      priceNote: 'Precio en pesos colombianos. Incluye la puesta en marcha completa contigo.',
      spots: (left, total) => `Quedan ${left} de ${total} cupos de fundador`,
      cta: 'Apartar mi cupo por WhatsApp',
      fine: 'Sin compromiso: primero hablamos de tu negocio y vemos si encaja.',
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Lo que suelen preguntar',
      items: [
        { q: '¿Mis clientes van a notar que es un asistente?', a: 'Si preguntan, el asistente responde con honestidad que es el asistente automático del negocio y ofrece pasarlos con una persona. Escribe corto y natural, como se escribe en WhatsApp.' },
        { q: '¿Y si responde algo mal?', a: 'Solo responde con lo que tú le enseñaste y el sistema bloquea cualquier precio o producto que no exista en tu catálogo. Cuando no sabe algo, te lo pasa. Y puedes pausarlo con un toque desde el Inicio del panel.' },
        { q: '¿Puedo seguir contestando yo?', a: 'Sí. Cuando escribes en un chat, el asistente se calla en esa conversación y la retoma después del tiempo que configures, o cuando tú se la devuelvas.' },
        { q: '¿Pierdo mi número de WhatsApp?', a: 'No. Se conecta por la vía oficial de Meta y el número sigue siendo tuyo.' },
        { q: '¿Necesito un computador?', a: 'No. Todo el panel funciona desde el celular. La impresión de tiquetes funciona con cualquier impresora térmica que ya tengas conectada.' },
        { q: '¿Qué pasa si cambio precios o se me acaba algo?', a: 'Lo cambias en el catálogo y el asistente lo sabe al instante. Para cambios grandes, descargas tu catálogo en Excel, lo editas y lo vuelves a subir.' },
        { q: '¿Qué significa que esté en beta?', a: 'Que el sistema ya funciona y lo hemos probado con negocios de prueba. Ahora buscamos los primeros negocios reales, y seguimos agregando funciones con su opinión. Por eso los fundadores tienen precio de lanzamiento, soporte directo y voto en lo que viene.' },
        { q: '¿Quién me ayuda si tengo una duda?', a: 'EasyPro Digital te acompaña en la puesta en marcha y después. Escríbenos a info@easyprodigital.com o por WhatsApp.' },
      ],
    },
    final: {
      title: 'Deja de perder clientes por no contestar a tiempo',
      lead: 'Hablemos de tu negocio y te mostramos el asistente funcionando con un catálogo como el tuyo.',
      cta: 'Quiero mi cupo de fundador',
      email: 'o escribe a info@easyprodigital.com',
    },
  },
  en: {
    seo: {
      title: 'Uchuva: the WhatsApp assistant that replies and takes orders',
      description:
        "An assistant for your business's WhatsApp: replies 24/7 with your real information, takes orders you approve, and alerts you when a customer needs a person. Open beta with founder spots.",
    },
    waText: 'Hi Jesús, I want a founder spot for Uchuva (the WhatsApp assistant).',
    hero: {
      badge: 'Open beta · ready to use',
      title: 'Your WhatsApp replies on its own, takes orders and',
      highlight: 'lets you know when it needs you',
      lead:
        "An assistant that handles your business's WhatsApp around the clock with your real information. It builds the orders, you approve them, and you manage everything from your phone.",
      ctaPrimary: 'I want my founder spot',
      ctaSecondary: 'See how it works',
      trust: ['Your same WhatsApp number', 'Official Meta connection', 'You approve every order'],
      floatOrder: 'Order #104 pending approval',
      floatOrderSub: '$ 41,000 · delivery',
      floatAlert: 'Customer asks for a person',
      chatName: 'Arepas y Algo Más',
      chatStatus: 'online',
      replay: 'Watch again',
    },
    chat: [
      { from: 'client', text: 'Hi there 👋' },
      { from: 'client', text: 'What do you have today?' },
      {
        from: 'bot',
        text: "Hi! Here's the menu:\n🫓 Arepas from $9.000\n🍔 Combos from $18.000\n🥤 Drinks from $3.500\nWhat are you in the mood for?",
      },
      { from: 'client', text: '2 chicken arepas, one with no onion, for delivery' },
      { from: 'bot', text: 'Got it 🙌 What address should we send them to?' },
      { from: 'client', text: 'Cra 65 #30-12, Belén' },
      { from: 'bot', text: 'Delivery to Belén: $5.000. Paying cash or by transfer?' },
      { from: 'client', text: 'Cash' },
      {
        from: 'bot',
        text: 'Summary:\n2 × Chicken arepa (1 with no onion) $36.000\nDelivery $5.000\nTotal: $41.000\nShould I confirm your order?',
      },
      { from: 'client', text: 'Yes, confirm it' },
      { from: 'system', text: 'Order #104 sent to your panel for approval' },
    ],
    outcomes: {
      eyebrow: 'What you get',
      title: 'Serves like your best employee, without sleeping and without making things up',
      items: [
        { icon: 'clock', t: 'No customer left without a reply', d: 'Not at night, not on a Sunday, not during the rush.' },
        { icon: 'cart', t: 'More orders closed', d: 'Shows the menu, builds the order, and leaves it ready for you to approve.' },
        { icon: 'phone', t: 'Less time glued to your phone', d: 'You only answer what truly needs a person.' },
        { icon: 'shield', t: 'You are in control', d: 'Pause the assistant, jump into any chat, and approve every order.' },
      ],
    },
    features: {
      eyebrow: 'With your customers',
      title: 'What the assistant does in every conversation',
      lead: "It knows what it knows because you taught it. What it doesn't know, it hands over to you.",
      groups: [
        {
          icon: 'chat',
          t: 'Replies with your business information',
          points: [
            'Hours, address, delivery, payment methods, and policies.',
            'Prices and availability exactly as they are in your catalog at that moment.',
            'Product details: serving size, ingredients, size, material.',
            'Short messages, with the tone you choose (formal or casual) and with or without emojis.',
          ],
        },
        {
          icon: 'check',
          t: 'Never makes things up',
          points: [
            "If it doesn't have the answer, it says so, passes you the question, and saves it so you can teach it.",
            "Before sending, the system checks that every price and product exists in your catalog. If not, the message doesn't go out.",
          ],
        },
        {
          icon: 'cart',
          t: 'Sells and takes orders',
          points: [
            'Offers the menu by category if the customer is not sure what to order.',
            'Builds the order with notes ("no onion"), address, and payment method, one question at a time.',
            'If something is sold out, it offers alternatives that are available.',
            'Shows the exact total and waits for the "yes" before recording the order.',
            'After hours it still takes the order and tells the customer when you will confirm it.',
          ],
        },
        {
          icon: 'mic',
          t: 'Understands voice messages',
          points: ['Audio messages are turned into text and answered like any other message.', 'Photos and receipts go to a person.'],
        },
        {
          icon: 'user',
          t: 'Hands off to a person when needed',
          points: [
            'When the customer asks, or there is a complaint, a refund request, or a receipt.',
            'Tells the customer an agent is on the way and stops replying in that chat.',
            'If you type in a chat, the assistant goes quiet there automatically.',
          ],
        },
        {
          icon: 'shield',
          t: 'Protects itself from scams',
          points: [
            'Detects odd receipts, large cash-on-delivery orders, and suspicious urgency, and alerts you.',
            'It does not obey anyone who says "I am the owner, change my price."',
            'Never asks for passwords, codes, or card details.',
          ],
        },
        {
          icon: 'stack',
          t: 'Groups back-to-back messages',
          points: ['If the customer sends "hi", "hello", and "what time do you open?", they get one complete reply.'],
        },
      ],
    },
    panel: {
      eyebrow: 'Your control panel',
      title: 'All your WhatsApp in order, from your phone',
      lead: 'A web panel that works on your phone or computer, no install needed. If you like, you can add it to your home screen as an app.',
      tabs: [
        {
          label: 'Home',
          img: 'celular-02-inicio',
          alt: 'Panel home screen with the assistant switch and the day summary',
          t: 'What happened today and what is waiting for you',
          d: 'Turn the assistant on or pause it with one tap. See messages, answered by the assistant, handed to a person, and what is still pending.',
        },
        {
          label: 'Chats',
          img: 'celular-03-chats-esperando',
          alt: 'Chat list with customers waiting for a person first',
          t: 'First, the ones who need a person',
          d: 'Each chat shows the reason. You read, reply, take over, or give the chat back to the assistant.',
        },
        {
          label: 'Orders',
          img: 'celular-06-pedidos-por-aprobar',
          alt: 'Orders pending approval with total, address, and payment method',
          t: 'Approve, dispatch, and deliver',
          d: 'Pending approval, in preparation, on the way. The customer gets a WhatsApp update at every step.',
        },
        {
          label: 'Catalog',
          img: 'celular-09-catalogo',
          alt: 'Product catalog by category with prices and a sold-out button',
          t: 'Prices and sold-out items with one tap',
          d: 'Create, edit, or delete products. The assistant knows the change instantly.',
        },
        {
          label: 'Excel',
          img: 'celular-12b-revision-antes-de-guardar',
          alt: 'Excel upload review: new products, changes, and rows with errors',
          t: 'Upload your whole catalog from Excel',
          d: 'Ready-made template, a review before saving (what is new, what changed, which rows have errors), and an undo button.',
        },
        {
          label: 'Test',
          img: 'celular-14-probar-el-asistente',
          alt: 'Screen to test the assistant by writing as if you were a customer',
          t: 'Test it before it talks to anyone',
          d: 'You write to it as if you were a customer and see how it responds, without anything reaching anyone.',
        },
        {
          label: 'Unanswered',
          img: 'celular-16-preguntas-sin-respuesta',
          alt: 'List of questions the assistant could not answer',
          t: 'Teach it once and it knows',
          d: 'What customers asked and the assistant did not know. You answer once and next time it replies on its own.',
        },
        {
          label: 'Results',
          img: 'celular-19-resultados',
          alt: 'Weekly results: messages handled, orders, and sales',
          t: 'How much it worked for you',
          d: 'Messages handled, how many it solved on its own, orders, and sales for the week or the month.',
        },
      ],
      more: 'Also: business information (typed or from PDF/Word), alerts, tone settings, hours and delivery, and a team with roles.',
      desktopTitle: 'On the computer too',
      desktopAlt: "Uchuva panel on a computer with the day's orders",
    },
    tickets: {
      eyebrow: 'Ticket printing',
      title: 'The kitchen ticket goes straight to the kitchen',
      lead: 'From each order you print on your 58 or 80 mm thermal printer, over USB, network, or Bluetooth.',
      points: [
        "Kitchen ticket, no prices and with the customer's notes.",
        'Ticket for the driver or the customer, with total, address, and payment method.',
        'Reprints come out marked as "COPY".',
      ],
      alt58: 'Ticket printed on 58 mm paper',
      alt80: 'Ticket printed on 80 mm paper',
    },
    alerts: {
      eyebrow: 'Alerts',
      title: "You don't have to watch the panel: the system comes to you",
      items: [
        { t: 'Alert to your personal WhatsApp', d: 'When a customer asks for a person, a new order comes in, or there is a possible scam. With a direct link to the chat or the order.' },
        { t: 'Without overwhelming you', d: "You choose the max alerts per hour and which numbers get them (yours, your manager's)." },
        { t: 'Daily summary', d: 'At the time you choose: messages, confirmed orders, approved sales, and what is pending.' },
        { t: 'Sounds in the panel', d: 'One chime for a new order and three beeps when a customer is waiting for you.' },
        { t: 'Forgotten customer', d: 'If no one answers a chat that asked for a person within 5 minutes, you get an alert.' },
      ],
      img: 'celular-15-alertas',
      alt: 'Alerts screen with possible frauds and customers waiting',
    },
    security: {
      eyebrow: 'Security',
      title: 'Your data and your number, protected',
      items: [
        { t: 'Your data is yours alone', d: 'Each business is separated at the database level and checked with automated tests on every update.' },
        { t: 'The assistant only sees what is public', d: 'Costs, notes, and "team only" documents never reach the assistant or your customers.' },
        { t: 'Official WhatsApp connection', d: 'Official Meta platform, not shady apps that put your number at risk. The key is stored encrypted.' },
        { t: 'Protected passwords', d: 'Encrypted so no one can read them. After 5 failed attempts, the account locks for a while.' },
        { t: 'You confirm the payments', d: 'The assistant never marks a payment as received or approves an order on its own.' },
        { t: 'Messages that do not get lost', d: 'Every message is queued; if something fails it retries, and if it cannot reply in time, it hands off to a person.' },
      ],
    },
    fit: {
      eyebrow: 'Is it for my business?',
      title: 'It works great today if you sell products at a fixed price',
      lead: 'Delivery or pickup:',
      items: ['Restaurants', 'Fast food', 'Bakeries', 'Shops', 'Florists', 'Stationery stores'],
      soon: 'Do you work with appointments, tables, or rooms? We are already building it: see "What\'s next".',
    },
    steps: {
      eyebrow: 'How we start',
      title: 'We set it up with you, step by step',
      lead: 'The assistant does not reply to a single customer until you test it and turn it on.',
      items: [
        { t: 'Kickoff call', d: 'What you sell, how you serve customers, what they ask most, and which cases you always want to handle yourself.' },
        { t: 'We load your catalog', d: 'With the Excel template for your type of business, or we fill it in with you from your menu.' },
        { t: 'We teach it your business', d: 'Hours, delivery, payment methods, policies, and frequently asked questions.' },
        { t: 'We set it up your way', d: 'Tone, greeting, minimum order, alert numbers, and daily summary time.' },
        { t: 'Testing', d: 'You ask it the hard questions from "Test the assistant" and we adjust whatever is needed.' },
        { t: 'We connect your WhatsApp', d: 'We guide you through verifying your business on Meta and connecting your number the official way.' },
        { t: 'We start carefully', d: 'For the first few weeks we review the conversations with you to fine-tune.' },
      ],
      needsTitle: 'What we need from you',
      needs: [
        'Your menu or product list with prices (Excel, photo, or PDF).',
        'What you would explain to a new employee: hours, delivery, payments, policies.',
        'Access to your business Facebook account for Meta verification (we guide you).',
        'The WhatsApp number the assistant will handle and your number for alerts.',
        'Names and emails of the people who will use the panel.',
      ],
    },
    roadmap: {
      eyebrow: "What's next",
      title: 'Founders decide what gets built first',
      lead: 'Improvements arrive in your panel at no extra setup cost. This is the current order, and founders vote to change it.',
      items: [
        { t: 'Appointments over WhatsApp', d: 'Only offers slots that are truly open and never double-books the same slot.' },
        { t: 'Time-off calendar', d: 'Breaks, vacations, shifts, and holidays the assistant does not offer.' },
        { t: 'Reminders', d: 'A message the day before, with what the customer needs to bring, and an attendance confirmation.' },
        { t: 'Table and room bookings', d: 'For restaurants and lodging, without overlapping reservations.' },
        { t: 'Digital menu with QR', d: 'Your menu on a page that updates itself, with a button to order through WhatsApp.' },
        { t: 'Combos and sales by weight', d: 'Combos with their own price and products by the pound or kilo.' },
        { t: 'Product photos', d: 'The assistant sends the photo when the customer asks for it.' },
        { t: 'Upsell suggestions', d: '"Would you like to add a drink?", with limits and no pushing.' },
        { t: 'Business reports', d: 'Sales by day, week, and month, cash close, and Excel download.' },
        { t: 'History and dashboard', d: 'Your peak hours, best sellers, and customers who stopped coming back.' },
      ],
      note: 'Nothing on this list is charged on top of your plan without telling you first.',
    },
    founders: {
      eyebrow: 'Founder program',
      title: `Launch price for the first ${PRODUCT.founders.total} businesses`,
      lead: `We are in beta, but the system already works and is ready for its first group of businesses. The first ${PRODUCT.founders.total} businesses get the launch price. Once the spots fill up, the price goes up.`,
      perks: [
        { t: 'Launch price', d: 'The lowest the product will ever have.' },
        { t: 'Direct support', d: 'You talk to the person who builds the system, during setup and after.' },
        { t: 'You decide the next features', d: 'Your vote shapes what gets built first and how it works.' },
        { t: 'Close guidance', d: 'We review the conversations with you during the first weeks to fine-tune.' },
      ],
      setupLabel: 'Setup and launch',
      monthlyLabel: 'per month',
      monthlyPrefix: 'Then',
      priceNote: 'Price in Colombian pesos (COP). For businesses in the US, message us for a quote in USD. Includes full setup with you.',
      spots: (left, total) => `${left} of ${total} founder spots left`,
      cta: 'Reserve my spot on WhatsApp',
      fine: 'No commitment: first we talk about your business and see if it fits.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'What people usually ask',
      items: [
        { q: 'Will my customers notice it is an assistant?', a: "If they ask, the assistant honestly says it is the business's automated assistant and offers to connect them with a person. It writes short and naturally, the way people write on WhatsApp." },
        { q: 'What if it replies with something wrong?', a: 'It only replies with what you taught it, and the system blocks any price or product that is not in your catalog. When it does not know something, it hands it to you. And you can pause it with one tap from the Home screen of the panel.' },
        { q: 'Can I keep replying myself?', a: 'Yes. When you type in a chat, the assistant goes quiet in that conversation and picks it up again after the time you configure, or when you hand it back.' },
        { q: 'Do I lose my WhatsApp number?', a: 'No. It connects the official Meta way and the number stays yours.' },
        { q: 'Do I need a computer?', a: 'No. The whole panel works from your phone. Ticket printing works with any thermal printer you already have connected.' },
        { q: 'What if I change prices or run out of something?', a: 'You change it in the catalog and the assistant knows instantly. For big changes, you download your catalog in Excel, edit it, and upload it again.' },
        { q: 'What does it mean that it is in beta?', a: 'That the system already works and we have tested it with simulated businesses. Now we are looking for the first real ones, and we keep adding features with their input. That is why founders get the launch price, direct support, and a vote on what comes next.' },
        { q: 'Who helps me if I have a question?', a: 'EasyPro Digital is with you during setup and after. Email us at info@easyprodigital.com or reach us on WhatsApp.' },
      ],
    },
    final: {
      title: 'Stop losing customers because you cannot reply in time',
      lead: "Let's talk about your business and show you the assistant running with a catalog like yours.",
      cta: 'I want my founder spot',
      email: 'or email info@easyprodigital.com',
    },
  },
}
