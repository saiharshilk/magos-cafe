/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MAGO'S CAFE — SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every fact shown on the site comes from this file. Components never hard-code
 *  business facts. Anything marked `TODO` is unconfirmed: leave it as null / empty
 *  until the owner confirms it, and the site will hide it or say "Call us".
 *
 *  Source: the cafe's public Google Maps listing (checked December 2026).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

/** 24h "HH:MM" strings in America/Chicago local time. */
export interface TimeRange {
  open: string
  close: string
}

/** Each day: one or more ranges, or `'closed'`. */
export type WeeklyHours = Record<DayKey, TimeRange[] | 'closed'>

export interface MenuItem {
  name: string
  /** Optional English descriptor. */
  description?: string
  /** Price as displayed, e.g. "$9.50". Leave undefined until confirmed. */
  price?: string
}

export interface MenuCategory {
  id: 'desayunos' | 'guisos' | 'platos' | 'caldos' | 'bebidas'
  nameEs: string
  nameEn: string
  items: MenuItem[]
}

export type DishModel = 'menudo' | 'chileRelleno' | 'huevosRancheros' | 'taco' | 'guisado' | 'enchiladas' | 'porkChop'

export interface Dish {
  id: string
  nameEs: string
  /** Short, generic and accurate English descriptor (no claims about Mago's recipe). */
  descEn: string
  /** Same descriptor in Spanish. */
  descEs: string
  /** Shown with a "Most mentioned in reviews" flag (from Google review topic tags). */
  mostMentioned?: boolean
  /** Which procedural 3D / illustrated stand-in to show. */
  model: DishModel
}

export interface Review {
  quote: string
  /** Language of the quote. */
  lang: 'en' | 'es-MX'
  /** English translation, only for non-English quotes (shown labelled "translated"). */
  translation?: string
  author: string
  source: string
  date: string
}

