// Contenido de las páginas de la categoría "Integraciones y automatización".
export default {
  'business-process-automation': {
    es: {
      pitch: 'Las tareas repetitivas de tu empresa se hacen solas, sin errores y sin horario: copiar datos, enviar avisos, generar documentos y pasar información entre programas.',
      pros: [
        'Recuperas horas de trabajo cada semana.',
        'Se acaban los errores de copiar y pegar.',
        'Los procesos corren de noche y fines de semana.',
        'Tu equipo se dedica a vender y atender, no a digitar.',
        'Creces sin contratar más personal para tareas operativas.',
      ],
      gets: [
        'Mapa de tus procesos repetitivos y cuáles automatizar primero.',
        'Flujos automáticos en n8n conectados a tus herramientas.',
        'Alertas cuando algo falla.',
        'Panel para ver qué se ejecutó y cuándo.',
        'Documentación y capacitación.',
      ],
      niches: [
        ['Agencias y consultoras', 'Cada cliente nuevo crea su carpeta, su contrato y su tarea automáticamente.'],
        ['Inmobiliarias', 'Los interesados del portal entran al CRM y reciben respuesta en minutos.'],
        ['Tiendas en línea', 'Cada pedido genera factura, guía de envío y aviso al cliente.'],
        ['Áreas contables', 'Las facturas del correo se guardan y registran solas.'],
      ],
      case: {
        biz: 'Una agencia de seguros donde dos personas pasaban la mañana copiando datos entre correo, Excel y el CRM.',
        steps: [
          ['Semana 2', 'Se automatiza la entrada de cotizaciones del formulario web al CRM.'],
          ['Mes 1', 'Las renovaciones generan recordatorio automático al cliente y al asesor.'],
          ['Mes 3', 'El equipo recupera gran parte de las mañanas que dedicaba a digitar.'],
          ['Mes 6', 'La agencia atiende más clientes con el mismo equipo.'],
        ],
      },
      faq: [
        ['¿Qué es n8n?', 'Una herramienta para conectar programas y automatizar tareas. Puede correr en tu propio servidor, así tus datos no salen de la empresa.'],
        ['¿Qué tareas se pueden automatizar?', 'Casi cualquier tarea repetitiva con reglas claras: pasar datos, enviar correos, crear documentos, avisar por WhatsApp.'],
      ],
    },
    en: {
      pitch: 'Your company’s repetitive tasks run on their own, error-free and around the clock: copying data, sending alerts, generating documents and moving info between apps.',
      pros: [
        'Win back hours of work every week.',
        'No more copy-and-paste errors.',
        'Processes run at night and on weekends.',
        'Your team sells and serves instead of typing.',
        'Grow without hiring for operational tasks.',
      ],
      gets: [
        'A map of your repetitive processes and which to automate first.',
        'Automated n8n workflows connected to your tools.',
        'Alerts when something fails.',
        'A log of what ran and when.',
        'Documentation and training.',
      ],
      niches: [
        ['Agencies and consultancies', 'Every new client gets a folder, contract and task automatically.'],
        ['Real estate', 'Portal leads land in the CRM and get a reply within minutes.'],
        ['Online stores', 'Every order creates an invoice, a shipping label and a customer update.'],
        ['Accounting teams', 'Emailed invoices are saved and recorded automatically.'],
      ],
      case: {
        biz: 'An insurance agency where two people spent their mornings copying data between email, spreadsheets and the CRM.',
        steps: [
          ['Week 2', 'Quote requests from the website flow straight into the CRM.'],
          ['Month 1', 'Renewals trigger automatic reminders to the client and the agent.'],
          ['Month 3', 'The team wins back most of the mornings they spent on data entry.'],
          ['Month 6', 'The agency serves more clients with the same team.'],
        ],
      },
      faq: [
        ['What is n8n?', 'A tool to connect apps and automate tasks. It can run on your own server, so your data stays in-house.'],
        ['Which tasks can be automated?', 'Almost any repetitive task with clear rules: moving data, sending emails, creating documents, sending messages.'],
      ],
    },
  },

  'system-integration': {
    es: {
      pitch: 'Vendes en la tienda y se actualizan solos el inventario, la contabilidad y el CRM. Tus programas por fin hablan entre ellos.',
      pros: [
        'Una sola versión de la verdad en toda la empresa.',
        'Nadie digita la misma información dos veces.',
        'Los datos llegan al instante, no al final del mes.',
        'Puedes cambiar una herramienta sin rehacer todo.',
        'Menos errores y menos discusiones entre áreas.',
      ],
      gets: [
        'Mapa de tus sistemas y de cómo viaja la información.',
        'Conexiones entre tus programas por API o archivos.',
        'Reglas para evitar duplicados y datos incompletos.',
        'Monitoreo y avisos si una conexión falla.',
        'Documentación de cada integración.',
      ],
      niches: [
        ['Comercios con tienda física y en línea', 'Ventas de ambos canales en un solo inventario.'],
        ['Distribuidoras', 'Pedidos del CRM que pasan solos a facturación y despacho.'],
        ['Clínicas', 'Agenda, facturación e historia sin digitar dos veces.'],
        ['Empresas de servicios', 'Contratos firmados que crean el cliente y la factura recurrente.'],
      ],
      case: {
        biz: 'Un comercio con tienda física, tienda en línea y Mercado Libre, cada uno con su propio inventario.',
        steps: [
          ['Mes 1', 'Se conectan los tres canales a un inventario central.'],
          ['Mes 2', 'Se acaban las ventas de productos que ya no había.'],
          ['Mes 3', 'Las ventas pasan solas a la contabilidad.'],
          ['Mes 6', 'El dueño abre nuevos canales sin multiplicar el trabajo.'],
        ],
      },
      faq: [
        ['¿Qué pasa si mi programa no tiene API?', 'Se puede conectar con archivos, base de datos o automatización de pantallas. Te digo la opción más estable.'],
        ['¿Quién arregla una integración si falla?', 'Las integraciones quedan monitoreadas y puedo mantenerlas con un plan mensual.'],
      ],
    },
    en: {
      pitch: 'Make a sale and your inventory, accounting and CRM update on their own. Your apps finally talk to each other.',
      pros: [
        'One version of the truth across the company.',
        'Nobody enters the same data twice.',
        'Data arrives instantly, not at month-end.',
        'Swap a tool without rebuilding everything.',
        'Fewer errors and fewer arguments between teams.',
      ],
      gets: [
        'A map of your systems and how data flows.',
        'Connections between your apps via API or files.',
        'Rules that prevent duplicates and incomplete data.',
        'Monitoring and alerts if a connection fails.',
        'Documentation for every integration.',
      ],
      niches: [
        ['Retailers with physical and online stores', 'Both channels on one inventory.'],
        ['Distributors', 'CRM orders flow straight to invoicing and dispatch.'],
        ['Clinics', 'Scheduling, billing and records without double entry.'],
        ['Service companies', 'Signed contracts create the customer and recurring invoice.'],
      ],
      case: {
        biz: 'A retailer with a physical store, a web store and a marketplace, each with its own inventory.',
        steps: [
          ['Month 1', 'All three channels connect to one central inventory.'],
          ['Month 2', 'No more selling items that were out of stock.'],
          ['Month 3', 'Sales flow into accounting automatically.'],
          ['Month 6', 'The owner opens new channels without multiplying the work.'],
        ],
      },
      faq: [
        ['What if my software has no API?', 'It can connect through files, the database or screen automation. I recommend the most stable option.'],
        ['Who fixes an integration when it breaks?', 'Integrations are monitored and I can maintain them on a monthly plan.'],
      ],
    },
  },

  'electronic-invoicing-integration': {
    es: {
      pitch: 'Cada venta genera su factura electrónica DIAN automáticamente, desde tu tienda, tu sistema o tu caja, sin digitar nada.',
      pros: [
        'Cumples con la DIAN sin trabajo extra.',
        'Facturas en segundos, no al final del día.',
        'El cliente recibe su factura al correo de inmediato.',
        'Tu contador recibe todo ordenado.',
        'Menos errores en valores, impuestos y datos del cliente.',
      ],
      gets: [
        'Conexión de tu tienda o sistema con tu proveedor de facturación electrónica.',
        'Envío automático de factura al cliente.',
        'Notas crédito y devoluciones.',
        'Reporte de facturas emitidas y rechazadas.',
        'Pruebas completas antes de salir a producción.',
      ],
      niches: [
        ['Tiendas en línea', 'Cada pedido pagado queda facturado sin intervención.'],
        ['Restaurantes', 'Factura desde el punto de venta al cerrar la cuenta.'],
        ['Profesionales independientes', 'Cuentas de cobro y facturas desde un formulario simple.'],
        ['SaaS y suscripciones', 'Factura mensual automática al cobrar la suscripción.'],
      ],
      case: {
        biz: 'Una tienda en línea que facturaba a mano cada pedido al final del día.',
        steps: [
          ['Semana 2', 'Se conecta la tienda con el proveedor de facturación y se prueba con pedidos reales.'],
          ['Mes 1', 'Cada pedido pagado genera su factura y le llega al cliente en segundos.'],
          ['Mes 2', 'Desaparecen los errores de valores e impuestos digitados a mano.'],
          ['Mes 6', 'El cierre contable del mes toma una fracción del tiempo.'],
        ],
      },
      faq: [
        ['¿Con qué proveedores de facturación trabajas?', 'Con los que tienen API, como Siigo, Alegra y otros proveedores autorizados. Revisamos el tuyo al inicio.'],
        ['¿Necesito cambiar de proveedor?', 'Normalmente no. Si el tuyo no permite conexión, te recomiendo alternativas.'],
      ],
    },
    en: {
      pitch: 'Every sale generates its electronic invoice automatically, from your store, system or point of sale, with zero typing.',
      pros: [
        'Stay tax-compliant with no extra work.',
        'Invoice in seconds, not at the end of the day.',
        'Customers get their invoice by email instantly.',
        'Your accountant receives everything organized.',
        'Fewer errors in amounts, taxes and customer data.',
      ],
      gets: [
        'A connection between your store or system and your e-invoicing provider.',
        'Automatic invoice delivery to customers.',
        'Credit notes and refunds.',
        'A report of issued and rejected invoices.',
        'Full testing before going live.',
      ],
      niches: [
        ['Online stores', 'Every paid order gets invoiced without anyone touching it.'],
        ['Restaurants', 'Invoices from the POS when the check closes.'],
        ['Freelancers', 'Invoices from a simple form.'],
        ['SaaS and subscriptions', 'Automatic monthly invoice when the subscription is charged.'],
      ],
      case: {
        biz: 'An online store that invoiced every order by hand at the end of the day.',
        steps: [
          ['Week 2', 'The store connects to the invoicing provider and is tested with real orders.'],
          ['Month 1', 'Every paid order creates its invoice and the customer gets it in seconds.'],
          ['Month 2', 'Typing errors in amounts and taxes disappear.'],
          ['Month 6', 'Month-end closing takes a fraction of the time.'],
        ],
      },
      faq: [
        ['Which invoicing providers do you work with?', 'Any provider with an API, including Siigo, Alegra, QuickBooks and others. We check yours first.'],
        ['Do I need to switch providers?', 'Usually not. If yours can’t connect, I recommend alternatives.'],
      ],
    },
  },

  'payment-gateway-integration': {
    es: {
      pitch: 'Tus clientes pagan con PSE, tarjeta o Nequi desde tu web, tu app o un enlace por WhatsApp, y tú recibes el aviso al instante.',
      pros: [
        'Cobras en el momento en que el cliente está decidido.',
        'Se acaban los pantallazos de transferencias por verificar.',
        'Aceptas más medios de pago y pierdes menos ventas.',
        'Cada pago queda registrado y conciliado.',
        'Cobros recurrentes sin perseguir a nadie.',
      ],
      gets: [
        'Integración de la pasarela que elijas (Wompi, Mercado Pago, PayU, Stripe o PayPal).',
        'Botón de pago en tu web o enlaces de pago para WhatsApp.',
        'Aviso automático de pago aprobado o rechazado.',
        'Registro del pago en tu sistema.',
        'Pruebas en modo sandbox antes de cobrar de verdad.',
      ],
      niches: [
        ['Academias y cursos', 'Matrícula pagada en línea con acceso inmediato.'],
        ['Consultorios', 'Pago anticipado de la cita para reducir inasistencias.'],
        ['Servicios a domicilio', 'Enlace de pago enviado por WhatsApp al terminar el trabajo.'],
        ['Eventos', 'Venta de boletas con confirmación automática.'],
      ],
      case: {
        biz: 'Una academia de inglés que recibía las mensualidades por transferencia y las verificaba a mano.',
        steps: [
          ['Semana 2', 'Se activa el pago en línea con PSE y tarjeta desde la web.'],
          ['Mes 1', 'Cada pago aprobado se marca solo en el sistema de estudiantes.'],
          ['Mes 3', 'Los recordatorios con enlace de pago bajan los retrasos.'],
          ['Mes 6', 'La secretaria deja de verificar pantallazos y atiende a nuevos estudiantes.'],
        ],
      },
      faq: [
        ['¿Qué pasarela me conviene?', 'Depende de tu país, tus clientes y las tarifas. Te comparo opciones antes de integrarla.'],
        ['¿Es seguro?', 'Sí. Los datos de la tarjeta los procesa la pasarela certificada; tu web nunca los guarda.'],
      ],
    },
    en: {
      pitch: 'Customers pay by card, wallet or bank transfer from your website, app or a payment link by text, and you get notified instantly.',
      pros: [
        'Charge at the moment the customer decides.',
        'No more transfer screenshots to verify.',
        'Accept more payment methods and lose fewer sales.',
        'Every payment is recorded and reconciled.',
        'Recurring charges without chasing anyone.',
      ],
      gets: [
        'Integration of the processor you choose (Stripe, PayPal, Square, Mercado Pago and others).',
        'A pay button on your site or payment links for text and email.',
        'Automatic approved or declined notifications.',
        'Payments recorded in your system.',
        'Sandbox testing before charging for real.',
      ],
      niches: [
        ['Courses and academies', 'Online enrollment with instant access.'],
        ['Practices', 'Prepaid appointments to reduce no-shows.'],
        ['Home services', 'A payment link texted when the job is done.'],
        ['Events', 'Ticket sales with automatic confirmation.'],
      ],
      case: {
        biz: 'A language school collecting monthly fees by bank transfer and checking them by hand.',
        steps: [
          ['Week 2', 'Online card and bank payments go live on the website.'],
          ['Month 1', 'Every approved payment is marked automatically in the student system.'],
          ['Month 3', 'Reminders with a payment link reduce late payments.'],
          ['Month 6', 'The front desk stops checking screenshots and focuses on new students.'],
        ],
      },
      faq: [
        ['Which payment processor should I use?', 'It depends on your country, customers and fees. I compare options before integrating.'],
        ['Is it secure?', 'Yes. Card data is handled by the certified processor; your website never stores it.'],
      ],
    },
  },

  'whatsapp-business-api': {
    es: {
      pitch: 'Respuestas, catálogos, recordatorios y avisos automáticos desde tu número oficial de WhatsApp, con varios asesores atendiendo el mismo número.',
      pros: [
        'Respondes en segundos aunque estés ocupado.',
        'Varias personas atienden el mismo número sin pasarse el celular.',
        'Envías recordatorios y confirmaciones automáticas.',
        'Tu número queda verificado y protegido contra bloqueos.',
        'Cada conversación queda guardada y conectada a tu CRM.',
      ],
      gets: [
        'Configuración de la API oficial de WhatsApp Business.',
        'Mensajes automáticos de bienvenida, horarios y preguntas frecuentes.',
        'Plantillas aprobadas para recordatorios y avisos.',
        'Bandeja compartida para tu equipo.',
        'Conexión con tu CRM, agenda o tienda.',
      ],
      niches: [
        ['Clínicas', 'Confirmación de citas y recordatorio el día anterior.'],
        ['Restaurantes', 'Menú, pedidos y aviso cuando el domicilio sale.'],
        ['Inmobiliarias', 'Respuesta inmediata a interesados con fotos y ubicación.'],
        ['Tiendas', 'Estado del pedido y número de guía automáticos.'],
      ],
      case: {
        biz: 'Una clínica estética con un solo celular para todas las citas.',
        steps: [
          ['Semana 2', 'Se migra el número a la API oficial con bandeja para tres asesoras.'],
          ['Mes 1', 'Los recordatorios automáticos reducen las citas perdidas.'],
          ['Mes 3', 'Ningún mensaje queda sin respuesta en horario laboral.'],
          ['Mes 6', 'Las campañas a clientes antiguos llenan los días flojos de la agenda.'],
        ],
      },
      faq: [
        ['¿Pierdo mi número actual?', 'No. Se migra el mismo número a la API oficial; solo deja de funcionar en la app normal del celular.'],
        ['¿Cuánto cobra Meta por los mensajes?', 'Meta cobra por conversación según el tipo y el país. Te explico el costo estimado antes de empezar.'],
      ],
    },
    en: {
      pitch: 'Automatic replies, catalogs, reminders and alerts from your official WhatsApp number, with several team members answering the same number.',
      pros: [
        'Reply in seconds even when you are busy.',
        'Several people answer the same number without passing a phone around.',
        'Send automatic reminders and confirmations.',
        'A verified number protected against bans.',
        'Every conversation saved and connected to your CRM.',
      ],
      gets: [
        'Setup of the official WhatsApp Business API.',
        'Automatic welcome, hours and FAQ messages.',
        'Approved templates for reminders and alerts.',
        'A shared inbox for your team.',
        'Connection to your CRM, calendar or store.',
      ],
      niches: [
        ['Clinics', 'Appointment confirmations and a reminder the day before.'],
        ['Restaurants', 'Menu, orders and an alert when delivery leaves.'],
        ['Real estate', 'Instant replies to leads with photos and location.'],
        ['Stores', 'Automatic order status and tracking numbers.'],
      ],
      case: {
        biz: 'A med spa with a single phone for every appointment.',
        steps: [
          ['Week 2', 'The number moves to the official API with a shared inbox for three staff members.'],
          ['Month 1', 'Automatic reminders cut missed appointments.'],
          ['Month 3', 'No message goes unanswered during business hours.'],
          ['Month 6', 'Campaigns to past clients fill the slow days on the calendar.'],
        ],
      },
      faq: [
        ['Do I lose my current number?', 'No. The same number moves to the official API; it just stops working in the regular phone app.'],
        ['How much does Meta charge for messages?', 'Meta charges per conversation by type and country. I estimate the cost before we start.'],
      ],
    },
  },

  'connected-web-forms': {
    es: {
      pitch: 'Lo que llena el cliente en tu web llega ordenado a tu sistema, a tu hoja de cálculo o a tu CRM, y te avisa al instante por WhatsApp.',
      pros: [
        'Ninguna solicitud se pierde en una bandeja de correo.',
        'Respondes primero que la competencia.',
        'Los datos llegan completos y sin errores de digitación.',
        'Cada solicitud tiene dueño y seguimiento.',
        'Sabes de qué página y campaña vino cada contacto.',
      ],
      gets: [
        'Formularios a la medida con validación de datos.',
        'Envío automático a Sheets, CRM o tu sistema.',
        'Aviso inmediato por WhatsApp o correo.',
        'Respuesta automática al cliente.',
        'Protección contra spam.',
      ],
      niches: [
        ['Clínicas', 'Formulario de primera cita que llega a la agenda.'],
        ['Inmobiliarias', 'Solicitud de visita con el inmueble y el horario.'],
        ['Academias', 'Preinscripción que crea al estudiante en el sistema.'],
        ['Empresas B2B', 'Solicitud de cotización asignada al vendedor de la zona.'],
      ],
      case: {
        biz: 'Una empresa de mantenimiento industrial que recibía cotizaciones en un correo que nadie revisaba a tiempo.',
        steps: [
          ['Semana 1', 'Se crea el formulario de cotización conectado al CRM y a WhatsApp.'],
          ['Mes 1', 'Cada solicitud llega al vendedor en segundos con todos los datos.'],
          ['Mes 3', 'El tiempo de respuesta pasa de días a horas.'],
          ['Mes 6', 'La empresa sabe qué páginas y campañas traen las mejores cotizaciones.'],
        ],
      },
      faq: [
        ['¿Puedo seguir usando Google Forms?', 'Sí, se puede conectar. Pero un formulario propio se ve mejor y da más control.'],
        ['¿Cómo evitan el spam?', 'Con validaciones y protección invisible que no molesta al cliente real.'],
      ],
    },
    en: {
      pitch: 'What customers fill in on your website arrives organized in your system, spreadsheet or CRM, and you get an instant text alert.',
      pros: [
        'No request gets lost in an inbox.',
        'Reply before your competitors do.',
        'Data arrives complete, with no typing errors.',
        'Every request has an owner and follow-up.',
        'Know which page and campaign every lead came from.',
      ],
      gets: [
        'Custom forms with data validation.',
        'Automatic delivery to Sheets, your CRM or your system.',
        'Instant text or email alerts.',
        'An automatic reply to the customer.',
        'Spam protection.',
      ],
      niches: [
        ['Clinics', 'A first-visit form that lands on the calendar.'],
        ['Real estate', 'Showing requests with the property and time.'],
        ['Schools', 'Pre-registration that creates the student record.'],
        ['B2B companies', 'Quote requests routed to the regional rep.'],
      ],
      case: {
        biz: 'An industrial maintenance company whose quote requests sat in an inbox nobody checked in time.',
        steps: [
          ['Week 1', 'A quote form connected to the CRM and text alerts is built.'],
          ['Month 1', 'Every request reaches a rep within seconds with all the details.'],
          ['Month 3', 'Response time drops from days to hours.'],
          ['Month 6', 'The company knows which pages and campaigns bring the best quotes.'],
        ],
      },
      faq: [
        ['Can I keep using Google Forms?', 'Yes, it can be connected. A custom form looks better and gives you more control.'],
        ['How do you stop spam?', 'With validation and invisible protection that doesn’t bother real customers.'],
      ],
    },
  },

  'automated-emails-notifications': {
    es: {
      pitch: 'Confirmaciones, recordatorios, avisos de pedido y agradecimientos que salen solos por correo, WhatsApp o SMS en el momento justo.',
      pros: [
        'Tus clientes siempre saben qué está pasando.',
        'Menos citas perdidas y menos llamadas preguntando.',
        'Das una imagen ordenada y profesional.',
        'Tu equipo no tiene que acordarse de enviar nada.',
        'Puedes medir quién abre y responde.',
      ],
      gets: [
        'Diseño de los mensajes con tu marca.',
        'Disparadores según lo que pasa en tu sistema.',
        'Envío por correo, WhatsApp o SMS.',
        'Configuración para que los correos no lleguen a spam.',
        'Reporte de envíos y aperturas.',
      ],
      niches: [
        ['Consultorios y spas', 'Recordatorio un día antes con opción de confirmar o cambiar.'],
        ['Tiendas en línea', 'Pedido recibido, enviado y entregado.'],
        ['Talleres', 'Aviso cuando el vehículo está listo.'],
        ['Hoteles y hostales', 'Instrucciones de llegada y encuesta al salir.'],
      ],
      case: {
        biz: 'Un spa con muchas citas a las que nadie llegaba.',
        steps: [
          ['Semana 1', 'Se activa el recordatorio automático un día antes con botón para confirmar.'],
          ['Mes 1', 'Las inasistencias bajan y los espacios cancelados se reasignan.'],
          ['Mes 3', 'Se agrega un mensaje de agradecimiento con enlace para reseña en Google.'],
          ['Mes 6', 'Las reseñas nuevas ayudan a que el spa aparezca más en Google Maps.'],
        ],
      },
      faq: [
        ['¿Los correos llegarán a spam?', 'Configuro tu dominio con los registros correctos para que los correos lleguen a la bandeja principal.'],
        ['¿Puedo cambiar los textos después?', 'Sí, quedan como plantillas fáciles de editar.'],
      ],
    },
    en: {
      pitch: 'Confirmations, reminders, order updates and thank-you notes that go out on their own by email, text or WhatsApp at just the right moment.',
      pros: [
        'Customers always know what’s happening.',
        'Fewer no-shows and fewer “where is my order” calls.',
        'An organized, professional image.',
        'Your team doesn’t have to remember to send anything.',
        'Measure who opens and replies.',
      ],
      gets: [
        'Branded message design.',
        'Triggers based on what happens in your system.',
        'Delivery by email, text or WhatsApp.',
        'Setup so emails avoid the spam folder.',
        'A report of sends and opens.',
      ],
      niches: [
        ['Practices and spas', 'A reminder the day before with confirm or reschedule options.'],
        ['Online stores', 'Order received, shipped and delivered.'],
        ['Auto shops', 'An alert when the car is ready.'],
        ['Hotels and rentals', 'Arrival instructions and a checkout survey.'],
      ],
      case: {
        biz: 'A spa with too many appointments nobody showed up for.',
        steps: [
          ['Week 1', 'An automatic reminder goes out the day before with a confirm button.'],
          ['Month 1', 'No-shows drop and canceled slots get rebooked.'],
          ['Month 3', 'A thank-you message with a Google review link is added.'],
          ['Month 6', 'New reviews help the spa show up more on Google Maps.'],
        ],
      },
      faq: [
        ['Will my emails go to spam?', 'I set up your domain with the right records so emails reach the main inbox.'],
        ['Can I change the wording later?', 'Yes, they are saved as easy-to-edit templates.'],
      ],
    },
  },

  'web-data-extraction': {
    es: {
      pitch: 'Precios de la competencia, nuevos inmuebles, licitaciones u oportunidades del mercado, recogidos solos cada día y entregados en una hoja o un tablero.',
      pros: [
        'Sabes cuándo la competencia cambia precios.',
        'Detectas oportunidades antes que otros.',
        'Dejas de revisar páginas a mano todos los días.',
        'Tomas decisiones con datos frescos.',
        'La información llega ordenada y lista para analizar.',
      ],
      gets: [
        'Definición de las fuentes y los datos que te sirven.',
        'Robot que recoge la información con la frecuencia que elijas.',
        'Entrega en Google Sheets, Excel, base de datos o tablero.',
        'Alertas cuando aparece algo importante.',
        'Revisión de que la extracción respete las condiciones de cada sitio.',
      ],
      niches: [
        ['Comercios', 'Comparación diaria de precios con la competencia.'],
        ['Inmobiliarias', 'Inmuebles nuevos publicados en portales de tu zona.'],
        ['Empresas que venden al Estado', 'Licitaciones nuevas de su sector cada mañana.'],
        ['Distribuidores', 'Disponibilidad y precios de proveedores.'],
      ],
      case: {
        biz: 'Una tienda de tecnología que revisaba a mano los precios de cinco competidores.',
        steps: [
          ['Semana 2', 'Se activa la recolección diaria de precios de los productos clave.'],
          ['Mes 1', 'Cada mañana llega un tablero con los productos donde está más caro.'],
          ['Mes 3', 'Los ajustes de precio rápidos recuperan ventas que se iban a la competencia.'],
          ['Mes 6', 'La tienda usa el historial para planear promociones.'],
        ],
      },
      faq: [
        ['¿Es legal extraer datos de páginas web?', 'Depende del sitio y del tipo de dato. Revisamos las condiciones de cada fuente y solo se recogen datos públicos.'],
        ['¿Qué pasa si la página cambia?', 'El robot avisa cuando no puede leer y se ajusta dentro del plan de mantenimiento.'],
      ],
    },
    en: {
      pitch: 'Competitor prices, new listings, public bids or market opportunities, collected automatically every day and delivered to a sheet or dashboard.',
      pros: [
        'Know when competitors change prices.',
        'Spot opportunities before others do.',
        'Stop checking websites by hand every day.',
        'Decide with fresh data.',
        'Information arrives organized and ready to analyze.',
      ],
      gets: [
        'A definition of useful sources and data points.',
        'A bot that collects data on your schedule.',
        'Delivery to Google Sheets, Excel, a database or a dashboard.',
        'Alerts when something important shows up.',
        'A check that collection respects each site’s terms.',
      ],
      niches: [
        ['Retailers', 'Daily price comparison with competitors.'],
        ['Real estate', 'New listings published in your area.'],
        ['Government contractors', 'New bids in your industry every morning.'],
        ['Distributors', 'Supplier availability and pricing.'],
      ],
      case: {
        biz: 'An electronics store manually checking five competitors’ prices.',
        steps: [
          ['Week 2', 'Daily price collection starts for key products.'],
          ['Month 1', 'Each morning a dashboard shows where the store is more expensive.'],
          ['Month 3', 'Quick price adjustments win back sales that were going elsewhere.'],
          ['Month 6', 'The store uses the price history to plan promotions.'],
        ],
      },
      faq: [
        ['Is web scraping legal?', 'It depends on the site and the data. We check each source’s terms and only collect public data.'],
        ['What if the website changes?', 'The bot alerts when it can’t read a page and is adjusted under the maintenance plan.'],
      ],
    },
  },
}
