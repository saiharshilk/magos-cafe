import { motion } from 'framer-motion'
import { useId } from 'react'
import { FLAG_H, FLAG_W, PAPEL_COLORS, PAPEL_MOTIFS, cutouts, flagOutline, type PapelMotif } from '../lib/papel'
import { usePrefersReducedMotion } from '../lib/env'

function Flag({ motif, color, w, delay, animate }: { motif: PapelMotif; color: string; w: number; delay: number; animate: boolean }) {
  const id = useId().replace(/:/g, '')
  const h = (w / FLAG_W) * FLAG_H
  const svg = (
    <svg viewBox={`0 0 ${FLAG_W} ${FLAG_H}`} width={w} height={h} aria-hidden focusable={false}>
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={FLAG_W} height={FLAG_H}>
          <path d={flagOutline()} fill="#fff" />
          {cutouts(motif).map((d, i) => (
            <path key={i} d={d} fill="#000" />
          ))}
        </mask>
      </defs>
      <rect width={FLAG_W} height={FLAG_H} fill={color} mask={`url(#m${id})`} />
      <rect y="6" width={FLAG_W} height="0.9" fill="rgba(0,0,0,.18)" />
    </svg>
  )
  const swaying = (
    <div className="picado-flag" style={{ animationDelay: `${-delay * 6}s` }}>
      {svg}
    </div>
  )
  if (!animate) return swaying
  return (
    <motion.div
      style={{ flex: 'none', transformOrigin: '50% 0' }}
      initial={{ y: -h - 10, rotate: -6 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14, delay: delay * 0.35 }}
    >
      {swaying}
    </motion.div>
  )
}

/**
 * A string of papel picado. Decorative only.
 * `drop` = spring in on mount. Sway is CSS and disabled under reduced motion.
 */
export function PapelPicado({
  count = 12,
  width = 56,
  offset = 0,
  drop = false,
  className = '',
  palette = PAPEL_COLORS.slice(0, 4),
}: {
  count?: number
  width?: number
  offset?: number
  drop?: boolean
  className?: string
  palette?: string[]
}) {
  const reduced = usePrefersReducedMotion()
  const animate = drop && !reduced
  return (
    <div className={`${/\babsolute\b/.test(className) ? '' : 'relative'} ${className}`} aria-hidden>
      <svg className="absolute left-0 right-0 top-[3px] w-full" height="8" preserveAspectRatio="none" viewBox="0 0 100 8" aria-hidden>
        <path d="M0 1 Q50 7 100 1" stroke="#221a16" strokeWidth=".35" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`picado-row ${reduced ? '' : 'picado-sway'}`} style={{ gap: Math.round(width * 0.12) }}>
        {Array.from({ length: count }).map((_, i) => (
          <Flag
            key={i}
            motif={PAPEL_MOTIFS[(i + offset) % PAPEL_MOTIFS.length]}
            color={palette[(i + offset) % palette.length]}
            w={width}
            delay={i / count}
            animate={animate}
          />
        ))}
      </div>
    </div>
  )
}
