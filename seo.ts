/**
 * Build-time <head> generator. Everything comes from src/content/business.ts + i18n.ts,
 * so flipping `isApprovedByOwner` or filling in hours updates the HTML on the next build.
 */
import type { Plugin } from 'vite'
import { business, hasRealHours, type DayKey } from './src/content/business'
import { strings } from './src/content/i18n'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const DAY_SCHEMA: Record<DayKey, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
}

export function jsonLd() {
  const url = business.siteUrl
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: business.name,
    url,
    image: url + 'og.png',
    telephone: business.phone.schema,
    servesCuisine: ['Mexican'],
    priceRange: business.priceRange,
    hasMap: business.links.googleMaps,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: business.rating.value, reviewCount: business.rating.count, bestRating: 5 },
  }
  // Only once real hours exist.
  if (hasRealHours() && business.hours) {
    const specs: unknown[] = []
    for (const [d, v] of Object.entries(business.hours) as [DayKey, (typeof business.hours)[DayKey]][]) {
      if (v === 'closed') continue
      for (const r of v) specs.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: DAY_SCHEMA[d], opens: r.open, closes: r.close })
    }
    data.openingHoursSpecification = specs
  }
  return JSON.stringify(data)
}

export function seoPlugin(): Plugin {
  let base = '/'
  return {
    name: 'magos-seo-head',
    configResolved(c) {
      base = c.base
    },
    transformIndexHtml(html) {
      const t = strings.en
      const url = business.siteUrl
      const og = url + 'og.png'
      const head = [
        `<title>${esc(t.meta.title)}</title>`,
        `<meta name="description" content="${esc(t.meta.description)}" />`,
        business.isApprovedByOwner ? '' : `<meta name="robots" content="noindex" />`,
        `<link rel="canonical" href="${url}" />`,
        `<link rel="alternate" hreflang="en" href="${url}" />`,
        `<link rel="alternate" hreflang="es-MX" href="${url}?lang=es" />`,
        `<link rel="alternate" hreflang="x-default" href="${url}" />`,
        `<meta name="theme-color" content="#F6EBD9" />`,
        `<link rel="icon" type="image/svg+xml" href="${base}favicon.svg" />`,
        `<link rel="apple-touch-icon" href="${base}apple-touch-icon.png" />`,
        `<meta property="og:type" content="restaurant" />`,
        `<meta property="og:site_name" content="${esc(business.name)}" />`,
        `<meta property="og:title" content="${esc(t.meta.title)}" />`,
        `<meta property="og:description" content="${esc(t.meta.description)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${og}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Mago's Cafe — homemade Mexican food in Dallas, TX" />`,
        `<meta property="og:locale" content="en_US" />`,
        `<meta property="og:locale:alternate" content="es_MX" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:image" content="${og}" />`,
        `<link rel="preload" as="image" href="${base}posters/hero-wide.webp" media="(min-aspect-ratio: 19/20)" fetchpriority="high" />`,
        `<link rel="preload" as="image" href="${base}posters/hero-tall.webp" media="(max-aspect-ratio: 19/20)" fetchpriority="high" />`,
        `<script type="application/ld+json">${jsonLd()}</script>`,
        // Spanish variant: set lang/title before React mounts.
        `<script>try{var q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('magos-lang');if(q==='es'||(!q&&s==='es')){document.documentElement.lang='es-MX';document.title=${JSON.stringify(strings.es.meta.title)};}}catch(e){}</script>`,
      ]
        .filter(Boolean)
        .join('\n    ')
      return html.replace('<!--head-->', head)
    },
  }
}
