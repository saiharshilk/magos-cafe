import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { business } from '../content/business'
import { useLang } from '../lib/LangContext'
import { usePrefersReducedMotion } from '../lib/env'
import { StarIcon } from './Icons'

/** Bilingual section heading: current language large, the other smaller beneath. */
export function BiHeading({ en, es, id, tone = 'chile', align = 'left' }: { en: string; es: string; id: string; tone?: 'chile' | 'blue' | 'rosa'; align?: 'left' | 'center' }) {
  const { lang } = useLang()
  const primary = lang === 'es' ? { text: es, lang: 'es-MX' } : { text: en, lang: 'en' }
  const secondary = lang === 'es' ? { text: en, lang: 'en' } : { text: es, lang: 'es-MX' }
  return (
    <header className={align === 'center' ? 'text-center' : ''}>
      <h2 id={id} className={`rotulo h2 ${tone === 'blue' ? 'rotulo--blue' : tone === 'rosa' ? 'rotulo--rosa' : ''}`} lang={primary.lang}>
        {primary.text}
      </h2>
      {secondary.text !== primary.text && (
        <p className="h2-sub" lang={secondary.lang}>
          {secondary.text}
        </p>
      )}
    </header>
  )
}

/** Sections rise 24px and fade in (static under reduced motion). */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = usePrefersReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export function RatingBadge({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLang()
  const { value, count, asOf, asOfEs } = business.rating
  const date = lang === 'es' ? asOfEs : asOf
  return (
    <a className="rating-badge" href={business.links.googleMaps} target="_blank" rel="noopener noreferrer" aria-label={t.rating.aria(value, count, date)}>
      <StarIcon className="star" width={20} height={20} />
      <span aria-hidden>{compact ? t.rating.short(value, count) : t.rating.badge(value, count, date)}</span>
    </a>
  )
}

/** Painted "Photo coming soon" plate. Renders the owner's photo once added in business.ts. */
export function PhotoSlot({ src, alt, label, className = '' }: { src: string | null | undefined; alt: string; label: string; className?: string }) {
  if (src) return <img src={src} alt={alt} className={`rounded-[8px] border-[1.5px] border-ink object-cover ${className}`} loading="lazy" />
  return (
    <div className={`photo-soon ${className}`} role="img" aria-label={label}>
      <span aria-hidden>{label}</span>
    </div>
  )
}
