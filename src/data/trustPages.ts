import type {LangCode, TrustPageId} from '../config/seo';

export interface TrustNavLabels {
  about: string;
  privacy: string;
  cookies: string;
  legal: string;
  contact: string;
  cookieSettings: string;
  backToSimulator: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
}

export interface ConsentBannerStrings {
  title: string;
  summary: string;
  acceptAll: string;
  rejectNonEssential: string;
  configure: string;
  savePreferences: string;
  closeLabel: string;
  necessaryTitle: string;
  necessaryDesc: string;
  alwaysActive: string;
  advertisingTitle: string;
  advertisingDesc: string;
  tcfNote: string;
  learnMoreCookies: string;
  learnMorePrivacy: string;
}

export interface CookieTableRow {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  category: string;
}

export interface TrustSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TrustPageCopy {
  about: {
    title: string;
    subtitle: string;
    sections: TrustSectionBlock[];
    verificationStepsTitle: string;
    verificationSteps: Array<{step: string; title: string; detail: string}>;
  };
  privacy: {
    title: string;
    subtitle: string;
    adsenseCalloutTitle: string;
    adsenseCalloutBody: string;
    adsSettingsLabel: string;
    aboutAdsLabel: string;
    sections: TrustSectionBlock[];
  };
  cookies: {
    title: string;
    subtitle: string;
    sections: TrustSectionBlock[];
    tableHeaders: {
      name: string;
      provider: string;
      purpose: string;
      duration: string;
      category: string;
    };
    rows: CookieTableRow[];
    manageButtonLabel: string;
  };
  legal: {
    title: string;
    subtitle: string;
    identityTitle: string;
    identityItems: Array<{label: string; value: string}>;
    sections: TrustSectionBlock[];
  };
  contact: {
    title: string;
    subtitle: string;
    directEmailTitle: string;
    directEmailDesc: string;
    emailAddress: string;
    reasonsTitle: string;
    reasons: Array<{title: string; desc: string}>;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    sendMailtoBtn: string;
    copyMessageBtn: string;
    copiedConfirmation: string;
    sentNotice: string;
    validationError: string;
    responseTimeNote: string;
  };
}

export interface LocalizedTrustBundle {
  nav: TrustNavLabels;
  consent: ConsentBannerStrings;
  pages: TrustPageCopy;
}

