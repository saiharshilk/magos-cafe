/**
 * All UI strings, English + Mexican Spanish.
 * Business facts (address, phone, rating numbers…) live in business.ts — not here.
 */
export type Lang = 'en' | 'es'

const en = {
  meta: {
    title: "Mago's Cafe | Homemade Mexican Breakfast & Lunch in Dallas, TX",
    description:
      'Homemade Mexican breakfast and lunch at 511 Gilpin Ave, Dallas — menudo, chiles rellenos, huevos rancheros, barbacoa and more. Dine-in, takeout & delivery. Rated 4.7 on Google.',
  },
  skip: 'Skip to content',
  nav: {
    menu: 'Menu',
    about: 'About',
    visit: 'Visit',
    reviews: 'Reviews',
    langLabel: 'Language',
    switchTo: 'Ver en español',
    home: "Mago's Cafe — home",
  },
  actions: {
    call: 'Call',
    callNumber: (n: string) => `Call ${n}`,
    directions: 'Directions',
    getDirections: 'Get directions',
    order: 'Order',
  },
  hero: {
    tagline: 'Homemade Mexican food',
    subServices: { dineIn: 'Dine-in', takeout: 'Takeout', delivery: 'Delivery' },
    breakfastLunch: 'Breakfast & lunch',
    canvasLabel:
      "Illustrated 3D kitchen scene: a clay cazuela of bubbling red stew, a comal with a tortilla, a covered tortilla basket, a clay mug of café de olla, and papel picado banners overhead in morning light.",
    enableTilt: 'Enable tilt',
  },
  rating: {
    badge: (v: number, c: number, asOf: string) => `${v} ★ · ${c} Google reviews · as of ${asOf}`,
    short: (v: number, c: number) => `${v} ★ (${c})`,
    aria: (v: number, c: number, asOf: string) => `Rated ${v} out of 5 from ${c} Google reviews, as of ${asOf}. Opens Google Maps.`,
  },
  favorites: {
    title: 'House favorites',
    kicker: 'What neighbors order most, according to Google',
    mostMentioned: 'Most mentioned in reviews',
    photoSoon: 'Photo coming soon',
    prev: 'Previous dish',
    next: 'Next dish',
    canvasLabel: (dish: string) => `3D illustration of ${dish} on a hand-painted talavera plate, slowly turning.`,
    noPrices: 'No prices online yet — ask at the counter.',
    of: (i: number, n: number) => `${i} of ${n}`,
  },
  menu: {
    title: 'Menu',
    lead: 'The full menu lives at the counter — and on the phone.',
    body: 'We haven’t put the menu online yet. Call and we’ll tell you what’s cooking today.',
    cta: (n: string) => `Call ${n}`,
    note: '¡Recién hecho!',
  },
  about: {
    title: 'About',
    p1: "Mago's Cafe is a no-frills neighborhood kitchen in Dallas serving Mexican home cooking for breakfast and lunch — breakfast tacos, huevos rancheros, chilaquiles, guisos, enchiladas, chiles rellenos and menudo.",
    p2: 'Nothing fancy: just homemade food, fair prices and kind service. It’s the kind of place people say tastes like home.',
    sign: 'Como en casa',
    signSub: 'Just like home',
    photoSoon: 'Photo coming soon',
  },
  reviews: {
    title: 'Reviews',
    lead: 'A few words from people who’ve eaten here.',
    translated: 'translated',
    readAll: (c: number) => `Read all ${c} reviews on Google`,
    topics: 'Topics in Google reviews:',
  },
  visit: {
    title: 'Visit us',
    address: 'Address',
    copy: 'Copy address',
    copied: 'Copied!',
    plusCode: 'Plus Code',
    hours: 'Hours',
    hoursFallback: 'Breakfast & lunch · Call for today’s hours',
    phone: 'Phone',
    services: 'Ways to eat',
    open: 'Open now',
    closed: 'Closed now',
    closesAt: (t: string) => `Closes at ${t}`,
    opensAt: (t: string) => `Opens ${t}`,
    mapTitle: "Map showing Mago's Cafe at 511 Gilpin Ave, Dallas",
    signLabel: "3D hand-painted storefront sign reading Mago's Cafe, swinging gently from an iron bracket.",
    day: 'Day',
    time: 'Hours',
    closedDay: 'Closed',
  },
  days: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
  footer: {
    source: 'Info from our Google listing',
    concept: "Concept site — not yet affiliated with or approved by Mago's Cafe",
    madeWith: 'Made with love for Mexican home cooking.',
  },
  hover: {
    cazuela: 'Clay pot',
    comal: 'Griddle',
    tortillero: 'Tortilla basket',
    jarrito: 'Clay mug · café de olla',
  },
}

type Strings = typeof en

