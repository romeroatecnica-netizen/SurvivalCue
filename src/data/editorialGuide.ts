import type {LangCode} from '../config/seo';

export interface EditorialGuideData {
  mainTitle: string;
  introParagraphs: string[];
  howToTitle: string;
  howToSteps: Array<{step: string; title: string; body: string}>;
  examplesTitle: string;
  examples: Array<{title: string; context: string; takeaway: string}>;
  pillarsTitle: string;
  pillars: Array<{title: string; body: string}>;
  faqTitle: string;
  faqs: Array<{q: string; a: string}>;
}

const ES_GUIDE: EditorialGuideData = {
  mainTitle: 'Guía práctica del simulador visual de emergencias, apagones y supervivencia',
  introParagraphs: [
    'Durante un apagón eléctrico prolongado, un sismo repentino, un incendio en zona periurbana o una avería nocturna en carretera, la memoria puramente teórica falla con rapidez bajo estrés. SurvivalCue resuelve esa brecha entrenando la toma de decisiones directamente sobre planos vectoriales interactivos, cortes transversales de vivienda y mapas topográficos con cotas y vectores de viento.',
    'En lugar de leer listas estáticas difíciles de recordar en una crisis real, el usuario practica el orden exacto de actuación: qué interruptores desconectar para proteger equipos frente a picos de tensión, dónde situar un generador portátil para evitar intoxicaciones por monóxido de carbono, cómo elegir zonas estructurales seguras o por qué dirección evacuar según el relieve y la meteorología.',
  ],
  howToTitle: 'Cómo usar el simulador paso a paso',
  howToSteps: [
    {
      step: '01',
      title: 'Elige sector operativo o modo de entrenamiento',
      body: 'Filtra las misiones por Apagones y Suministros, Catástrofes Naturales, Emergencias y Ruta o Supervivencia, o accede a la Academia Ilustrada y al Reto Visual para entrenar conceptos concretos.',
    },
    {
      step: '02',
      title: 'Inspecciona el visor SVG y activa las capas tácticas',
      body: 'Pulsa directamente sobre los puntos interactivos del croquis o mapa. Puedes activar el modo apagón nocturno con linterna, mostrar rutas de evacuación, consultar la brújula y ampliar zonas críticas.',
    },
    {
      step: '03',
      title: 'Evalúa los tres indicadores en cada decisión',
      body: 'Cada fase modifica en tiempo real tus medidores de Autoprotección, Recursos y Energía y Orientación y Control, mostrando la justificación técnica inmediata de cada opción elegida.',
    },
    {
      step: '04',
      title: 'Corrige fallos en la Clínica y reta mediante enlace',
      body: 'Los errores cometidos pasan automáticamente a la Clínica de Fallos para repaso dirigido. Además, puedes generar enlaces únicos de reto con pruebas variables para competir con familiares o compañeros.',
    },
  ],
  examplesTitle: 'Ejemplos prácticos de simulación aplicada',
  examples: [
    {
      title: 'Apagón regional de 72 horas en vivienda urbana',
      context:
        'Tras dos microcortes y la caída total del suministro, la vivienda queda a oscuras y sin cobertura móvil estable.',
      takeaway:
        'El simulador entrena el aislamiento de térmicos no esenciales dejando una luz testigo, la conservación térmica de nevera y congelador cerrados, y la prohibición estricta de usar generadores o velas cerca de estancias cerradas.',
    },
    {
      title: 'Sismo fuerte seguido de olor a gas en edificio',
      context:
        'Durante la sacudida inicial aparecen caídas de objetos y posteriormente se detecta olor a gas en cocina o patio interior.',
      takeaway:
        'Se practica la secuencia Agacharse-Cubrirse-Agarrarse bajo estructura firme lejos de ventanales, la prohibición de activar interruptores o ascensores ante posible fuga y el corte de la llave general antes de evacuar.',
    },
    {
      title: 'Bloqueo invernal en carretera y supervivencia básica',
      context:
        'Un vehículo queda inmovilizado por temporal nocturno o un excursionista debe improvisar refugio y agua segura en montaña.',
      takeaway:
        'Aprenderás cuándo permanecer dentro del vehículo señalizado frente a caminar sin visibilidad, cómo aislar el cuerpo de la conducción térmica del suelo y cómo decantar y hervir agua de forma segura.',
    },
  ],
  pillarsTitle: 'Pilares técnicos cubiertos en el programa',
  pillars: [
    {
      title: 'Continuidad eléctrica, agua y comunicaciones',
      body: 'Gestión de baterías portátiles, protección frente a picos al volver la luz, conservación de alimentos y seguimiento de alertas oficiales por radio FM cuando fallan los datos móviles.',
    },
    {
      title: 'Lectura espacial de riesgos naturales y urbanos',
      body: 'Interpretación de curvas de nivel, zonas de escorrentía, dirección del viento en incendios y perímetros seguros ante cables caídos o fugas domésticas.',
    },
    {
      title: 'Refugio, nudos críticos y señalización de rescate',
      body: 'Regla de los tres en termorregulación, nudo as de guía, ocho doble y ballestrinque bajo carga, y código internacional de señales tierra-aire.',
    },
  ],
  faqTitle: 'Preguntas frecuentes sobre SurvivalCue',
  faqs: [
    {
      q: '¿Dónde se guarda mi progreso y mis perfiles locales?',
      a: 'Todo el progreso (XP, rachas diarias, insignias, misiones superadas y registro de fallos) se guarda exclusivamente en el navegador mediante localStorage. Puedes crear varios perfiles familiares y exportar o importar copias en archivo .json cuando lo desees.',
    },
    {
      q: '¿Necesito crear cuenta o conexión continua para entrenar?',
      a: 'No. SurvivalCue es una aplicación web estática y autocontenida que ejecuta todas las simulaciones gráficas SVG, lecciones ilustradas y retos sin requerir registro ni consumir APIs externas.',
    },
    {
      q: '¿Cómo funcionan las zonas clicables del visor gráfico?',
      a: 'En cada fase puedes pulsar directamente sobre los marcadores del plano o mapa topográfico o elegir la tarjeta correspondiente. El gráfico responde iluminando rutas seguras, perímetros de peligro y foco de linterna.',
    },
    {
      q: '¿Este simulador sustituye la formación oficial de Protección Civil?',
      a: 'No. Es una herramienta educativa complementaria de concienciación y práctica preventiva. En cualquier emergencia real debes llamar de inmediato al 112 o teléfono local de emergencias y seguir las órdenes oficiales.',
    },
  ],
};

