// ============================================================
//  Catálogo completo de servicios (índice liviano).
//  Aquí van solo los datos que se necesitan para listar y enlazar:
//  slug, categoría, servicios relacionados y nombre/nombre técnico en
//  los dos idiomas. El contenido largo de cada página vive en
//  src/data/catalog/<categoria>.js y solo se descarga al abrir la página
//  (ServiceDetail.jsx va con React.lazy).
//
//  Para agregar un servicio:
//   1) entrada aquí (slug en inglés, único),
//   2) contenido en el archivo de su categoría (bloques `en` y `es`),
//   3) node scripts/check-catalog.mjs  (valida slugs y relacionados),
//   4) npm run sitemap:services
//  Las rutas, el prerender y el validador de artículos leen este archivo,
//  no hace falta tocarlos.
//
//  `existingPath`: el servicio ya tiene una página propia con otro diseño;
//  no se crea página nueva, el catálogo enlaza a esa.
//  `legacy`: la URL ya existía con el diseño anterior (servicePages.js);
//  ahora se pinta con ServiceDetail y conserva la URL.
// ============================================================

export const CATEGORIES = [
  { id: 'software', es: 'Desarrollo de software', en: 'Software development' },
  { id: 'automation', es: 'Integraciones y automatización', en: 'Integrations and automation' },
  { id: 'apis', es: 'APIs y MCP', en: 'APIs and MCP' },
  { id: 'ai', es: 'Inteligencia artificial', en: 'Artificial intelligence' },
  { id: 'data', es: 'Datos y análisis', en: 'Data and analytics' },
  { id: 'infra', es: 'Infraestructura y servidores', en: 'Infrastructure and servers' },
  { id: 'security', es: 'Seguridad y cumplimiento', en: 'Security and compliance' },
  { id: 'marketing', es: 'Marketing digital y visibilidad', en: 'Digital marketing and visibility' },
  { id: 'support', es: 'Soporte y planes mensuales', en: 'Support and monthly plans' },
  { id: 'consulting', es: 'Consultoría y formación', en: 'Consulting and training' },
]

