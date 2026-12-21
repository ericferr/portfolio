// Sistemas del recorrido. `url` = demo que se abre dentro del portal; sin `url`, se muestra la ficha
// con captura y el aviso "demo en preparación". Todas las demos deben usar datos inventados.
export const sistemas = [
  {
    id: 'control-archivo',
    estado: 'demo',
    url: 'https://control-archivo-demo.vercel.app/registro/',
    ayuda: {
      es: 'Tocá "Ingresar a la demostración": es el sistema real con datos inventados (nada se guarda).',
      en: 'Tap "Ingresar a la demostración": it is the real system with made-up data (nothing is saved).',
    },
    captura: '/capturas/control-archivo.png',
    es: {
      nombre: 'Control, Seguimiento y Archivo',
      tipo: 'Sistema web · organismo provincial',
      resumen:
        'Mesa de entradas con seguimiento de expedientes, gestor de documentos oficiales (16 tipos, con firma y sello), legajos, control de personal y registros de campo, con permisos por área. Lo usan 10 áreas.',
    },
    en: {
      nombre: 'Control, Monitoring & Records',
      tipo: 'Web system · provincial agency',
      resumen:
        'Front desk with case-file tracking, an official-document manager (16 types, with signature and stamp), staff records and field registries, with per-department permissions. Used by 10 departments.',
    },
  },
  {
    id: 'portal-municipal',
    estado: 'demo',
    url: 'https://portal-municipal-demo.vercel.app',
    ayuda: {
      es: 'Tocá el botón para entrar: ya hay expedientes y asistencias de ejemplo cargados, en un municipio de demostración. Todo se guarda solo en tu navegador.',
      en: 'Press the button to get in: sample files and assistance records are already loaded, in a demo municipality. Everything stays in your browser.',
    },
    captura: '/capturas/portal.png',
    es: {
      nombre: 'Portal municipal',
      tipo: 'Sistema web · multi-municipio',
      resumen:
        'Mesa de entradas con numeración sin huecos y comprobantes con QR, y acción social con anulación auditada. Los datos de cada municipio están aislados.',
    },
    en: {
      nombre: 'Municipal portal',
      tipo: 'Web system · multi-municipality',
      resumen:
        'Front desk with gap-free numbering and QR receipts, and social assistance with audited cancellation. Each municipality’s data is isolated.',
    },
  },
  {
    id: 'gestor-documental',
    estado: 'demo',
    url: 'https://gestor-demo-portfolio.vercel.app',
    captura: '/capturas/gestor.png',
    es: {
      nombre: 'Gestor documental',
      tipo: 'Sistema web · actos administrativos',
      resumen:
        'Redacta más de 30 tipos de documentos oficiales: calcula días y cupos, arma el texto y exporta a Word y PDF. Una IA sugiere el tipo de documento y, si falla, la búsqueda cae a palabras clave. Controla el Boletín Oficial.',
    },
    en: {
      nombre: 'Document manager',
      tipo: 'Web system · administrative acts',
      resumen:
        'Drafts 30+ kinds of official documents: works out days and quotas, writes the text and exports to Word and PDF. An AI suggests the document type, with a keyword fallback. Checks the Official Bulletin.',
    },
  },
  {
    id: 'sitac',
    estado: 'demo',
    url: 'https://sitac-demo.vercel.app',
    captura: '/capturas/sitac.png',
    ayuda: {
      es: 'Elegí un municipio y después un usuario (por ejemplo Caja 1 o Supervisor). El padrón es anonimizado: nombres, documentos y partidas son inventados.',
      en: 'Pick a municipality, then a user (for example Caja 1 or Supervisor). The registry is anonymized: names, IDs and parcels are made up.',
    },
    es: {
      nombre: 'SITAC · Recaudación municipal',
      tipo: 'Sistema web · tasas, caja y deuda',
      resumen:
        'Caja con arqueo, boletas, planes de pago, mora diaria, libre deuda con verificación y consulta pública del vecino. 54 pantallas y 323 pruebas automáticas.',
    },
    en: {
      nombre: 'SITAC · Municipal revenue',
      tipo: 'Web system · taxes, cash desk and debt',
      resumen:
        'Cash desk with reconciliation, invoices, payment plans, daily late-payment interest, debt-free certificate with verification and a public taxpayer lookup. 54 screens and 323 automated tests.',
    },
  },
  {
    id: 'anexos',
    estado: 'prep',
    captura: '/capturas/anexos.png',
    es: {
      nombre: 'Anexos del Tribunal de Cuentas',
      tipo: 'Programa de escritorio · mini-versión web',
      resumen:
        'Concilia la recaudación con la contabilidad, genera los anexos A5 y A6 y marca las diferencias con una explicación en lenguaje simple. Funciona para varios municipios.',
    },
    en: {
      nombre: 'Court of Accounts annexes',
      tipo: 'Desktop program · web mini-version',
      resumen:
        'Reconciles collections with accounting, generates annexes A5 and A6 and flags every mismatch with a plain-language explanation. Works for several municipalities.',
    },
  },
  {
    id: 'ipa',
    estado: 'demo',
    url: 'https://ipa-demo.vercel.app',
    ayuda: {
      es: 'Probá con los dominios de ejemplo o corré la lista completa. Todos los datos son inventados.',
      en: 'Try the sample plates or run the full list. All data is made up.',
    },
    es: {
      nombre: 'Consulta de deuda de patentes (IPA)',
      tipo: 'Cliente / script · mini-versión web',
      resumen: 'Consulta de deuda de patentes de la provincia. La demo usará datos inventados.',
    },
    en: {
      nombre: 'Vehicle-tax debt lookup (IPA)',
      tipo: 'Client / script · web mini-version',
      resumen: 'Lookup of vehicle-tax debt for the province. The demo will use made-up data.',
    },
  },
  {
    id: 'droptrend',
    estado: 'demo',
    url: 'https://droptrend.app',
    captura: '/capturas/droptrend.png',
    es: {
      nombre: 'DropTrend',
      tipo: 'SaaS propio · 12 países',
      resumen:
        'Detecta qué productos se venden de verdad a partir del movimiento de inventario. Copiloto de IA, bot de WhatsApp y agentes que publican contenido.',
    },
    en: {
      nombre: 'DropTrend',
      tipo: 'Own SaaS · 12 countries',
      resumen:
        'Detects which products are really selling from inventory movement. AI copilot, WhatsApp bot and agents that publish content.',
    },
  },
  {
    id: 'erp-joyeria',
    estado: 'prep',
    captura: '/erp/01-dashboard.jpg',
    es: {
      nombre: 'ERP para joyería',
      tipo: 'Sistema web · comercio local',
      resumen: 'Ventas, servicio técnico, inventario con trazabilidad, compras y facturación en PDF con QR. En uso.',
    },
    en: {
      nombre: 'Jewelry-retailer ERP',
      tipo: 'Web system · local business',
      resumen: 'Sales, repairs, inventory with traceability, purchasing and PDF invoicing with QR. In use.',
    },
  },
  {
    id: 'trading-bot',
    estado: 'prep',
    es: {
      nombre: 'Bot de trading (simulado)',
      tipo: 'Bot · mini-versión web',
      resumen: 'Pruebas de estrategias sobre datos históricos. La demo será solo simulada, con precios de ejemplo y sin operar.',
    },
    en: {
      nombre: 'Trading bot (simulated)',
      tipo: 'Bot · web mini-version',
      resumen: 'Strategy backtests on historical data. The demo will be simulation only, with sample prices and no trading.',
    },
  },
  {
    id: 'tienda-propia',
    estado: 'prep',
    es: {
      nombre: 'Tienda propia de venta contra entrega',
      tipo: 'Plataforma propia · 3 países',
      resumen: 'Catálogo único con país y moneda, seguimiento de conversiones en el servidor y pedidos ordenados para quien despacha.',
    },
    en: {
      nombre: 'Own cash-on-delivery store',
      tipo: 'Own platform · 3 countries',
      resumen: 'Single catalog with country and currency, server-side conversion tracking and orders delivered in order to whoever ships.',
    },
  },
];

export const textos = {
  es: {
    inicio: 'Inicio',
    titulo: 'Recorrido por los sistemas',
    abrir: 'Abrir en pestaña nueva',
    demo: 'Demo',
    prep: 'Demo en preparación',
    aviso: 'Las demos usan datos de ejemplo. No hay ninguna conexión con los sistemas reales.',
    prepAviso: 'La demo interactiva de este sistema está en preparación. Mientras tanto, esta es su ficha.',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
  },
  en: {
    inicio: 'Home',
    titulo: 'Systems tour',
    abrir: 'Open in new tab',
    demo: 'Demo',
    prep: 'Demo in preparation',
    aviso: 'Demos use sample data. There is no connection to the real systems.',
    prepAviso: 'The interactive demo for this system is in preparation. In the meantime, here is its overview.',
    anterior: 'Previous',
    siguiente: 'Next',
  },
};