const EN_GUIDE: EditorialGuideData = {
  mainTitle: 'Practical Guide to the Visual Emergency, Blackout & Survival Simulator',
  introParagraphs: [
    'During a prolonged power outage, a sudden earthquake, a peri-urban wildfire, or a winter roadside breakdown, purely passive reading fails rapidly under acute stress. SurvivalCue bridges that gap by training decision sequencing directly on interactive vector cross-sections, residential utility layouts, and topographic maps with elevation contours and wind vectors.',
    'Instead of memorizing abstract checklists, you practice the exact operational order: which circuit breakers to isolate against grid restoration surges, where to position a portable generator to prevent carbon monoxide poisoning, how to select structurally sound shelter zones, and which uphill cross-wind route keeps an escape corridor open.',
  ],
  howToTitle: 'How to Use the Simulator Step by Step',
  howToSteps: [
    {
      step: '01',
      title: 'Choose an Emergency Sector or Practice Mode',
      body: 'Filter scenarios across Blackouts & Grid, Natural Disasters, Urban & Road, or Wilderness Survival—or switch to the Illustrated Academy and Visual Drill modes to study specific protocols.',
    },
    {
      step: '02',
      title: 'Inspect the SVG Stage and Tactical Layers',
      body: 'Click hotspots directly inside the diagram or topographic map. Toggle Blackout Night Mode with the interactive flashlight beam, hazard layers, escape routes, compass vectors, or zoom inspection.',
    },
    {
      step: '03',
      title: 'Track Three Readiness Meters Per Decision',
      body: 'Every action dynamically updates Self-Protection, Resources & Power, and Orientation & Control, followed immediately by an engineering and civil-defense rationale explaining the outcome.',
    },
    {
      step: '04',
      title: 'Review Mistakes in the Clinic & Send Link Challenges',
      body: 'Suboptimal choices are logged in the Mistake Clinic for targeted retraining. You can also generate rotating seeded challenge links to test friends or household members on identical timed trials.',
    },
  ],
  examplesTitle: 'Practical Simulation Walkthrough Examples',
  examples: [
    {
      title: '72-Hour Urban Blackout & Surge Isolation',
      context:
        'After two voltage flickers, the neighborhood grid collapses and mobile data saturates within minutes.',
      takeaway:
        'You practice flipping heavy appliance breakers off while keeping one pilot lighting circuit active, preserving sealed freezer thermal mass for up to 48 hours, and enforcing >6m outdoor downwind generator placement.',
    },
    {
      title: 'Strong Earthquake Followed by Gas Odor',
      context:
        'Violent shaking dislodges shelving in a multi-story building and a faint gas smell lingers near the kitchen.',
      takeaway:
        'Train immediate Drop-Cover-Hold away from glazing, strictly avoiding light switches or elevators that spark gas ignition, shutting off the main valve, and staging outdoors away from facade collapse zones.',
    },
    {
      title: 'Stranded Winter Vehicle & Mountain Field Craft',
      context:
        'A car stalls during heavy snowfall on a mountain pass, or an unexpected squall forces emergency overnight shelter.',
      takeaway:
        'Learn when staying inside a high-visibility vehicle beats walking into zero-visibility windchill, how ground insulation stops conductive heat loss, and how sedimentation plus rolling-boil purifies questionable water.',
    },
  ],
  pillarsTitle: 'Core Preparedness Pillars Covered',
  pillars: [
    {
      title: 'Home Power Continuity & Water Autonomy',
      body: 'Safe power-bank budgeting, post-outage surge isolation, refrigerator cold-chain discipline, and battery/hand-crank FM reception when cellular networks fail.',
    },
    {
      title: 'Natural Disaster & Urban Spatial Triage',
      body: 'Reading contour lines, avoiding flash-flood conduits, downwind smoke geometry, downed power-line step-potential safety, and basic domestic bleeding or burn first aid.',
    },
    {
      title: 'Field Shelter, Critical Knots & Rescue Geometry',
      body: 'Applying the Rule of Threes, tying load-bearing Bowline, Figure-8, and Clove Hitch knots, and constructing high-contrast ground-to-air distress signals.',
    },
  ],
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    {
      q: 'How and where is my training progress stored?',
      a: 'All profiles, XP, daily streaks, badges, completed scenarios, and mistake logs are stored locally inside your browser using localStorage. You can manage multiple household profiles and export or restore a portable .json backup anytime.',
    },
    {
      q: 'Does SurvivalCue require an account or paid external AI API?',
      a: 'No. Every SVG diagram, branching scenario, academy lesson, and visual challenge runs deterministically in your browser with zero accounts, zero paywalls, and zero external API keys.',
    },
    {
      q: 'How do interactive hotspots work inside missions?',
      a: 'Each phase places clickable target zones right on the architectural cutaway or terrain map. Selecting a zone updates visual route vectors, hazard radii, and flashlight focus while recording your tactical score.',
    },
    {
      q: 'Does this simulator replace official civil protection or medical training?',
      a: 'No. SurvivalCue is an educational preparedness trainer designed to reinforce general awareness. In any real emergency, immediately call 112, 911, or local emergency services and follow official civil defense instructions.',
    },
  ],
};

function makeGuideFallback(
  lang: LangCode,
  overrides: Partial<EditorialGuideData>
): EditorialGuideData {
  const base = EN_GUIDE;
  return {
    ...base,
    ...overrides,
    howToSteps: overrides.howToSteps ?? base.howToSteps,
    examples: overrides.examples ?? base.examples,
    pillars: overrides.pillars ?? base.pillars,
    faqs: overrides.faqs ?? base.faqs,
  };
  void lang;
}