const es: Strings = {
  meta: {
    title: "Mago's Cafe | Desayunos y comidas mexicanas caseras en Dallas, TX",
    description:
      'Desayunos y comidas mexicanas caseras en 511 Gilpin Ave, Dallas: menudo, chiles rellenos, huevos rancheros, barbacoa y más. Para comer aquí, para llevar y a domicilio. 4.7 estrellas en Google.',
  },
  skip: 'Ir al contenido',
  nav: {
    menu: 'Menú',
    about: 'Nosotros',
    visit: 'Visítanos',
    reviews: 'Reseñas',
    langLabel: 'Idioma',
    switchTo: 'View in English',
    home: "Mago's Cafe — inicio",
  },
  actions: {
    call: 'Llamar',
    callNumber: (n: string) => `Llamar al ${n}`,
    directions: 'Cómo llegar',
    getDirections: 'Cómo llegar',
    order: 'Pedir',
  },
  hero: {
    tagline: 'Comida casera mexicana',
    subServices: { dineIn: 'Para comer aquí', takeout: 'Para llevar', delivery: 'A domicilio' },
    breakfastLunch: 'Desayunos y comidas',
    canvasLabel:
      'Escena 3D ilustrada de una cocina: una cazuela de barro con guisado rojo burbujeante, un comal con una tortilla, un tortillero tapado, un jarrito de café de olla y papel picado colgando, con luz de la mañana.',
    enableTilt: 'Activar movimiento',
  },
  rating: {
    badge: (v: number, c: number, asOf: string) => `${v} ★ · ${c} reseñas en Google · a ${asOf}`,
    short: (v: number, c: number) => `${v} ★ (${c})`,
    aria: (v: number, c: number, asOf: string) => `Calificación de ${v} de 5 en ${c} reseñas de Google, a ${asOf}. Abre Google Maps.`,
  },
  favorites: {
    title: 'Platillos favoritos',
    kicker: 'Lo que más pide la gente, según Google',
    mostMentioned: 'Lo más mencionado en reseñas',
    photoSoon: 'Foto próximamente',
    prev: 'Platillo anterior',
    next: 'Siguiente platillo',
    canvasLabel: (dish: string) => `Ilustración 3D de ${dish} en un plato de talavera pintado a mano, girando despacio.`,
    noPrices: 'Todavía no hay precios en línea; pregunte en el mostrador.',
    of: (i: number, n: number) => `${i} de ${n}`,
  },
  menu: {
    title: 'Menú',
    lead: 'El menú completo está en el mostrador… y en el teléfono.',
    body: 'Todavía no subimos el menú. Llámenos y le decimos qué hay hoy.',
    cta: (n: string) => `Llamar al ${n}`,
    note: '¡Recién hecho!',
  },
  about: {
    title: 'Nosotros',
    p1: "Mago's Cafe es una cocina de barrio, sencilla y sin lujos, en Dallas, que sirve comida casera mexicana para el desayuno y la comida: tacos de desayuno, huevos rancheros, chilaquiles, guisos, enchiladas, chiles rellenos y menudo.",
    p2: 'Nada elegante: comida hecha en casa, precios justos y un trato amable. Es de esos lugares donde la gente dice que sabe a casa.',
    sign: 'Como en casa',
    signSub: 'Just like home',
    photoSoon: 'Foto próximamente',
  },
  reviews: {
    title: 'Reseñas',
    lead: 'Unas palabras de quienes ya vinieron a comer.',
    translated: 'traducción al inglés',
    readAll: (c: number) => `Lea las ${c} reseñas en Google`,
    topics: 'Temas en las reseñas de Google:',
  },
  visit: {
    title: 'Visítanos',
    address: 'Dirección',
    copy: 'Copiar dirección',
    copied: '¡Copiada!',
    plusCode: 'Plus Code',
    hours: 'Horario',
    hoursFallback: 'Desayunos y comidas · Llámenos para el horario de hoy',
    phone: 'Teléfono',
    services: 'Servicio',
    open: 'Abierto ahora',
    closed: 'Cerrado ahora',
    closesAt: (t: string) => `Cierra a las ${t}`,
    opensAt: (t: string) => `Abre ${t}`,
    mapTitle: "Mapa con la ubicación de Mago's Cafe en 511 Gilpin Ave, Dallas",
    signLabel: "Letrero 3D pintado a mano que dice Mago's Cafe, meciéndose en su soporte de hierro.",
    day: 'Día',
    time: 'Horario',
    closedDay: 'Cerrado',
  },
  days: { mon: 'Lunes', tue: 'Martes', wed: 'Miércoles', thu: 'Jueves', fri: 'Viernes', sat: 'Sábado', sun: 'Domingo' },
  footer: {
    source: 'Información de nuestra ficha de Google',
    concept: "Sitio conceptual: aún no está afiliado ni aprobado por Mago's Cafe",
    madeWith: 'Hecho con cariño por la comida casera mexicana.',
  },
  hover: {
    cazuela: 'Cazuela de barro',
    comal: 'Comal',
    tortillero: 'Tortillero',
    jarrito: 'Jarrito de café de olla',
  },
}

export const strings: Record<Lang, Strings> = { en, es }
export type { Strings }

/** Spanish-only labels used in the bilingual heading pairs and 3D hover tags. */
export const esLabels = {
  menu: 'Menú',
  about: 'Nosotros',
  visit: 'Visítanos',
  reviews: 'Reseñas',
  favorites: 'Platillos favoritos',
  cazuela: 'Cazuela',
  comal: 'Comal',
  tortillero: 'Tortillero',
  jarrito: 'Jarrito',
}