const ES_TRUST: LocalizedTrustBundle = {
  nav: {
    about: 'Sobre nosotros',
    privacy: 'Política de Privacidad',
    cookies: 'Política de Cookies',
    legal: 'Aviso Legal',
    contact: 'Contacto',
    cookieSettings: 'Configurar cookies',
    backToSimulator: 'Volver al simulador',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: '01/12/2026',
  },
  consent: {
    title: 'Privacidad y gestión de cookies (RGPD / IAB TCF v2.2)',
    summary:
      'Utilizamos almacenamiento local necesario para guardar tu progreso y cookies propias o de terceros (Google AdSense) para mostrar anuncios y financiar este simulador gratuito. Puedes aceptar, rechazar las cookies no esenciales o configurar tus preferencias.',
    acceptAll: 'Aceptar todas',
    rejectNonEssential: 'Rechazar no esenciales',
    configure: 'Configurar',
    savePreferences: 'Guardar preferencias',
    closeLabel: 'Cerrar',
    necessaryTitle: 'Almacenamiento técnico necesario',
    necessaryDesc:
      'Imprescindible para el selector de idioma, el guardado local de misiones (localStorage) y tu elección de consentimiento. No realiza seguimiento publicitario.',
    alwaysActive: 'Siempre activo',
    advertisingTitle: 'Cookies publicitarias y personalización (Google AdSense)',
    advertisingDesc:
      'Permiten a Google y sus socios mostrar anuncios relevantes y medir el rendimiento publicitario mediante Consent Mode v2 y el marco TCF v2.2 de IAB.',
    tcfNote:
      'Compatible con el marco de transparencia y consentimiento IAB TCF v2.2 y Google Consent Mode v2. Puedes revocar o modificar tu elección en cualquier momento desde el pie de página.',
    learnMoreCookies: 'Política de Cookies',
    learnMorePrivacy: 'Política de Privacidad',
  },
  pages: {
    about: {
      title: 'Sobre nosotros — Bastelar y SurvivalCue',
      subtitle:
        'Proyecto editorial y de ingeniería web independiente dedicado a crear simuladores prácticos y herramientas educativas accesibles en español y nueve idiomas adicionales.',
      sections: [
        {
          heading: 'Qué es bastelar.com y SurvivalCue',
          paragraphs: [
            'Bastelar (bastelar.com) es una iniciativa editorial digital nacida en España enfocada en desarrollar utilidades web ligeras, calculadoras prácticas y simuladores interactivos de uso cotidiano. SurvivalCue (survivalcue.bastelar.com) es nuestra plataforma especializada en autoprotección civil, continuidad ante apagones eléctricos de larga duración, gestión de catástrofes naturales y técnicas esenciales de supervivencia.',
            'Nuestro propósito educativo y práctico es transformar listas de verificación estáticas en entrenamiento visual activo. Creemos que ante una emergencia doméstica, un corte eléctrico de 72 horas o un incidente en carretera o montaña, la toma de decisiones mejora radicalmente cuando la persona ya ha recorrido visualmente los planos, puntos de corte, rutas seguras y prioridades sobre un diagrama interactivo.',
          ],
        },
        {
          heading: 'Quién desarrolla y mantiene la plataforma',
          paragraphs: [
            'La plataforma es diseñada, programada y mantenida por el equipo técnico y editorial de Bastelar en Madrid (España), combinando arquitectura frontend autocontenida (React, TypeScript y motor gráfico vectorial SVG sin dependencias pesadas) con guías divulgativas claras, gratuitas y sin barreras de registro.',
            'Todas las simulaciones se ejecutan íntegramente en el navegador del usuario para respetar su privacidad y permitir el entrenamiento incluso en dispositivos modestos o conexiones inestables. El mantenimiento continuo del sitio se financia de forma transparente mediante publicidad automática (Google AdSense) y recomendaciones puntuales de equipamiento en Amazon España.',
          ],
        },
      ],
      verificationStepsTitle: 'Cómo seleccionamos y verificamos los contenidos',
      verificationSteps: [
        {
          step: '01',
          title: 'Contraste con guías oficiales de Protección Civil',
          detail:
            'Cada escenario y lección toma como referencia protocolos públicos de Protección Civil, recomendaciones del 112, Cruz Roja y estándares internacionales de preparación ciudadana ante apagones, sismos e incendios.',
        },
        {
          step: '02',
          title: 'Revisión de seguridad y prevención de riesgos secundarios',
          detail:
            'Priorizamos advertencias críticas verificadas: prevención de monóxido de carbono (CO) con generadores, corte eléctrico ante fugas o agua, evacuación perpendicular al frente de incendio y no atravesar cauces inundados.',
        },
        {
          step: '03',
          title: 'Diseño visual SVG y pruebas de claridad lingüística',
          detail:
            'Convertimos cada protocolo en zonas clicables (hotspots), capas de peligro y vectores de ruta para comprobar que las opciones no resultan ambiguas y aportan una explicación técnica inmediata.',
        },
        {
          step: '04',
          title: 'Actualización periódica y corrección abierta',
          detail:
            'Revisamos periódicamente escenarios, enlaces y traducciones. Cualquier lector o profesional puede enviarnos correcciones técnicas a través de nuestra página de Contacto.',
        },
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      subtitle:
        'Información detallada sobre el tratamiento de datos, almacenamiento local en el navegador, Google AdSense, enlaces de afiliación y derechos RGPD/LOPDGDD.',
      adsenseCalloutTitle: 'Cláusula específica sobre Google AdSense y publicidad personalizada',
      adsenseCalloutBody:
        'Proveedores externos, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios basados en las visitas anteriores del usuario a este sitio web (survivalcue.bastelar.com / bastelar.com) o a otros sitios web de Internet. El uso de cookies publicitarias por parte de Google le permite a Google y a sus socios mostrar anuncios a los usuarios en función de las visitas realizadas a este sitio y/o a otros sitios web. Los usuarios pueden inhabilitar la publicidad personalizada accediendo a Configuración de anuncios de Google y también pueden inhabilitar el uso de cookies por parte de terceros proveedores para la publicidad personalizada visitando aboutads.info.',
      adsSettingsLabel: 'Inhabilitar publicidad personalizada en Google (adssettings.google.com)',
      aboutAdsLabel: 'Gestionar preferencias de terceros en YourAdChoices (aboutads.info)',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          paragraphs: [
            'El responsable del portal bastelar.com y del subdominio survivalcue.bastelar.com es Bastelar Digital (proyecto editorial digital con sede operativa en Madrid, España). Puedes contactar con el responsable en cualquier momento escribiendo a contacto@bastelar.com o a través del formulario disponible en la página de Contacto.',
          ],
        },
        {
          heading: '2. Datos locales del simulador (sin servidor propio)',
          paragraphs: [
            'SurvivalCue funciona como una aplicación estática en tu navegador. Los perfiles de entrenamiento, puntuaciones XP, rachas, insignias y errores repasados se almacenan exclusivamente en el almacenamiento local de tu dispositivo (localStorage) y nunca se envían a servidores propios de Bastelar.',
            'Si utilizas la función de exportación o importación JSON, el archivo se genera y lee localmente en tu navegador bajo tu control directo.',
          ],
        },
        {
          heading: '3. Publicidad de Google AdSense y consentimiento RGPD',
          paragraphs: [
            'Este sitio web utiliza Google AdSense para mostrar anuncios automáticos. En el Espacio Económico Europeo (EEE), España y Reino Unido, el tratamiento de cookies publicitarias y datos de personalización requiere tu consentimiento previo conforme al RGPD y al marco IAB TCF v2.2 / Google Consent Mode v2.',
            'Si rechazas las cookies publicitarias en el banner de consentimiento, Google podrá mostrar anuncios contextuales o no personalizados dentro de los límites técnicos establecidos por la normativa vigente.',
          ],
        },
        {
          heading: '4. Enlaces de afiliación (Amazon España)',
          paragraphs: [
            'Algunas secciones educativas muestran recomendaciones puntuales de equipamiento básico con enlaces hacia amazon.es (identificador de afiliado bastelar-21). Al hacer clic en un enlace externo hacia Amazon España, abandonas nuestro sitio web y pasas a regirte por la política de privacidad y cookies de Amazon EU S.à r.l.',
          ],
        },
        {
          heading: '5. Derechos de los usuarios y contacto',
          paragraphs: [
            'De acuerdo con el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), tienes derecho a solicitar el acceso, rectificación, supresión, oposición, limitación del tratamiento o portabilidad de cualquier dato personal tratado, así como a retirar tu consentimiento en cualquier momento.',
            'Para ejercer tus derechos o resolver dudas de privacidad, escribe a contacto@bastelar.com. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).',
          ],
        },
      ],
    },
    cookies: {
      title: 'Política de Cookies y Almacenamiento Local',
      subtitle:
        'Detalle transparente de las tecnologías de almacenamiento técnico, consentimiento RGPD (TCF v2.2 / Consent Mode v2) y cookies publicitarias utilizadas en este sitio.',
      sections: [
        {
          heading: 'Qué son las cookies y el almacenamiento local',
          paragraphs: [
            'Las cookies son pequeños archivos de texto que los sitios web y servicios asociados almacenan en tu navegador. Asimismo, tecnologías modernas como localStorage permiten guardar preferencias funcionales directamente en tu dispositivo sin transmitirlas en cada petición HTTP.',
          ],
        },
        {
          heading: 'Consentimiento compatible con RGPD e IAB TCF v2.2',
          paragraphs: [
            'Al operar desde España y la Unión Europea, solicitamos tu consentimiento previo antes de activar cookies publicitarias o de personalización mediante un panel de preferencias que ofrece opciones equivalentes de aceptación, rechazo y configuración granular compatible con Google Consent Mode v2 y el marco TCF v2.2 de IAB (integrable también con el sistema oficial de Privacidad y mensajería de Google AdSense).',
          ],
        },
        {
          heading: 'Cómo desactivar o eliminar cookies desde tu navegador',
          paragraphs: [
            'Además de usar el botón de configuración de cookies en esta página o en el pie de página, puedes bloquear o borrar cookies desde los ajustes de privacidad de Google Chrome, Mozilla Firefox, Apple Safari o Microsoft Edge.',
          ],
        },
      ],
      tableHeaders: {
        name: 'Nombre / Clave',
        provider: 'Proveedor',
        purpose: 'Finalidad',
        duration: 'Duración',
        category: 'Categoría',
      },
      rows: [
        {
          name: 'survivalcue_progress_v1',
          provider: 'SurvivalCue (localStorage)',
          purpose: 'Guarda perfiles locales, misiones completadas, XP y rachas en tu dispositivo.',
          duration: 'Persistente (local)',
          category: 'Técnica / Necesaria',
        },
        {
          name: 'survivalcue_lang',
          provider: 'SurvivalCue (localStorage)',
          purpose: 'Recuerda el idioma seleccionado por el usuario (ES, EN, FR, DE, etc.).',
          duration: 'Persistente (local)',
          category: 'Técnica / Necesaria',
        },
        {
          name: 'survivalcue_consent_v1',
          provider: 'SurvivalCue (localStorage)',
          purpose: 'Almacena la decisión de consentimiento RGPD del usuario y su fecha.',
          duration: '12 meses / local',
          category: 'Técnica / Necesaria',
        },
        {
          name: '__gads, __gpi, IDE, DSID',
          provider: 'Google AdSense / DoubleClick',
          purpose: 'Muestreo de anuncios, limitación de frecuencia, prevención de fraude y personalización (según consentimiento).',
          duration: 'Hasta 13 meses',
          category: 'Publicitaria (requiere consentimiento)',
        },
        {
          name: 'Cookies de atribución Amazon',
          provider: 'Amazon España (amazon.es)',
          purpose: 'Solo se establecen si el usuario pulsa voluntariamente un enlace hacia Amazon.es para atribuir la referencia de afiliado.',
          duration: '24 horas (en dominio externo)',
          category: 'Tercero externo (bajo clic)',
        },
      ],
      manageButtonLabel: 'Abrir panel de preferencias de cookies',
    },
    legal: {
      title: 'Aviso Legal e Identidad del Responsable',
      subtitle:
        'Información general en cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE).',
      identityTitle: 'Datos identificativos del titular del sitio web',
      identityItems: [
        {label: 'Titular / Responsable', value: 'Bastelar Digital (Proyecto editorial bastelar.com)'},
        {label: 'Dominio y subdominio', value: 'https://bastelar.com · https://survivalcue.bastelar.com'},
        {label: 'Domicilio / Ubicación', value: 'Madrid, España (Unión Europea)'},
        {label: 'Correo electrónico de contacto', value: 'contacto@bastelar.com'},
        {
          label: 'Identificación fiscal / notificaciones',
          value:
            'Proyecto editorial divulgativo. Los datos registrales o de identificación completos para notificaciones legales formales pueden solicitarse de forma motivada en contacto@bastelar.com.',
        },
      ],
      sections: [
        {
          heading: '1. Objeto y ámbito de aplicación',
          paragraphs: [
            'El presente Aviso Legal regula el acceso y uso del simulador interactivo SurvivalCue (survivalcue.bastelar.com), integrado en la red de herramientas educativas de bastelar.com. El acceso a la web es gratuito y atribuye la condición de usuario.',
          ],
        },
        {
          heading: '2. Descargo de responsabilidad educativa y de seguridad vital',
          paragraphs: [
            'SurvivalCue tiene una finalidad exclusivamente educativa, divulgativa y de entrenamiento preventivo. En ningún caso sustituye la formación reglada de Protección Civil, servicios de extinción de incendios, asistencia sanitaria profesional ni las órdenes de las autoridades competentes. Ante cualquier emergencia real, llama inmediatamente al 112 (o al número de emergencias de tu país).',
          ],
        },
        {
          heading: '3. Propiedad intelectual e industrial',
          paragraphs: [
            'Todos los diseños gráficos vectoriales SVG, textos editoriales, guiones de simulación, código fuente, logotipos y estructura de navegación pertenecen a Bastelar Digital o cuentan con licencia legítima para su difusión educativa. Queda prohibida la reproducción o explotación comercial no autorizada.',
          ],
        },
        {
          heading: '4. Enlaces externos y afiliación',
          paragraphs: [
            'El sitio puede incluir enlaces a páginas de terceros con fines informativos o de recomendación de equipamiento (como Amazon España, amazon.es, con identificador de afiliado bastelar-21). Bastelar no se responsabiliza de la disponibilidad, precios en tiempo real ni contenidos propios de sitios web externos.',
          ],
        },
        {
          heading: '5. Legislación aplicable y jurisdicción',
          paragraphs: [
            'Las presentes condiciones se rigen por la legislación española y normativa europea aplicable (LSSI-CE, RGPD y LOPDGDD). Para cualquier controversia que pudiera derivarse del acceso o uso de este sitio web, las partes se someterán a los juzgados y tribunales competentes conforme a derecho en España.',
          ],
        },
      ],
    },
    contact: {
      title: 'Contacto — Soporte, Sugerencias y Privacidad',
      subtitle:
        '¿Has detectado un error técnico, quieres proponer mejoras en algún protocolo o ejercer tus derechos RGPD? Escríbenos directamente.',
      directEmailTitle: 'Correo electrónico directo del proyecto',
      directEmailDesc:
        'Atendemos consultas técnicas, revisiones editoriales de protocolos de emergencia, avisos legales y solicitudes de privacidad en:',
      emailAddress: 'contacto@bastelar.com',
      reasonsTitle: 'Motivos habituales de contacto',
      reasons: [
        {
          title: 'Soporte técnico y compatibilidad',
          desc: 'Incidencias de visualización SVG, exportación/importación JSON o funcionamiento en dispositivos móviles.',
        },
        {
          title: 'Sugerencias y revisión de protocolos',
          desc: 'Propuestas de nuevos escenarios, correcciones técnicas de protección civil o mejoras de traducción.',
        },
        {
          title: 'Privacidad y derechos RGPD',
          desc: 'Consultas sobre cookies, Consent Mode v2, publicidad o ejercicio de derechos de acceso y supresión.',
        },
        {
          title: 'Avisos legales y colaboraciones educativas',
          desc: 'Notificaciones formales LSSI-CE, uso en centros educativos o contacto institucional con bastelar.com.',
        },
      ],
      formTitle: 'Formulario de contacto',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre o institución',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@correo.com',
      topicLabel: 'Motivo de la consulta',
      topics: [
        'Soporte técnico',
        'Sugerencia o corrección editorial',
        'Privacidad y derechos RGPD',
        'Aviso legal / Colaboración educativa',
      ],
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Describe tu consulta, escenario o sugerencia con el mayor detalle posible...',
      sendMailtoBtn: 'Enviar por correo (mailto)',
      copyMessageBtn: 'Copiar mensaje para enviar',
      copiedConfirmation: 'Mensaje y destinatario copiados al portapapeles.',
      sentNotice:
        'Se ha preparado tu mensaje para contacto@bastelar.com. Si tu navegador no abrió tu gestor de correo, puedes copiar el mensaje con el botón adjunto.',
      validationError: 'Por favor, completa nombre, correo válido y mensaje antes de enviar.',
      responseTimeNote: 'Tiempo habitual de respuesta: 24–72 horas laborables (Madrid, España).',
    },
  },
};

