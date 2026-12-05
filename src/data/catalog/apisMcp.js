// Contenido de las páginas de la categoría "APIs y MCP" (parte 2: MCP e IA conectada).
export default {
  'custom-mcp-server': {
    es: {
      pitch: 'Tu sistema, tus documentos y tus datos conectados a la IA que ya usas, para que tu equipo pregunte en lenguaje normal y reciba respuestas con información real de la empresa.',
      pros: [
        'Tu equipo consulta la información sin abrir cinco programas.',
        'La IA responde con tus datos, no con inventos.',
        'Tú decides qué puede ver y qué puede hacer.',
        'Cada consulta y cada acción quedan registradas.',
        'Funciona con Claude, ChatGPT u otros asistentes compatibles.',
      ],
      gets: [
        'Servidor MCP a la medida, instalado en tu servidor o en la nube.',
        'Conexión con tu base de datos, tu sistema, tus archivos o tu CRM.',
        'Permisos por usuario y por tipo de dato.',
        'Registro de consultas y acciones para revisar después.',
        'Documentación y capacitación para tu equipo.',
      ],
      niches: [
        ['Distribuidoras', 'Un vendedor pregunta por la cartera de un cliente y recibe el saldo al instante.'],
        ['Clínicas y consultorios', 'El personal consulta horarios y datos de pacientes sin abrir el sistema completo.'],
        ['Estudios jurídicos', 'El abogado pregunta por una cláusula y la IA responde citando el contrato.'],
        ['Empresas con varios sistemas', 'La IA cruza ventas, inventario y clientes en una sola respuesta.'],
      ],
      case: {
        biz: 'Una distribuidora cuyos vendedores llamaban a la oficina para preguntar existencias, precios y saldos de cada cliente.',
        steps: [
          ['Semana 2', 'Se conecta el servidor MCP a la base de datos y al sistema de facturación.'],
          ['Mes 1', 'Los vendedores preguntan desde el chat de la IA y reciben existencias y saldos sin llamar.'],
          ['Mes 3', 'La oficina deja de repetir las mismas consultas y se dedica a los pedidos.'],
          ['Mes 6', 'La empresa agrega nuevas consultas y permisos sin tocar el sistema de fondo.'],
        ],
      },
      faq: [
        ['¿Qué es un servidor MCP y para qué sirve?', 'Es un conector que deja que la IA use los datos de tu empresa, con permisos y registro de lo que consulta.'],
        ['¿Tengo que cambiar mi sistema para usarlo?', 'No. Se conecta a lo que ya tienes: base de datos, sistema propio, archivos o CRM.'],
      ],
    },
    en: {
      pitch: 'Your system, documents and data connected to the AI you already use, so your team can ask in plain English and get answers from real company data.',
      pros: [
        'Your team gets answers without opening five different apps.',
        'The AI answers from your data instead of making things up.',
        'You decide what it can see and what it can do.',
        'Every question and action is logged.',
        'Works with Claude, ChatGPT and other compatible assistants.',
      ],
      gets: [
        'A custom MCP server, hosted on your machine or in the cloud.',
        'Connections to your database, internal system, files or CRM.',
        'Permissions by user and by type of data.',
        'A log of queries and actions you can review later.',
        'Documentation and a short training for your team.',
      ],
      niches: [
        ['Distributors', 'A rep asks about a customer’s balance and gets the number on the spot.'],
        ['Clinics and practices', 'Staff check schedules and patient details without opening the full system.'],
        ['Law firms', 'A lawyer asks about a clause and the AI answers with the actual contract.'],
        ['Companies with several systems', 'The AI pulls sales, inventory and customer data into one answer.'],
      ],
      case: {
        biz: 'A distributor whose sales reps called the office to ask about stock, prices and customer balances.',
        steps: [
          ['Week 2', 'The MCP server connects to the database and the invoicing system.'],
          ['Month 1', 'Reps ask in the AI chat and get stock and balances without calling the office.'],
          ['Month 3', 'The office stops repeating the same answers and focuses on orders.'],
          ['Month 6', 'The company adds new queries and permissions without touching the core system.'],
        ],
      },
      faq: [
        ['What is an MCP server and what is it for?', 'It is a connector that lets AI use your company data, with permissions and a log of what it looked at.'],
        ['Do I have to replace my current system?', 'No. It connects to what you already run: database, custom system, files or CRM.'],
      ],
    },
  },

  'ai-database-assistant': {
    es: {
      pitch: 'Hazle preguntas a tu base de datos en español y recibe la respuesta, la gráfica o el reporte que necesitas, sin esperar a que un programador te lo haga.',
      pros: [
        'Dejas de pedir cada reporte al área de sistemas o a un programador.',
        'Las respuestas salen con los datos reales de tu operación.',
        'Puedes ver la consulta que se hizo, para confiar en el resultado.',
        'El asistente solo lee lo que le permites leer.',
        'Cada pregunta queda registrada con la fecha y el usuario.',
      ],
      gets: [
        'Conexión segura a tu base de datos, en modo de solo lectura.',
        'Asistente que entiende las tablas y los nombres reales de tu negocio.',
        'Respuestas en tabla, gráfica o resumen.',
        'Permisos por usuario y registro de cada consulta.',
        'Preguntas de prueba validadas contigo antes de entregar.',
      ],
      niches: [
        ['Distribuidoras', 'El gerente pregunta cuánto vendió cada línea este mes y ve la tabla al instante.'],
        ['Clínicas', 'Preguntan cuántas citas se atendieron por especialidad en la semana.'],
        ['Tiendas en línea', 'Consultan qué productos tienen más devoluciones y cuál es la causa.'],
        ['Empresas de servicios', 'Revisan la cartera vencida por asesor sin abrir Excel.'],
      ],
      case: {
        biz: 'Una empresa que pedía cada reporte a su programador y esperaba días para recibir un Excel.',
        steps: [
          ['Semana 2', 'Se conecta la base de datos en modo lectura y se prueban las primeras preguntas.'],
          ['Mes 1', 'El gerente consulta ventas por mes, sede y vendedor sin pedir ayuda.'],
          ['Mes 3', 'Las consultas repetidas dejan de llegar al área de sistemas.'],
          ['Mes 6', 'La empresa usa el asistente a diario y solo pide desarrollo para reportes nuevos complejos.'],
        ],
      },
      faq: [
        ['¿Es seguro conectar la IA a mi base de datos?', 'Sí, si se hace bien: acceso de solo lectura, permisos por usuario, registro de consultas y copia de seguridad antes de empezar.'],
        ['¿Qué pasa si la IA se equivoca?', 'Puedes ver la consulta que ejecutó y compararla con el dato original. Por eso se entrega con preguntas de prueba validadas contigo.'],
      ],
    },
    en: {
      pitch: 'Ask your database in plain English and get the answer, chart or report you need, without waiting on the next developer ticket.',
      pros: [
        'Stop waiting on developer tickets for every report.',
        'Answers come from your live business data.',
        'You can see the query behind each answer, so you can trust it.',
        'The assistant only reads what you allow it to read.',
        'Every question is logged with the user and the time.',
      ],
      gets: [
        'A secure, read-only connection to your database.',
        'An assistant that understands your real tables and field names.',
        'Answers as a table, a chart or a short summary.',
        'User-level permissions and a log of every query.',
        'Test questions validated with you before handoff.',
      ],
      niches: [
        ['Distributors', 'The owner asks how much each product line sold this month and sees the table.'],
        ['Clinics', 'Staff ask how many visits each specialty handled this week.'],
        ['Online stores', 'Teams check which products get the most returns, and why.'],
        ['Service companies', 'Managers review overdue receivables by rep without opening a spreadsheet.'],
      ],
      case: {
        biz: 'A company that requested every report from its developer and waited days for a spreadsheet.',
        steps: [
          ['Week 2', 'The database is connected read-only and the first questions are tested.'],
          ['Month 1', 'The owner checks sales by month, location and rep without help.'],
          ['Month 3', 'The repeat report requests stop reaching the IT team.'],
          ['Month 6', 'The team uses the assistant daily and only requests development for complex new reports.'],
        ],
      },
      faq: [
        ['Is it safe to connect AI to my database?', 'Yes, when it is done right: read-only access, per-user permissions, query logs and a backup before we start.'],
        ['What if the AI gets it wrong?', 'You can see the query it ran and check it against the source. That is why we validate test questions with you before launch.'],
      ],
    },
  },

  'ai-crm-erp-assistant': {
    es: {
      pitch: 'Un asistente dentro de tu CRM o ERP que resume la historia de un cliente, prepara la cotización y actualiza el registro, sin que tu equipo navegue diez pantallas.',
      pros: [
        'Tu equipo encuentra la información del cliente en segundos.',
        'Se acaban las tareas de copiar datos entre pantallas.',
        'El asistente propone la acción y tu gente la aprueba.',
        'Cada cambio en el CRM queda con autor y fecha.',
        'Funciona con el CRM o ERP que ya tienes.',
      ],
      gets: [
        'Conexión del asistente a tu CRM o ERP.',
        'Resúmenes de clientes, oportunidades y casos.',
        'Borradores de cotizaciones, correos y tareas.',
        'Permisos por rol y aprobación antes de guardar cambios.',
        'Registro de cada consulta y cada modificación.',
      ],
      niches: [
        ['Fuerzas de venta', 'El asesor pide el resumen de una cuenta y la IA le arma el siguiente paso.'],
        ['Servicio al cliente', 'El agente ve el historial completo del ticket antes de responder.'],
        ['Distribuidoras', 'El asistente prepara la cotización con precios y existencias del ERP.'],
        ['Inmobiliarias', 'La IA resume los inmuebles que vio cada interesado y sugiere el siguiente.'],
      ],
      case: {
        biz: 'Un equipo comercial que perdía minutos por llamada buscando datos del cliente en el CRM y en hojas aparte.',
        steps: [
          ['Semana 3', 'Se conecta el asistente al CRM y se definen los permisos por rol.'],
          ['Mes 1', 'Antes de cada llamada, el asesor pide un resumen y lo recibe en segundos.'],
          ['Mes 3', 'Las notas y tareas se registran con un solo mensaje, sin cambiar de pantalla.'],
          ['Mes 6', 'La empresa atiende más llamadas por asesor y el CRM queda completo.'],
        ],
      },
      faq: [
        ['¿La IA puede cambiar datos sola en el CRM?', 'Solo si tú lo autorizas. Por defecto propone el cambio y una persona lo aprueba.'],
        ['¿Sirve con HubSpot, Pipedrive u Odoo?', 'Sí, si tu plan permite conectar por API. Reviso tu versión y te digo qué se puede hacer.'],
      ],
    },
    en: {
      pitch: 'An assistant inside your CRM or ERP that summarizes a customer’s history, drafts the quote and updates the record, without ten screens of clicking.',
      pros: [
        'Your team finds customer details in seconds.',
        'No more copying data from one screen to another.',
        'The assistant suggests the action and your people approve it.',
        'Every CRM change keeps an author and a timestamp.',
        'Works with the CRM or ERP you already have.',
      ],
      gets: [
        'An assistant connected to your CRM or ERP.',
        'Customer, opportunity and case summaries.',
        'Drafts of quotes, emails and tasks.',
        'Role-based permissions and approval before changes are saved.',
        'A log of every lookup and every change.',
      ],
      niches: [
        ['Sales teams', 'A rep asks for an account summary and the AI suggests the next step.'],
        ['Customer support', 'An agent sees the full ticket history before replying.'],
        ['Distributors', 'The assistant drafts a quote with ERP prices and stock.'],
        ['Real estate', 'The AI summarizes the homes each buyer saw and suggests the next one.'],
      ],
      case: {
        biz: 'A sales team that lost minutes per call digging for customer details in the CRM and side spreadsheets.',
        steps: [
          ['Week 3', 'The assistant connects to the CRM and role permissions are defined.'],
          ['Month 1', 'Before each call, the rep asks for a summary and gets it in seconds.'],
          ['Month 3', 'Notes and tasks are logged in one message, with no screen switching.'],
          ['Month 6', 'The company handles more calls per rep and the CRM is finally complete.'],
        ],
      },
      faq: [
        ['Can the AI change CRM data on its own?', 'Only if you allow it. By default it proposes the change and a person approves it.'],
        ['Does it work with HubSpot, Salesforce or Odoo?', 'Yes, if your plan includes API access. I check your version and tell you what can connect.'],
      ],
    },
  },

  'ai-agents': {
    es: {
      pitch: 'Un agente de IA recibe una solicitud, consulta tus sistemas, decide con reglas claras y deja el trabajo listo, no solo un borrador para que alguien lo copie.',
      pros: [
        'Procesos completos corren sin que nadie los empiece a mano.',
        'El agente consulta tus datos antes de actuar.',
        'Las reglas y los límites los defines tú.',
        'Puede pedir aprobación en los pasos delicados.',
        'Todo lo que hizo queda registrado.',
      ],
      gets: [
        'Diseño del proceso y de las reglas de decisión.',
        'Agente conectado a tus sistemas por API o MCP.',
        'Aprobaciones humanas en los puntos críticos.',
        'Registro de cada paso y alerta si algo falla.',
        'Pruebas con casos reales antes de activarlo.',
      ],
      niches: [
        ['Empresas de servicios', 'El agente recibe una solicitud, agenda, confirma y avisa al técnico.'],
        ['Distribuidoras', 'Revisa el pedido, valida el cupo del cliente y lo pasa a despacho.'],
        ['Aseguradoras', 'Toma la reclamación, pide los documentos faltantes y la asigna.'],
        ['Áreas de compras', 'Compara cotizaciones y prepara la orden para aprobación.'],
      ],
      case: {
        biz: 'Una empresa de mantenimiento que recibía solicitudes por correo y las repartía a mano entre técnicos.',
        steps: [
          ['Semana 3', 'Se define el proceso y se conecta el agente al correo y a la agenda.'],
          ['Mes 1', 'El agente clasifica la solicitud, agenda la visita y avisa al cliente.'],
          ['Mes 3', 'Los casos urgentes se escalan solos y nadie queda sin respuesta.'],
          ['Mes 6', 'El equipo atiende más solicitudes sin aumentar personal.'],
        ],
      },
      faq: [
        ['¿Qué es un agente de IA para empresas?', 'Un programa que entiende una solicitud, consulta tus sistemas y ejecuta varios pasos para resolverla, con reglas y permisos.'],
        ['¿El agente puede equivocarse?', 'Por eso se definen límites y aprobaciones. En los pasos delicados, una persona confirma antes de ejecutar.'],
      ],
    },
    en: {
      pitch: 'An AI agent takes a request, checks your systems, decides with clear rules and finishes the work, not just a draft for someone to copy.',
      pros: [
        'Whole processes run without anyone starting them by hand.',
        'The agent checks your data before it acts.',
        'You set the rules and the limits.',
        'It can ask for approval on sensitive steps.',
        'Everything it did is logged.',
      ],
      gets: [
        'Process and decision-rule design.',
        'An agent connected to your systems through APIs or MCP.',
        'Human approvals at critical steps.',
        'A log of every step and an alert if something fails.',
        'Testing with real cases before it goes live.',
      ],
      niches: [
        ['Service companies', 'The agent takes a request, schedules it, confirms and texts the tech.'],
        ['Distributors', 'It checks the order, verifies the customer’s credit and sends it to dispatch.'],
        ['Insurance agencies', 'It opens the claim, requests missing documents and assigns it.'],
        ['Purchasing teams', 'It compares quotes and prepares the purchase order for approval.'],
      ],
      case: {
        biz: 'A maintenance company that received requests by email and assigned them to technicians by hand.',
        steps: [
          ['Week 3', 'The process is mapped and the agent connects to email and the calendar.'],
          ['Month 1', 'The agent classifies each request, schedules the visit and updates the customer.'],
          ['Month 3', 'Urgent cases escalate on their own and no one is left waiting.'],
          ['Month 6', 'The team handles more requests without adding staff.'],
        ],
      },
      faq: [
        ['What is an AI agent for business?', 'A program that understands a request, checks your systems and runs several steps to resolve it, within rules and permissions.'],
        ['Can the agent make mistakes?', 'That is why limits and approvals are built in. On sensitive steps, a person confirms before it runs.'],
      ],
    },
  },

  'mcp-for-saas': {
    es: {
      pitch: 'Tu SaaS con un servidor MCP para que tus clientes usen sus datos desde Claude o ChatGPT, sin construir esa integración desde cero.',
      pros: [
        'Tu producto entra en el flujo de trabajo de la IA.',
        'Tus clientes consultan y actúan sin abrir otra pestaña.',
        'Te diferencias de competidores que aún no lo tienen.',
        'Cada cliente solo ve sus propios datos.',
        'Lo entregas con documentación y control de uso.',
      ],
      gets: [
        'Servidor MCP multiusuario para tu SaaS.',
        'Autenticación con las cuentas de tus clientes.',
        'Herramientas para consultar y ejecutar acciones del producto.',
        'Límites de uso y registro por cliente.',
        'Documentación para tu equipo y para tus clientes.',
      ],
      niches: [
        ['SaaS de gestión de proyectos', 'El cliente pide en ChatGPT las tareas vencidas de su equipo y las crea.'],
        ['Plataformas de facturación', 'El contador consulta el estado de una factura desde su asistente.'],
        ['Software de inventario', 'El dueño pregunta por existencias y recibe la respuesta sin abrir el sistema.'],
        ['Herramientas de recursos humanos', 'El gerente solicita el resumen de vacaciones del área.'],
      ],
      case: {
        biz: 'Un SaaS de gestión de inventario que quería diferenciarse y no tenía equipo para construir una integración de IA.',
        steps: [
          ['Mes 1', 'Se define qué datos y acciones exponer y se monta el servidor MCP de prueba.'],
          ['Mes 2', 'Los primeros clientes conectan su asistente y consultan existencias.'],
          ['Mes 4', 'Se agregan acciones como crear un pedido y ajustar una bodega.'],
          ['Mes 6', 'El MCP se vuelve un argumento de venta y un plan adicional para clientes.'],
        ],
      },
      faq: [
        ['¿Cómo agrego MCP a mi producto SaaS?', 'Se construye un servidor MCP que usa tu API, con autenticación por cliente, permisos y límites de uso. Yo me encargo de todo.'],
        ['¿Esto reemplaza mi API?', 'No. El servidor MCP usa tu API y la expone a los asistentes de IA de forma segura.'],
      ],
    },
    en: {
      pitch: 'An MCP server added to your SaaS so customers can use their data from Claude or ChatGPT, without building that integration from scratch.',
      pros: [
        'Your product becomes part of how customers use AI.',
        'Customers look things up and take action without another tab.',
        'You stand out from competitors that don’t offer it yet.',
        'Each customer sees only their own data.',
        'You ship it with documentation and usage controls.',
      ],
      gets: [
        'A multi-tenant MCP server for your SaaS.',
        'Authentication tied to your customers’ accounts.',
        'Tools to read data and run product actions.',
        'Usage limits and logs per customer.',
        'Documentation for your team and your customers.',
      ],
      niches: [
        ['Project management SaaS', 'A customer asks ChatGPT for their team’s overdue tasks and creates them.'],
        ['Billing platforms', 'An accountant checks an invoice status from their assistant.'],
        ['Inventory software', 'The owner asks about stock levels and gets an answer without opening the app.'],
        ['HR tools', 'A manager requests the team’s time-off summary.'],
      ],
      case: {
        biz: 'An inventory SaaS that wanted to stand out and had no team to build an AI integration.',
        steps: [
          ['Month 1', 'The team decides which data and actions to expose and a test MCP server is built.'],
          ['Month 2', 'The first customers connect their assistant and check stock.'],
          ['Month 4', 'Actions such as creating an order and adjusting a warehouse are added.'],
          ['Month 6', 'The MCP becomes a sales talking point and a paid add-on.'],
        ],
      },
      faq: [
        ['How do I add MCP to my SaaS product?', 'I build an MCP server that uses your API, with per-customer authentication, permissions and usage limits. I handle the whole build.'],
        ['Does this replace our API?', 'No. The MCP server uses your API and exposes it safely to AI assistants.'],
      ],
    },
  },

  'private-mcp-server': {
    es: {
      pitch: 'El conector MCP instalado en el servidor de tu empresa, para que la IA consulte tus datos sin copiarlos a otra plataforma, con permisos y registro de todo.',
      pros: [
        'Tus datos no salen de la empresa.',
        'La IA responde con información que antes solo estaba en tus sistemas.',
        'Controlas qué puede ver y hacer cada área.',
        'Queda registro de cada consulta y cada acción.',
        'Puedes usarlo con un asistente en la nube o con IA local en tu servidor.',
      ],
      gets: [
        'Servidor MCP instalado en tu infraestructura.',
        'Conexión privada con base de datos, archivos y sistemas internos.',
        'Permisos por usuario, área y tipo de documento.',
        'Registro de consultas y acciones.',
        'Pruebas de seguridad y respaldo antes de publicar.',
      ],
      niches: [
        ['Clínicas e IPS', 'El personal consulta protocolos y datos de pacientes sin sacarlos del servidor.'],
        ['Firmas legales', 'Los abogados buscan en contratos y expedientes alojados en la oficina.'],
        ['Entidades financieras', 'La IA revisa políticas y movimientos dentro de la red interna.'],
        ['Empresas con datos sensibles', 'Recursos humanos consulta información de nómina sin exponerla.'],
      ],
      case: {
        biz: 'Una clínica que quería usar IA con sus protocolos e historia, pero no podía enviar datos de pacientes a un servicio externo.',
        steps: [
          ['Mes 1', 'Se instala el servidor MCP en la infraestructura de la clínica y se conecta en modo lectura.'],
          ['Mes 2', 'El personal consulta protocolos y horarios sin abrir varios sistemas.'],
          ['Mes 4', 'Se agregan permisos por rol y el registro de cada consulta.'],
          ['Mes 8', 'La clínica amplía el uso a otras áreas sin sacar los datos de su servidor.'],
        ],
      },
      faq: [
        ['¿Se pueden usar datos de la empresa con IA sin que salgan?', 'El servidor y los datos viven en tu infraestructura. Si conectas un asistente en la nube, solo viaja lo necesario para responder esa consulta; si necesitas que nada salga, lo combino con IA local.'],
        ['¿Necesito comprar servidores nuevos?', 'No siempre. Reviso lo que ya tienes y te digo si alcanza o qué conviene ajustar.'],
      ],
    },
    en: {
      pitch: 'The MCP server installed on your company’s own hardware, so AI can use your data without copying it to another platform, with permissions and full logs.',
      pros: [
        'Your data stays inside the company.',
        'The AI answers with information that used to live only in your systems.',
        'You control what each department can see and do.',
        'Every query and every action is logged.',
        'Works with a cloud assistant or with a local AI model on your server.',
      ],
      gets: [
        'An MCP server installed on your infrastructure.',
        'A private connection to your database, files and internal systems.',
        'Permissions by user, department and document type.',
        'A log of queries and actions.',
        'Security and backup checks before launch.',
      ],
      niches: [
        ['Clinics and medical groups', 'Staff look up protocols and patient details without sending them off-site.'],
        ['Law firms', 'Lawyers search contracts and case files stored in the office.'],
        ['Financial institutions', 'The AI reviews policies and transactions inside the internal network.'],
        ['Companies with sensitive data', 'HR checks payroll information without exposing it.'],
      ],
      case: {
        biz: 'A clinic that wanted to use AI with its protocols and patient records but could not send patient data to an outside service.',
        steps: [
          ['Month 1', 'The MCP server is installed on the clinic’s infrastructure and connected read-only.'],
          ['Month 2', 'Staff look up protocols and schedules without opening several systems.'],
          ['Month 4', 'Role permissions and a log of every query are added.'],
          ['Month 8', 'The clinic expands it to other departments without data leaving its server.'],
        ],
      },
      faq: [
        ['Can we use company data with AI without it leaving?', 'The server and data live on your infrastructure. If you connect a cloud assistant, only what is needed for that answer travels; if nothing can leave, I pair it with a local AI model.'],
        ['Do I need to buy new servers?', 'Not always. I review what you already have and tell you whether it is enough or what should be adjusted.'],
      ],
    },
  },
}
