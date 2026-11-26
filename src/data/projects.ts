export type ProjectCategory =
  | 'Todos'
  | 'Canceles de Baño'
  | 'Aluminio'
  | 'Herrería';

export interface ServicePillar {
  id: string;
  code: string;
  title: string;
  quoteOption: string;
  shortDesc: string;
  applications: string[];
  specHighlight: string;
  iconName: 'shower' | 'window' | 'gate' | 'layers';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  location: string;
  materials: string;
  finish: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface Differentiator {
  title: string;
  description: string;
  metric: string;
}

export const servicePillars: ServicePillar[] = [
  {
    id: 'canceles-bano',
    code: 'ESP-01',
    title: 'Canceles de Baño',
    quoteOption: 'Canceles de Baño (Cristal Templado)',
    shortDesc:
      'Sistemas limpios y herméticos en cristal templado de seguridad que elevan la estética y amplitud de cualquier cuarto de baño.',
    applications: [
      'Cristal templado de 6 mm, 8 mm y 10 mm (claro, esmerilado o filtrasol)',
      'Herrajes de acero inoxidable en negro mate, satinado o cromo',
      'Sistemas corredizos tipo Bacalar/Tulum, abatibles y hojas fijas minimalistas',
      'Sellado perimetral limpio contra filtraciones y humedad',
    ],
    specHighlight: 'Cristal certificado + Herraje Inox 304',
    iconName: 'shower',
  },
  {
    id: 'aluminio-arquitectonico',
    code: 'ESP-02',
    title: 'Aluminio Arquitectónico',
    quoteOption: 'Aluminio Arquitectónico (Ventanas / Puertas)',
    shortDesc:
      'Cancelería de precisión diseñada para iluminación natural, confort acústico y resistencia ante el clima húmedo de la región.',
    applications: [
      'Ventanas corredizas, proyectables y oscilobatientes a medida',
      'Puertas corredizas de gran formato para terrazas y jardines',
      'Perfilería en líneas nacionales de alto desempeño y líneas españolas (Eurovent)',
      'Fijos panorámicos, domos y divisiones interiores para oficinas',
    ],
    specHighlight: 'Líneas Nacionales 2"/3" y Serie Española',
    iconName: 'window',
  },
  {
    id: 'herreria-moderna',
    code: 'ESP-03',
    title: 'Herrería Moderna',
    quoteOption: 'Herrería Moderna (Portones / Barandales / Pérgolas)',
    shortDesc:
      'Estructuras metálicas de líneas rectas, soldadura pulida y recubrimientos anticorrosivos de larga duración para interior y exterior.',
    applications: [
      'Portones residenciales abatibles, corredizos y preparados para automatización',
      'Puertas principales de seguridad con diseño arquitectónico moderno',
      'Barandales, escaleras metálicas y pasamanos minimalistas',
      'Pérgolas estructurales con cubierta de cristal o policarbonato celular',
    ],
    specHighlight: 'Soldadura limpia + Primario anticorrosivo',
    iconName: 'gate',
  },
  {
    id: 'proyectos-medida',
    code: 'ESP-04',
    title: 'Proyectos a Medida',
    quoteOption: 'Proyecto Integral / Obra Nueva (Varios elementos)',
    shortDesc:
      'Soluciones integrales que combinan acero, aluminio y vidrio bajo planos arquitectónicos para residencias, comercios y obra nueva.',
    applications: [
      'Fachadas comerciales, escaparates y accesos corporativos',
      'Cancelería tipo industrial / loft en acero negro y cristal',
      'Paquetes completos de ventanería y herrería para constructores y arquitectos',
      'Acompañamiento técnico en obra y despiece optimizado',
    ],
    specHighlight: 'Atención a Residencias, Arquitectos y Obra',
    iconName: 'layers',
  },
];

export const projectCategories: ProjectCategory[] = [
  'Todos',
  'Canceles de Baño',
  'Aluminio',
  'Herrería',
];

export const portfolioProjects: ProjectItem[] = [
  {
    id: 'cancel-negro-mate-briones',
    title: 'Cancel Corredizo Minimalista Negro Mate',
    category: 'Canceles de Baño',
    location: 'Bosque Briones, Coatepec',
    materials: 'Cristal templado claro 10 mm + Herrajes acero inox negro mate',
    finish: 'Negro Mate Arquitectónico',
    description:
      'Cancel de piso a techo a escuadra con riel superior tubular expuesto y rodamientos silenciosos en acero inoxidable acabado negro mate, diseñado para baño principal residencial.',
    image:
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'ventanal-terraza-animas',
    title: 'Ventanal Corredizo Serie Española en Terraza',
    category: 'Aluminio',
    location: 'Las Ánimas, Xalapa',
    materials: 'Aluminio anodizado negro línea española + Cristal 6 mm',
    finish: 'Anodizado Negro Intenso',
    description:
      'Sistema corredizo de 4 hojas con cierre multipunto, felpas de alta densidad contra lluvia y viento, integrando estancia interior con jardín residencial.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'porton-arquitectonico-coatepec',
    title: 'Portón Residencial de Louvers Horizontales',
    category: 'Herrería',
    location: 'Fracc. La Orduña, Coatepec',
    materials: 'PTR estructural + Duela metálica calibre 18 + Pintura poliuretano',
    finish: 'Antracita Texturizado Mate',
    description:
      'Portón vehicular y puerta peatonal integrada con diseño limpio de lamas horizontales, bisagras reforzadas de balero y preparación lista para pistones eléctricos.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'mampara-fija-abatible-montemagno',
    title: 'Cancel Abatible con Fijo a Muro',
    category: 'Canceles de Baño',
    location: 'Monte Magno, Xalapa',
    materials: 'Cristal templado 8 mm + Bisagras muro-vidrio inox satinado',
    finish: 'Acero Inoxidable Satinado',
    description:
      'Solución limpia sin marcos superiores para ducha de nicho, con bisagras de cierre automático a 90°, jaladera tubular y sellos traslúcidos de policarbonato.',
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pergola-acero-cristal-zoncuantla',
    title: 'Pérgola Estructural en Acero y Cristal Templado',
    category: 'Herrería',
    location: 'Zoncuantla, Coatepec',
    materials: 'Viga IPR / PTR estructural + Cristal templado filtrasol 8 mm',
    finish: 'Negro Estructural Anticorrosivo',
    description:
      'Cubierta exterior para terraza social diseñada para soportar lluvia intensa y humedad boscosa, permitiendo paso de luz controlada con estética contemporánea.',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fachada-doble-altura-xalapa',
    title: 'Cancelería Fija y Proyectable en Doble Altura',
    category: 'Aluminio',
    location: 'Residencial Cumbres, Xalapa',
    materials: 'Aluminio arquitectónico 3 pulgadas negro + Cristal tintex / claro',
    finish: 'Lacado Negro Mate',
    description:
      'Modulación simétrica de paños fijos y ventilas proyectables superiores en fachada principal y cubo de escalera, ejecutada con nivelación láser en obra.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
];

export const workProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Contacto y toma de medidas en sitio',
    description:
      'Escuchamos tu requerimiento por WhatsApp y agendamos visita en Coatepec, Xalapa o alrededores para verificar vanos, niveles y condiciones técnicas reales.',
    deliverable: 'Levantamiento milimétrico en obra',
  },
  {
    step: '02',
    title: 'Cotización clara y definición de acabados',
    description:
      'Entregamos una propuesta desglosada sin costos ocultos, especificando espesor de cristal, línea de aluminio o calibre de acero, colores y herrajes.',
    deliverable: 'Presupuesto formal y fecha compromiso',
  },
  {
    step: '03',
    title: 'Fabricación precisa en taller',
    description:
      'Cortamos, ensamblamos y soldamos con escuadras de precisión, pulido de uniones y recubrimientos anticorrosivos pensados para el clima húmedo de la zona.',
    deliverable: 'Control de calidad previo a salida',
  },
  {
    step: '04',
    title: 'Instalación limpia y entrega garantizada',
    description:
      'Nuestro equipo instala cuidando muros, pisos y recubrimientos terminados. Sellamos con silicón neutro antimoho, ajustamos herrajes y entregamos limpio.',
    deliverable: 'Garantía directa por escrito',
  },
];

export const differentiators: Differentiator[] = [
  {
    title: 'Precisión en fabricación',
    description:
      'Cortes a 45° exactos, uniones soldadas y pulidas al ras, y ajustes a plomo y nivel para que puertas, ventanas y canceles operen con suavidad por años.',
    metric: 'Tolerancia milimétrica',
  },
  {
    title: 'Materiales y herrajes de primera',
    description:
      'Trabajamos con cristal templado certificado, acero inoxidable 304, aluminio de espesor real y primarios anticorrosivos ideales para Coatepec y Xalapa.',
    metric: 'Calibre y norma real',
  },
  {
    title: 'Tiempos de entrega claros',
    description:
      'Establecemos fechas reales desde la contratación según el proceso de templado o taller, manteniéndote informado del avance sin excusas ni retrasos sorpresa.',
    metric: 'Calendario pactado',
  },
  {
    title: 'Atención directa sin intermediarios',
    description:
      'Tratas directamente con los responsables del taller: desde el levantamiento de medidas hasta el último ajuste en tu residencia u obra arquitectónica.',
    metric: 'Trato directo de taller',
  },
];