const EN_TRUST: LocalizedTrustBundle = {
  nav: {
    about: 'About Us',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    legal: 'Legal Notice',
    contact: 'Contact',
    cookieSettings: 'Cookie Settings',
    backToSimulator: 'Back to Simulator',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: '2026-12-01',
  },
  consent: {
    title: 'Privacy & Cookie Preferences (GDPR / IAB TCF v2.2)',
    summary:
      'We use essential local browser storage to save your training progress and optional third-party cookies (Google AdSense) to fund this free simulator. You can accept, reject non-essential cookies, or customize your preferences.',
    acceptAll: 'Accept All',
    rejectNonEssential: 'Reject Non-Essential',
    configure: 'Configure',
    savePreferences: 'Save Preferences',
    closeLabel: 'Close',
    necessaryTitle: 'Strictly Necessary Local Storage',
    necessaryDesc:
      'Required for language selection, saving your local simulator progress (localStorage), and remembering your consent decision. Never used for ad tracking.',
    alwaysActive: 'Always active',
    advertisingTitle: 'Advertising & Personalization Cookies (Google AdSense)',
    advertisingDesc:
      'Allow Google and its partners to serve ads and measure performance under Google Consent Mode v2 and the IAB TCF v2.2 framework.',
    tcfNote:
      'Compatible with IAB TCF v2.2 and Google Consent Mode v2. You may change or withdraw your consent at any time from the footer.',
    learnMoreCookies: 'Cookie Policy',
    learnMorePrivacy: 'Privacy Policy',
  },
  pages: {
    about: {
      title: 'About Us — Bastelar & SurvivalCue',
      subtitle:
        'An independent European educational engineering initiative building practical, interactive web simulators and civil preparedness tools across 10 languages.',
      sections: [
        {
          heading: 'What bastelar.com and SurvivalCue Are',
          paragraphs: [
            'Bastelar (bastelar.com) is an independent digital publishing and software project based in Spain focused on creating fast, accessible educational utilities and interactive simulators. SurvivalCue (survivalcue.bastelar.com) is our dedicated platform for civil preparedness, 72-hour blackout continuity, natural disaster spatial triage, roadside emergencies, and outdoor survival.',
            'Our practical mission is to transform passive emergency checklists into active spatial muscle memory. Under real stress during a blackout, seismic event, wildfire, or off-grid incident, people recall decisions far more reliably when they have practiced clicking shutoff valves, hazard perimeters, elevation contours, and escape vectors on interactive diagrams.',
          ],
        },
        {
          heading: 'Who Develops and Maintains SurvivalCue',
          paragraphs: [
            'SurvivalCue is engineered and editorially maintained by the Bastelar development and educational content team in Madrid, Spain. We build self-contained, zero-login client-side architectures (React, TypeScript, and precision vector SVG stages) so anyone can train immediately without accounts, paywalls, or heavy external media.',
            'To keep all missions, illustrated academy lessons, visual drills, and link challenges completely free for households, schools, and outdoor groups, the platform is supported through automated Google AdSense advertising and transparent, discreet Amazon España equipment references.',
          ],
        },
      ],
      verificationStepsTitle: 'How We Select and Verify Educational Content',
      verificationSteps: [
        {
          step: '01',
          title: 'Alignment with Public Civil Protection Frameworks',
          detail:
            'Every scenario and lesson draws on established public civil defense guidelines, 112/911 emergency dispatch practices, Red Cross first-aid standards, and internationally recognized preparedness frameworks.',
        },
        {
          step: '02',
          title: 'Secondary-Hazard Prevention Review',
          detail:
            'We audit every branching decision against critical life-safety pitfalls: generator carbon monoxide (CO) setbacks, post-quake gas isolation, avoiding flooded road conduits, and cross-wind wildfire escape geometry.',
        },
        {
          step: '03',
          title: 'Interactive Vector Testing & Multi-Language Clarity',
          detail:
            'Each protocol is mapped onto interactive SVG hotspots and layered diagrams, with explicit technical rationales verifying why an action succeeds or creates downstream risk.',
        },
        {
          step: '04',
          title: 'Ongoing Audit & Community Feedback',
          detail:
            'Scenarios, translations, and references are reviewed regularly. Educators, responders, and users can report improvements anytime via our Contact page.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      subtitle:
        'Full transparency regarding browser-local progress storage, Google AdSense & DoubleClick cookies, outbound affiliate links, and your GDPR rights.',
      adsenseCalloutTitle: 'Specific Google AdSense & DoubleClick Cookie Disclosure',
      adsenseCalloutBody:
        'Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user’s prior visits to this website (survivalcue.bastelar.com / bastelar.com) or other websites on the Internet. Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings (adssettings.google.com) and may also opt out of a third-party vendor’s use of cookies for personalized advertising by visiting aboutads.info.',
      adsSettingsLabel: 'Opt out of personalized Google Ads (adssettings.google.com)',
      aboutAdsLabel: 'Manage third-party ad cookies via YourAdChoices (aboutads.info)',
      sections: [
        {
          heading: '1. Data Controller Identity',
          paragraphs: [
            'The data controller for bastelar.com and survivalcue.bastelar.com is Bastelar Digital (independent digital publishing project operating from Madrid, Spain). For any privacy inquiry, contact contacto@bastelar.com or use our Contact page.',
          ],
        },
        {
          heading: '2. Browser-Local Training Data (Zero Server Tracking)',
          paragraphs: [
            'SurvivalCue runs entirely inside your browser. Your training profiles, XP, daily streaks, badges, and mistake logs are saved locally in your browser’s localStorage and are never uploaded to Bastelar servers. Exported .json backup files remain strictly under your control.',
          ],
        },
        {
          heading: '3. Google AdSense & EEA/GDPR Consent',
          paragraphs: [
            'We use Google AdSense Auto Ads to sustain free access to the simulator. Within the European Economic Area (EEA), Spain, and the UK, advertising cookies and personalized ad signals are governed by your explicit consent via our GDPR Consent Banner and Google Consent Mode v2 / IAB TCF v2.2.',
            'If you reject non-essential advertising cookies, personalized ad profiling remains disabled in accordance with applicable European regulations.',
          ],
        },
        {
          heading: '4. Outbound Affiliate Links (Amazon España)',
          paragraphs: [
            'Recommended gear cards link exclusively to amazon.es using associate tag bastelar-21. Clicking an external link transfers you to Amazon España, where Amazon EU S.à r.l.’s own privacy and cookie policies apply.',
          ],
        },
        {
          heading: '5. Your GDPR Rights',
          paragraphs: [
            'Under the EU General Data Protection Regulation (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD), you have the right to access, rectify, erase, restrict, port, or object to personal data processing, and to withdraw consent at any time by contacting contacto@bastelar.com. You may also lodge a complaint with the Spanish Data Protection Agency (www.aepd.es) or your local EU supervisory authority.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookie & Local Storage Policy',
      subtitle:
        'Detailed inventory of technical browser storage, GDPR / IAB TCF v2.2 consent signals, and Google AdSense advertising cookies.',
      sections: [
        {
          heading: 'How Cookies & Local Storage Are Used',
          paragraphs: [
            'Cookies are small text files stored by your browser, while localStorage retains non-tracking simulator state locally on your device without transmitting personal profiles over the network.',
          ],
        },
        {
          heading: 'GDPR, IAB TCF v2.2 & Consent Management',
          paragraphs: [
            'Visitors from Spain and the EU/EEA are presented with an equal-choice GDPR consent banner compatible with Google Consent Mode v2 and the IAB Transparency and Consent Framework (TCF v2.2). You can reopen and update your choices at any time.',
          ],
        },
        {
          heading: 'Browser-Level Cookie Controls',
          paragraphs: [
            'In addition to our in-site preference panel, you can inspect, block, or clear cookies through privacy settings in Chrome, Firefox, Safari, or Edge.',
          ],
        },
      ],
      tableHeaders: {
        name: 'Cookie / Storage Key',
        provider: 'Provider',
        purpose: 'Purpose',
        duration: 'Duration',
        category: 'Category',
      },
      rows: [
        {
          name: 'survivalcue_progress_v1',
          provider: 'SurvivalCue (localStorage)',
          purpose: 'Stores local readiness profiles, completed missions, XP, and streaks on-device.',
          duration: 'Persistent (local)',
          category: 'Strictly Necessary',
        },
        {
          name: 'survivalcue_lang',
          provider: 'SurvivalCue (localStorage)',
          purpose: 'Remembers the user’s selected interface language.',
          duration: 'Persistent (local)',
          category: 'Strictly Necessary',
        },
        {
          name: 'survivalcue_consent_v1',
          provider: 'SurvivalCue (localStorage)',
          purpose: 'Stores your GDPR cookie consent preferences and timestamp.',
          duration: '12 months / local',
          category: 'Strictly Necessary',
        },
        {
          name: '__gads, __gpi, IDE, DSID',
          provider: 'Google AdSense / DoubleClick',
          purpose: 'Ad delivery, frequency capping, fraud prevention, and personalization when consented.',
          duration: 'Up to 13 months',
          category: 'Advertising (Consent Required)',
        },
        {
          name: 'Amazon referral cookies',
          provider: 'Amazon España (amazon.es)',
          purpose: 'Set only on Amazon’s domain if you intentionally click an external product link.',
          duration: '24 hours (external)',
          category: 'External Third Party',
        },
      ],
      manageButtonLabel: 'Manage Cookie Preferences',
    },
    legal: {
      title: 'Legal Notice & Publisher Identification',
      subtitle:
        'Mandatory publisher disclosures under Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE) and EU regulations.',
      identityTitle: 'Website Owner & Publisher Details',
      identityItems: [
        {label: 'Publisher / Owner', value: 'Bastelar Digital (Editorial Project bastelar.com)'},
        {label: 'Canonical Domains', value: 'https://bastelar.com · https://survivalcue.bastelar.com'},
        {label: 'Location', value: 'Madrid, Spain (European Union)'},
        {label: 'Official Contact Email', value: 'contacto@bastelar.com'},
        {
          label: 'Fiscal & Formal Notice Details',
          value:
            'Independent educational web publishing project. Complete statutory identification details for formal legal notifications are available upon legitimate request via contacto@bastelar.com.',
        },
      ],
      sections: [
        {
          heading: '1. Scope of Access',
          paragraphs: [
            'This Legal Notice governs access to and use of SurvivalCue (survivalcue.bastelar.com), part of the educational web tools published on bastelar.com. Access is free and open without registration.',
          ],
        },
        {
          heading: '2. Educational & Life-Safety Disclaimer',
          paragraphs: [
            'SurvivalCue is an educational simulation and awareness platform. It does not replace certified civil protection, firefighting, medical, or official emergency management instruction. During any real-life emergency, immediately dial 112, 911, or local emergency dispatch and follow official instructions.',
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            'All interactive SVG schematics, mission scripts, editorial guides, interface code, and brand elements belong to Bastelar Digital or are used under valid license. Unauthorized commercial redistribution is prohibited.',
          ],
        },
        {
          heading: '4. External Links & Affiliate Transparency',
          paragraphs: [
            'Product references pointing to amazon.es include associate tag bastelar-21. Bastelar assumes no responsibility for external third-party availability, pricing changes, or terms.',
          ],
        },
        {
          heading: '5. Applicable Law & Jurisdiction',
          paragraphs: [
            'This site is governed by Spanish and European Union law (LSSI-CE, GDPR, LOPDGDD). Any dispute shall be submitted to the competent courts in Spain in accordance with applicable statutory rules.',
          ],
        },
      ],
    },
    contact: {
      title: 'Contact — Support, Feedback & Privacy Rights',
      subtitle:
        'Report a technical issue, suggest scenario improvements, or exercise your GDPR rights directly with the Bastelar team.',
      directEmailTitle: 'Official Domain Email',
      directEmailDesc:
        'You can reach the Bastelar / SurvivalCue editorial and technical team directly at:',
      emailAddress: 'contacto@bastelar.com',
      reasonsTitle: 'What You Can Write About',
      reasons: [
        {
          title: 'Technical Support & Bugs',
          desc: 'Report SVG rendering quirks, mobile browser issues, or JSON progress backup questions.',
        },
        {
          title: 'Protocol & Translation Suggestions',
          desc: 'Propose new emergency scenarios, technical civil-defense refinements, or language fixes.',
        },
        {
          title: 'Privacy & GDPR Requests',
          desc: 'Ask about cookies, Google Consent Mode v2, or exercise access, deletion, and consent rights.',
        },
        {
          title: 'Legal & Educational Inquiries',
          desc: 'Formal LSSI-CE notices, classroom/community usage, or editorial inquiries regarding bastelar.com.',
        },
      ],
      formTitle: 'Send a Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Name or organization',
      emailLabel: 'Your Email',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Inquiry Topic',
      topics: [
        'Technical Support',
        'Scenario / Content Suggestion',
        'Privacy & GDPR Rights',
        'Legal Notice / Collaboration',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Share details of your question, feedback, or request...',
      sendMailtoBtn: 'Open Email Client (mailto)',
      copyMessageBtn: 'Copy Formatted Message',
      copiedConfirmation: 'Recipient and message copied to your clipboard.',
      sentNotice:
        'Your inquiry for contacto@bastelar.com is ready. If your browser did not launch a mail app automatically, use the copy button beside it.',
      validationError: 'Please enter your name, a valid email address, and a message.',
      responseTimeNote: 'Typical response time: 24–72 business hours (Madrid, Spain).',
    },
  },
};

function makeTrustFromEn(
  nav: TrustNavLabels,
  consentOverrides: Partial<ConsentBannerStrings>,
  pageOverrides: Partial<{
    about: Partial<TrustPageCopy['about']>;
    privacy: Partial<TrustPageCopy['privacy']>;
    cookies: Partial<TrustPageCopy['cookies']>;
    legal: Partial<TrustPageCopy['legal']>;
    contact: Partial<TrustPageCopy['contact']>;
  }>
): LocalizedTrustBundle {
  return {
    nav,
    consent: {...EN_TRUST.consent, ...consentOverrides},
    pages: {
      about: {...EN_TRUST.pages.about, ...(pageOverrides.about ?? {})},
      privacy: {...EN_TRUST.pages.privacy, ...(pageOverrides.privacy ?? {})},
      cookies: {...EN_TRUST.pages.cookies, ...(pageOverrides.cookies ?? {})},
      legal: {...EN_TRUST.pages.legal, ...(pageOverrides.legal ?? {})},
      contact: {...EN_TRUST.pages.contact, ...(pageOverrides.contact ?? {})},
    },
  };
}

export const TRUST_TRANSLATIONS: Record<LangCode, LocalizedTrustBundle> = {
  es: ES_TRUST,
  en: EN_TRUST,
  fr: makeTrustFromEn(
    {
      about: 'À propos',
      privacy: 'Confidentialité',
      cookies: 'Politique de cookies',
      legal: 'Mentions légales',
      contact: 'Contact',
      cookieSettings: 'Gérer les cookies',
      backToSimulator: 'Retour au simulateur',
      lastUpdatedLabel: 'Dernière mise à jour',
      lastUpdatedDate: '01/12/2026',
    },
    {
      title: 'Confidentialité et gestion des cookies (RGPD / IAB TCF v2.2)',
      summary:
        'Nous utilisons le stockage local nécessaire pour sauvegarder votre progression et des cookies tiers (Google AdSense) pour financer ce simulateur gratuit. Vous pouvez accepter, refuser ou paramétrer vos choix.',
      acceptAll: 'Tout accepter',
      rejectNonEssential: 'Refuser non essentiels',
      configure: 'Paramétrer',
      savePreferences: 'Enregistrer mes choix',
      closeLabel: 'Fermer',
      necessaryTitle: 'Stockage technique nécessaire',
      necessaryDesc:
        'Indispensable pour la langue, la sauvegarde locale de vos missions (localStorage) et votre choix de consentement.',
      alwaysActive: 'Toujours actif',
      advertisingTitle: 'Cookies publicitaires (Google AdSense)',
      advertisingDesc:
        'Permettent à Google et ses partenaires d’afficher des annonces selon Google Consent Mode v2 et IAB TCF v2.2.',
      learnMoreCookies: 'Politique de cookies',
      learnMorePrivacy: 'Politique de confidentialité',
    },
    {
      about: {
        title: 'À propos — Bastelar & SurvivalCue',
        subtitle:
          'Initiative éditoriale européenne dédiée aux simulateurs interactifs de protection civile, pannes électriques et survie.',
        sections: [
          {
            heading: 'Qu’est-ce que bastelar.com et SurvivalCue ?',
            paragraphs: [
              'Bastelar (bastelar.com) est un projet éditorial et technique basé en Espagne qui développe des outils pratiques et simulateurs éducatifs gratuits. SurvivalCue (survivalcue.bastelar.com) forme aux coupures de courant 72h, aux catastrophes naturelles, aux incidents routiers et à la survie en milieu naturel.',
              'Notre objectif est de remplacer la lecture passive par des réflexes spatiaux sur schémas SVG interactifs, sans compte obligatoire ni abonnement.',
            ],
          },
          {
            heading: 'Équipe et vérification éditoriale',
            paragraphs: [
              'Les contenus sont conçus et vérifiés par l’équipe Bastelar à Madrid (Espagne) à partir des guides publics de protection civile, du 112 et des standards de premiers secours, et financés de manière transparente via Google AdSense et Amazon España.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Politique de confidentialité',
        subtitle:
          'Clause spécifique Google AdSense / DoubleClick, stockage local et droits RGPD.',
        adsenseCalloutTitle: 'Clause spécifique Google AdSense et cookie DoubleClick',
        adsenseCalloutBody:
          'Des fournisseurs tiers, y compris Google, utilisent des cookies (tels que le cookie DoubleClick) pour diffuser des annonces en fonction des visites antérieures des utilisateurs sur ce site web (survivalcue.bastelar.com / bastelar.com) ou sur d’autres sites Internet. L’utilisation de cookies publicitaires permet à Google et à ses partenaires d’afficher des annonces adaptées. Vous pouvez désactiver la publicité personnalisée via adssettings.google.com et aboutads.info.',
        adsSettingsLabel: 'Désactiver la publicité personnalisée (adssettings.google.com)',
        aboutAdsLabel: 'Gérer les cookies tiers sur YourAdChoices (aboutads.info)',
      },
      cookies: {
        title: 'Politique de cookies et stockage local',
        subtitle: 'Détail des clés locales, consentement RGPD (TCF v2.2) et cookies publicitaires Google AdSense.',
        manageButtonLabel: 'Gérer mes préférences de cookies',
      },
      legal: {
        title: 'Mentions légales et identité de l’éditeur',
        subtitle: 'Informations réglementaires conformément à la loi espagnole LSSI-CE et au RGPD européen.',
      },
      contact: {
        title: 'Contact — Support, suggestions et vie privée',
        subtitle: 'Écrivez à l’équipe Bastelar à contacto@bastelar.com pour toute question technique, éditoriale ou RGPD.',
        sendMailtoBtn: 'Envoyer par e-mail (mailto)',
        copyMessageBtn: 'Copier le message',
      },
    }
  ),
  de: makeTrustFromEn(
    {
      about: 'Über uns',
      privacy: 'Datenschutz',
      cookies: 'Cookie-Richtlinie',
      legal: 'Impressum',
      contact: 'Kontakt',
      cookieSettings: 'Cookie-Einstellungen',
      backToSimulator: 'Zurück zum Simulator',
      lastUpdatedLabel: 'Stand',
      lastUpdatedDate: '01.12.2026',
    },
    {
      title: 'Datenschutz & Cookie-Einwilligung (DSGVO / IAB TCF v2.2)',
      summary:
        'Wir nutzen notwendigen lokalen Speicher für Ihren Trainingsfortschritt sowie optionale Werbe-Cookies (Google AdSense) zur Finanzierung dieses kostenlosen Simulators.',
      acceptAll: 'Alle akzeptieren',
      rejectNonEssential: 'Nicht-essenzielle ablehnen',
      configure: 'Einstellungen',
      savePreferences: 'Auswahl speichern',
      closeLabel: 'Schließen',
      necessaryTitle: 'Technisch notwendiger Speicher',
      necessaryDesc:
        'Erforderlich für Sprachwahl, lokale Fortschrittsspeicherung (localStorage) und Ihre Einwilligungsentscheidung.',
      alwaysActive: 'Immer aktiv',
      advertisingTitle: 'Werbe-Cookies (Google AdSense)',
      advertisingDesc:
        'Ermöglichen Google und Partnern die Anzeigenauslieferung gemäß Google Consent Mode v2 und IAB TCF v2.2.',
      learnMoreCookies: 'Cookie-Richtlinie',
      learnMorePrivacy: 'Datenschutz',
    },
    {
      about: {
        title: 'Über uns — Bastelar & SurvivalCue',
        subtitle:
          'Unabhängiges europäisches Bildungsprojekt für interaktive Katastrophen-, Blackout- und Überlebenssimulationen.',
        sections: [
          {
            heading: 'Was bastelar.com und SurvivalCue sind',
            paragraphs: [
              'Bastelar (bastelar.com) ist ein unabhängiges Web- und Bildungsprojekt aus Spanien. SurvivalCue (survivalcue.bastelar.com) vermittelt Handlungssicherheit bei 72-Stunden-Stromausfällen, Naturkatastrophen, Straßennotfällen und im Outdoor-Bereich über interaktive SVG-Szenarien.',
              'Alle Szenarien werden vom Bastelar-Team in Madrid anhand öffentlicher Katastrophenschutz- und 112-Leitlinien erstellt und regelmäßig fachlich überprüft.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Datenschutzerklärung',
        subtitle: 'Hinweise zu Google AdSense, DoubleClick-Cookies, lokalem Speicher und DSGVO-Rechten.',
        adsenseCalloutTitle: 'Spezifischer Hinweis zu Google AdSense & DoubleClick',
        adsenseCalloutBody:
          'Drittanbieter, einschließlich Google, verwenden Cookies (z. B. das DoubleClick-Cookie), um Anzeigen auf Grundlage vorheriger Besuche eines Nutzers auf dieser Website (survivalcue.bastelar.com / bastelar.com) oder anderen Websites im Internet zu schalten. Nutzer können personalisierte Werbung unter adssettings.google.com sowie Drittanbieter-Cookies unter aboutads.info deaktivieren.',
        adsSettingsLabel: 'Personalisierte Werbung deaktivieren (adssettings.google.com)',
        aboutAdsLabel: 'Drittanbieter-Cookies verwalten (aboutads.info)',
      },
      cookies: {
        title: 'Cookie-Richtlinie & Lokaler Speicher',
        subtitle: 'Übersicht aller technischen Speicherwerte und DSGVO-Einwilligungen (TCF v2.2).',
        manageButtonLabel: 'Cookie-Einstellungen öffnen',
      },
      legal: {
        title: 'Impressum & Rechtliche Hinweise',
        subtitle: 'Anbieterkennzeichnung gemäß spanischem LSSI-CE und EU-Recht.',
      },
      contact: {
        title: 'Kontakt — Support, Feedback & Datenschutz',
        subtitle: 'Kontaktieren Sie das Bastelar-Team direkt über contacto@bastelar.com oder das Formular.',
        sendMailtoBtn: 'Per E-Mail senden (mailto)',
        copyMessageBtn: 'Nachricht kopieren',
      },
    }
  ),
  pt: makeTrustFromEn(
    {
      about: 'Sobre nós',
      privacy: 'Política de Privacidade',
      cookies: 'Política de Cookies',
      legal: 'Aviso Legal',
      contact: 'Contato',
      cookieSettings: 'Configurar cookies',
      backToSimulator: 'Voltar ao simulador',
      lastUpdatedLabel: 'Última atualização',
      lastUpdatedDate: '01/12/2026',
    },
    {
      title: 'Privacidade e gestão de cookies (RGPD / IAB TCF v2.2)',
      summary:
        'Utilizamos armazenamento local necessário para guardar seu progresso e cookies opcionais (Google AdSense) para manter este simulador gratuito.',
      acceptAll: 'Aceitar todos',
      rejectNonEssential: 'Rejeitar não essenciais',
      configure: 'Configurar',
      savePreferences: 'Salvar preferências',
      closeLabel: 'Fechar',
      necessaryTitle: 'Armazenamento técnico necessário',
      necessaryDesc: 'Essencial para idioma, progresso local (localStorage) e registo do seu consentimento.',
      alwaysActive: 'Sempre ativo',
      advertisingTitle: 'Cookies de publicidade (Google AdSense)',
      advertisingDesc: 'Permitem anúncios e medição sob Google Consent Mode v2 e IAB TCF v2.2.',
      learnMoreCookies: 'Política de Cookies',
      learnMorePrivacy: 'Política de Privacidade',
    },
    {
      about: {
        title: 'Sobre nós — Bastelar & SurvivalCue',
        subtitle: 'Projeto editorial educativo independente dedicado à preparação civil e simuladores interativos.',
      },
      privacy: {
        title: 'Política de Privacidade',
        subtitle: 'Cláusula específica do Google AdSense, DoubleClick, armazenamento local e direitos RGPD.',
        adsenseCalloutTitle: 'Cláusula específica do Google AdSense e cookie DoubleClick',
        adsenseCalloutBody:
          'Fornecedores terceiros, incluindo o Google, usam cookies (como o cookie DoubleClick) para veicular anúncios com base nas visitas anteriores do usuário a este site ou a outros sites. Você pode desativar a publicidade personalizada em adssettings.google.com e em aboutads.info.',
      },
      cookies: {
        title: 'Política de Cookies',
        manageButtonLabel: 'Gerir preferências de cookies',
      },
      legal: {
        title: 'Aviso Legal e Identidade do Responsável',
      },
      contact: {
        title: 'Contato — Suporte, Sugestões e Privacidade',
        sendMailtoBtn: 'Enviar por e-mail (mailto)',
        copyMessageBtn: 'Copiar mensagem',
      },
    }
  ),
  ru: makeTrustFromEn(
    {
      about: 'О проекте',
      privacy: 'Конфиденциальность',
      cookies: 'Политика cookies',
      legal: 'Правовая информация',
      contact: 'Контакты',
      cookieSettings: 'Настройки cookies',
      backToSimulator: 'Назад к симулятору',
      lastUpdatedLabel: 'Обновлено',
      lastUpdatedDate: '01.12.2026',
    },
    {
      title: 'Конфиденциальность и файлы cookie (GDPR / IAB TCF v2.2)',
      acceptAll: 'Принять все',
      rejectNonEssential: 'Отклонить необязательные',
      configure: 'Настроить',
      savePreferences: 'Сохранить',
    },
    {
      about: {title: 'О проекте — Bastelar и SurvivalCue'},
      privacy: {title: 'Политика конфиденциальности'},
      cookies: {title: 'Политика в отношении файлов cookie', manageButtonLabel: 'Настройки cookies'},
      legal: {title: 'Правовая информация и данные владельца'},
      contact: {title: 'Контакты — поддержка и вопросы конфиденциальности'},
    }
  ),
  hi: makeTrustFromEn(
    {
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता नीति',
      cookies: 'कुकी नीति',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क करें',
      cookieSettings: 'कुकी सेटिंग्स',
      backToSimulator: 'सिम्युलेटर पर वापस जाएं',
      lastUpdatedLabel: 'अंतिम अद्यतन',
      lastUpdatedDate: '2026-12-01',
    },
    {
      title: 'गोपनीयता और कुकी सहमति (GDPR / IAB TCF v2.2)',
      acceptAll: 'सभी स्वीकार करें',
      rejectNonEssential: 'गैर-जरूरी अस्वीकार करें',
      configure: 'कॉन्फ़िगर करें',
      savePreferences: 'प्राथमिकताएं सहेजें',
    },
    {
      about: {title: 'हमारे बारे में — Bastelar और SurvivalCue'},
      privacy: {title: 'गोपनीयता नीति'},
      cookies: {title: 'कुकी और स्थानीय संग्रहण नीति', manageButtonLabel: 'कुकी प्राथमिकताएं प्रबंधित करें'},
      legal: {title: 'कानूनी सूचना और प्रकाशक पहचान'},
      contact: {title: 'संपर्क — सहायता, सुझाव और गोपनीयता'},
    }
  ),
  ar: makeTrustFromEn(
    {
      about: 'من نحن',
      privacy: 'سياسة الخصوصية',
      cookies: 'سياسة ملفات الارتباط',
      legal: 'الإشعار القانوني',
      contact: 'اتصل بنا',
      cookieSettings: 'إعدادات ملفات الارتباط',
      backToSimulator: 'العودة إلى المحاكي',
      lastUpdatedLabel: 'آخر تحديث',
      lastUpdatedDate: '2026-12-01',
    },
    {
      title: 'الخصوصية وإدارة ملفات الارتباط (GDPR / IAB TCF v2.2)',
      acceptAll: 'قبول الكل',
      rejectNonEssential: 'رفض غير الضرورية',
      configure: 'تخصيص',
      savePreferences: 'حفظ التفضيلات',
    },
    {
      about: {title: 'من نحن — Bastelar و SurvivalCue'},
      privacy: {title: 'سياسة الخصوصية'},
      cookies: {title: 'سياسة ملفات تعريف الارتباط', manageButtonLabel: 'إدارة تفضيلات ملفات الارتباط'},
      legal: {title: 'الإشعار القانوني وهوية المسؤول'},
      contact: {title: 'اتصل بنا — الدعم والمقترحات والخصوصية'},
    }
  ),
  zh: makeTrustFromEn(
    {
      about: '关于我们',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
      cookieSettings: 'Cookie 设置',
      backToSimulator: '返回模拟器',
      lastUpdatedLabel: '最后更新',
      lastUpdatedDate: '2026-12-01',
    },
    {
      title: '隐私与 Cookie 偏好设置 (GDPR / IAB TCF v2.2)',
      acceptAll: '全部接受',
      rejectNonEssential: '拒绝非必要',
      configure: '自定义设置',
      savePreferences: '保存偏好',
    },
    {
      about: {title: '关于我们 — Bastelar 与 SurvivalCue'},
      privacy: {title: '隐私政策'},
      cookies: {title: 'Cookie 与本地存储政策', manageButtonLabel: '管理 Cookie 偏好'},
      legal: {title: '法律声明与发布者信息'},
      contact: {title: '联系我们 — 支持、建议与隐私权利'},
    }
  ),
  ja: makeTrustFromEn(
    {
      about: '運営者情報',
      privacy: 'プライバシーポリシー',
      cookies: 'Cookieポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
      cookieSettings: 'Cookie設定',
      backToSimulator: 'シミュレーターに戻る',
      lastUpdatedLabel: '最終更新日',
      lastUpdatedDate: '2026-12-01',
    },
    {
      title: 'プライバシーとCookie設定 (GDPR / IAB TCF v2.2)',
      acceptAll: 'すべて同意',
      rejectNonEssential: '必須以外を拒否',
      configure: '詳細設定',
      savePreferences: '設定を保存',
    },
    {
      about: {title: '運営者情報 — Bastelar & SurvivalCue'},
      privacy: {title: 'プライバシーポリシー'},
      cookies: {title: 'Cookie・ローカルストレージポリシー', manageButtonLabel: 'Cookie設定を開く'},
      legal: {title: '法的表記および運営者情報'},
      contact: {title: 'お問い合わせ — サポート・ご提案・プライバシー'},
    }
  ),
};