export const EDITORIAL_GUIDES: Record<LangCode, EditorialGuideData> = {
  es: ES_GUIDE,
  en: EN_GUIDE,
  fr: makeGuideFallback('fr', {
    mainTitle: 'Guide pratique du simulateur visuel d’urgences, pannes électriques et survie',
    introParagraphs: [
      'Lors d’une coupure de courant prolongée, d’un séisme, d’un incendie périurbain ou d’une panne routière hivernale, la mémoire passive s’effondre sous l’effet du stress. SurvivalCue comble cet écart en entraînant la prise de décision directement sur des schémas vectoriels SVG interactifs et des cartes topographiques.',
      'Plutôt que de relire des listes abstraites, vous pratiquez l’enchaînement exact des gestes sûrs : quels disjoncteurs couper contre les surtensions, où placer un groupe électrogène contre le monoxyde de carbone (CO), quelle zone structurelle choisir lors d’un séisme et quel axe de fuite privilégier.',
    ],
    howToTitle: 'Comment utiliser le simulateur étape par étape',
    howToSteps: [
      {
        step: '01',
        title: 'Choisir un secteur ou un mode d’exercice',
        body: 'Filtrez les missions par Pannes & Réseau, Catastrophes Naturelles, Urgences & Route ou Survie Naturelle, ou passez à l’Académie et au Défi Visuel.',
      },
      {
        step: '02',
        title: 'Interagir avec les zones cliquables du schéma SVG',
        body: 'Cliquez directement sur les points du plan ou de la carte. Activez le mode panne nocturne avec lampe torche, les calques de dangers et la boussole.',
      },
      {
        step: '03',
        title: 'Analyser les trois jauges tactiques en direct',
        body: 'Chaque choix actualise Autoprotection, Ressources & Énergie et Orientation & Contrôle avec une explication technique immédiate.',
      },
      {
        step: '04',
        title: 'Corriger vos erreurs et défier par lien unique',
        body: 'La Clinique regroupe les décisions perfectibles pour un entraînement ciblé, et l’Arène permet de partager un duel chronométré par lien.',
      },
    ],
    examplesTitle: 'Exemples concrets d’entraînement',
    examples: [
      {
        title: 'Panne générale de 72 heures à domicile',
        context: 'Le réseau électrique et la téléphonie mobile tombent après deux variations de tension.',
        takeaway: 'Isolation des appareils lourds au tableau électrique, conservation du froid dans le congélateur fermé et placement extérieur du générateur à plus de 6 m.',
      },
      {
        title: 'Séisme suivi d’une odeur de gaz',
        context: 'Une secousse forte provoque des chutes d’objets puis une suspicion de fuite domestique.',
        takeaway: 'Adopter la posture Se baisser-Se protéger-S’agripper loin des vitres, éviter tout interrupteur ou ascenseur et fermer la vanne générale avant d’évacuer.',
      },
      {
        title: 'Véhicule bloqué en tempête et autonomie terrain',
        context: 'Immobilisation nocturne par froid intense ou besoin d’abri et d’eau potable en nature.',
        takeaway: 'Maintenir la visibilité du véhicule, isoler le corps du sol gelé et purifier l’eau par décantation puis ébullition franche.',
      },
    ],
    pillarsTitle: 'Piliers techniques du simulateur',
    pillars: [
      {
        title: 'Continuité électrique 72h & gestion de l’eau',
        body: 'Protection contre les pics au rétablissement du courant, gestion des batteries externes et écoute des alertes officielles par radio FM.',
      },
      {
        title: 'Lecture spatiale des catastrophes naturelles',
        body: 'Analyse des courbes de niveau, évitement des zones inondables en voiture et lecture du vent face aux fumées d’incendie.',
      },
      {
        title: 'Abri thermique, nœuds et signalisation',
        body: 'Règle des trois, nœuds de chaise, en huit et cabestan sous tension, et géométrie des signaux de détresse sol-air.',
      },
    ],
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        q: 'Où est sauvegardée ma progression ?',
        a: 'Vos profils locaux, XP, séries et badges sont enregistrés exclusivement dans votre navigateur via localStorage, avec export et import au format .json.',
      },
      {
        q: 'Faut-il un compte ou une clé API pour utiliser SurvivalCue ?',
        a: 'Non. Le simulateur fonctionne 100 % côté client sans inscription, sans abonnement ni appel à une API payante.',
      },
      {
        q: 'Comment fonctionnent les points cliquables des graphiques SVG ?',
        a: 'Chaque étape propose des zones cliquables directement sur le plan ou la carte afin de visualiser itinéraires sûrs et périmètres de risque.',
      },
      {
        q: 'Ce simulateur remplace-t-il les consignes officielles ?',
        a: 'Non. Il s’agit d’un outil pédagogique. En situation réelle, appelez immédiatement le 112 ou les secours locaux et suivez les autorités.',
      },
    ],
  }),
  de: makeGuideFallback('de', {
    mainTitle: 'Praxisleitfaden für den visuellen Notfall-, Blackout- und Überlebenssimulator',
    introParagraphs: [
      'Bei einem großflächigen Stromausfall, einem Erdbeben, einem Waldbrand oder einer nächtlichen Autopanne versagt passives Checklisten-Wissen unter Stress oft innerhalb von Sekunden. SurvivalCue schließt diese Lücke durch aktives Entscheidungstraining direkt auf interaktiven SVG-Gebäudequerschnitten und topografischen Karten.',
      'Statt abstrakte Merksätze zu lesen, üben Sie die konkrete Reihenfolge: Welche Sicherungen gegen Überspannung beim Netzwiederaufbau abzuschalten sind, wo ein Notstromaggregat gegen Kohlenmonoxid (CO) stehen muss und welche Fluchtroute bei Hanglage und Windrichtung sicher bleibt.',
    ],
    howToTitle: 'Schritt-für-Schritt-Anleitung für den Simulator',
    howToSteps: [
      {
        step: '01',
        title: 'Einsatzbereich oder Trainingsmodus wählen',
        body: 'Filtern Sie Missionen nach Blackout & Strom, Naturkatastrophen, Alltag & Straße oder Wildnis-Survival – oder nutzen Sie Akademie und Karten-Drill.',
      },
      {
        step: '02',
        title: 'Interaktive SVG-Zonen und Ebenen steuern',
        body: 'Klicken Sie direkt auf Hotspots im Querschnitt oder Geländeplan. Aktivieren Sie den Blackout-Nachtmodus mit Taschenlampe, Gefahrenzonen und Kompass.',
      },
      {
        step: '03',
        title: 'Drei Schutz-Indikatoren live verfolgen',
        body: 'Jede Entscheidung verändert Selbstschutz, Ressourcen & Energie sowie Orientierung in Echtzeit und liefert sofort eine fachliche Begründung.',
      },
      {
        step: '04',
        title: 'Fehlerklinik nutzen und Duell-Links teilen',
        body: 'Fehlentscheidungen landen automatisch in der Fehlerklinik zum gezielten Wiederholen. Per Challenge-Link testen Sie identische Aufgaben im Vergleich.',
      },
    ],
    examplesTitle: 'Praktische Anwendungsbeispiele',
    examples: [
      {
        title: '72-Stunden-Blackout im Wohnhaus',
        context: 'Nach Spannungsschwankungen fällt das Stromnetz vollständig aus und Mobilfunk bricht zusammen.',
        takeaway: 'Sie üben das Abschalten großer Verbraucher am Sicherungskasten, das Geschlossenhalten der Gefriertruhe und den sicheren Außenabstand (>6 m) für Generatoren.',
      },
      {
        title: 'Starkes Erdbeben mit Gasgeruch',
        context: 'Erschütterungen lösen Gegenstände, danach tritt im Küchenbereich Gasgeruch auf.',
        takeaway: 'Sofortiges Bücken-Schützen-Festhalten fern von Fenstern, strikter Verzicht auf Lichtschalter oder Aufzüge und Schließen des Haupthahns vor der Räumung.',
      },
      {
        title: 'Winterstau und Outdoor-Notlage',
        context: 'Ein Fahrzeug bleibt im Schneetreiben liegen oder ein Wetterumschwung erfordert ein Notlager.',
        takeaway: 'Richtiges Einschätzen von Verbleib im Fahrzeug, Bodenisolation gegen Auskühlung sowie Sedimentation und Abkochen von Wasser.',
      },
    ],
    pillarsTitle: 'Kernbereiche des Trainings',
    pillars: [
      {
        title: 'Stromausfall-Kontinuität & Hausversorgung',
        body: 'Schutz vor Wiedereinschaltspitzen, energiearmes Lichtmanagement, Kälteerhalt und Notfallinformationen über UKW-Kurbelradio.',
      },
      {
        title: 'Räumliche Gefahrenbewertung bei Katastrophen',
        body: 'Lesen von Höhenlinien, Vermeiden überfluteter Unterführungen und Erkennen sicherer Korridore bei Rauch und Starkwind.',
      },
      {
        title: 'Notunterkunft, Knoten & Rettungssignale',
        body: 'Dreierregel der Thermoregulation, Palstek, Achterknoten und Webeleinstek sowie internationale Boden-Luft-Signale.',
      },
    ],
    faqTitle: 'Häufige Fragen',
    faqs: [
      {
        q: 'Wo wird mein Fortschritt gespeichert?',
        a: 'Alle Profile, XP, Tages-Serien, Abzeichen und Fehlerprotokolle werden ausschließlich lokal im Browser (localStorage) gespeichert und lassen sich per .json sichern.',
      },
      {
        q: 'Benötigt SurvivalCue ein Benutzerkonto oder Internet-APIs?',
        a: 'Nein. Alle SVG-Szenarien, Lektionen und Tests laufen vollständig lokal im Browser ohne Registrierung oder externe KI-Abfragen.',
      },
      {
        q: 'Wie funktionieren die klickbaren Bereiche im Diagramm?',
        a: 'Jede Phase bietet direkte Hotspots in der Skizze oder Karte, die sichere Wege, Gefahrenradien und den Lichtkegel sofort sichtbar machen.',
      },
      {
        q: 'Ersetzt die Simulation eine offizielle Katastrophenschutz-Schulung?',
        a: 'Nein. SurvivalCue dient der anschaulichen Weiterbildung. Wählen Sie im realen Notfall sofort 112 oder den örtlichen Notruf.',
      },
    ],
  }),
  pt: makeGuideFallback('pt', {
    mainTitle: 'Guia prático do simulador visual de emergências, apagões e sobrevivência',
    introParagraphs: [
      'Durante um apagão prolongado, sismo, incêndio ou pane noturna em estrada, listas estáticas falham sob estresse agudo. O SurvivalCue treina a ordem exata de decisões diretamente sobre plantas vetoriais interativas e mapas topográficos com curvas de nível e vento.',
      'Você pratica na prática quais disjuntores desligar contra picos de retorno, onde posicionar geradores longe de ambientes fechados para evitar monóxido de carbono (CO), onde se abrigar em tremores e qual rota elevada escolher.',
    ],
    howToTitle: 'Como usar o simulador passo a passo',
    howToSteps: [
      {
        step: '01',
        title: 'Escolha a área ou modo de treino',
        body: 'Filtre missões por Apagões, Catástrofes Naturais, Urbano e Estrada ou Sobrevivência, ou acesse Academia e Desafio Visual.',
      },
      {
        step: '02',
        title: 'Clique nos pontos interativos do diagrama SVG',
        body: 'Ative o modo apagão noturno com lanterna, camadas de perigo, rotas de evacuação e bússola diretamente no visor.',
      },
      {
        step: '03',
        title: 'Acompanhe os três indicadores táticos',
        body: 'Cada decisão atualiza Autoproteção, Recursos e Energia e Orientação, exibindo a justificativa técnica imediata.',
      },
      {
        step: '04',
        title: 'Revise erros na Clínica e envie desafios por link',
        body: 'Erros ficam salvos para treino direcionado e os duelos por link permitem comparar pontuação e tempo com outras pessoas.',
      },
    ],
    examplesTitle: 'Exemplos práticos de simulação',
    examples: [
      {
        title: 'Apagão de 72 horas em residência urbana',
        context: 'Queda total de energia e saturação da rede celular após oscilações de tensão.',
        takeaway: 'Isolamento de cargas pesadas no quadro elétrico, conservação de frio no freezer fechado e distância segura (>6 m) para geradores.',
      },
      {
        title: 'Sismo forte com suspeita de vazamento de gás',
        context: 'Tremor intenso seguido de cheiro de gás próximo à cozinha.',
        takeaway: 'Abaixar-Cobrir-Segurar longe de vidros, não acionar interruptores nem elevadores e fechar o registro geral antes de evacuar.',
      },
      {
        title: 'Veículo imobilizado no frio e campo',
        context: 'Pane noturna em tempestade ou necessidade de abrigo térmico e água potável.',
        takeaway: 'Permanecer visível no veículo quando indicado, isolar o corpo do solo e purificar água por decantação e fervura.',
      },
    ],
    pillarsTitle: 'Pilares técnicos abordados',
    pillars: [
      {
        title: 'Continuidade elétrica e autonomia básica',
        body: 'Proteção contra surtos de energia, uso racional de power banks e informações oficiais via rádio FM.',
      },
      {
        title: 'Leitura espacial de desastres naturais',
        body: 'Interpretação de cotas de enchente, direção de fumaça e distância segura de cabos energizados.',
      },
      {
        title: 'Abrigo, nós essenciais e sinalização',
        body: 'Regra dos três, nós de segurança (Lais de Guia, Oito, Volta do Fiel) e sinais terra-ar de resgate.',
      },
    ],
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Onde meu progresso fica salvo?',
        a: 'Todos os perfis, XP, sequências e erros são armazenados localmente no navegador via localStorage, com exportação e importação em arquivo .json.',
      },
      {
        q: 'O site exige conta ou conexão com servidor externo?',
        a: 'Não. Todas as simulações SVG, lições e testes rodam 100% no seu navegador sem cadastro nem chaves de API.',
      },
      {
        q: 'Como funcionam as áreas clicáveis no mapa?',
        a: 'Cada fase possui marcadores interativos diretamente no desenho para testar rotas seguras e perímetros de risco.',
      },
      {
        q: 'Substitui treinamento oficial de Defesa Civil?',
        a: 'Não. É uma ferramenta educativa. Em emergências reais, acione imediatamente os serviços oficiais (112, 190/193 ou 911).',
      },
    ],
  }),
  ru: makeGuideFallback('ru', {
    mainTitle: 'Практическое руководство по визуальному симулятору ЧС, блэкаутов и выживания',
    introParagraphs: [
      'При длительном отключении электричества, землетрясении, лесном пожаре или ночной поломке автомобиля пассивное чтение памяток быстро теряет эффективность из-за стресса. SurvivalCue решает эту проблему: вы отрабатываете порядок действий прямо на интерактивных векторных схемах зданий и топографических картах.',
      'Вместо сухого заучивания вы тренируете реальную последовательность: какие автоматы отключить для защиты от скачков напряжения, где безопасно разместить генератор без риска отравления угарным газом (CO) и какой маршрут эвакуации выбрать с учётом рельефа и ветра.',
    ],
    howToTitle: 'Как пользоваться симулятором шаг за шагом',
    howToSteps: [
      {step: '01', title: 'Выберите раздел или режим', body: 'Фильтруйте миссии по разделам блэкаутов, стихийных бедствий, города и дороги или выживания, либо откройте Академию и Карта-тест.'},
      {step: '02', title: 'Нажимайте на зоны на SVG-схеме', body: 'Взаимодействуйте с точками прямо на чертеже или карте, включайте ночной режим с фонариком, слои угроз, маршруты и компас.'},
      {step: '03', title: 'Следите за тремя индикаторами', body: 'Каждое решение обновляет шкалы самозащиты, ресурсов и ориентации с мгновенным техническим пояснением.'},
      {step: '04', title: 'Разбирайте ошибки и делитесь дуэлью', body: 'Ошибки сохраняются в разделе разбора для повторения, а ссылки-вызовы позволяют соревноваться на одинаковых тестах.'},
    ],
    examplesTitle: 'Примеры практических сценариев',
    examples: [
      {title: '72-часовой блэкаут в квартире', context: 'После скачков напряжения отключается свет и мобильная связь.', takeaway: 'Отключение мощных приборов на щитке, сохранение холода в закрытой морозилке и размещение генератора строго на улице на расстоянии >6 м.'},
      {title: 'Землетрясение и запах газа', context: 'Сильные толчки сменяются подозрением на утечку газа в кухне.', takeaway: 'Укрытие вдали от окон, запрет на включение света и лифта, перекрытие газового крана перед выходом.'},
      {title: 'Зимняя остановка на трассе и полевой лагерь', context: 'Машина застряла в метель или требуется ночёвка на природе.', takeaway: 'Оставаться в заметном автомобиле при плохой видимости, изолировать тело от холодного грунта и кипятить воду после отстаивания.'},
    ],
    pillarsTitle: 'Ключевые направления подготовки',
    pillars: [
      {title: 'Автономность при отключении сети 72ч', body: 'Защита техники от перенапряжения, рациональный расход аккумуляторов и приём оповещений по FM-радио.'},
      {title: 'Пространственная оценка природных угроз', body: 'Чтение горизонталей рельефа, обход подтопленных участков и выбор безопасного вектора при задымлении.'},
      {title: 'Укрытие, базовые узлы и сигналы спасения', body: 'Правило трёх, надёжные узлы под нагрузкой и международные визуальные сигналы бедствия земля–воздух.'},
    ],
    faqTitle: 'Частые вопросы',
    faqs: [
      {q: 'Где хранится мой прогресс?', a: 'Все профили, очки XP, серии и история ошибок сохраняются локально в браузере (localStorage) с возможностью экспорта и импорта файла .json.'},
      {q: 'Нужна ли регистрация или платный API?', a: 'Нет. Все схемы SVG, миссии и тесты работают полностью автономно в вашем браузере.'},
      {q: 'Как работают интерактивные зоны на карте?', a: 'На каждом этапе можно нажимать прямо на точки схемы — отображаются безопасные маршруты и зоны риска.'},
      {q: 'Заменяет ли симулятор официальные службы?', a: 'Нет, это учебный тренажёр. При реальной угрозе немедленно звоните 112 или в местные экстренные службы.'},
    ],
  }),
  hi: makeGuideFallback('hi', {
    mainTitle: 'दृश्य आपातकाल, ब्लैकआउट और उत्तरजीविता सिम्युलेटर की व्यावहारिक मार्गदर्शिका',
    introParagraphs: [
      'लंबे समय तक बिजली गुल होने, भूकंप, जंगल की आग या रात में सड़क पर वाहन खराब होने की स्थिति में केवल पढ़ा हुआ ज्ञान तनाव में जल्दी भूल जाता है। SurvivalCue इंटरैक्टिव SVG आरेखों और स्थलाकृतिक मानचित्रों पर सीधे निर्णय-क्रम का अभ्यास कराता है।',
      'आप व्यावहारिक रूप से सीखते हैं कि वोल्टेज सर्ज से बचने के लिए कौन से ब्रेकर बंद करें, कार्बन मोनोऑक्साइड से बचने के लिए जनरेटर कहाँ रखें और भू-आकृति व हवा के अनुसार सुरक्षित निकासी मार्ग कैसे चुनें।',
    ],
    howToTitle: 'सिम्युलेटर का चरण-दर-चरण उपयोग कैसे करें',
    howToSteps: [
      {step: '01', title: 'क्षेत्र या अभ्यास मोड चुनें', body: 'ब्लैकआउट, प्राकृतिक आपदा, शहरी/सड़क या जंगल उत्तरजीविता में से मिशन चुनें, या अकादमी और दृश्य अभ्यास खोलें।'},
      {step: '02', title: 'SVG मानचित्र के हॉटस्पॉट पर क्लिक करें', body: 'आरेख पर सीधे क्लिक करें और ब्लैकआउट नाइट मोड, खतरा परत, मार्ग व कम्पास का उपयोग करें।'},
      {step: '03', title: 'तीन सुरक्षा संकेतकों को देखें', body: 'हर निर्णय आत्मरक्षा, संसाधन और दिशा मीटर को अपडेट करता है और तुरंत तकनीकी कारण बताता है।'},
      {step: '04', title: 'त्रुटियों को सुधारें और चुनौती साझा करें', body: 'गलत विकल्प त्रुटि सुधार केंद्र में सहेजे जाते हैं और आप लिंक द्वारा दोस्तों को समान परीक्षण के लिए चुनौती दे सकते हैं।'},
    ],
    examplesTitle: 'व्यावहारिक प्रशिक्षण उदाहरण',
    examples: [
      {title: '72-घंटे का शहरी ब्लैकआउट', context: 'वोल्टेज झटकों के बाद पूरे इलाके की बिजली और मोबाइल नेटवर्क बंद हो जाता है।', takeaway: 'मुख्य पैनल पर भारी उपकरण अलग करना, फ्रिज को बंद रखकर ठंडक बचाना और जनरेटर को बाहर 6 मीटर दूर रखना।'},
      {title: 'तेज भूकंप के बाद गैस की गंध', context: 'तेज झटकों के बाद रसोई क्षेत्र में गैस रिसाव की आशंका होती है।', takeaway: 'कांच से दूर सुरक्षित आश्रय लेना, बिजली के स्विच या लिफ्ट का उपयोग न करना और निकासी से पहले मुख्य वाल्व बंद करना।'},
      {title: 'सर्दियों में फंसा वाहन और फील्ड कौशल', context: 'बर्फबारी में वाहन रुक जाए या बाहर रात बितानी पड़े।', takeaway: 'कम दृश्यता में वाहन के भीतर दृश्यमान रहना, ठंडी जमीन से शरीर का इंसुलेशन और पानी को निथारकर उबालना।'},
    ],
    pillarsTitle: 'मुख्य तैयारी स्तंभ',
    pillars: [
      {title: 'बिजली निरंतरता और जल सुरक्षा', body: 'सर्ज सुरक्षा, पावर बैंक प्रबंधन और नेटवर्क बंद होने पर एफएम रेडियो अलर्ट सुनना।'},
      {title: 'प्राकृतिक आपदाओं की स्थानिक समझ', body: 'ऊंचाई रेखाएं पढ़ना, बाढ़ वाले रास्तों से बचना और धुएं की दिशा से सुरक्षित मार्ग चुनना।'},
      {title: 'आश्रय, गांठें और बचाव संकेत', body: 'तीन का नियम, भार सहने वाली गांठें और जमीन से हवा में आपातकालीन संकेत।'},
    ],
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      {q: 'मेरी प्रगति कहां सहेजी जाती है?', a: 'सभी प्रोफाइल, XP, स्ट्रीक और त्रुटि लॉग आपके ब्राउज़र के localStorage में सुरक्षित रहते हैं और .json के रूप में निर्यात किए जा सकते हैं।'},
      {q: 'क्या इसके लिए खाते या भुगतान किए गए API की आवश्यकता है?', a: 'नहीं। सभी SVG परिदृश्य और पाठ बिना लॉगिन और बिना बाहरी API के आपके डिवाइस पर चलते हैं।'},
      {q: 'इंटरैक्टिव मानचित्र बिंदु कैसे काम करते हैं?', a: 'प्रत्येक चरण में आरेख पर क्लिक करने योग्य क्षेत्र होते हैं जो सुरक्षित मार्ग और खतरे के दायरे दिखाते हैं।'},
      {q: 'क्या यह आधिकारिक आपातकालीन प्रशिक्षण का स्थान लेता है?', a: 'नहीं, यह केवल एक शैक्षिक अभ्यास उपकरण है। वास्तविक आपातकाल में तुरंत 112 या स्थानीय आपातकालीन नंबर पर कॉल करें।'},
    ],
  }),
  ar: makeGuideFallback('ar', {
    mainTitle: 'الدليل العملي لمحاكي الطوارئ وانقطاع الكهرباء والبقاء التفاعلي',
    introParagraphs: [
      'أثناء انقطاع الكهرباء الطويل أو الزلازل أو حرائق الغابات أو الأعطال الليلية على الطرق، تتراجع الذاكرة النظرية بسرعة تحت الضغط. يعالج SurvivalCue هذه الفجوة عبر تدريب اتخاذ القرار مباشرة على مقاطع معمارية تفاعلية وخرائط طبوغرافية متجهة.',
      'بدلاً من حفظ قوائم جامدة، تتدرب عملياً على الترتيب الصحيح: أي القواطع الكهربائية يجب فصلها لمنع تلف الأجهزة عند عودة التيار، وأين يُوضع المولد بعيداً عن النوافذ لمنع التسمم بأول أكسيد الكربون، وكيف تختار مسار الإخلاء الآمن حسب التضاريس والرياح.',
    ],
    howToTitle: 'كيفية استخدام المحاكي خطوة بخطوة',
    howToSteps: [
      {step: '01', title: 'اختر القطاع أو وضع التدريب', body: 'صفِّ المهام حسب انقطاع الكهرباء أو الكوارث الطبيعية أو الطوارئ الحضرية أو البقاء في البرية، أو انتقل إلى الأكاديمية والتدريب البصري.'},
      {step: '02', title: 'تفاعل مع النقاط القابلة للنقر في SVG', body: 'انقر مباشرة على النقاط داخل المخطط أو الخريطة، وفعّل وضع الانقطاع الليلي بالمصباح وطبقات المخاطر والبوصلة.'},
      {step: '03', title: 'راقب المؤشرات الثلاثة في كل قرار', body: 'يحدّث كل خيار مقاييس الحماية الذاتية والموارد والتوجيه فوراً مع شرح تقني واضح.'},
      {step: '04', title: 'صحّح الأخطاء وشارك التحدي عبر رابط', body: 'تُحفظ القرارات غير المثالية في قسم تحليل الأخطاء، ويمكنك إنشاء روابط تحدٍّ متجددة لمنافسة الآخرين.'},
    ],
    examplesTitle: 'أمثلة عملية للتدريب',
    examples: [
      {title: 'انقطاع كهرباء لمدة 72 ساعة في المنزل', context: 'ينقطع التيار الكهربائي وشبكة الهاتف المحمول بعد تذبذب الجهد.', takeaway: 'فصل الأحمال الثقيلة من اللوحة الكهربائية، إبقاء الثلاجة والمجمد مغلقين، وتشغيل المولد في الهواء الطلق على بُعد أكثر من 6 أمتار.'},
      {title: 'زلزال قوي يعقبه اشتباه بتسرب غاز', context: 'هزة عنيفة تليها رائحة غاز قرب المطبخ.', takeaway: 'الانبطاح والاحتماء بعيداً عن الزجاج، الامتناع عن استخدام مفاتيح الكهرباء أو المصعد، وإغلاق صمام الغاز الرئيسي قبل الإخلاء.'},
      {title: 'تعطل مركبة في البرد ومهارات الميدان', context: 'توقف سيارة في عاصفة ثلجية أو الحاجة لمأوى ومياه آمنة.', takeaway: 'البقاء داخل المركبة المرئية عند انعدام الرؤية، عزل الجسم عن الأرض الباردة، وتصفية المياه وغليها جيداً.'},
    ],
    pillarsTitle: 'الركائز التقنية للبرنامج',
    pillars: [
      {title: 'استمرارية الطاقة والمياه 72 ساعة', body: 'الوقاية من اندفاع التيار، إدارة البطاريات الاحتياطية، ومتابعة تنبيهات الطوارئ عبر راديو FM.'},
      {title: 'القراءة المكانية للكوارث الطبيعية', body: 'فهم خطوط الكنتور، تجنب مجاري السيول بالمركبات، وتحديد مسارات الهروب بعيداً عن الدخان.'},
      {title: 'المأوى والعقد الحرجة وإشارات الإنقاذ', body: 'قاعدة الثلاثيات الحرارية، العقد الأساسية تحت الحمل، وإشارات الاستغاثة الأرضية الجوية.'},
    ],
    faqTitle: 'الأسئلة الشائعة',
    faqs: [
      {q: 'أين يتم حفظ تقدمي وملفاتي الشخصية؟', a: 'يتم حفظ جميع الملفات الشخصية ونقاط XP وسجل الأخطاء محلياً في متصفحك عبر localStorage مع إمكانية التصدير والاستيراد بصيغة .json.'},
      {q: 'هل يتطلب المحاكي حساباً أو مفتاح API خارجياً؟', a: 'لا. تعمل جميع المخططات التفاعلية والاختبارات محلياً بالكامل دون تسجيل أو اشتراك.'},
      {q: 'كيف تعمل النقاط التفاعلية على الخريطة؟', a: 'تضم كل مرحلة مناطق قابلة للنقر مباشرة لعرض المسارات الآمنة ونطاقات الخطر وضوء المصباح.'},
      {q: 'هل يغني عن تعليمات الدفاع المدني الرسمية؟', a: 'لا، هو أداة تعليمية مساعدة. في أي طارئ حقيقي اتصل فوراً برقم الطوارئ المحلي واتبع أوامر الجهات المختصة.'},
    ],
  }),
  zh: makeGuideFallback('zh', {
    mainTitle: '可视化应急、停电与生存模拟器实用指南',
    introParagraphs: [
      '在长时间大停电、突发地震、山火或夜间道路抛锚等高压场景下，单纯靠纸面记忆往往难以快速做出正确反应。SurvivalCue 通过交互式 SVG 房屋剖面图与地形图，直接训练空间判断与行动顺序。',
      '您将亲手演练关键步骤：恢复供电前应断开哪些断路器以防浪涌损坏、便携式发电机需放置在室外何处以防止一氧化碳中毒、地震时如何避险以及如何结合等高线与风向规划撤离路线。',
    ],
    howToTitle: '如何分步使用本模拟器',
    howToSteps: [
      {step: '01', title: '选择领域或训练模式', body: '按停电与能源、自然灾害、城市与道路或野外生存筛选任务，也可进入图解学院与视觉识图模块。'},
      {step: '02', title: '直接点击 SVG 交互热点与图层', body: '在剖面图或地形图上直接点击目标区域，并可开启停电夜视手电筒模式、危险图层与指南针。'},
      {step: '03', title: '实时评估三项战术指标', body: '每次选择都会动态更新自我防护、资源与电力以及定向控制数值，并即时给出专业原理说明。'},
      {step: '04', title: '在错题诊所复盘并发起链接挑战', body: '非最优选择会自动记入错题诊所便于针对复习，还可生成带随机种子的限时挑战链接与朋友对战。'},
    ],
    examplesTitle: '实战演练示例',
    examples: [
      {title: '城市住宅 72 小时大停电', context: '电网经历两次电压波动后彻底中断，移动通信随之拥塞。', takeaway: '在配电箱关闭大功率电器仅保留照明指示回路，紧闭冰箱门维持低温，并确保发电机在室外 6 米以外运行。'},
      {title: '强震后室内出现燃气异味', context: '剧烈晃动导致物品坠落，随后厨房附近闻到燃气味。', takeaway: '立即远离玻璃蹲下护头抓牢，严禁触碰电源开关或乘坐电梯，先关闭燃气总阀再有序撤离。'},
      {title: '冬季道路受阻与野外自救', context: '车辆在暴雪路段抛锚，或户外突遇降温需要临时庇护所与净水。', takeaway: '掌握何时应留在显眼车内而非盲目徒步、如何隔绝地面传导失温，以及沉淀加煮沸的净水流程。'},
    ],
    pillarsTitle: '核心备灾技术支柱',
    pillars: [
      {title: '家庭供电连续性与饮水保障', body: '复电浪涌隔离、移动电源合理分配、冰箱冷链保持与断网时的调频广播接收。'},
      {title: '自然灾害与城市空间研判', body: '地形等高线判读、避开积水涵洞、火场风向撤离路线及触电跨步电压防护。'},
      {title: '临时庇护、关键绳结与求救信号', body: '生存三原则、称人结与八字结等受力绳结，以及国际标准地对空求救几何图形。'},
    ],
    faqTitle: '常见问题解答',
    faqs: [
      {q: '我的训练进度保存在哪里？', a: '所有本地档案、XP 经验、连续天数、徽章与错题记录均保存在浏览器的 localStorage 中，支持随时导出或导入 .json 备份。'},
      {q: '使用 SurvivalCue 需要注册账号或 API 密钥吗？', a: '不需要。所有 SVG 图解、分支剧情与测验均在浏览器本地确定性运行，不依赖任何外部收费接口。'},
      {q: '图形界面上的交互热点如何操作？', a: '每个阶段都可在房屋剖面图或地形图上直接点击目标点，系统会同步高亮安全路径、危险半径与手电光束。'},
      {q: '本模拟器能否替代官方应急救援培训？', a: '不能。本工具仅用于公益备灾科普与决策练习；遇到真实险情请立即拨打当地急救电话并服从官方指挥。'},
    ],
  }),
  ja: makeGuideFallback('ja', {
    mainTitle: 'ビジュアル防災・停電・サバイバルシミュレーター実践ガイド',
    introParagraphs: [
      '長期停電、直下型地震、山林火災、夜間の車両トラブルなどの緊急時は、強いストレスにより座学のチェックリストを思い出しにくくなります。SurvivalCue は対話型の SVG 住宅断面図や等高線マップ上で直接判断順序を訓練します。',
      '復電サージを防ぐブレーカー遮断の順番、一酸化炭素中毒を避ける発電機の屋外配置距離、地震時の安全確保、風向と地形を踏まえた避難ルートの見極めを実践的に身につけられます。',
    ],
    howToTitle: 'シミュレーターの使い方（ステップ別）',
    howToSteps: [
      {step: '01', title: '分野やトレーニングモードを選択', body: '停電・自然災害・都市交通・野外サバイバルからミッションを選ぶか、図解アカデミーや視覚ドリルへ切り替えます。'},
      {step: '02', title: 'SVG 図解上のホットスポットをクリック', body: '断面図や地図上のポイントを直接選択し、停電ナイトモードのライトや危険レイヤー・方位磁針を活用します。'},
      {step: '03', title: '3つの指標と技術解説を確認', body: '各判断により自己防衛・資源電力・状況判断ゲージが連動し、専門的な根拠が即座に表示されます。'},
      {step: '04', title: '弱点対策と対戦リンクで反復', body: '誤答は弱点対策に記録されて復習でき、シード付きURLで知人と同じ制限時間テストに挑戦できます。'},
    ],
    examplesTitle: '実践シミュレーション例',
    examples: [
      {title: '都市部での72時間大規模停電', context: '電圧変動の後に完全停電し、携帯電話もつながりにくくなる状況。', takeaway: '主幹以外の高負荷ブレーカーを落として照明1系統のみ残し、冷凍庫を開けず保冷し、発電機は屋外6m以上離して運用します。'},
      {title: '強い地震の後にガス臭がする状況', context: '揺れが収まった直後にキッチン付近でガス漏れの兆候を感知。', takeaway: '窓から離れて姿勢を低く保ち、通電火災を防ぐためスイッチやエレベーターを使わず元栓を閉めて避難します。'},
      {title: '冬の道路立ち往生と野外サバイバル', context: '吹雪での車両停止や急な悪天候でビバークと飲料水確保が必要になった場面。', takeaway: '視界不良時に車外へ出ない判断、地面からの熱伝導を防ぐ断熱、沈殿と煮沸による安全な浄水を学びます。'},
    ],
    pillarsTitle: '主な防災トレーニング分野',
    pillars: [
      {title: '家庭の電力維持と生活用水確保', body: '復電時サージ対策、モバイルバッテリー配分、保冷維持と FM ラジオでの公式情報収集。'},
      {title: '自然災害・都市リスクの空間判断', body: '等高線と浸水リスクの読解、煙の風向回避、垂れ下がった電線からの退避行動。'},
      {title: 'シェルター・重要ロープワーク・救助信号', body: '生存の3法則、もやい結び・8の字結び・巻き結び、国際対空救難信号の配置。'},
    ],
    faqTitle: 'よくある質問',
    faqs: [
      {q: '学習データやプロファイルはどこに保存されますか？', a: 'プロファイル、XP、連続日数、バッジ、誤答履歴はすべてブラウザ内の localStorage に保存され、.json 形式で書き出し・復元が可能です。'},
      {q: 'アカウント登録や外部 AI API キーは必要ですか？', a: '不要です。すべての SVG 図解とシナリオは外部サーバーや課金 API を使わず端末上で完結します。'},
      {q: '図解上のクリック可能なポイントはどのように動作しますか？', a: '各フェーズの断面図や地図上を直接クリックすると、安全ルートや危険範囲、ライト照射位置が即座に更新されます。'},
      {q: '公的な防災訓練の代わりになりますか？', a: 'いいえ。本アプリは防災意識を高める教育ツールです。実際の災害時は直ちに 119・110・112 等へ通報し、自治体の指示に従ってください。'},
    ],
  }),
};