export const business = {
  /**
   * Flip to `true` once the owner has reviewed and approved the site.
   * While false: footer shows the "Concept site" line and pages carry
   * <meta name="robots" content="noindex">.
   */
  isApprovedByOwner: false,

  name: "Mago's Cafe",
  category: 'Restaurant — Mexican (breakfast & lunch)',
  googleDescription:
    'Bare-bones eatery for Mexican staples from breakfast tacos to enchiladas, guisos & chiles rellenos.',

  /** Public URL of this site (GitHub Pages). Used for canonical / OG / JSON-LD. */
  siteUrl: 'https://saiharshilk.github.io/magos-cafe/',

  address: {
    street: '511 Gilpin Ave',
    city: 'Dallas',
    region: 'TX',
    postalCode: '75211',
    country: 'US',
    /** Exactly as on Google — used in the footer NAP line. */
    singleLine: '511 Gilpin Ave, Dallas, TX 75211',
  },
  plusCode: 'P4X9+MJ Dallas, Texas',
  geo: { lat: 32.7491288, lng: -96.8809166 },

  /** TODO: confirm neighborhood name with owner. Keep null until confirmed. */
  neighborhood: null as string | null,
  /** Used wherever a neighborhood would go, until confirmed. */
  areaFallback: 'Dallas, TX 75211',

  links: {
    googleMaps:
      "https://www.google.com/maps/place/Mago's+Cafe/@32.7491288,-96.8809166,17z/data=!3m1!4b1!4m6!3m5!1s0x864e9af92bc40001:0x39dfcd08e490dec0!8m2!3d32.7491288!4d-96.8809166!16s%2Fg%2F11fk17ms_d",
    directions: 'https://www.google.com/maps/dir/?api=1&destination=32.7491288,-96.8809166',
    /** No-API-key embed of the place. */
    mapEmbed: "https://maps.google.com/maps?q=Mago's%20Cafe,%20511%20Gilpin%20Ave,%20Dallas,%20TX%2075211&ll=32.7491288,-96.8809166&z=16&output=embed",
  },
  googleFeatureId: '0x864e9af92bc40001:0x39dfcd08e490dec0',

  phone: {
    display: '(214) 467-5167',
    tel: 'tel:+12144675167',
    /** E.164-ish with dashes for schema.org */
    schema: '+1-214-467-5167',
  },

  /**
   * TODO: confirm full weekly hours with the owner.
   * Only confirmed fact so far: "Saturday: closes 3 PM" (see `hoursKnownFragments`).
   * While `hours` is null the site shows "Breakfast & lunch · Call for today's hours"
   * and the live open/closed badge is NOT rendered. Fill in all 7 days to activate it,
   * e.g. { mon: [{ open: '07:00', close: '15:00' }], ..., sun: 'closed' }.
   */
  hours: null as WeeklyHours | null,
  /** Partial facts kept for reference only — NOT rendered. */
  hoursKnownFragments: ['Saturday: closes 3 PM'],
  timeZone: 'America/Chicago',

  priceRange: '$10–20',
  priceRangeNote: 'per person (reported by 11 people on Google)',

  rating: {
    value: 4.7,
    count: 178,
    asOf: 'Dec 2026',
    asOfEs: 'dic. 2026',
  },

  services: ['dineIn', 'takeout', 'delivery'] as const,

  /** TODO: delivery app links. The Order button stays hidden while this is empty. */
  deliveryLinks: [] as { label: string; url: string }[],

  /** TODO: social profiles. Nothing renders while empty. */
  social: [] as { label: string; url: string }[],

  /**
   * TODO: owner photos. Put the owner's own files in /public/photos and list them
   * here as paths relative to /public (e.g. 'photos/storefront.webp'). Until then
   * the site shows "Photo coming soon" plates. Do NOT hotlink Google photos.
   */
  photos: {
    storefront: null as string | null,
    interior: null as string | null,
    dishes: {} as Partial<Record<string, string>>,
  },

  /** House favorites (from Google "Menu & highlights" and review topics). No prices. */
  favorites: [
    { id: 'barbacoa', nameEs: 'Barbacoa', descEn: 'Slow-cooked, tender shredded beef', descEs: 'Res cocida lentamente, deshebrada y suave', model: 'guisado' },
    { id: 'picadillo', nameEs: 'Picadillo', descEn: 'Seasoned ground beef with potatoes', descEs: 'Carne molida guisada con papa', model: 'guisado' },
    { id: 'lengua', nameEs: 'Lengua', descEn: 'Tender beef tongue', descEs: 'Lengua de res suavecita', model: 'guisado' },
    { id: 'menudo', nameEs: 'Menudo', descEn: 'Traditional beef tripe soup', descEs: 'Caldo tradicional de pancita de res', mostMentioned: true, model: 'menudo' },
    { id: 'chiles-rellenos', nameEs: 'Chiles rellenos', descEn: 'Stuffed, battered poblano peppers', descEs: 'Chiles poblanos rellenos y capeados', model: 'chileRelleno' },
    { id: 'huevos-rancheros', nameEs: 'Huevos rancheros', descEn: 'Fried eggs on tortillas with salsa', descEs: 'Huevos estrellados sobre tortilla con salsa', mostMentioned: true, model: 'huevosRancheros' },
    { id: 'chilaquiles', nameEs: 'Chilaquiles', descEn: 'Tortilla chips simmered in salsa', descEs: 'Totopos bañados en salsa', mostMentioned: true, model: 'guisado' },
    { id: 'breakfast-tacos', nameEs: 'Tacos de desayuno', descEn: 'Breakfast tacos', descEs: 'Tacos mañaneros', model: 'taco' },
    { id: 'enchiladas', nameEs: 'Enchiladas', descEn: 'Rolled tortillas covered in chile sauce', descEs: 'Tortillas enrolladas bañadas en salsa de chile', model: 'enchiladas' },
    { id: 'pork-chop-breakfast', nameEs: 'Chuleta de puerco', descEn: 'Pork chop breakfast', descEs: 'Desayuno con chuleta de puerco', model: 'porkChop' },
  ] satisfies Dish[] as Dish[],

  /** Also on Google's highlights; mentioned in About copy. */
  alsoKnownFor: ['Guisos'],

  /** Google review topic tags (count of reviews mentioning each). */
  reviewTopics: [
    { label: 'authentic mexican food', count: 12 },
    { label: 'menudo', count: 13 },
    { label: 'huevos rancheros', count: 6 },
    { label: 'chilaquiles', count: 5 },
  ],

  /**
   * TODO: menu items & prices. Fill `items` in any category and that category
   * renders automatically. Empty categories are hidden.
   */
  menu: [
    { id: 'desayunos', nameEs: 'Desayunos', nameEn: 'Breakfast', items: [] },
    { id: 'guisos', nameEs: 'Guisos', nameEn: 'Stews & braises', items: [] },
    { id: 'platos', nameEs: 'Platos', nameEn: 'Plates', items: [] },
    { id: 'caldos', nameEs: 'Caldos', nameEn: 'Soups', items: [] },
    { id: 'bebidas', nameEs: 'Bebidas', nameEn: 'Drinks', items: [] },
  ] as MenuCategory[],

  /** Real Google review excerpts — verbatim. Do not edit wording. */
  reviews: [
    { quote: 'I ordered the pork chop breakfast and it was amazing.', lang: 'en', author: 'Rebecca G.', source: 'Google review', date: 'Nov 2026' },
    { quote: 'Our waitress was extremely polite and attentive to my family.', lang: 'en', author: 'Gen R.', source: 'Google review', date: 'Sep 2026' },
    { quote: 'Home made Mexican food. This place took me back to my childhood.', lang: 'en', author: 'Gloria S.', source: 'Google review', date: 'Apr 2026' },
    {
      quote: 'Me gusta mucho la atención y la comida y sobretodo a un precio accesible',
      lang: 'es-MX',
      translation: 'I really like the service and the food, and above all at an affordable price.',
      author: 'Google visitor update',
      source: '',
      date: '2024',
    },
  ] as Review[],
}

export type Business = typeof business

/** True once all seven days of hours are filled in. */
export const hasRealHours = (): boolean => {
  const h = business.hours
  if (!h) return false
  const days: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
  return days.every((d) => h[d] === 'closed' || (Array.isArray(h[d]) && (h[d] as TimeRange[]).length > 0))
}

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
