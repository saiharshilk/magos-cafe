/* Hand-drawn style SVG icons. Slightly wobbly strokes, round caps. All decorative unless labelled. */
import type { SVGProps } from 'react'

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
}

export const PhoneIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6.6 3.2c.7-.2 1.4.1 1.7.8l1.3 3c.3.6.1 1.3-.4 1.7l-1.5 1.1c1 2.1 2.6 3.8 4.6 4.8l1.2-1.5c.4-.5 1.1-.7 1.7-.4l3 1.3c.6.3 1 1 .8 1.7l-.6 2.3c-.2.7-.8 1.2-1.6 1.1C9.9 18.6 5.2 13.9 4.4 7c-.1-.8.4-1.4 1.1-1.6z" />
  </svg>
)

export const PinIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 21.2s-6.4-6-6.4-11.1a6.4 6.4 0 0 1 12.8 0c0 5.1-6.4 11.1-6.4 11.1z" />
    <circle cx="12" cy="10.1" r="2.4" />
  </svg>
)

export const CopyIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <rect x="8.5" y="8.3" width="11" height="12" rx="1.8" />
    <path d="M15.4 8.2V5.6c0-1-.8-1.8-1.8-1.8H6.3c-1 0-1.8.8-1.8 1.8v8.6c0 1 .8 1.8 1.8 1.8h2.1" />
  </svg>
)

export const StarIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden focusable={false} {...p}>
    <path fill="currentColor" d="M12 2.8l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.7 6.4 19.8l1.3-6.2L3 9.3l6.3-.7z" />
  </svg>
)

/** Cazuela — clay pot with steam. */
export const CazuelaIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...base} {...p}>
    <path d="M10.5 7.5c-.9-1.4.9-2.4 0-3.9M16 7c-.9-1.5.9-2.5 0-4M21.5 7.5c-.9-1.4.9-2.4 0-3.9" />
    <path d="M4 12.5h24M5 12.6c.3 6.8 4.6 11.6 11 11.6s10.7-4.8 11-11.6" />
    <path d="M4.6 13.6c-1.6-.3-2.6.6-2.3 1.7.3 1 1.6 1.3 3 .9M27.4 13.6c1.6-.3 2.6.6 2.3 1.7-.3 1-1.6 1.3-3 .9" />
    <path d="M9 18.2c2.2 1.4 4.6 2 7 2s4.8-.6 7-2" strokeOpacity=".5" />
  </svg>
)

/** Comal with tortilla. */
export const ComalIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...base} {...p}>
    <ellipse cx="16" cy="18" rx="12.5" ry="4.6" />
    <ellipse cx="16" cy="17.2" rx="7.5" ry="2.4" />
    <path d="M3.5 18.5v1.2c0 2.5 5.6 4.6 12.5 4.6s12.5-2.1 12.5-4.6v-1.2" />
  </svg>
)

/** Jarrito — clay mug. */
export const JarritoIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...base} {...p}>
    <path d="M13 6.2c-.8-1.3.8-2.2 0-3.5M17 6.2c-.8-1.3.8-2.2 0-3.5" />
    <path d="M7.5 9.5h15c0 0 .4 3-1 6.5s.4 5.8-1.2 8.6c-.8 1.4-2.4 2.2-5.3 2.2s-4.5-.8-5.3-2.2c-1.6-2.8.2-5.1-1.2-8.6S7.5 9.5 7.5 9.5z" />
    <path d="M22.2 12.2c3.2-.4 4.5 1.4 4 3.6-.5 2.4-2.8 3.3-5 2.8" />
    <path d="M9 14.5h12" strokeOpacity=".5" />
  </svg>
)

/** Bag — takeout. */
export const BagIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...base} {...p}>
    <path d="M7 11h18l-1.3 15.2c-.1.9-.8 1.6-1.7 1.6H10c-.9 0-1.6-.7-1.7-1.6z" />
    <path d="M12 13.5V9.2a4 4 0 0 1 8 0v4.3" />
  </svg>
)

/** Scooter/box — delivery. */
export const DeliveryIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...base} {...p}>
    <rect x="3.5" y="9" width="12" height="9" rx="1.2" />
    <path d="M15.5 12h5l3.5 4v4.5h-8.5" />
    <circle cx="8.5" cy="22.5" r="2.6" />
    <circle cx="21.5" cy="22.5" r="2.6" />
    <path d="M3.5 20.5h2.4M11.1 22.5h7.8" />
  </svg>
)

/** Chile. */
export const ChileIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" {...base} {...p}>
    <path d="M9.5 9.5c-3.5 5-2.8 12.6 4.5 16.6 4.4 2.4 10 2.4 12.8.6-6.2-.4-10.4-4.2-12-9.4-.9-3 .2-6.6-2.4-8.4" />
    <path d="M10.5 8.8c.4-2.3 2-3.8 4.3-4.1M9 9.4c-.9-.7-1.2-1.7-.6-2.8" />
  </svg>
)

export const ArrowIcon = ({ dir = 'right', ...p }: SVGProps<SVGSVGElement> & { dir?: 'left' | 'right' }) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={2.2} {...p} style={{ transform: dir === 'left' ? 'scaleX(-1)' : undefined, ...p.style }}>
    <path d="M4.5 12.2h14.6M13.4 6.2l6 6-6 5.8" />
  </svg>
)