// [slug, categoría, [relacionados], { es: [nombre comercial, nombre técnico], en: [...] }, extra?]
const RAW = [
  // ---------- Desarrollo de software ----------
  ['web-development', 'software', ['seo-services', 'website-maintenance', 'analytics-conversion-tracking', 'ai-search-visibility'],
    { es: ['Tu negocio abierto 24/7', 'Páginas web y landings'], en: ['Your business, open 24/7', 'Websites and landing pages'] }, { legacy: true }],
  ['online-store-development', 'software', ['payment-gateway-integration', 'electronic-invoicing-integration', 'shipping-integration', 'ecommerce-marketplace-integration'],
    { es: ['Vende sin estar pegado al celular', 'Tiendas en línea'], en: ['Sell without living on your phone', 'Online store development'] }],
  ['mobile-development', 'software', ['saas-development', 'custom-api-development', 'customer-retention', 'software-testing-qa'],
    { es: ['Tu negocio en el bolsillo del cliente', 'Apps móviles'], en: ['Your business in your customer’s pocket', 'Mobile app development'] }, { legacy: true }],
  ['saas-development', 'software', ['niche-systems', 'mcp-for-saas', 'managed-hosting', 'payment-gateway-integration'],
    { es: ['Compra tu SaaS con derecho al código', 'Software a medida y SaaS'], en: ['Buy your SaaS and own the code', 'Custom software and SaaS development'] }, { legacy: true }],
  ['niche-systems', 'software', ['saas-development', 'whatsapp-business-api', 'automated-emails-notifications', 'online-store-development'],
    { es: ['Sistema listo para tu sector', 'Sistemas por nicho'], en: ['A system ready for your industry', 'Industry-specific systems'] }],
  ['legacy-software-modernization', 'software', ['data-migration', 'legacy-system-integration', 'cloud-migration', 'database-optimization'],
    { es: ['Renueva sin perder nada', 'Modernización de software antiguo'], en: ['Upgrade without losing anything', 'Legacy software modernization'] }],
  ['software-project-rescue', 'software', ['code-review-audit', 'software-testing-qa', 'software-maintenance', 'developer-hours-retainer'],
    { es: ['Rescate de proyectos', 'Terminar proyectos de software abandonados'], en: ['Project rescue', 'Finishing abandoned software projects'] }],
  ['code-review-audit', 'software', ['software-project-rescue', 'security-audit', 'software-testing-qa', 'database-optimization'],
    { es: ['Segunda opinión técnica', 'Revisión y auditoría de código'], en: ['A technical second opinion', 'Code review and audit'] }],
  ['software-testing-qa', 'software', ['code-review-audit', 'automated-deployment', 'server-monitoring', 'software-maintenance'],
    { es: ['Cero sorpresas al lanzar', 'Pruebas de calidad de software (QA)'], en: ['No surprises at launch', 'Software testing and QA'] }],
  ['company-intranet', 'software', ['google-workspace-microsoft-365', 'access-password-management', 'rag-knowledge-assistant', 'connected-web-forms'],
    { es: ['Todo tu equipo en un solo lugar', 'Intranet para empleados'], en: ['Your whole team in one place', 'Company intranet and employee portal'] }],
  ['inventory-billing-crm-systems', 'software', ['electronic-invoicing-integration', 'power-bi-dashboards', 'sales-inventory-analysis', 'accounting-software-integration'],
    { es: ['Control total de tu operación', 'Sistemas de inventario, facturación, nómina y CRM'], en: ['Full control of your operation', 'Inventory, invoicing, payroll and CRM systems'] }],

  // ---------- Integraciones y automatización ----------
  ['business-process-automation', 'automation', ['system-integration', 'ai-agents', 'automated-emails-notifications', 'excel-automation'],
    { es: ['Tu empleado digital', 'Automatización de procesos (n8n)'], en: ['Your digital employee', 'Business process automation (n8n)'] }],
  ['system-integration', 'automation', ['business-process-automation', 'accounting-software-integration', 'ecommerce-marketplace-integration', 'integration-monitoring'],
    { es: ['Tus sistemas hablan entre ellos', 'Integración de sistemas'], en: ['Your systems talk to each other', 'System integration'] }],
  ['electronic-invoicing-integration', 'automation', ['online-store-development', 'accounting-software-integration', 'payment-gateway-integration', 'inventory-billing-crm-systems'],
    { es: ['Factura en un clic', 'Integración de facturación electrónica DIAN'], en: ['Invoice in one click', 'Electronic invoicing integration (DIAN)'] }],
  ['payment-gateway-integration', 'automation', ['online-store-development', 'recurring-payments-integration', 'electronic-invoicing-integration', 'webhooks-setup'],
    { es: ['Cobra fácil, cobra ya', 'Pasarelas de pago'], en: ['Get paid easily, get paid now', 'Payment gateway integration'] }],
  ['whatsapp-business-api', 'automation', ['instant-replies', 'crm-integration', 'automated-emails-notifications', 'customer-retention'],
    { es: ['WhatsApp que atiende solo', 'WhatsApp Business API'], en: ['WhatsApp that answers on its own', 'WhatsApp Business API integration'] }],
  ['connected-web-forms', 'automation', ['crm-integration', 'google-apps-integration', 'automated-emails-notifications', 'web-development'],
    { es: ['Formularios que trabajan por ti', 'Formularios web conectados'], en: ['Forms that work for you', 'Connected web forms'] }],
  ['automated-emails-notifications', 'automation', ['whatsapp-business-api', 'email-marketing-automation', 'customer-retention', 'webhooks-setup'],
    { es: ['Seguimiento sin esfuerzo', 'Correos y avisos automáticos'], en: ['Follow-up without the effort', 'Automated emails and notifications'] }],
  ['web-data-extraction', 'automation', ['sales-inventory-analysis', 'automated-reports', 'power-bi-dashboards', 'business-process-automation'],
    { es: ['Información del mercado en automático', 'Extracción de datos de la web'], en: ['Market data on autopilot', 'Web data extraction'] }],

  // ---------- APIs y MCP ----------
  ['recurring-payments-integration', 'apis', ['payment-gateway-integration', 'webhooks-setup', 'accounting-software-integration', 'saas-development'],
    { es: ['Cobros conectados', 'Integración de pagos y suscripciones'], en: ['Connected payments', 'Payment and subscription integration'] }],
  ['accounting-software-integration', 'apis', ['electronic-invoicing-integration', 'system-integration', 'online-store-development', 'automated-reports'],
    { es: ['Contabilidad al día sin digitar', 'Integración contable (Siigo, Alegra, World Office)'], en: ['Books up to date without typing', 'Accounting software integration'] }],
  ['crm-integration', 'apis', ['whatsapp-business-api', 'connected-web-forms', 'ai-crm-erp-assistant', 'customer-retention'],
    { es: ['Ningún cliente se te escapa', 'Integración con CRM (HubSpot, Pipedrive, Zoho, Odoo)'], en: ['No lead slips away', 'CRM integration (HubSpot, Pipedrive, Zoho, Odoo)'] }],
  ['ecommerce-marketplace-integration', 'apis', ['online-store-development', 'shipping-integration', 'sales-inventory-analysis', 'system-integration'],
    { es: ['Un inventario, todas tus tiendas', 'Integración de tiendas (Shopify, WooCommerce, Mercado Libre)'], en: ['One inventory, every store', 'Store integration (Shopify, WooCommerce, marketplaces)'] }],
  ['shipping-integration', 'apis', ['online-store-development', 'ecommerce-marketplace-integration', 'automated-emails-notifications', 'webhooks-setup'],
    { es: ['Despachos en piloto automático', 'Integración de envíos'], en: ['Shipping on autopilot', 'Shipping integration'] }],
  ['google-apps-integration', 'apis', ['google-workspace-microsoft-365', 'connected-web-forms', 'automated-reports', 'business-process-automation'],
    { es: ['Tu negocio conectado a Google', 'Integración con Google (Calendar, Sheets, Drive, Maps)'], en: ['Your business connected to Google', 'Google apps integration (Calendar, Sheets, Drive, Maps)'] }],
  ['social-media-integration', 'apis', ['digital-marketing', 'ai-content-writing', 'analytics-conversion-tracking', 'whatsapp-business-api'],
    { es: ['Redes que se manejan solas', 'Integración con redes sociales'], en: ['Social media that runs itself', 'Social media integration'] }],
  ['e-signature-integration', 'apis', ['identity-verification-integration', 'connected-web-forms', 'crm-integration', 'automated-emails-notifications'],
    { es: ['Contratos firmados desde el celular', 'Firma electrónica'], en: ['Contracts signed from a phone', 'E-signature integration'] }],
  ['identity-verification-integration', 'apis', ['e-signature-integration', 'data-protection-compliance', 'crm-integration', 'custom-api-development'],
    { es: ['Clientes verificados al instante', 'Validación de identidad y listas'], en: ['Customers verified instantly', 'Identity verification integration'] }],
  ['legacy-system-integration', 'apis', ['legacy-software-modernization', 'data-migration', 'custom-api-development', 'system-integration'],
    { es: ['Tu sistema viejo, con superpoderes', 'Conectar sistemas antiguos'], en: ['Your old system, with superpowers', 'Legacy system integration'] }],
  ['custom-api-development', 'apis', ['webhooks-setup', 'integration-monitoring', 'mobile-development', 'custom-mcp-server'],
    { es: ['Abre tu negocio a socios y apps', 'Desarrollo de APIs a medida'], en: ['Open your business to partners and apps', 'Custom API development'] }],
  ['webhooks-setup', 'apis', ['custom-api-development', 'payment-gateway-integration', 'integration-monitoring', 'automated-emails-notifications'],
    { es: ['Entérate de todo al instante', 'Avisos automáticos (webhooks)'], en: ['Know everything instantly', 'Webhook setup'] }],
  ['integration-monitoring', 'apis', ['server-monitoring', 'system-integration', 'webhooks-setup', 'software-maintenance'],
    { es: ['Conexiones vigiladas', 'Monitoreo de integraciones'], en: ['Watched connections', 'Integration monitoring'] }],
  ['custom-mcp-server', 'apis', ['ai-database-assistant', 'ai-crm-erp-assistant', 'private-mcp-server', 'ai-agents'],
    { es: ['Habla con tu negocio', 'Servidor MCP a medida'], en: ['Talk to your business', 'Custom MCP server development'] }],
  ['ai-database-assistant', 'apis', ['custom-mcp-server', 'database-optimization', 'power-bi-dashboards', 'kpi-dashboards'],
    { es: ['Tus números, con solo preguntar', 'IA conectada a la base de datos'], en: ['Your numbers, just by asking', 'AI database assistant'] }],
  ['ai-crm-erp-assistant', 'apis', ['custom-mcp-server', 'crm-integration', 'ai-agents', 'inventory-billing-crm-systems'],
    { es: ['Tu asistente de oficina', 'IA conectada al CRM o ERP'], en: ['Your office assistant', 'AI assistant for CRM and ERP'] }],
  ['ai-agents', 'apis', ['business-process-automation', 'custom-mcp-server', 'ai-document-processing', 'ai-message-classification'],
    { es: ['Procesos que se hacen solos de principio a fin', 'Agentes de IA'], en: ['Processes that run end to end on their own', 'AI agent development'] }],
  ['mcp-for-saas', 'apis', ['saas-development', 'custom-mcp-server', 'custom-api-development', 'ai-search-visibility'],
    { es: ['Tu software, listo para la IA', 'MCP para productos SaaS'], en: ['Your software, ready for AI', 'MCP server for SaaS products'] }],
  ['private-mcp-server', 'apis', ['private-ai-server', 'custom-mcp-server', 'server-setup', 'healthcare-data-security'],
    { es: ['IA que conoce tu empresa sin que tus datos salgan', 'MCP privado en servidor propio'], en: ['AI that knows your company, data stays home', 'Self-hosted private MCP server'] }],

  // ---------- Inteligencia artificial ----------
  ['instant-replies', 'ai', ['whatsapp-business-api', 'rag-knowledge-assistant', 'crm-integration', 'customer-retention'],
    { es: ['Atiende en segundos, a cualquier hora', 'Chatbots y asistentes virtuales'], en: ['Answer in seconds, any time', 'AI chatbots and virtual assistants'] }, { legacy: true }],
  ['rag-knowledge-assistant', 'ai', ['instant-replies', 'private-ai-server', 'company-intranet', 'ai-training-for-teams'],
    { es: ['El experto que se leyó todos tus manuales', 'Asistente con los documentos de tu empresa (RAG)'], en: ['The expert who read all your manuals', 'Company knowledge assistant (RAG)'] }],
  ['private-ai-server', 'ai', ['private-mcp-server', 'server-setup', 'it-hardware-consulting', 'ai-consulting'],
    { es: ['IA privada para tu empresa', 'IA en servidor propio'], en: ['Private AI for your company', 'On-premise AI deployment'] }],
  ['ai-document-processing', 'ai', ['ai-agents', 'accounting-software-integration', 'data-cleaning-etl', 'business-process-automation'],
    { es: ['Adiós a digitar facturas', 'Lectura automática de documentos'], en: ['No more typing invoices', 'AI document processing'] }],
  ['ai-message-classification', 'ai', ['ai-agents', 'instant-replies', 'crm-integration', 'it-support'],
    { es: ['Bandeja de entrada ordenada sola', 'Clasificar correos, tickets y mensajes con IA'], en: ['An inbox that sorts itself', 'AI email and ticket classification'] }],
  ['ai-content-writing', 'ai', ['seo-services', 'ai-search-visibility', 'social-media-integration', 'email-marketing-automation'],
    { es: ['Contenido que no para', 'Contenido con IA'], en: ['Content that never stops', 'AI content writing'] }],
  ['audio-video-transcription', 'ai', ['ai-content-writing', 'rag-knowledge-assistant', 'ai-agents', 'tech-workshops'],
    { es: ['Tus reuniones, por escrito', 'Transcripción de audio y video'], en: ['Your meetings, in writing', 'Audio and video transcription'] }],
  ['ai-training-for-teams', 'ai', ['ai-consulting', 'tech-workshops', 'rag-knowledge-assistant', 'phishing-fraud-training'],
    { es: ['Tu equipo, el doble de productivo', 'Capacitación en IA para equipos'], en: ['Your team, twice as productive', 'AI training for teams'] }],

  // ---------- Datos y análisis ----------
  ['power-bi-dashboards', 'data', ['automated-reports', 'kpi-dashboards', 'data-cleaning-etl', 'database-optimization'],
    { es: ['Tu negocio en una sola pantalla', 'Tableros en Power BI'], en: ['Your business on one screen', 'Power BI dashboards'] }],
  ['automated-reports', 'data', ['power-bi-dashboards', 'excel-automation', 'kpi-dashboards', 'google-apps-integration'],
    { es: ['Reportes que llegan solos', 'Informes automáticos'], en: ['Reports that arrive on their own', 'Automated reporting'] }],
  ['database-optimization', 'data', ['database-design', 'server-monitoring', 'legacy-software-modernization', 'ai-database-assistant'],
    { es: ['Tu sistema, 10 veces más rápido', 'Optimización de bases de datos'], en: ['Your system, up to 10x faster', 'Database performance optimization'] }],
  ['data-cleaning-etl', 'data', ['power-bi-dashboards', 'data-migration', 'excel-automation', 'automated-reports'],
    { es: ['Datos en orden, decisiones sin dudas', 'Limpieza y unificación de datos (ETL)'], en: ['Clean data, confident decisions', 'Data cleaning and ETL'] }],
  ['excel-automation', 'data', ['automated-reports', 'data-cleaning-etl', 'business-process-automation', 'inventory-billing-crm-systems'],
    { es: ['Excel que trabaja por ti', 'Automatización de Excel'], en: ['Excel that works for you', 'Excel automation'] }],
  ['data-migration', 'data', ['legacy-software-modernization', 'data-cleaning-etl', 'database-design', 'cloud-migration'],
    { es: ['Cambia de sistema sin perder nada', 'Migración de datos'], en: ['Switch systems without losing a thing', 'Data migration'] }],
  ['database-design', 'data', ['database-optimization', 'saas-development', 'data-migration', 'automated-backups'],
    { es: ['Cimientos sólidos para tu sistema', 'Diseño de bases de datos'], en: ['Solid foundations for your system', 'Database design'] }],
  ['sales-inventory-analysis', 'data', ['power-bi-dashboards', 'sales-demand-forecasting', 'kpi-dashboards', 'customer-retention'],
    { es: ['Descubre dónde está tu dinero', 'Análisis de ventas, clientes e inventario'], en: ['Find where your money is', 'Sales, customer and inventory analysis'] }],
  ['sales-demand-forecasting', 'data', ['sales-inventory-analysis', 'power-bi-dashboards', 'inventory-billing-crm-systems', 'automated-reports'],
    { es: ['Compra justo lo que vas a vender', 'Pronósticos de ventas y demanda'], en: ['Buy exactly what you will sell', 'Sales and demand forecasting'] }],
  ['kpi-dashboards', 'data', ['power-bi-dashboards', 'automated-reports', 'sales-inventory-analysis', 'ai-database-assistant'],
    { es: ['Los números que importan', 'Indicadores para gerencia (KPI)'], en: ['The numbers that matter', 'KPI and executive dashboards'] }],
  ['customer-surveys-analysis', 'data', ['customer-retention', 'sales-inventory-analysis', 'connected-web-forms', 'kpi-dashboards'],
    { es: ['Escucha a tus clientes de verdad', 'Encuestas y análisis de resultados'], en: ['Really listen to your customers', 'Customer survey analysis'] }],

  // ---------- Infraestructura y servidores ----------
  ['server-setup', 'infra', ['office-networks', 'automated-backups', 'private-ai-server', 'server-monitoring'],
    { es: ['Tu servidor, listo y funcionando', 'Montaje de servidores'], en: ['Your server, up and running', 'Server setup'] }],
  ['office-networks', 'infra', ['server-setup', 'it-hardware-consulting', 'it-support', 'access-password-management'],
    { es: ['Oficina sin esperas', 'Redes de oficina (incluida 10 Gb)'], en: ['An office with no waiting', 'Office networks (including 10GbE)'] }],
  ['it-hardware-consulting', 'infra', ['server-setup', 'private-ai-server', 'office-networks', 'technology-assessment'],
    { es: ['Compra lo justo, no lo más caro', 'Asesoría y compra de equipos'], en: ['Buy what you need, not the priciest', 'IT hardware consulting'] }],
  ['automated-deployment', 'infra', ['software-testing-qa', 'managed-hosting', 'server-monitoring', 'cloud-migration'],
    { es: ['Actualiza sin miedo', 'Despliegue automático (Docker, Dokploy)'], en: ['Update without fear', 'Automated deployment (Docker, CI/CD)'] }],
  ['cloud-migration', 'infra', ['managed-hosting', 'automated-backups', 'data-migration', 'automated-deployment'],
    { es: ['Paga solo lo que usas', 'Migración a la nube o salida de ella'], en: ['Pay only for what you use', 'Cloud migration and repatriation'] }],
  ['automated-backups', 'infra', ['disaster-recovery-plan', 'server-monitoring', 'managed-hosting', 'server-setup'],
    { es: ['Duerme tranquilo', 'Copias de seguridad automáticas'], en: ['Sleep easy', 'Automated backups'] }],
  ['server-monitoring', 'infra', ['integration-monitoring', 'automated-backups', 'managed-hosting', 'it-support'],
    { es: ['Me entero antes que tus clientes', 'Monitoreo 24/7'], en: ['I know before your customers do', '24/7 server and website monitoring'] }],
  ['managed-hosting', 'infra', ['website-maintenance', 'server-monitoring', 'automated-backups', 'business-email-domains'],
    { es: ['Tu web en buenas manos', 'Hosting y administración de servidores'], en: ['Your website in good hands', 'Managed hosting'] }],
  ['business-email-domains', 'infra', ['google-workspace-microsoft-365', 'managed-hosting', 'phishing-fraud-training', 'web-development'],
    { es: ['Imagen profesional desde el correo', 'Correos corporativos y dominios'], en: ['A professional image from the first email', 'Business email and domains'] }],

  // ---------- Seguridad y cumplimiento ----------
  ['security-audit', 'security', ['data-protection-compliance', 'access-password-management', 'disaster-recovery-plan', 'code-review-audit'],
    { es: ['Chequeo de seguridad digital', 'Revisión de seguridad informática'], en: ['Digital security check-up', 'Cybersecurity audit'] }],
  ['data-protection-compliance', 'security', ['privacy-policy-cookies', 'security-audit', 'healthcare-data-security', 'access-password-management'],
    { es: ['Cumple la ley sin dolores de cabeza', 'Ley 1581 de protección de datos (Habeas Data)'], en: ['Comply without the headache', 'Data protection compliance (Colombia Law 1581)'] }],
  ['privacy-policy-cookies', 'security', ['data-protection-compliance', 'web-development', 'analytics-conversion-tracking', 'security-audit'],
    { es: ['Tu web con todo en regla', 'Política de privacidad y manejo de datos'], en: ['Your website, fully in order', 'Privacy policy and cookie consent'] }],
  ['healthcare-data-security', 'security', ['data-protection-compliance', 'private-ai-server', 'access-password-management', 'automated-backups'],
    { es: ['Datos de pacientes protegidos', 'Seguridad de datos de salud'], en: ['Patient data, protected', 'Healthcare data security'] }],
  ['access-password-management', 'security', ['security-audit', 'google-workspace-microsoft-365', 'phishing-fraud-training', 'company-intranet'],
    { es: ['Cada quien ve solo lo suyo', 'Control de accesos y contraseñas'], en: ['Everyone sees only what they should', 'Access and password management'] }],
  ['disaster-recovery-plan', 'security', ['automated-backups', 'security-audit', 'server-monitoring', 'cloud-migration'],
    { es: ['Tu empresa no se detiene', 'Plan de recuperación ante fallas'], en: ['Your business never stops', 'Disaster recovery planning'] }],
  ['phishing-fraud-training', 'security', ['security-audit', 'access-password-management', 'ai-training-for-teams', 'business-email-domains'],
    { es: ['Que no te roben con un correo', 'Capacitación contra fraudes y phishing'], en: ['Don’t get robbed by an email', 'Phishing and fraud awareness training'] }],

  // ---------- Marketing digital y visibilidad ----------
  ['seo-services', 'marketing', ['ai-search-visibility', 'google-business-profile', 'website-speed-optimization', 'ai-content-writing'],
    { es: ['Que te encuentren primero', 'SEO local e internacional'], en: ['Get found first', 'Local and international SEO'] }, { legacy: true }],
  ['ai-search-visibility', 'marketing', ['seo-services', 'ai-content-writing', 'google-business-profile', 'mcp-for-saas'],
    { es: ['Que la IA te recomiende', 'Visibilidad en respuestas de IA (GEO)'], en: ['Get recommended by AI', 'AI search visibility (GEO)'] }],
  ['google-business-profile', 'marketing', [],
    { es: ['Aparece en el mapa', 'Ficha de Google'], en: ['Show up on the map', 'Google Business Profile'] }, { existingPath: '/services/google-business-profile-setup/' }],
  ['digital-marketing', 'marketing', ['analytics-conversion-tracking', 'seo-services', 'email-marketing-automation', 'social-media-integration'],
    { es: ['Clientes nuevos cada mes', 'Marketing digital'], en: ['New customers every month', 'Digital marketing'] }, { legacy: true }],
  ['analytics-conversion-tracking', 'marketing', ['digital-marketing', 'kpi-dashboards', 'website-speed-optimization', 'privacy-policy-cookies'],
    { es: ['Sabe qué te trae clientes', 'Medición de visitas y conversiones'], en: ['Know what brings you customers', 'Analytics and conversion tracking'] }],
  ['website-speed-optimization', 'marketing', ['seo-services', 'website-maintenance', 'managed-hosting', 'analytics-conversion-tracking'],
    { es: ['Web que carga en un parpadeo', 'Velocidad de la web'], en: ['A website that loads in a blink', 'Website speed optimization'] }],
  ['email-marketing-automation', 'marketing', ['automated-emails-notifications', 'customer-retention', 'crm-integration', 'ai-content-writing'],
    { es: ['Ventas por correo en automático', 'Correo masivo y secuencias'], en: ['Email sales on autopilot', 'Email marketing automation'] }],
  ['customer-retention', 'marketing', ['email-marketing-automation', 'whatsapp-business-api', 'customer-surveys-analysis', 'crm-integration'],
    { es: ['Que vuelvan una y otra vez', 'Seguimiento y retención de clientes'], en: ['Keep them coming back', 'Customer follow-up and retention'] }, { legacy: true }],

  // ---------- Soporte y planes mensuales ----------
  ['website-maintenance', 'support', ['managed-hosting', 'website-speed-optimization', 'automated-backups', 'seo-services'],
    { es: ['Web siempre al día', 'Mantenimiento mensual de webs'], en: ['A website always up to date', 'Monthly website maintenance'] }],
  ['it-support', 'support', ['server-monitoring', 'office-networks', 'google-workspace-microsoft-365', 'access-password-management'],
    { es: ['Soporte que responde en minutos', 'Soporte técnico para empresas'], en: ['Support that answers in minutes', 'IT support for small businesses'] }],
  ['developer-hours-retainer', 'support', ['software-maintenance', 'website-maintenance', 'software-project-rescue', 'it-project-management'],
    { es: ['Tu programador de cabecera', 'Bolsa de horas de desarrollo'], en: ['Your go-to developer', 'Monthly developer hours retainer'] }],
  ['software-maintenance', 'support', ['developer-hours-retainer', 'automated-backups', 'server-monitoring', 'database-optimization'],
    { es: ['Sistema protegido y actualizado', 'Mantenimiento y actualización de software'], en: ['A protected, up-to-date system', 'Software maintenance and updates'] }],
  ['google-workspace-microsoft-365', 'support', ['business-email-domains', 'access-password-management', 'google-apps-integration', 'it-support'],
    { es: ['Herramientas de oficina sin enredos', 'Google Workspace y Microsoft 365'], en: ['Office tools without the mess', 'Google Workspace and Microsoft 365 setup'] }],

  // ---------- Consultoría y formación ----------
  ['ai-consulting', 'consulting', ['private-ai-server', 'it-hardware-consulting', 'rag-knowledge-assistant', 'ai-training-for-teams'],
    { es: ['IA que trabaja para ti, con tus datos en casa', 'Consultoría de IA y tecnología'], en: ['AI that works for you, with your data at home', 'AI and technology consulting'] }],
  ['technology-assessment', 'consulting', ['ai-consulting', 'software-selection', 'security-audit', 'it-project-management'],
    { es: ['Radiografía digital de tu empresa', 'Diagnóstico tecnológico'], en: ['A digital X-ray of your business', 'Technology assessment'] }],
  ['software-selection', 'consulting', ['technology-assessment', 'saas-development', 'data-migration', 'system-integration'],
    { es: ['Compra el software correcto a la primera', 'Asesoría para elegir software'], en: ['Buy the right software the first time', 'Software selection consulting'] }],
  ['it-project-management', 'consulting', ['software-project-rescue', 'developer-hours-retainer', 'technology-assessment', 'software-testing-qa'],
    { es: ['Tu proyecto, entregado a tiempo', 'Gestión de proyectos tecnológicos (Scrum)'], en: ['Your project, delivered on time', 'IT project management (Scrum)'] }],
  ['tech-workshops', 'consulting', ['ai-training-for-teams', 'phishing-fraud-training', 'excel-automation', 'power-bi-dashboards'],
    { es: ['Tu equipo, al día en tecnología', 'Cursos y talleres para empresas'], en: ['Your team, up to date on tech', 'Corporate tech workshops'] }],
  ['developer-mentoring', 'consulting', ['tech-workshops', 'code-review-audit', 'it-project-management', 'automated-deployment'],
    { es: ['Acelera tu carrera como programador', 'Mentoría para programadores'], en: ['Speed up your developer career', 'Developer mentoring'] }],
  ['public-sector-software', 'consulting', ['saas-development', 'power-bi-dashboards', 'data-protection-compliance', 'it-project-management'],
    { es: ['Tecnología para entidades públicas', 'Software y datos para el sector público (SECOP II)'], en: ['Technology for public institutions', 'Software and data for the public sector'] }],
]

