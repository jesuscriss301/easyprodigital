// ============================================================
//  Artículos del blog de Uchuva (solo en español: /blog/<slug>/)
//
//  Para agregar uno: añade la entrada aquí. La ruta, el sitemap, los datos
//  estructurados y la lista de /blog/ salen solos de este arreglo.
//
//  Bloques del cuerpo: { h } subtítulo · { p } párrafo · { list } viñetas ·
//  { steps } lista numerada · { table: { head, rows } }.
//  Dentro de los textos: enlaces como [texto](/ruta/) y los precios de Uchuva
//  como {{setup}} y {{monthly}} (se leen de PRODUCT.price, en content.js).
// ============================================================

export const POSTS = [
  {
    slug: 'como-poner-un-chatbot-en-whatsapp',
    date: '2026-12-22',
    tag: 'Guía',
    minutes: 6,
    title: '¿Cómo poner un chatbot en WhatsApp? Gratis o a la medida de tu negocio',
    seoTitle: 'Cómo poner un chatbot en WhatsApp: gratis o a tu medida',
    description: 'Cuatro formas de poner un chatbot en WhatsApp, desde los mensajes automáticos gratis hasta un asistente que toma pedidos. Compara y elige la que te sirve.',
    answer: 'Hay cuatro formas. La más simple es activar los mensajes automáticos de WhatsApp Business, que son gratis. La segunda es probar el agente de IA de Meta, si ya aparece en tu app. La tercera es armarlo tú en una plataforma. La cuarta es conectar un asistente por la vía oficial de Meta, que además de responder puede tomar pedidos. Empieza por la primera y sube cuando se te quede corta.',
    body: [
      { h: 'Antes de empezar: ¿qué necesitas que haga?' },
      { p: 'La palabra "chatbot" se usa para cosas muy distintas. Un mensaje que dice "ya te atendemos" es automático, pero no conversa. Un menú de "1 para ventas, 2 para soporte" sigue opciones. Un asistente con inteligencia artificial entiende la pregunta y responde con la información de tu negocio.' },
      { p: 'Anota las diez preguntas que más te hacen en una semana. Si casi todas son el horario, la dirección y la lista de precios, lo gratis puede bastarte. Si son "¿tienes de pollo?", "¿cuánto vale el domicilio a mi barrio?" y "quiero dos", necesitas algo que entienda y que arme el pedido.' },
      { h: 'Opción 1: los mensajes automáticos de WhatsApp Business (gratis)' },
      { p: 'La app WhatsApp Business es gratis y trae tres ayudas que se activan en unos minutos, desde las herramientas para la empresa:' },
      { list: [
        'Mensaje de bienvenida: se envía solo cuando alguien te escribe por primera vez.',
        'Mensaje de ausencia: avisa que estás cerrado y a qué hora vuelves.',
        'Respuestas rápidas: guardas textos que repites mucho y los envías con un atajo.',
      ] },
      { p: 'Sirve si recibes pocos mensajes al día. Su límite es que no entiende lo que te preguntan: el cliente recibe el saludo y después te espera a ti.' },
      { h: 'Opción 2: el agente de IA de Meta' },
      { p: 'En junio de 2026 Meta presentó Meta Business Agent, un agente de IA que responde dentro de WhatsApp Business con la información de tu negocio. Empezar a usarlo en la app es gratis, y Meta ya vende planes de pago.' },
      { p: 'Meta lo ofrece a empresas elegibles en mercados seleccionados, y no encontramos una confirmación oficial para toda Colombia. La forma segura de saberlo es abrir tu app, entrar a Herramientas y ver si aparece. Si está, pruébalo: es la manera más barata de saber si a tus clientes les gusta que les responda un asistente.' },
      { p: 'Antes de dejarlo solo, revisa qué hace cuando no sabe algo, si te deja aprobar los pedidos y cómo te avisa que un cliente quiere hablar contigo.' },
      { h: 'Opción 3: plataformas con plan gratis' },
      { p: 'También hay plataformas para armar el chatbot tú mismo. Mira con cuidado qué significa "gratis" en cada una. Según comparativas de 2026, el plan gratis de ManyChat no incluye WhatsApp, y el de Tidio lo incluye con un límite de unas 50 conversaciones al mes. Estos planes cambian seguido, así que confirma en la página de cada una antes de decidir.' },
      { p: 'Cuenta también tu tiempo: tú diseñas las respuestas, las pruebas y las corriges.' },
      { h: 'Opción 4: un asistente conectado por la vía oficial' },
      { p: 'Aquí el asistente se conecta a la plataforma oficial de WhatsApp para empresas. Alguien lo instala, carga tu catálogo y le enseña tus horarios, domicilios y políticas. Tiene un costo, y a cambio puede tomar el pedido completo y dejarlo listo para que tú lo apruebes.' },
      { p: 'Es el camino de [Uchuva](/como-funciona/): responde con lo que tú le enseñaste, revisa que cada precio exista en tu catálogo y te pasa el chat cuando un cliente necesita una persona. Hoy funciona mejor para negocios que venden productos con precio fijo, como restaurantes, panaderías y tiendas. Si trabajas con citas o reservas, todavía no es para ti: esa parte está en construcción.' },
      { h: 'Comparación rápida' },
      { table: {
        head: ['Opción', 'Costo', '¿Entiende la pregunta?', 'Te sirve si…'],
        rows: [
          ['Mensajes automáticos de la app', 'Gratis', 'No', 'Recibes pocos mensajes y contestas tú'],
          ['Agente de IA de Meta', 'Gratis para empezar', 'Sí', 'Ya aparece en tu app y quieres probar'],
          ['Plataforma que armas tú', 'Gratis con límites o mensualidad', 'Depende del plan', 'Tienes tiempo para configurarla'],
          ['Asistente instalado contigo', 'Instalación y mensualidad', 'Sí', 'Vendes por WhatsApp todos los días'],
        ],
      } },
      { h: 'Cómo ponerlo, paso a paso' },
      { steps: [
        'Pasa tu número a WhatsApp Business, si todavía usas el WhatsApp normal.',
        'Escribe las diez preguntas que más te hacen, con la respuesta exacta que darías tú.',
        'Ordena tu lista de productos con precios al día. Un asistente con precios viejos responde precios viejos.',
        'Decide qué casos atiendes tú siempre: quejas, devoluciones, comprobantes de pago.',
        'Elige una opción de esta guía y pruébala con preguntas difíciles antes de que hable con un cliente.',
        'Los primeros días, lee las conversaciones y corrige lo que haga falta.',
      ] },
      { h: 'Tres errores que salen caros' },
      { list: [
        'Usar aplicaciones no oficiales que piden escanear tu código QR. Van contra las reglas de WhatsApp y pueden hacerte perder el número.',
        'Dejar que confirme pagos solo. Un comprobante se puede falsificar: revísalo tú en tu cuenta.',
        'Esconder que es un asistente. Si el cliente pregunta, dile la verdad y ofrécele una persona.',
      ] },
    ],
    faq: [
      { q: '¿Cuál es el mejor chatbot para WhatsApp gratis?', a: 'Para empezar, los mensajes automáticos de la app WhatsApp Business: no cuestan nada y no tienes que contratar a nadie. Si en tu app ya aparece el agente de IA de Meta, es el siguiente paso, porque sí entiende las preguntas.' },
      { q: '¿Puedo crear mi propio chatbot sin saber programar?', a: 'Sí. Las plataformas para armar chatbots funcionan con bloques y plantillas. Lo que más tiempo toma es escribir buenas respuestas y mantener los precios al día.' },
      { q: '¿Pierdo mi número si conecto un chatbot?', a: 'Por la vía oficial de Meta, el número sigue siendo tuyo. Pregunta siempre cómo se conecta, y evita las herramientas no oficiales.' },
      { q: '¿El chatbot puede tomar pedidos?', a: 'Los mensajes automáticos no. Un asistente conectado a tu catálogo sí puede armar el pedido con productos, dirección y forma de pago. Lo sano es que tú lo apruebes antes de prepararlo.' },
    ],
    related: ['cuanto-cuesta-un-bot-para-whatsapp'],
    sources: [
      { t: 'Qué es Meta Business Agent (Aunoa)', u: 'https://aunoa.ai/blog/que-es-meta-business-agent-el-agente-de-ia-de-whatsapp-explicado/' },
      { t: 'Meta Business Agent y las pymes en Colombia (Think TIC)', u: 'https://thinktic.co/blog/2026/10/14/meta-business-agent-whatsapp-cuanto-cuesta-pyme-colombia/' },
      { t: 'Comparativa de chatbots de WhatsApp (Hackceleration)', u: 'https://hackceleration.com/labs/best/whatsapp-chatbot' },
    ],
  },
  {
    slug: 'cuanto-cuesta-un-bot-para-whatsapp',
    date: '2026-12-22',
    tag: 'Precios',
    minutes: 5,
    title: '¿Cuánto cuesta un bot para WhatsApp en Colombia? Precios y cobros de Meta',
    seoTitle: '¿Cuánto cuesta un bot para WhatsApp en Colombia? 2026',
    description: 'Cuánto cuesta un bot para WhatsApp en Colombia: lo gratis, la instalación, la mensualidad y lo que Meta cobra por mensaje desde octubre de 2026.',
    answer: 'Puede costar cero si te bastan los mensajes automáticos de WhatsApp Business. Un asistente instalado para tu negocio tiene dos pagos: la instalación y una mensualidad. Uchuva cuesta {{setup}} de instalación y {{monthly}} al mes en su precio de lanzamiento. Aparte están los mensajes que cobra Meta, que en Colombia son muy baratos cuando solo respondes.',
    body: [
      { h: 'Los tres pagos de un bot de WhatsApp' },
      { p: 'Cuando compares cotizaciones, separa siempre estas tres partes. Muchas sorpresas vienen de que una cotización solo menciona la primera.' },
      { list: [
        'Instalación: conectar tu número, cargar tus productos y enseñarle tu negocio. Se paga una vez.',
        'Mensualidad: el sistema funcionando, el soporte y los ajustes.',
        'Mensajes de Meta: lo que cobra la dueña de WhatsApp por usar su plataforma para empresas.',
      ] },
      { h: 'Rangos de precio según lo que necesites' },
      { table: {
        head: ['Opción', 'Instalación', 'Mensualidad'],
        rows: [
          ['Mensajes automáticos de WhatsApp Business', 'Gratis', 'Gratis'],
          ['Uchuva, precio de lanzamiento', '{{setup}} COP', '{{monthly}} COP'],
          ['Agente a la medida con EasyPro Digital', '600 a 2.500 USD', '120 a 500 USD'],
        ],
      } },
      { p: 'La diferencia está en el trabajo que hay detrás. Uchuva es un producto listo para negocios que venden con precio fijo: se instala, se carga tu catálogo y arranca. Un agente a la medida se construye para un caso particular, por ejemplo conectarse con tu CRM o seguir un proceso propio. Si eso es lo tuyo, aquí explicamos [cuánto cuesta un agente de IA para una empresa](https://easyprodigital.com/es/blog/cuanto-cuesta-un-agente-de-ia-para-empresas/).' },
      { h: 'Lo que cobra Meta por mensaje' },
      { p: 'Esto cambió el 1 de octubre de 2026, así que desconfía de las guías anteriores a esa fecha. Hoy, cuando usas la plataforma oficial para empresas:' },
      { list: [
        'Lo que te escriben tus clientes no se cobra.',
        'Las primeras 1.000 respuestas del mes por número son gratis.',
        'Desde la respuesta 1.001, cada una cuesta 0,0008 USD en Colombia, cerca de 3 pesos.',
        'Los mensajes de promoción que envías tú cuestan 0,0125 USD cada uno, cerca de 46 pesos.',
      ] },
      { p: 'Un ejemplo: si tu bot envía 5.000 respuestas en un mes, las primeras 1.000 son gratis y pagas 4.000. Son 3,20 USD, unos 11.800 pesos. En cambio, enviar una promoción a 5.000 contactos cuesta 62,50 USD, unos 230.000 pesos.' },
      { p: 'La app WhatsApp Business que usas en el celular no tiene cobro por mensaje. Estas tarifas son para la plataforma a la que se conectan los asistentes.' },
      { h: '¿Vale la pena para tu negocio?' },
      { p: 'Haz la cuenta con tus números. Divide la mensualidad entre lo que ganas en un pedido promedio. El resultado es cuántos pedidos adicionales necesitas al mes para pagarla.' },
      { p: 'Por ejemplo, si en cada pedido te quedan 12.000 pesos, una mensualidad de 60.000 se paga con cinco pedidos que hoy pierdes por no contestar a tiempo. Si recibes tres mensajes al día y los contestas todos, todavía no lo necesitas.' },
      { h: 'Qué preguntar antes de pagar' },
      { list: [
        '¿La conexión es por la vía oficial de Meta?',
        '¿Quién paga los mensajes de Meta y dónde veo el consumo?',
        '¿Qué incluye la instalación? ¿Cargan ustedes mi catálogo?',
        '¿Qué hace el bot cuando no sabe una respuesta?',
        '¿Puedo pausarlo y contestar yo cuando quiera?',
        '¿Qué pasa con mi número y mis datos si cancelo?',
      ] },
      { p: 'Si te responden con claridad estas seis preguntas, vas bien. Si te dicen que todo está incluido y no mencionan a Meta, pide que te lo escriban.' },
    ],
    faq: [
      { q: '¿Hay bots de WhatsApp gratis?', a: 'Sí, con límites. Los mensajes automáticos de WhatsApp Business son gratis, pero no entienden las preguntas. Algunas plataformas tienen planes gratis con pocas conversaciones al mes.' },
      { q: '¿Meta cobra por cada mensaje?', a: 'Solo en la plataforma para empresas a la que se conectan los asistentes. Las primeras 1.000 respuestas del mes por número son gratis, y después cada una cuesta 0,0008 USD en Colombia. Las promociones se cobran desde la primera.' },
      { q: '¿Puedo pagar Uchuva en pesos colombianos?', a: 'Sí. El precio está en pesos: {{setup}} de instalación y {{monthly}} al mes en el precio de lanzamiento.' },
      { q: '¿Por qué cobran instalación?', a: 'Porque hay que verificar tu negocio en Meta, conectar el número, cargar los productos, enseñarle tus políticas y probar antes de que responda a un cliente.' },
    ],
    related: ['como-poner-un-chatbot-en-whatsapp'],
    sources: [
      { t: 'Precio de WhatsApp API en Colombia (CRM.com.co)', u: 'https://www.crm.com.co/precio-whatsapp-api-colombia-2026/' },
      { t: 'Tarifas de Meta por mensaje, desde octubre de 2026 (EdTools)', u: 'https://edtools.co/blog/tarifas-whatsapp-business-api-2026.html' },
      { t: 'El cambio del 1 de octubre explicado (Bigin)', u: 'https://www.bigin.com/articles/whatsapp-business-api-pricing-update.html' },
    ],
  },
]

export const postKey = (slug) => `post:${slug}`
export const postByKey = (key) => POSTS.find((p) => postKey(p.slug) === key)
