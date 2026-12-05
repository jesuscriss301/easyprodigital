// Contenido de las páginas de la categoría "APIs y MCP" (parte 1: integraciones con terceros).
export default {
  'recurring-payments-integration': {
    es: {
      pitch: 'Cada pago aprobado actualiza tu sistema, activa el servicio y le avisa al cliente. Las suscripciones se cobran solas cada mes.',
      pros: [
        'Cobras mensualidades sin perseguir a nadie.',
        'El acceso se activa o se pausa solo según el pago.',
        'Conciliación automática entre pasarela y sistema.',
        'Menos clientes que se van por un cobro fallido.',
        'Ingresos recurrentes más predecibles.',
      ],
      gets: [
        'Conexión de pagos y suscripciones con tu sistema.',
        'Planes, periodos de prueba y cupones.',
        'Reintentos y avisos cuando una tarjeta falla.',
        'Activación y suspensión automática del servicio.',
        'Reporte de ingresos recurrentes.',
      ],
      niches: [
        ['Gimnasios y estudios', 'Membresía mensual con acceso que se pausa si no paga.'],
        ['SaaS', 'Planes por usuario con cobro y factura automáticos.'],
        ['Academias en línea', 'Suscripción a cursos con acceso inmediato.'],
        ['Clubes de suscripción', 'Cajas mensuales de productos con cobro automático.'],
      ],
      case: {
        biz: 'Un estudio de yoga que cobraba mensualidades por transferencia.',
        steps: [
          ['Semana 2', 'Se activan los planes mensuales con cobro automático.'],
          ['Mes 1', 'Las alumnas reciben el recordatorio y el recibo sin que nadie lo envíe.'],
          ['Mes 3', 'Los reintentos automáticos recuperan cobros que antes se perdían.'],
          ['Mes 6', 'La dueña sabe con anticipación cuánto va a recibir cada mes.'],
        ],
      },
      faq: [
        ['¿Qué pasa si la tarjeta del cliente falla?', 'El sistema reintenta el cobro, avisa al cliente y pausa el servicio solo si no se resuelve.'],
        ['¿Puedo ofrecer periodos de prueba?', 'Sí, con días gratis, cupones y cambios de plan.'],
      ],
    },
    en: {
      pitch: 'Every approved payment updates your system, activates the service and notifies the customer. Subscriptions bill themselves every month.',
      pros: [
        'Collect monthly fees without chasing anyone.',
        'Access turns on or pauses automatically based on payment.',
        'Automatic reconciliation between processor and system.',
        'Fewer customers lost to a failed charge.',
        'More predictable recurring revenue.',
      ],
      gets: [
        'Payments and subscriptions connected to your system.',
        'Plans, free trials and coupons.',
        'Retries and alerts when a card fails.',
        'Automatic service activation and suspension.',
        'A recurring revenue report.',
      ],
      niches: [
        ['Gyms and studios', 'Monthly membership that pauses access if unpaid.'],
        ['SaaS', 'Per-seat plans with automatic billing and invoices.'],
        ['Online courses', 'Course subscriptions with instant access.'],
        ['Subscription boxes', 'Monthly product boxes billed automatically.'],
      ],
      case: {
        biz: 'A yoga studio collecting monthly fees by bank transfer.',
        steps: [
          ['Week 2', 'Monthly plans with automatic billing go live.'],
          ['Month 1', 'Students get reminders and receipts without anyone sending them.'],
          ['Month 3', 'Automatic retries recover charges that used to be lost.'],
          ['Month 6', 'The owner knows in advance what she will collect each month.'],
        ],
      },
      faq: [
        ['What if a customer’s card fails?', 'The system retries, notifies the customer and pauses service only if it isn’t resolved.'],
        ['Can I offer free trials?', 'Yes, with trial days, coupons and plan changes.'],
      ],
    },
  },

  'accounting-software-integration': {
    es: {
      pitch: 'Tus ventas, compras y pagos pasan solos a Siigo, Alegra o World Office. Tu contabilidad al día sin digitar y tu contador te lo agradece.',
      pros: [
        'Contabilidad al día todos los días, no solo al cierre.',
        'Menos horas pagadas en digitación.',
        'Menos errores en cuentas e impuestos.',
        'Información lista para declarar a tiempo.',
        'Sabes tu utilidad real sin esperar al contador.',
      ],
      gets: [
        'Conexión de tu tienda, sistema o banco con tu software contable.',
        'Reglas de cuentas, centros de costo e impuestos.',
        'Sincronización de clientes, productos y facturas.',
        'Reporte de diferencias para revisar.',
        'Pruebas con tu contador antes de activar.',
      ],
      niches: [
        ['Tiendas en línea', 'Cada venta llega a la contabilidad con su factura.'],
        ['Restaurantes', 'Cierre de caja diario contabilizado automáticamente.'],
        ['Empresas de servicios', 'Facturación recurrente sincronizada.'],
        ['Firmas contables', 'Información de varios clientes sin digitar.'],
      ],
      case: {
        biz: 'Una tienda en línea cuyo contador pasaba días digitando ventas al cierre del mes.',
        steps: [
          ['Semana 3', 'Se conecta la tienda con el software contable y se revisan las reglas con el contador.'],
          ['Mes 1', 'Las ventas aparecen en la contabilidad el mismo día.'],
          ['Mes 3', 'El cierre de mes se hace en una fracción del tiempo.'],
          ['Mes 6', 'El dueño revisa su utilidad cada semana y ajusta precios a tiempo.'],
        ],
      },
      faq: [
        ['¿Con qué programas contables trabajas?', 'Siigo, Alegra, World Office, QuickBooks y otros con API o importación de archivos.'],
        ['¿Mi contador tiene que hacer algo?', 'Solo validar las reglas de cuentas al inicio. Después recibe todo listo.'],
      ],
    },
    en: {
      pitch: 'Your sales, purchases and payments flow into your accounting software on their own. Books up to date without typing, and a happier accountant.',
      pros: [
        'Books current every day, not only at close.',
        'Fewer billable hours spent on data entry.',
        'Fewer account and tax errors.',
        'Data ready to file on time.',
        'Know your real profit without waiting for your accountant.',
      ],
      gets: [
        'A connection between your store, system or bank and your accounting software.',
        'Account, cost center and tax rules.',
        'Sync of customers, products and invoices.',
        'A discrepancy report to review.',
        'Testing with your accountant before going live.',
      ],
      niches: [
        ['Online stores', 'Every sale reaches the books with its invoice.'],
        ['Restaurants', 'Daily register close posted automatically.'],
        ['Service companies', 'Recurring billing kept in sync.'],
        ['Accounting firms', 'Data from many clients without typing.'],
      ],
      case: {
        biz: 'An online store whose accountant spent days entering sales at month-end.',
        steps: [
          ['Week 3', 'The store connects to the accounting software and the rules are checked with the accountant.'],
          ['Month 1', 'Sales appear in the books the same day.'],
          ['Month 3', 'Month-end close takes a fraction of the time.'],
          ['Month 6', 'The owner checks profit weekly and adjusts prices in time.'],
        ],
      },
      faq: [
        ['Which accounting tools do you work with?', 'QuickBooks, Xero, Siigo, Alegra and others with an API or file import.'],
        ['Does my accountant have to do anything?', 'Only approve the account rules at the start. After that, everything arrives ready.'],
      ],
    },
  },

  'crm-integration': {
    es: {
      pitch: 'Cada contacto de tu web, WhatsApp, Instagram o anuncios entra solo al CRM con su historial, y ningún cliente se te escapa.',
      pros: [
        'Ningún interesado queda sin seguimiento.',
        'Tus vendedores ven toda la conversación antes de llamar.',
        'Sabes qué canal trae los clientes que sí compran.',
        'Tareas y recordatorios automáticos para cada etapa.',
        'Pronósticos de ventas basados en datos reales.',
      ],
      gets: [
        'Configuración o conexión de tu CRM (HubSpot, Pipedrive, Zoho u Odoo).',
        'Entrada automática de contactos desde web, WhatsApp y redes.',
        'Etapas de venta y tareas automáticas.',
        'Asignación de contactos por vendedor o zona.',
        'Tablero de ventas.',
      ],
      niches: [
        ['Inmobiliarias', 'Interesados de portales y web en un solo embudo.'],
        ['Concesionarios', 'Seguimiento de cotizaciones hasta la compra.'],
        ['Empresas B2B', 'Oportunidades con valor y fecha estimada de cierre.'],
        ['Clínicas estéticas', 'Valoraciones y tratamientos con seguimiento.'],
      ],
      case: {
        biz: 'Una inmobiliaria que recibía interesados por cinco canales y los anotaba en una libreta.',
        steps: [
          ['Semana 3', 'Se conectan web, portales y WhatsApp al CRM.'],
          ['Mes 1', 'Cada interesado recibe respuesta y un asesor asignado en minutos.'],
          ['Mes 3', 'Los recordatorios hacen que nadie quede sin una segunda llamada.'],
          ['Mes 6', 'La gerencia sabe qué portal trae los cierres y reparte mejor la pauta.'],
        ],
      },
      faq: [
        ['¿Qué CRM me recomiendas?', 'Depende del tamaño de tu equipo y tu presupuesto. Te comparo opciones; a veces uno gratuito es suficiente.'],
        ['¿Se puede conectar WhatsApp al CRM?', 'Sí, con la API oficial de WhatsApp las conversaciones quedan en la ficha del cliente.'],
      ],
    },
    en: {
      pitch: 'Every lead from your website, WhatsApp, social media or ads lands in your CRM with its history, so no customer slips away.',
      pros: [
        'No lead goes without follow-up.',
        'Reps see the whole conversation before calling.',
        'Know which channel brings customers who actually buy.',
        'Automatic tasks and reminders for each stage.',
        'Sales forecasts based on real data.',
      ],
      gets: [
        'Setup or integration of your CRM (HubSpot, Pipedrive, Zoho or Odoo).',
        'Automatic lead capture from web, messaging and social.',
        'Sales stages and automatic tasks.',
        'Lead assignment by rep or territory.',
        'A sales dashboard.',
      ],
      niches: [
        ['Real estate', 'Portal and website leads in one pipeline.'],
        ['Car dealerships', 'Quote follow-up through to purchase.'],
        ['B2B companies', 'Deals with value and expected close date.'],
        ['Med spas', 'Consultations and treatments with follow-up.'],
      ],
      case: {
        biz: 'A real estate agency getting leads from five channels and writing them in a notebook.',
        steps: [
          ['Week 3', 'Website, portals and messaging connect to the CRM.'],
          ['Month 1', 'Every lead gets a reply and an assigned agent within minutes.'],
          ['Month 3', 'Reminders make sure every lead gets a second call.'],
          ['Month 6', 'Management knows which portal drives closings and budgets ads better.'],
        ],
      },
      faq: [
        ['Which CRM do you recommend?', 'It depends on team size and budget. I compare options; sometimes a free one is enough.'],
        ['Can WhatsApp connect to the CRM?', 'Yes, with the official WhatsApp API conversations are saved on the customer record.'],
      ],
    },
  },

  'ecommerce-marketplace-integration': {
    es: {
      pitch: 'Vendes en tu web, Shopify, WooCommerce o Mercado Libre y todos descuentan del mismo inventario al instante. Un inventario, todas tus tiendas.',
      pros: [
        'No vuelves a vender algo que ya no tienes.',
        'Subes un producto una vez y aparece en todos los canales.',
        'Precios coherentes en todas partes.',
        'Pedidos de todos los canales en un solo lugar.',
        'Abres canales nuevos sin más trabajo.',
      ],
      gets: [
        'Conexión de tus tiendas y marketplaces a un inventario central.',
        'Sincronización de productos, precios y existencias.',
        'Pedidos centralizados para despacho.',
        'Alertas de existencias bajas.',
        'Reporte de ventas por canal.',
      ],
      niches: [
        ['Tiendas de tecnología', 'Web propia y Mercado Libre sin ventas dobles.'],
        ['Marcas de ropa', 'Shopify, Instagram y tienda física con un solo stock.'],
        ['Repuestos', 'Catálogos grandes publicados en varios marketplaces.'],
        ['Distribuidores', 'Venta al por mayor y al detal desde el mismo inventario.'],
      ],
      case: {
        biz: 'Una tienda de accesorios para celular que vendía en Mercado Libre y en su web.',
        steps: [
          ['Semana 2', 'Se conectan ambos canales a un inventario central.'],
          ['Mes 1', 'Desaparecen las cancelaciones por falta de producto.'],
          ['Mes 3', 'Se agrega un tercer canal en días, sin cargar productos de nuevo.'],
          ['Mes 6', 'El reporte por canal muestra dónde conviene invertir en publicidad.'],
        ],
      },
      faq: [
        ['¿Funciona con Shopify y WooCommerce?', 'Sí, y con Mercado Libre y otros marketplaces que tienen API.'],
        ['¿Qué pasa si vendo en la tienda física?', 'Se puede conectar el punto de venta para que también descuente del mismo inventario.'],
      ],
    },
    en: {
      pitch: 'Sell on your website, Shopify, WooCommerce or marketplaces and every channel pulls from the same inventory instantly. One inventory, every store.',
      pros: [
        'Never sell something you no longer have.',
        'Add a product once and it appears everywhere.',
        'Consistent prices across channels.',
        'Orders from every channel in one place.',
        'Open new channels without extra work.',
      ],
      gets: [
        'Your stores and marketplaces connected to a central inventory.',
        'Sync of products, prices and stock.',
        'Centralized orders for fulfillment.',
        'Low-stock alerts.',
        'Sales by channel report.',
      ],
      niches: [
        ['Electronics stores', 'Own website and marketplace with no double sales.'],
        ['Clothing brands', 'Shopify, Instagram and a physical store on one stock.'],
        ['Auto parts', 'Large catalogs published across marketplaces.'],
        ['Distributors', 'Wholesale and retail from the same inventory.'],
      ],
      case: {
        biz: 'A phone accessories store selling on a marketplace and its own website.',
        steps: [
          ['Week 2', 'Both channels connect to a central inventory.'],
          ['Month 1', 'Out-of-stock cancellations disappear.'],
          ['Month 3', 'A third channel is added in days without re-uploading products.'],
          ['Month 6', 'The channel report shows where ad spend pays off.'],
        ],
      },
      faq: [
        ['Does it work with Shopify and WooCommerce?', 'Yes, plus Amazon, eBay, Mercado Libre and other marketplaces with an API.'],
        ['What about my physical store?', 'The POS can be connected so it pulls from the same inventory too.'],
      ],
    },
  },

  'shipping-integration': {
    es: {
      pitch: 'Cada pedido genera su guía de envío y el número de rastreo le llega al cliente por WhatsApp o correo, sin que tú hagas nada.',
      pros: [
        'Despachas más rápido.',
        'Se acaban las llamadas de "¿dónde está mi pedido?".',
        'Comparas tarifas y eliges la transportadora más barata.',
        'Menos errores de dirección.',
        'Historial de envíos y novedades en un solo lugar.',
      ],
      gets: [
        'Conexión con transportadoras o agregadores de envíos.',
        'Generación automática de guías y rótulos.',
        'Aviso de rastreo al cliente.',
        'Cotización de envío en el carrito.',
        'Reporte de novedades y devoluciones.',
      ],
      niches: [
        ['Tiendas en línea', 'Guía generada al confirmar el pago.'],
        ['Marcas de cosméticos', 'Envíos nacionales con rastreo automático.'],
        ['Distribuidores B2B', 'Despachos a clientes de varias ciudades.'],
        ['Emprendimientos de Instagram', 'Menos tiempo en la oficina de la transportadora.'],
      ],
      case: {
        biz: 'Una marca de cosméticos que llenaba guías a mano cada tarde.',
        steps: [
          ['Semana 2', 'Se conecta la tienda con un agregador de envíos.'],
          ['Mes 1', 'Las guías se generan solas y el cliente recibe el rastreo por WhatsApp.'],
          ['Mes 2', 'Bajan las preguntas por el estado del pedido.'],
          ['Mes 6', 'La comparación de tarifas reduce el costo promedio de envío.'],
        ],
      },
      faq: [
        ['¿Con qué transportadoras funciona?', 'Con las que tienen API o a través de agregadores que reúnen varias.'],
        ['¿Puedo cobrar el envío en el carrito?', 'Sí, con cotización según el destino y el peso.'],
      ],
    },
    en: {
      pitch: 'Every order generates its shipping label and the tracking number reaches the customer by text or email, without you lifting a finger.',
      pros: [
        'Ship faster.',
        'No more “where is my order?” calls.',
        'Compare rates and pick the cheapest carrier.',
        'Fewer address errors.',
        'Shipment history and issues in one place.',
      ],
      gets: [
        'Integration with carriers or shipping platforms.',
        'Automatic label generation.',
        'Tracking updates for customers.',
        'Shipping quotes at checkout.',
        'An issues and returns report.',
      ],
      niches: [
        ['Online stores', 'A label created as soon as payment clears.'],
        ['Beauty brands', 'Nationwide shipping with automatic tracking.'],
        ['B2B distributors', 'Shipments to customers in many cities.'],
        ['Instagram brands', 'Less time at the shipping counter.'],
      ],
      case: {
        biz: 'A cosmetics brand filling in shipping labels by hand every afternoon.',
        steps: [
          ['Week 2', 'The store connects to a shipping platform.'],
          ['Month 1', 'Labels generate automatically and customers get tracking by text.'],
          ['Month 2', 'Order status questions drop.'],
          ['Month 6', 'Rate comparison lowers the average shipping cost.'],
        ],
      },
      faq: [
        ['Which carriers does it support?', 'Any with an API, or through shipping platforms that bundle several carriers.'],
        ['Can I charge shipping at checkout?', 'Yes, with quotes based on destination and weight.'],
      ],
    },
  },

  'google-apps-integration': {
    es: {
      pitch: 'Citas que llegan solas a tu Google Calendar, reportes que se llenan en Google Sheets y archivos ordenados en Drive. Tu negocio conectado a Google.',
      pros: [
        'Aprovechas las herramientas de Google que ya pagas.',
        'Tus datos se actualizan solos.',
        'Todo el equipo ve la misma información.',
        'Sin instalar programas nuevos.',
        'Crece contigo hacia un sistema más grande cuando lo necesites.',
      ],
      gets: [
        'Conexión de tu web o sistema con Calendar, Sheets, Drive o Maps.',
        'Reservas que crean eventos en el calendario correcto.',
        'Hojas que se llenan y actualizan automáticamente.',
        'Carpetas y documentos creados según plantillas.',
        'Permisos y accesos ordenados.',
      ],
      niches: [
        ['Profesionales independientes', 'Agenda en línea conectada a su Google Calendar.'],
        ['Equipos de ventas', 'Cotizaciones registradas en una hoja compartida.'],
        ['Agencias', 'Carpeta de Drive creada para cada cliente nuevo.'],
        ['Empresas de domicilios', 'Rutas y direcciones con Google Maps.'],
      ],
      case: {
        biz: 'Una psicóloga que agendaba citas por WhatsApp y las pasaba a su calendario a mano.',
        steps: [
          ['Semana 1', 'Se activa la reserva en línea conectada a su Google Calendar.'],
          ['Mes 1', 'Las citas llegan solas con enlace de videollamada.'],
          ['Mes 2', 'Una hoja de Sheets registra pacientes y pagos automáticamente.'],
          ['Mes 6', 'Ella dedica a consulta el tiempo que gastaba organizando la agenda.'],
        ],
      },
      faq: [
        ['¿Necesito Google Workspace pagado?', 'No siempre. Muchas integraciones funcionan con cuentas gratuitas, aunque Workspace da más control.'],
        ['¿Mis datos están seguros?', 'Sí. Se usan permisos mínimos y los datos se quedan en tu cuenta de Google.'],
      ],
    },
    en: {
      pitch: 'Appointments that land in Google Calendar, reports that fill themselves in Google Sheets and files organized in Drive. Your business, connected to Google.',
      pros: [
        'Get more from the Google tools you already pay for.',
        'Your data updates on its own.',
        'The whole team sees the same information.',
        'No new software to install.',
        'Grows with you into a bigger system when you need it.',
      ],
      gets: [
        'Your website or system connected to Calendar, Sheets, Drive or Maps.',
        'Bookings that create events on the right calendar.',
        'Sheets that fill and update automatically.',
        'Folders and documents created from templates.',
        'Organized permissions and access.',
      ],
      niches: [
        ['Independent professionals', 'Online booking connected to Google Calendar.'],
        ['Sales teams', 'Quotes logged in a shared sheet.'],
        ['Agencies', 'A Drive folder created for every new client.'],
        ['Delivery companies', 'Routes and addresses with Google Maps.'],
      ],
      case: {
        biz: 'A therapist who booked sessions by text and copied them to her calendar by hand.',
        steps: [
          ['Week 1', 'Online booking connected to Google Calendar goes live.'],
          ['Month 1', 'Sessions arrive on their own with a video call link.'],
          ['Month 2', 'A Google Sheet logs clients and payments automatically.'],
          ['Month 6', 'She spends on sessions the time she used to spend managing her calendar.'],
        ],
      },
      faq: [
        ['Do I need paid Google Workspace?', 'Not always. Many integrations work with free accounts, though Workspace gives more control.'],
        ['Is my data safe?', 'Yes. Minimal permissions are used and data stays in your Google account.'],
      ],
    },
  },

  'social-media-integration': {
    es: {
      pitch: 'Publica, responde y mide Instagram, Facebook y TikTok desde un solo lugar, con respuestas automáticas a los mensajes y comentarios más comunes.',
      pros: [
        'Ahorras horas entrando a cada red por separado.',
        'Ningún mensaje directo queda sin respuesta.',
        'Publicaciones programadas con semanas de anticipación.',
        'Sabes qué contenido trae clientes, no solo me gusta.',
        'Los interesados de redes pasan a tu CRM.',
      ],
      gets: [
        'Conexión de tus cuentas de negocio.',
        'Calendario y programación de publicaciones.',
        'Respuestas automáticas a mensajes y comentarios frecuentes.',
        'Envío de interesados al CRM o a WhatsApp.',
        'Reporte mensual de resultados.',
      ],
      niches: [
        ['Restaurantes', 'Menú del día publicado solo y respuestas sobre horarios.'],
        ['Tiendas de moda', 'Comentarios con "precio" respondidos con el enlace del producto.'],
        ['Clínicas estéticas', 'Mensajes de valoración enviados al agendamiento.'],
        ['Marcas personales', 'Contenido programado y medición de lo que funciona.'],
      ],
      case: {
        biz: 'Una tienda de ropa que perdía ventas porque no alcanzaba a responder los mensajes de Instagram.',
        steps: [
          ['Semana 2', 'Se activan respuestas automáticas a "precio" y "envíos" con enlace a la tienda.'],
          ['Mes 1', 'Los mensajes con intención de compra llegan priorizados al equipo.'],
          ['Mes 3', 'Las publicaciones se programan cada lunes para toda la semana.'],
          ['Mes 6', 'El reporte muestra qué tipo de publicación genera más ventas.'],
        ],
      },
      faq: [
        ['¿Las respuestas automáticas parecen robot?', 'Se escriben con tu tono y siempre se puede pasar a una persona.'],
        ['¿Funciona con TikTok?', 'Sí para programar y medir; las funciones de mensajes dependen de lo que permite cada red.'],
      ],
    },
    en: {
      pitch: 'Post, reply and measure Instagram, Facebook and TikTok from one place, with automatic replies to the most common messages and comments.',
      pros: [
        'Save hours of logging into each network separately.',
        'No direct message goes unanswered.',
        'Posts scheduled weeks in advance.',
        'Know which content brings customers, not just likes.',
        'Social leads move into your CRM.',
      ],
      gets: [
        'Your business accounts connected.',
        'A content calendar and post scheduling.',
        'Automatic replies to frequent messages and comments.',
        'Leads sent to your CRM or messaging.',
        'A monthly results report.',
      ],
      niches: [
        ['Restaurants', 'Daily specials posted automatically and hours questions answered.'],
        ['Fashion stores', 'Comments asking “price” answered with the product link.'],
        ['Med spas', 'Consultation requests sent to booking.'],
        ['Personal brands', 'Scheduled content and tracking of what works.'],
      ],
      case: {
        biz: 'A clothing store losing sales because it couldn’t keep up with Instagram messages.',
        steps: [
          ['Week 2', 'Automatic replies to “price” and “shipping” go live with a store link.'],
          ['Month 1', 'Messages with buying intent reach the team first.'],
          ['Month 3', 'Posts are scheduled every Monday for the whole week.'],
          ['Month 6', 'The report shows which post types drive the most sales.'],
        ],
      },
      faq: [
        ['Do automatic replies sound robotic?', 'They are written in your voice and can always hand off to a person.'],
        ['Does it work with TikTok?', 'Yes for scheduling and analytics; messaging features depend on what each network allows.'],
      ],
    },
  },

  'e-signature-integration': {
    es: {
      pitch: 'Tu cliente firma contratos, autorizaciones y propuestas desde el celular en minutos, sin imprimir, escanear ni ir a una oficina.',
      pros: [
        'Cierras negocios el mismo día.',
        'Ahorras papel, mensajería y desplazamientos.',
        'Cada firma queda con fecha, hora y evidencia.',
        'Sabes quién firmó y quién falta.',
        'Los documentos firmados se archivan solos.',
      ],
      gets: [
        'Integración de firma electrónica en tu sistema o web.',
        'Plantillas de documentos con datos del cliente.',
        'Recordatorios a quien no ha firmado.',
        'Archivo automático del documento firmado.',
        'Asesoría sobre el tipo de firma adecuada para cada documento.',
      ],
      niches: [
        ['Inmobiliarias', 'Contratos de arriendo firmados por arrendatario y codeudor a distancia.'],
        ['Abogados', 'Poderes y contratos de honorarios sin citas presenciales.'],
        ['Agencias y consultoras', 'Propuestas aceptadas con firma en un clic.'],
        ['Recursos humanos', 'Contratos laborales y otrosíes firmados en línea.'],
      ],
      case: {
        biz: 'Una inmobiliaria que tardaba días en reunir las firmas de cada contrato de arriendo.',
        steps: [
          ['Semana 2', 'Se integra la firma electrónica con las plantillas de contrato.'],
          ['Mes 1', 'Arrendatarios y codeudores firman desde el celular el mismo día.'],
          ['Mes 3', 'Los contratos firmados quedan archivados en la ficha del inmueble.'],
          ['Mes 6', 'La inmobiliaria cierra arriendos más rápido que la competencia.'],
        ],
      },
      faq: [
        ['¿La firma electrónica es válida legalmente?', 'En Colombia la Ley 527 de 1999 reconoce la firma electrónica. Te ayudo a elegir el nivel adecuado según el documento.'],
        ['¿El cliente necesita instalar algo?', 'No. Recibe un enlace y firma desde el navegador del celular.'],
      ],
    },
    en: {
      pitch: 'Customers sign contracts, authorizations and proposals from their phone in minutes, with no printing, scanning or office visits.',
      pros: [
        'Close deals the same day.',
        'Save paper, couriers and trips.',
        'Every signature carries a date, time and audit trail.',
        'See who has signed and who hasn’t.',
        'Signed documents file themselves.',
      ],
      gets: [
        'E-signature integrated into your system or website.',
        'Document templates filled with customer data.',
        'Reminders to pending signers.',
        'Automatic filing of signed documents.',
        'Guidance on the right signature type for each document.',
      ],
      niches: [
        ['Real estate', 'Leases signed remotely by tenants and guarantors.'],
        ['Law firms', 'Engagement letters without in-person meetings.'],
        ['Agencies and consultancies', 'Proposals accepted with one-click signing.'],
        ['HR teams', 'Employment contracts and amendments signed online.'],
      ],
      case: {
        biz: 'A property manager that took days to collect every lease signature.',
        steps: [
          ['Week 2', 'E-signature is integrated with the lease templates.'],
          ['Month 1', 'Tenants and guarantors sign from their phones the same day.'],
          ['Month 3', 'Signed leases are filed on each property record.'],
          ['Month 6', 'The company closes leases faster than competitors.'],
        ],
      },
      faq: [
        ['Are electronic signatures legally valid?', 'In the US the ESIGN Act and UETA recognize them, and most countries have similar laws. I help you pick the right level.'],
        ['Does the customer need to install anything?', 'No. They get a link and sign in their phone’s browser.'],
      ],
    },
  },

  'identity-verification-integration': {
    es: {
      pitch: 'Confirma la identidad, el RUT y los antecedentes en listas de un cliente antes de cerrar un negocio, en segundos y dentro de tu propio sistema.',
      pros: [
        'Reduces fraudes y suplantaciones.',
        'Cumples con las revisiones que exige tu sector.',
        'Apruebas clientes en minutos, no en días.',
        'Cada consulta queda registrada como evidencia.',
        'Tu equipo no tiene que entrar a varias páginas a consultar.',
      ],
      gets: [
        'Conexión con servicios de validación de identidad y listas.',
        'Validación de documento con foto o selfie si se necesita.',
        'Consulta en listas restrictivas.',
        'Registro de cada verificación.',
        'Manejo de datos según la Ley 1581.',
      ],
      niches: [
        ['Inmobiliarias', 'Estudio rápido de arrendatarios y codeudores.'],
        ['Financieras y cooperativas', 'Vinculación de asociados con revisión de listas.'],
        ['Concesionarios', 'Validación antes de un crédito.'],
        ['Plataformas en línea', 'Registro de usuarios verificados.'],
      ],
      case: {
        biz: 'Una inmobiliaria que tardaba hasta una semana en estudiar a cada arrendatario.',
        steps: [
          ['Semana 3', 'Se integra la validación de identidad y listas en el formulario de solicitud.'],
          ['Mes 1', 'Las solicitudes llegan con la verificación hecha.'],
          ['Mes 3', 'El estudio pasa de días a horas.'],
          ['Mes 6', 'Bajan los casos de documentos falsos y la inmobiliaria arrienda más rápido.'],
        ],
      },
      faq: [
        ['¿Es legal consultar listas de un cliente?', 'Sí, con su autorización expresa y siguiendo la ley de protección de datos. El formulario la incluye.'],
        ['¿Cuánto cuesta cada consulta?', 'Depende del proveedor de validación. Te muestro las opciones y su costo por consulta.'],
      ],
    },
    en: {
      pitch: 'Confirm a customer’s identity and screen them against watchlists before closing a deal, in seconds and inside your own system.',
      pros: [
        'Reduce fraud and impersonation.',
        'Meet the checks your industry requires.',
        'Approve customers in minutes, not days.',
        'Every check is logged as evidence.',
        'Your team stops jumping between websites.',
      ],
      gets: [
        'Integration with identity verification and screening services.',
        'Document and selfie verification when needed.',
        'Watchlist screening.',
        'A log of every verification.',
        'Data handling that follows privacy law.',
      ],
      niches: [
        ['Property managers', 'Fast tenant and guarantor screening.'],
        ['Lenders and credit unions', 'Member onboarding with watchlist checks.'],
        ['Car dealerships', 'Verification before financing.'],
        ['Online platforms', 'Verified user sign-ups.'],
      ],
      case: {
        biz: 'A property manager that took up to a week to screen each tenant.',
        steps: [
          ['Week 3', 'Identity and watchlist checks are added to the application form.'],
          ['Month 1', 'Applications arrive already verified.'],
          ['Month 3', 'Screening drops from days to hours.'],
          ['Month 6', 'Fake document cases fall and units rent faster.'],
        ],
      },
      faq: [
        ['Is it legal to screen customers?', 'Yes, with their consent and in line with privacy law. The form collects it.'],
        ['How much does each check cost?', 'It depends on the verification provider. I show you options and per-check pricing.'],
      ],
    },
  },

  'legacy-system-integration': {
    es: {
      pitch: 'Aunque tu sistema solo exporte Excel o no tenga API, lo conectamos con apps nuevas para que siga sirviendo sin reemplazarlo todavía.',
      pros: [
        'No tienes que cambiar de sistema de golpe.',
        'Aprovechas años de información guardada.',
        'Tu sistema viejo alimenta tu web, tu CRM o tus reportes.',
        'Inversión mucho menor que una migración completa.',
        'Preparas el camino para modernizar por etapas.',
      ],
      gets: [
        'Análisis de cómo extraer y enviar datos de tu sistema.',
        'Conector por base de datos, archivos o pantallas.',
        'API nueva sobre tu sistema antiguo.',
        'Sincronización programada o en tiempo real.',
        'Monitoreo y alertas.',
      ],
      niches: [
        ['Distribuidoras', 'Sistema de facturación antiguo conectado a una tienda en línea.'],
        ['Fábricas', 'Software de producción enviando datos a Power BI.'],
        ['Colegios', 'Programa académico viejo conectado a una app para padres.'],
        ['Clínicas', 'Historia clínica antigua conectada a recordatorios por WhatsApp.'],
      ],
      case: {
        biz: 'Una distribuidora con un sistema de facturación de escritorio que solo exportaba Excel.',
        steps: [
          ['Semana 3', 'Se crea un conector que lee la base de datos del sistema cada 15 minutos.'],
          ['Mes 1', 'Las existencias y precios se publican solos en la tienda en línea.'],
          ['Mes 3', 'Los pedidos web entran al sistema viejo sin digitarlos.'],
          ['Mes 9', 'La empresa planea la migración por módulos, sin prisa y sin parar la operación.'],
        ],
      },
      faq: [
        ['¿Se puede conectar un sistema sin API?', 'En la mayoría de casos sí: por base de datos, archivos o automatizando sus pantallas.'],
        ['¿Corre riesgo mi sistema actual?', 'No. Se trabaja primero en modo lectura y con copias de seguridad.'],
      ],
    },
    en: {
      pitch: 'Even if your system only exports spreadsheets or has no API, we connect it to modern apps so it keeps working without replacing it yet.',
      pros: [
        'No need to switch systems all at once.',
        'Make use of years of stored data.',
        'Your old system feeds your website, CRM or reports.',
        'A far smaller investment than a full migration.',
        'Pave the way to modernize in stages.',
      ],
      gets: [
        'An analysis of how to extract and send data.',
        'A connector via database, files or screens.',
        'A new API on top of your legacy system.',
        'Scheduled or real-time sync.',
        'Monitoring and alerts.',
      ],
      niches: [
        ['Distributors', 'An old invoicing system connected to an online store.'],
        ['Manufacturers', 'Production software feeding Power BI.'],
        ['Schools', 'An old student system connected to a parent app.'],
        ['Clinics', 'Legacy records connected to text reminders.'],
      ],
      case: {
        biz: 'A distributor with a desktop invoicing system that only exported spreadsheets.',
        steps: [
          ['Week 3', 'A connector reads the system’s database every 15 minutes.'],
          ['Month 1', 'Stock and prices publish automatically to the online store.'],
          ['Month 3', 'Web orders enter the old system without retyping.'],
          ['Month 9', 'The company plans a module-by-module migration, without rushing or stopping operations.'],
        ],
      },
      faq: [
        ['Can a system with no API be connected?', 'In most cases yes: through its database, files or by automating its screens.'],
        ['Is my current system at risk?', 'No. Work starts read-only and with backups.'],
      ],
    },
  },

  'custom-api-development': {
    es: {
      pitch: 'Tus datos y procesos disponibles de forma segura para tu app, tu web o tus aliados comerciales, con una API propia bien documentada.',
      pros: [
        'Tu app móvil y tu web usan la misma información.',
        'Los aliados se conectan a ti sin enviar archivos.',
        'Controlas quién accede y a qué.',
        'Abres nuevas líneas de negocio vendiendo acceso a tus datos.',
        'Tu sistema queda preparado para crecer.',
      ],
      gets: [
        'Diseño de la API según los casos de uso.',
        'Desarrollo con autenticación y permisos.',
        'Documentación interactiva para otros programadores.',
        'Límites de uso y registro de consultas.',
        'Pruebas automáticas y despliegue.',
      ],
      niches: [
        ['Empresas con app propia', 'Una API para que la app y la web compartan datos.'],
        ['Distribuidores', 'Clientes mayoristas que consultan precios y hacen pedidos desde su sistema.'],
        ['Empresas de logística', 'Aliados que consultan el estado de los envíos.'],
        ['Startups', 'La base técnica del producto.'],
      ],
      case: {
        biz: 'Un distribuidor de alimentos cuyos clientes grandes pedían por correo con listas en Excel.',
        steps: [
          ['Mes 1', 'Se crea una API con catálogo, precios por cliente y pedidos.'],
          ['Mes 2', 'Dos cadenas conectan su sistema y piden sin enviar archivos.'],
          ['Mes 4', 'Los errores de pedido bajan casi a cero.'],
          ['Mes 8', 'Nuevos clientes grandes eligen al distribuidor por lo fácil que es conectarse.'],
        ],
      },
      faq: [
        ['¿Qué tecnología usas?', 'APIs REST en Java Spring Boot, PHP Laravel/Symfony, Python FastAPI o Node, según tu sistema.'],
        ['¿Es segura?', 'Sí: autenticación por tokens, permisos por cliente, cifrado y límites de uso.'],
      ],
    },
    en: {
      pitch: 'Your data and processes available securely to your app, website or business partners, through your own well-documented API.',
      pros: [
        'Your mobile app and website share the same data.',
        'Partners connect to you without sending files.',
        'You control who accesses what.',
        'Open new revenue by selling data access.',
        'Your system is ready to grow.',
      ],
      gets: [
        'API design based on real use cases.',
        'Development with authentication and permissions.',
        'Interactive documentation for other developers.',
        'Rate limits and request logs.',
        'Automated tests and deployment.',
      ],
      niches: [
        ['Companies with their own app', 'One API so app and website share data.'],
        ['Distributors', 'Wholesale customers checking prices and ordering from their own system.'],
        ['Logistics companies', 'Partners checking shipment status.'],
        ['Startups', 'The technical foundation of the product.'],
      ],
      case: {
        biz: 'A food distributor whose big customers ordered by email with spreadsheets.',
        steps: [
          ['Month 1', 'An API with catalog, customer pricing and orders is built.'],
          ['Month 2', 'Two chains connect their system and order without files.'],
          ['Month 4', 'Order errors drop to almost zero.'],
          ['Month 8', 'New large customers choose the distributor because it is easy to connect.'],
        ],
      },
      faq: [
        ['What technology do you use?', 'REST APIs in Java Spring Boot, PHP Laravel/Symfony, Python FastAPI or Node, depending on your system.'],
        ['Is it secure?', 'Yes: token authentication, per-client permissions, encryption and rate limits.'],
      ],
    },
  },

  'webhooks-setup': {
    es: {
      pitch: 'Pago aprobado, pedido nuevo o cita cancelada: te llega el aviso en segundos y tu sistema reacciona solo.',
      pros: [
        'Reaccionas al instante, no cuando alguien revisa.',
        'Tus sistemas se mantienen sincronizados sin consultas constantes.',
        'Disparas automatizaciones en el momento exacto.',
        'Menos carga en tus servidores.',
        'Cada evento queda registrado.',
      ],
      gets: [
        'Configuración de webhooks en tus plataformas (pagos, tienda, CRM).',
        'Receptor seguro que valida cada aviso.',
        'Acciones automáticas para cada evento.',
        'Reintentos si algo falla.',
        'Registro de eventos para auditoría.',
      ],
      niches: [
        ['Tiendas en línea', 'Pago aprobado que activa factura y despacho.'],
        ['SaaS', 'Suscripción cancelada que pausa la cuenta.'],
        ['Clínicas', 'Cita cancelada que libera el espacio y avisa a la lista de espera.'],
        ['Equipos comerciales', 'Formulario nuevo que avisa al vendedor por WhatsApp.'],
      ],
      case: {
        biz: 'Un curso en línea que activaba los accesos a mano después de revisar los pagos.',
        steps: [
          ['Semana 1', 'Se configura el webhook de la pasarela de pagos.'],
          ['Semana 2', 'Cada pago aprobado activa el acceso y envía el correo de bienvenida.'],
          ['Mes 2', 'Los alumnos entran al curso segundos después de pagar.'],
          ['Mes 6', 'Las ventas nocturnas y de fin de semana se atienden solas.'],
        ],
      },
      faq: [
        ['¿Qué es un webhook?', 'Un aviso automático que una plataforma envía a tu sistema cuando pasa algo, como un pago aprobado.'],
        ['¿Qué pasa si mi sistema está caído cuando llega el aviso?', 'Se configuran reintentos y un registro para no perder ningún evento.'],
      ],
    },
    en: {
      pitch: 'Payment approved, new order or canceled appointment: you get the alert in seconds and your system reacts on its own.',
      pros: [
        'React instantly, not whenever someone checks.',
        'Systems stay in sync without constant polling.',
        'Trigger automations at the exact moment.',
        'Less load on your servers.',
        'Every event is logged.',
      ],
      gets: [
        'Webhook setup on your platforms (payments, store, CRM).',
        'A secure receiver that validates every event.',
        'Automatic actions for each event.',
        'Retries if something fails.',
        'An event log for auditing.',
      ],
      niches: [
        ['Online stores', 'Approved payment triggers invoice and fulfillment.'],
        ['SaaS', 'Canceled subscription pauses the account.'],
        ['Clinics', 'Canceled appointment frees the slot and notifies the waitlist.'],
        ['Sales teams', 'A new form submission texts the rep.'],
      ],
      case: {
        biz: 'An online course that activated access by hand after checking payments.',
        steps: [
          ['Week 1', 'The payment processor webhook is configured.'],
          ['Week 2', 'Every approved payment unlocks access and sends the welcome email.'],
          ['Month 2', 'Students get in seconds after paying.'],
          ['Month 6', 'Night and weekend sales are handled automatically.'],
        ],
      },
      faq: [
        ['What is a webhook?', 'An automatic message a platform sends your system when something happens, like an approved payment.'],
        ['What if my system is down when it arrives?', 'Retries and a log are set up so no event is lost.'],
      ],
    },
  },

  'integration-monitoring': {
    es: {
      pitch: 'Si una conexión entre tus sistemas falla, me entero yo antes que tú y la arreglo antes de que afecte a tus clientes.',
      pros: [
        'Detectas fallas en minutos, no cuando un cliente se queja.',
        'Evitas pedidos, pagos o facturas perdidas.',
        'Tienes historial de cada conexión.',
        'Alguien responsable revisa y corrige.',
        'Duermes tranquilo con tus automatizaciones corriendo.',
      ],
      gets: [
        'Monitoreo de tus APIs, webhooks y automatizaciones.',
        'Alertas por WhatsApp o correo.',
        'Panel de estado de cada integración.',
        'Revisión y corrección dentro del plan.',
        'Informe mensual.',
      ],
      niches: [
        ['Tiendas en línea', 'Vigilancia de pagos, facturación y envíos conectados.'],
        ['Empresas con muchas automatizaciones', 'Flujos de n8n o Zapier supervisados.'],
        ['SaaS', 'Integraciones con clientes siempre funcionando.'],
        ['Distribuidoras', 'Sincronización de inventario vigilada.'],
      ],
      case: {
        biz: 'Una tienda en línea cuya facturación automática dejó de funcionar un fin de semana sin que nadie lo notara.',
        steps: [
          ['Semana 1', 'Se activa el monitoreo de pagos, facturación y envíos.'],
          ['Mes 1', 'Una falla del proveedor de facturación se detecta en minutos y se reprocesa.'],
          ['Mes 3', 'El panel muestra el estado de cada conexión en tiempo real.'],
          ['Mes 6', 'No se pierde ninguna factura ni pedido por fallas silenciosas.'],
        ],
      },
      faq: [
        ['¿Monitoreas integraciones que no hiciste tú?', 'Sí. Primero las reviso y documento, y luego entran al monitoreo.'],
        ['¿Qué pasa cuando hay una falla?', 'Recibo la alerta, reviso la causa, corrijo y reproceso lo pendiente.'],
      ],
    },
    en: {
      pitch: 'If a connection between your systems fails, I know before you do and fix it before it affects your customers.',
      pros: [
        'Catch failures in minutes, not when a customer complains.',
        'Avoid lost orders, payments or invoices.',
        'A history of every connection.',
        'Someone accountable checks and fixes.',
        'Sleep well with your automations running.',
      ],
      gets: [
        'Monitoring of your APIs, webhooks and automations.',
        'Text or email alerts.',
        'A status dashboard for each integration.',
        'Review and fixes within the plan.',
        'A monthly report.',
      ],
      niches: [
        ['Online stores', 'Payments, invoicing and shipping integrations watched.'],
        ['Automation-heavy companies', 'n8n or Zapier workflows supervised.'],
        ['SaaS', 'Customer integrations always working.'],
        ['Distributors', 'Inventory sync under watch.'],
      ],
      case: {
        biz: 'An online store whose automatic invoicing stopped working one weekend without anyone noticing.',
        steps: [
          ['Week 1', 'Monitoring for payments, invoicing and shipping goes live.'],
          ['Month 1', 'An invoicing provider outage is caught within minutes and reprocessed.'],
          ['Month 3', 'The dashboard shows every connection’s status in real time.'],
          ['Month 6', 'No invoice or order is lost to silent failures.'],
        ],
      },
      faq: [
        ['Do you monitor integrations you didn’t build?', 'Yes. I review and document them first, then add them to monitoring.'],
        ['What happens when something fails?', 'I get the alert, find the cause, fix it and reprocess anything pending.'],
      ],
    },
  },
}
