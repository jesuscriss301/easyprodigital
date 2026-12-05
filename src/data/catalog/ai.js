// Contenido de las páginas de la categoría "Inteligencia artificial".
export default {
  'instant-replies': {
    es: {
      pitch: 'Tus clientes reciben respuesta en segundos por la web y WhatsApp, agendan su cita solos y hablan con una persona cuando de verdad hace falta.',
      pros: [
        'Ningún mensaje se queda sin respuesta, ni de noche ni un domingo.',
        'Tu equipo deja de repetir precios, horarios y preguntas de siempre.',
        'Las citas se agendan solas y llegan confirmadas a tu calendario.',
        'El cliente siente que lo atendieron rápido, incluso si estabas ocupado.',
        'Cuando el caso es delicado, la conversación pasa a una persona con todo el contexto.',
      ],
      gets: [
        'Asistente para tu web y tu WhatsApp con la información real de tu negocio.',
        'Respuestas de precios, horarios, servicios y preguntas frecuentes.',
        'Agenda de citas conectada a tu calendario y a tus recordatorios.',
        'Regla de paso a una persona con aviso y resumen de la conversación.',
        'Panel para revisar conversaciones y ajustar las respuestas.',
      ],
      niches: [
        ['Consultorios y clínicas', 'El paciente pregunta por una especialidad, ve horarios y reserva sin llamar.'],
        ['Salones y barberías', 'El cliente elige servicio y hora por WhatsApp mientras el local está lleno.'],
        ['Inmobiliarias', 'El interesado recibe fotos, precios y disponibilidad de un inmueble al instante.'],
        ['Academias', 'El estudiante resuelve dudas de cursos y agenda una clase de prueba.'],
      ],
      case: {
        biz: 'Una clínica pequeña que respondía cada mensaje de WhatsApp a mano, entre pacientes.',
        steps: [
          ['Semana 2', 'El asistente atiende las preguntas de horarios, servicios y precios en la web y en WhatsApp.'],
          ['Mes 1', 'Las citas se agendan solas y los recordatorios bajan las inasistencias.'],
          ['Mes 3', 'Los casos que necesitan criterio humano pasan a recepción con el resumen de la conversación.'],
          ['Mes 6', 'El equipo atiende más pacientes con el mismo personal y responde también fuera de horario.'],
        ],
      },
      faq: [
        ['¿Un chatbot puede responder como una persona?', 'Responde con la información real de tu negocio y con tu tono. Cuando la pregunta se sale de lo previsto, pasa la conversación a una persona.'],
        ['¿Sirve para WhatsApp y para la web al mismo tiempo?', 'Sí. Se puede conectar a tu número de WhatsApp Business y a un chat en tu página web, con la misma información.'],
      ],
    },
    en: {
      pitch: 'Your customers get answers in seconds on your website and WhatsApp, book their own appointments and reach a real person when it matters.',
      pros: [
        'No message goes unanswered, not at night and not on a Sunday.',
        'Your team stops repeating the same prices, hours and questions.',
        'Appointments book themselves and land confirmed on your calendar.',
        'Customers feel taken care of fast, even when you are busy.',
        'When a case is sensitive, it goes to a person with the full conversation.',
      ],
      gets: [
        'An assistant for your website and WhatsApp, loaded with your real business info.',
        'Answers on pricing, hours, services and common questions.',
        'Appointment booking connected to your calendar and reminders.',
        'A handoff rule that alerts a person and sends a conversation summary.',
        'A dashboard to review chats and tune the answers.',
      ],
      niches: [
        ['Clinics and medical practices', 'A patient asks about a specialty, sees open times and books without calling.'],
        ['Salons and barbershops', 'A customer picks a service and a time by text while the shop is full.'],
        ['Real estate agencies', 'A buyer gets photos, pricing and availability for a listing right away.'],
        ['Schools and academies', 'A student gets course answers and books a trial class.'],
      ],
      case: {
        biz: 'A small clinic that answered every WhatsApp message by hand, between patients.',
        steps: [
          ['Week 2', 'The assistant handles hours, services and pricing questions on the website and WhatsApp.'],
          ['Month 1', 'Appointments book themselves and reminders cut no-shows.'],
          ['Month 3', 'Cases that need human judgment reach the front desk with a conversation summary.'],
          ['Month 6', 'The team serves more patients with the same staff and answers after hours too.'],
        ],
      },
      faq: [
        ['Can a chatbot answer like a real person?', 'It answers from your real business information and in your tone. When a question falls outside that, it hands the conversation to a person.'],
        ['Does it work on WhatsApp and my website at the same time?', 'Yes. It can connect to your WhatsApp Business number and to a chat on your site, using the same information.'],
      ],
    },
  },

  'rag-knowledge-assistant': {
    es: {
      pitch: 'Tu equipo pregunta en lenguaje normal y recibe la respuesta que está en tus manuales, contratos y documentos, con la fuente exacta y sin buscar en carpetas.',
      pros: [
        'La respuesta sale de tus documentos, no de la memoria de quien lleva más años.',
        'Cada respuesta cita el archivo y la página de donde salió.',
        'Los empleados nuevos resuelven dudas sin interrumpir a los demás.',
        'La información deja de estar repartida en correos, carpetas y cabezas.',
        'Tú decides qué documentos puede consultar cada área.',
      ],
      gets: [
        'Asistente entrenado con tus manuales, contratos, políticas y documentos.',
        'Búsqueda por significado, no solo por palabra exacta (embeddings y base de datos vectorial).',
        'Respuestas con la fuente citada para que cualquiera pueda verificar.',
        'Permisos por área para que cada quien vea lo que le corresponde.',
        'Panel para subir documentos nuevos y retirar los viejos.',
      ],
      niches: [
        ['Estudios jurídicos', 'El abogado pregunta por una cláusula y recibe el contrato y la página exacta.'],
        ['Clínicas e IPS', 'El personal consulta protocolos y preguntas frecuentes de pacientes sin abrir carpetas.'],
        ['Empresas con muchos manuales', 'Un empleado nuevo resuelve cómo pedir vacaciones sin llamar a recursos humanos.'],
        ['Constructoras', 'El residente consulta especificaciones y actas de obra desde el celular.'],
      ],
      case: {
        biz: 'Una empresa de servicios con manuales repartidos entre correos, carpetas y la memoria de tres personas.',
        steps: [
          ['Semana 3', 'Se cargan los manuales y las políticas y se prueban preguntas reales con el equipo.'],
          ['Mes 1', 'Los empleados preguntan por procedimientos y reciben la respuesta con el documento citado.'],
          ['Mes 3', 'Recursos humanos deja de responder las mismas dudas y los documentos viejos se retiran.'],
          ['Mes 6', 'La empresa suma contratos y actas y el asistente se vuelve la primera parada antes de preguntar.'],
        ],
      },
      faq: [
        ['¿De dónde saca las respuestas el asistente?', 'Solo de los documentos que tú cargas. No inventa: cuando no encuentra la respuesta, lo dice y sugiere a quién preguntar.'],
        ['¿Qué pasa si mis documentos están desactualizados?', 'Se puede volver a cargar la versión nueva y retirar la vieja. El asistente responde siempre con lo último que aprobaste.'],
      ],
    },
    en: {
      pitch: 'Your team asks in plain English and gets the answer buried in your manuals, contracts and documents, with the source cited and no folder digging.',
      pros: [
        'Answers come from your documents, not from whoever has been around longest.',
        'Every answer cites the file and page it came from.',
        'New hires solve their own questions without interrupting everyone else.',
        'Knowledge stops living in email threads, folders and a few people’s heads.',
        'You decide which documents each department can search.',
      ],
      gets: [
        'An assistant trained on your manuals, contracts, policies and documents.',
        'Search by meaning, not just exact keywords (embeddings and a vector database).',
        'Answers with the source cited so anyone can check them.',
        'Department-level permissions so people see only what they should.',
        'A panel to add new documents and retire outdated ones.',
      ],
      niches: [
        ['Law firms', 'A lawyer asks about a clause and gets the contract and the exact page.'],
        ['Clinics and medical groups', 'Staff check protocols and patient FAQs without opening folders.'],
        ['Companies with thick manuals', 'A new hire figures out how to request time off without calling HR.'],
        ['Construction companies', 'A site manager checks specs and meeting minutes from a phone.'],
      ],
      case: {
        biz: 'A service company with manuals scattered across email, shared drives and three people’s memory.',
        steps: [
          ['Week 3', 'Manuals and policies are loaded and real questions are tested with the team.'],
          ['Month 1', 'Employees ask about procedures and get answers with the source document cited.'],
          ['Month 3', 'HR stops answering the same questions and outdated documents are retired.'],
          ['Month 6', 'The company adds contracts and meeting minutes, and the assistant becomes the first stop before asking a colleague.'],
        ],
      },
      faq: [
        ['Where does the assistant get its answers?', 'Only from the documents you load. It does not make things up: when it cannot find an answer, it says so and points you to a person.'],
        ['What if my documents are out of date?', 'You can upload the new version and retire the old one. The assistant always answers from the latest version you approved.'],
      ],
    },
  },

  'private-ai-server': {
    es: {
      pitch: 'La IA de tu empresa corre en tu propio servidor: tus documentos y datos no salen a internet y tu equipo la usa sin depender de servicios externos.',
      pros: [
        'Tus datos de clientes y tu información interna se quedan en la empresa.',
        'Dejas de pagar por usuario en herramientas de IA que cobran en dólares.',
        'Funciona aunque se caiga el internet o el proveedor externo.',
        'Tú decides qué modelos y qué información usa cada área.',
        'Cumples más fácil con acuerdos de confidencialidad y normas de datos.',
      ],
      gets: [
        'Modelos de IA abiertos instalados y configurados en tu servidor.',
        'Asistente con tu información interna y control de acceso por área.',
        'Revisión del equipo que ya tienes: si alcanza o qué conviene ajustar.',
        'Copias de seguridad, monitoreo y guía de actualización de los modelos.',
        'Capacitación para tu equipo y documentación de la instalación.',
      ],
      niches: [
        ['Clínicas e IPS', 'El personal consulta protocolos y datos de pacientes sin sacarlos de la red.'],
        ['Firmas legales', 'Los abogados buscan en contratos y expedientes que no pueden salir de la oficina.'],
        ['Entidades financieras', 'La IA revisa políticas y movimientos dentro de la red interna.'],
        ['Empresas con datos sensibles', 'Recursos humanos consulta información de nómina sin enviarla a un servicio externo.'],
      ],
      case: {
        biz: 'Una clínica que quería usar IA con sus protocolos, pero no podía enviar datos de pacientes a un servicio en la nube.',
        steps: [
          ['Mes 1', 'Se revisa el hardware disponible y se instala un modelo abierto en el servidor de la clínica.'],
          ['Mes 2', 'El personal consulta protocolos y documentos internos sin salir de la red.'],
          ['Mes 4', 'Se suman permisos por rol, copias de seguridad y monitoreo del servidor.'],
          ['Mes 8', 'La clínica amplía el uso a otras áreas y evalúa modelos más grandes según su equipo.'],
        ],
      },
      faq: [
        ['¿Mis datos salen de la empresa con un servidor de IA privado?', 'No. El modelo y los datos viven en tu servidor. Solo tú decides si alguna consulta necesita salir.'],
        ['¿Necesito comprar un servidor muy costoso?', 'No siempre. Primero reviso el equipo que ya tienes y te digo con honestidad si alcanza o qué conviene mejorar.'],
      ],
    },
    en: {
      pitch: 'AI that runs on your own server, so your documents and customer data never leave your network and your team can use it without outside services.',
      pros: [
        'Customer and internal data stay inside the company.',
        'Stop paying monthly per-seat fees to AI tools that keep raising prices.',
        'It keeps working when the internet or an outside provider goes down.',
        'You decide which models and information each department uses.',
        'Confidentiality agreements and data rules get easier to meet.',
      ],
      gets: [
        'Open AI models installed and configured on your server.',
        'An assistant loaded with your internal information and access control by department.',
        'A review of the hardware you already have: enough or what to adjust.',
        'Backups, monitoring and a model update guide.',
        'Training for your team and documentation of the setup.',
      ],
      niches: [
        ['Clinics and medical groups', 'Staff check protocols and patient details without moving them off the network.'],
        ['Law firms', 'Lawyers search contracts and case files that cannot leave the office.'],
        ['Financial institutions', 'The AI reviews policies and transactions inside the internal network.'],
        ['Companies with sensitive data', 'HR checks payroll information without sending it to an outside service.'],
      ],
      case: {
        biz: 'A clinic that wanted to use AI with its protocols but could not send patient data to a cloud service.',
        steps: [
          ['Month 1', 'Available hardware is reviewed and an open model is installed on the clinic’s server.'],
          ['Month 2', 'Staff look up protocols and internal documents without leaving the network.'],
          ['Month 4', 'Role permissions, backups and server monitoring are added.'],
          ['Month 8', 'The clinic expands it to other departments and evaluates larger models for its hardware.'],
        ],
      },
      faq: [
        ['Does my data leave the company with a private AI server?', 'No. The model and the data live on your server. Only you decide whether a query ever needs to go out.'],
        ['Do I need to buy an expensive server?', 'Not always. I review the hardware you already have and tell you honestly whether it is enough or what should be upgraded.'],
      ],
    },
  },

  'ai-document-processing': {
    es: {
      pitch: 'Las facturas, contratos y formatos que llegan por correo se leen solos y quedan ordenados en tu sistema, sin que nadie los digite a mano.',
      pros: [
        'Dejas de digitar facturas y formatos uno por uno.',
        'Los datos quedan completos y con menos errores de dedo.',
        'La información está lista el mismo día, no al cierre del mes.',
        'Tu equipo se dedica a revisar excepciones, no a copiar.',
        'Puedes procesar más documentos sin contratar más gente.',
      ],
      gets: [
        'Lectura automática de facturas, recibos, contratos y formatos.',
        'Extracción de los campos que te importan: proveedor, valores, fechas, impuestos.',
        'Envío de los datos a tu sistema, tu contabilidad o tu hoja de cálculo.',
        'Aviso cuando un documento llega incompleto o no se puede leer.',
        'Registro de cada documento procesado y su archivo original.',
      ],
      niches: [
        ['Distribuidoras', 'Las facturas de proveedores entran al sistema sin que contabilidad las digite.'],
        ['Restaurantes', 'Los recibos de compras del día se registran solos al final de la jornada.'],
        ['Clínicas', 'Las autorizaciones y órdenes médicas quedan archivadas con sus datos clave.'],
        ['Empresas de transporte', 'Las facturas de combustible y peajes se cargan al viaje que corresponde.'],
      ],
      case: {
        biz: 'Una distribuidora donde dos personas digitaban a mano las facturas de proveedores cada semana.',
        steps: [
          ['Semana 2', 'Se conecta el correo de compras y se prueban facturas reales de varios proveedores.'],
          ['Mes 1', 'El sistema lee las facturas, extrae los valores y las registra en la contabilidad.'],
          ['Mes 3', 'Solo los documentos incompletos llegan a revisión y la digitación manual casi desaparece.'],
          ['Mes 6', 'El equipo procesa más facturas en la misma jornada y el cierre de mes toma menos días.'],
        ],
      },
      faq: [
        ['¿Qué pasa si una factura llega borrosa o incompleta?', 'El sistema la marca y avisa a una persona para que la revise. No se inventa los datos que no puede leer.'],
        ['¿Sirve para documentos de distintos proveedores?', 'Sí. Se configura con tus formatos más frecuentes y se ajusta a medida que aparecen nuevos.'],
      ],
    },
    en: {
      pitch: 'Invoices, contracts and forms that arrive by email get read automatically and land organized in your system, with no manual data entry.',
      pros: [
        'Stop typing invoices and forms one at a time.',
        'Records arrive complete, with fewer typos.',
        'Information is ready the same day, not at month-end.',
        'Your team reviews exceptions instead of copying data.',
        'Process more documents without hiring more people.',
      ],
      gets: [
        'Automatic reading of invoices, receipts, contracts and forms.',
        'Extraction of the fields you care about: vendor, amounts, dates, taxes.',
        'Delivery of the data to your system, accounting software or spreadsheet.',
        'An alert when a document is incomplete or unreadable.',
        'A log of every processed document and its original file.',
      ],
      niches: [
        ['Distributors', 'Vendor invoices reach the system without accounting typing them.'],
        ['Restaurants', 'Purchase receipts get recorded automatically at the end of the day.'],
        ['Clinics', 'Authorizations and medical orders are filed with their key details.'],
        ['Trucking companies', 'Fuel and toll receipts are attached to the right trip.'],
      ],
      case: {
        biz: 'A distributor where two people typed vendor invoices by hand every week.',
        steps: [
          ['Week 2', 'The purchasing inbox is connected and real invoices from several vendors are tested.'],
          ['Month 1', 'The system reads invoices, pulls the amounts and records them in accounting.'],
          ['Month 3', 'Only incomplete documents reach review, and manual entry nearly disappears.'],
          ['Month 6', 'The team processes more invoices in the same workday and month-end close takes fewer days.'],
        ],
      },
      faq: [
        ['What if an invoice is blurry or incomplete?', 'The system flags it and alerts a person to review it. It does not make up data it cannot read.'],
        ['Does it work with documents from different vendors?', 'Yes. It is set up with your most common formats and adjusted as new ones show up.'],
      ],
    },
  },

  'ai-message-classification': {
    es: {
      pitch: 'Los correos, tickets y mensajes se ordenan solos por tema, urgencia y cliente, para que tu equipo atienda primero lo que de verdad importa.',
      pros: [
        'La bandeja deja de ser una lista plana donde todo parece urgente.',
        'Cada mensaje llega al área o a la persona que puede resolverlo.',
        'Los casos urgentes se ven primero, sin revisar uno por uno.',
        'Tu equipo responde más rápido y deja menos gente esperando.',
        'Puedes medir cuántos casos entran, de qué tipo y cuánto tardan.',
      ],
      gets: [
        'Clasificación automática por tema, urgencia, cliente o área.',
        'Enrutamiento al equipo o a la persona que corresponde.',
        'Resumen corto de cada mensaje para leer en segundos.',
        'Etiquetas y prioridades dentro de tu correo o tu mesa de ayuda.',
        'Reporte de volumen, tiempos de respuesta y casos repetidos.',
      ],
      niches: [
        ['Empresas de servicios', 'Las solicitudes de soporte se reparten solas entre los técnicos.'],
        ['Tiendas en línea', 'Los mensajes de pedidos, devoluciones y pagos llegan a la persona correcta.'],
        ['Clínicas', 'Las solicitudes de citas, resultados y facturación se separan por área.'],
        ['Agencias', 'Los correos de clientes se clasifican por cuenta y por urgencia.'],
      ],
      case: {
        biz: 'Una empresa de servicios con una bandeja compartida donde todos revisaban todo.',
        steps: [
          ['Semana 2', 'Se definen las categorías y se clasifican los mensajes de las últimas semanas para probar.'],
          ['Mes 1', 'Cada mensaje llega etiquetado y asignado al área que lo resuelve.'],
          ['Mes 3', 'Los casos urgentes se atienden primero y el tiempo de respuesta se estabiliza.'],
          ['Mes 6', 'La empresa sabe qué temas generan más trabajo y corrige las causas.'],
        ],
      },
      faq: [
        ['¿La IA puede leer los correos de mis clientes?', 'Sí, con reglas claras y acceso controlado. Se puede configurar para que solo vea lo necesario y no guarde información sensible.'],
        ['¿Qué pasa si clasifica un mensaje mal?', 'Tu equipo puede corregirlo con un clic y esa corrección enseña al sistema para la próxima.'],
      ],
    },
    en: {
      pitch: 'Emails, tickets and messages sort themselves by topic, urgency and customer, so your team handles what actually matters first.',
      pros: [
        'Your inbox stops being a flat list where everything looks urgent.',
        'Each message lands with the team or person who can solve it.',
        'Urgent cases surface first, with no one-by-one screening.',
        'Your team replies faster and fewer people are left waiting.',
        'You can measure how many cases come in, of what kind, and how long they take.',
      ],
      gets: [
        'Automatic classification by topic, urgency, customer or department.',
        'Routing to the right team or person.',
        'A short summary of each message you can read in seconds.',
        'Labels and priorities inside your email or help desk.',
        'A report on volume, response times and repeat cases.',
      ],
      niches: [
        ['Service companies', 'Support requests get routed to technicians on their own.'],
        ['Online stores', 'Order, return and payment messages reach the right person.'],
        ['Clinics', 'Appointment, lab result and billing requests are split by department.'],
        ['Agencies', 'Client emails are sorted by account and urgency.'],
      ],
      case: {
        biz: 'A service company with a shared inbox where everyone reviewed everything.',
        steps: [
          ['Week 2', 'Categories are defined and messages from recent weeks are classified to test the setup.'],
          ['Month 1', 'Each message arrives labeled and assigned to the team that resolves it.'],
          ['Month 3', 'Urgent cases get handled first and response time levels out.'],
          ['Month 6', 'The company sees which topics create the most work and fixes the causes.'],
        ],
      },
      faq: [
        ['Can the AI read my customers’ emails?', 'Yes, under clear rules and controlled access. It can be set to see only what it needs and not store sensitive information.'],
        ['What if it misclassifies a message?', 'Your team can correct it in one click, and that correction teaches the system for next time.'],
      ],
    },
  },

  'ai-content-writing': {
    es: {
      pitch: 'Contenido para tu web, tus redes y tus correos escrito con tu voz y revisado por ti, sin empezar cada semana con la página en blanco.',
      pros: [
        'Publicas con constancia sin contratar a un redactor de tiempo completo.',
        'Cada texto suena a tu negocio, no a una plantilla genérica.',
        'Ahorras las horas que se van en pensar cómo empezar.',
        'Puedes cubrir más temas y responder las dudas de tus clientes.',
        'Siempre hay una persona revisando antes de publicar.',
      ],
      gets: [
        'Guía de tono y voz de tu marca para que todo suene a ti.',
        'Artículos, publicaciones y correos redactados con IA a partir de tus temas.',
        'Revisión y edición humana antes de publicar.',
        'Ideas de contenido basadas en lo que busca tu cliente.',
        'Un calendario de publicaciones para no improvisar cada semana.',
      ],
      niches: [
        ['Consultorios y clínicas', 'Artículos que responden dudas de pacientes y se publican cada semana.'],
        ['Tiendas en línea', 'Descripciones de producto claras y publicaciones para redes.'],
        ['Estudios jurídicos', 'Explicaciones de trámites y novedades legales en lenguaje sencillo.'],
        ['Academias', 'Correos de bienvenida y guías para estudiantes nuevos.'],
      ],
      case: {
        biz: 'Un negocio que quería publicar cada semana y llevaba meses sin subir nada.',
        steps: [
          ['Semana 2', 'Se define el tono, los temas y un calendario de publicaciones realista.'],
          ['Mes 1', 'Salen los primeros artículos y publicaciones con revisión humana antes de publicar.'],
          ['Mes 3', 'El equipo ya no improvisa: cada semana hay contenido listo y aprobado.'],
          ['Mes 6', 'El contenido trae visitas y consultas nuevas, y se ajusta según lo que mejor funciona.'],
        ],
      },
      faq: [
        ['¿El contenido con IA no se nota?', 'Se nota cuando nadie lo revisa. Por eso se escribe con tu voz, se edita a mano y se valida con datos reales de tu negocio.'],
        ['¿Puedo publicarlo tal cual sale?', 'No lo recomiendo. La IA propone un primer borrador, y una persona lo revisa, lo corrige y le pone tu criterio antes de publicar.'],
      ],
    },
    en: {
      pitch: 'Content for your website, social posts and emails, written in your voice and edited by you, without staring at a blank page every week.',
      pros: [
        'Publish consistently without hiring a full-time writer.',
        'Every piece sounds like your business, not a generic template.',
        'Save the hours that go into figuring out how to start.',
        'Cover more topics and answer your customers’ questions.',
        'A person always reviews before anything goes live.',
      ],
      gets: [
        'A tone and voice guide so everything sounds like you.',
        'Articles, posts and emails drafted with AI from your topics.',
        'Human review and editing before publishing.',
        'Content ideas based on what your customers search for.',
        'A publishing calendar so you stop improvising every week.',
      ],
      niches: [
        ['Clinics and medical practices', 'Articles that answer patient questions, published every week.'],
        ['Online stores', 'Clear product descriptions and social posts.'],
        ['Law firms', 'Plain-language explanations of procedures and legal updates.'],
        ['Schools and academies', 'Welcome emails and guides for new students.'],
      ],
      case: {
        biz: 'A business that wanted to publish weekly and had not posted in months.',
        steps: [
          ['Week 2', 'Tone, topics and a realistic publishing calendar are defined.'],
          ['Month 1', 'The first articles and posts go out, each reviewed by a person before publishing.'],
          ['Month 3', 'The team stops improvising: every week there is content ready and approved.'],
          ['Month 6', 'The content brings new visits and inquiries, and the plan adjusts to what works best.'],
        ],
      },
      faq: [
        ['Is AI content obvious?', 'It is when nobody reviews it. That is why we write in your voice, edit by hand and check it against real business information.'],
        ['Can I publish it exactly as it comes out?', 'I do not recommend it. AI drafts a first version, and a person reviews it, fixes it and adds your judgment before it goes live.'],
      ],
    },
  },

  'audio-video-transcription': {
    es: {
      pitch: 'Tus reuniones, llamadas y videos quedan por escrito con hablantes identificados y un resumen claro de lo que se decidió y lo que sigue.',
      pros: [
        'Nadie depende de la memoria de quien tomó notas.',
        'Encuentras la frase exacta de una reunión en segundos.',
        'Los compromisos quedan por escrito con responsable y fecha.',
        'Ahorras tiempo en actas y en volver a escuchar grabaciones.',
        'Las reuniones quedan disponibles para quien no pudo asistir.',
      ],
      gets: [
        'Transcripción de audios y videos con hablantes identificados.',
        'Resumen con decisiones, pendientes y responsables.',
        'Búsqueda por palabra dentro de todas las reuniones.',
        'Entrega en el formato que uses: texto, documento o tu sistema.',
        'Configuración de privacidad según dónde se guardan las grabaciones.',
      ],
      niches: [
        ['Estudios jurídicos', 'Las audiencias y llamadas con clientes quedan transcritas y buscables.'],
        ['Clínicas', 'Las notas de consulta dictadas se convierten en texto ordenado.'],
        ['Agencias y consultoras', 'Cada reunión con cliente termina con un resumen de compromisos.'],
        ['Academias', 'Las clases grabadas quedan con transcripción y apuntes para los estudiantes.'],
      ],
      case: {
        biz: 'Una consultora donde las decisiones de cada reunión se perdían entre audios de WhatsApp y memoria.',
        steps: [
          ['Semana 2', 'Se transcriben las reuniones nuevas y se define dónde se guardan las grabaciones.'],
          ['Mes 1', 'Cada reunión termina con un resumen de decisiones y pendientes.'],
          ['Mes 3', 'El equipo busca acuerdos antiguos por palabra y deja de reescuchar audios completos.'],
          ['Mes 6', 'Los compromisos se cumplen con más frecuencia porque quedan escritos con dueño y fecha.'],
        ],
      },
      faq: [
        ['¿Qué tan exacta es la transcripción?', 'Es buena con audio claro, y siempre hay una revisión humana en la entrega. Con ruido o varios hablantes a la vez, la exactitud baja.'],
        ['¿Dónde se guardan las grabaciones?', 'Donde tú decidas: en tu servidor, en la nube o en un disco de la empresa. Se define antes de empezar según lo que necesites.'],
      ],
    },
    en: {
      pitch: 'Your meetings, calls and videos become clean written notes with speakers labeled and a short summary of what was decided and what comes next.',
      pros: [
        'Nobody depends on whoever took notes.',
        'Find the exact line from a meeting in seconds.',
        'Commitments end up in writing with an owner and a date.',
        'Save time on minutes and re-listening to recordings.',
        'Meetings are available to anyone who could not attend.',
      ],
      gets: [
        'Audio and video transcripts with speakers labeled.',
        'A summary with decisions, follow-ups and owners.',
        'Search by word across all your meetings.',
        'Delivery in the format you use: text, document or your system.',
        'Privacy settings based on where recordings are stored.',
      ],
      niches: [
        ['Law firms', 'Hearings and client calls are transcribed and searchable.'],
        ['Clinics', 'Dictated visit notes turn into organized text.'],
        ['Agencies and consultancies', 'Every client meeting ends with a summary of commitments.'],
        ['Schools and academies', 'Recorded classes get transcripts and notes for students.'],
      ],
      case: {
        biz: 'A consultancy where decisions from every meeting got lost in voice messages and memory.',
        steps: [
          ['Week 2', 'New meetings are transcribed and the team decides where recordings are stored.'],
          ['Month 1', 'Every meeting ends with a summary of decisions and follow-ups.'],
          ['Month 3', 'The team searches old agreements by keyword and stops replaying full recordings.'],
          ['Month 6', 'Commitments get met more often because they are written down with an owner and a date.'],
        ],
      },
      faq: [
        ['How accurate is the transcription?', 'It is good with clear audio, and a person reviews every delivery. With noise or several people talking at once, accuracy drops.'],
        ['Where are the recordings stored?', 'Wherever you decide: your server, the cloud or a company drive. That is set before we start based on what you need.'],
      ],
    },
  },

  'ai-training-for-teams': {
    es: {
      pitch: 'Tu equipo aprende a usar la IA en su trabajo diario con talleres prácticos, ejemplos de tu empresa y ejercicios que puede aplicar al día siguiente.',
      pros: [
        'Tu equipo usa la IA para lo que sirve, no por moda.',
        'Cada área sale con tareas concretas que puede aplicar ya.',
        'Bajan las horas perdidas en redactar, resumir y buscar información.',
        'Se reducen los errores de usar la IA sin criterio ni revisión.',
        'Queda una guía interna para los que entran después.',
      ],
      gets: [
        'Taller presencial o en línea, adaptado a tu equipo y tu sector.',
        'Ejercicios con casos reales de tu empresa.',
        'Guía de buenas prácticas y de lo que no se debe compartir con la IA.',
        'Grabación y material para quien no pudo asistir.',
        'Una sesión de seguimiento para resolver dudas después.',
      ],
      niches: [
        ['Equipos administrativos', 'Redactar correos, resumir documentos y organizar tareas con IA.'],
        ['Áreas comerciales', 'Preparar propuestas y responder objeciones con apoyo de la IA.'],
        ['Recursos humanos', 'Escribir descripciones de cargo y resumir hojas de vida con criterio.'],
        ['Equipos de atención al cliente', 'Responder más rápido sin perder el tono de la empresa.'],
      ],
      case: {
        biz: 'Una empresa donde cada persona usaba la IA a su manera y nadie sabía qué información podía compartir.',
        steps: [
          ['Semana 2', 'Se hace un taller con casos reales y se acuerdan las reglas de uso.'],
          ['Mes 1', 'Cada área aplica la IA en una tarea concreta y comparte resultados.'],
          ['Mes 3', 'El equipo ahorra tiempo en redacción y resúmenes, y revisa siempre lo que genera la IA.'],
          ['Mes 6', 'La empresa actualiza la guía interna y entrena a los nuevos con el mismo material.'],
        ],
      },
      faq: [
        ['¿Sirve para un equipo que nunca ha usado IA?', 'Sí. Se empieza desde cero, con ejemplos del trabajo diario y práctica guiada, sin dar nada por sabido.'],
        ['¿Es presencial o en línea?', 'Como prefieras: presencial en tu oficina o en línea en vivo. En ambos casos es práctico y con ejercicios de tu empresa.'],
      ],
    },
    en: {
      pitch: 'Your team learns to use AI in daily work through hands-on workshops, real examples from your company and exercises they can apply the next day.',
      pros: [
        'Your team uses AI for what it is good at, not because it is trendy.',
        'Every department leaves with concrete tasks it can apply right away.',
        'Less time lost to drafting, summarizing and hunting for information.',
        'Fewer mistakes from using AI without judgment or review.',
        'You keep an internal guide for the people who join later.',
      ],
      gets: [
        'An in-person or online workshop tailored to your team and industry.',
        'Exercises built on real cases from your company.',
        'A good-practice guide, including what should never be shared with AI.',
        'A recording and materials for anyone who could not attend.',
        'A follow-up session to answer questions afterward.',
      ],
      niches: [
        ['Administrative teams', 'Drafting emails, summarizing documents and organizing tasks with AI.'],
        ['Sales teams', 'Preparing proposals and handling objections with AI support.'],
        ['HR teams', 'Writing job descriptions and screening resumes with judgment.'],
        ['Customer support teams', 'Replying faster without losing the company’s tone.'],
      ],
      case: {
        biz: 'A company where everyone used AI their own way and nobody knew what information was safe to share.',
        steps: [
          ['Week 2', 'A workshop runs on real cases and the team agrees on usage rules.'],
          ['Month 1', 'Each department applies AI to one concrete task and shares the results.'],
          ['Month 3', 'The team saves time on drafting and summarizing, and always reviews what AI produces.'],
          ['Month 6', 'The company updates its internal guide and trains new hires with the same material.'],
        ],
      },
      faq: [
        ['Does it work for a team that has never used AI?', 'Yes. We start from zero, with everyday work examples and guided practice, assuming no prior knowledge.'],
        ['Is it in person or online?', 'Either way: in person at your office or live online. Both are hands-on and use exercises from your company.'],
      ],
    },
  },
}
