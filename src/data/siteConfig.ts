export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: 'metalka',
  tagline: 'Aluminio Arquitectónico & Herrería Moderna',
  description:
    'Taller especializado en fabricación e instalación de canceles de baño en cristal templado, ventanería de aluminio arquitectónico y herrería moderna a medida en Coatepec, Xalapa y alrededores.',
  siteUrl: 'https://metalkaxalapa.com',

  // Datos de contacto directo
  phoneDisplay: '+52 229 684 4950',
  whatsappRaw: '522296844950', // Formato internacional para https://wa.me/522296844950
  email: 'metalkaxalapa@ventas.lat',

  // Ubicación y cobertura
  city: 'Coatepec, Veracruz',
  regionBadge: 'Coatepec • Xalapa • Veracruz',
  coverageAreas: [
    'Coatepec Centro y Fraccionamientos',
    'Bosque Briones y Zoncuantla',
    'Xalapa (Ánimas, Monte Magno, Las Trancas, Centro)',
    'Xico, Emiliano Zapata y Banderilla',
  ],

  // Horarios de atención
  schedule: [
    { days: 'Lunes a Viernes', hours: '8:30 AM – 6:30 PM' },
    { days: 'Sábados', hours: '9:00 AM – 2:30 PM' },
    { days: 'Domingos', hours: 'Cerrado (Recepción de mensajes vía WhatsApp)' },
  ],

  // Redes sociales (deja vacío '' si aún no deseas mostrar alguna red)
  socials: {
    instagram: 'https://www.instagram.com/metalka_xalapa/',
    instagramHandle: '@metalka_xalapa',
    facebook: '',
  },

  // Navegación principal
  navItems: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Contacto', href: '#contacto' },
  ] as NavItem[],

  // Opciones rápidas para el selector del cotizador
  serviceOptions: [
    'Canceles de Baño (Cristal Templado)',
    'Aluminio Arquitectónico (Ventanas / Puertas)',
    'Herrería Moderna (Portones / Barandales / Pérgolas)',
    'Proyecto Integral / Obra Nueva (Varios elementos)',
  ],
};