export const CATALOG = RAW.map(([slug, cat, related, names, extra = {}]) => ({
  slug,
  cat,
  related,
  es: { name: names.es[0], tech: names.es[1] },
  en: { name: names.en[0], tech: names.en[1] },
  existingPath: extra.existingPath || null,
  legacy: !!extra.legacy,
}))

const BY_SLUG = new Map(CATALOG.map((s) => [s.slug, s]))

export function getCatalogEntry(slug) {
  return BY_SLUG.get(slug) || null
}

/** Slugs que tienen página propia con el diseño nuevo (ServiceDetail). */
export const DETAIL_SLUGS = CATALOG.filter((s) => !s.existingPath).map((s) => s.slug)

/** Slugs nuevos (necesitan ruta propia en App.jsx). Los `legacy` ya tenían ruta. */
export const NEW_DETAIL_SLUGS = CATALOG.filter((s) => !s.existingPath && !s.legacy).map((s) => s.slug)

/** Ruta (sin prefijo de idioma) de un servicio del catálogo. */
export function catalogPath(entry) {
  return entry.existingPath || `/services/${entry.slug}/`
}

export const CATALOG_LABELS = {
  es: {
    catalogTitle: 'Todos los servicios',
    catalogIntro: 'Cada servicio tiene su página con lo que ganas, lo que recibes, para qué negocios sirve y un caso de cómo mejora un negocio con el tiempo.',
    prosTitle: 'Lo que gana tu negocio',
    getsTitle: 'Qué recibes',
    nichesTitle: 'Para qué negocios sirve',
    caseTitle: 'Cómo mejora un negocio con el tiempo',
    caseNote: 'Caso ilustrativo: así suele evolucionar un negocio de este tipo. Los resultados reales dependen de cada negocio y te los muestro con números en tu propuesta.',
    faqTitle: 'Preguntas frecuentes',
    relatedTitle: 'Servicios que combinan con este',
    learnMore: 'Ver servicio →',
    ctaTitle: '¿Quieres esto para tu negocio?',
    ctaCopy: 'Cuéntame qué necesitas y te respondo en minutos por WhatsApp con una propuesta a precio cerrado.',
    ctaButton: 'Pedir mi propuesta',
    ctaWhatsappLabel: 'Escríbeme por WhatsApp',
    ctaWhatsappText: (name) => `Hola Jesús, me interesa el servicio "${name}".`,
    seoSuffix: 'Easy Pro Digital',
  },
  en: {
    catalogTitle: 'All services',
    catalogIntro: 'Every service has its own page with what you gain, what you get, which businesses it suits and an example of how a business improves over time.',
    prosTitle: 'What your business gains',
    getsTitle: 'What you get',
    nichesTitle: 'Which businesses it suits',
    caseTitle: 'How a business improves over time',
    caseNote: 'Illustrative example: this is how a business like this usually evolves. Real results depend on each business, and I show you the numbers in your proposal.',
    faqTitle: 'Common questions',
    relatedTitle: 'Services that pair well with this one',
    learnMore: 'See service →',
    ctaTitle: 'Want this for your business?',
    ctaCopy: 'Tell me what you need and I will reply within minutes with a fixed-price proposal.',
    ctaButton: 'Get my proposal',
    ctaWhatsappLabel: 'Message me on WhatsApp',
    ctaWhatsappText: (name) => `Hi Jesús, I am interested in "${name}".`,
    seoSuffix: 'Easy Pro Digital',
  },
}
