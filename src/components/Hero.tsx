import { lazy, useEffect, useState } from 'react'
import { business } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { use3DAllowed } from '../lib/env'
import { enableTiltAuto, requestTilt, startInputListeners, tiltNeedsPermission } from '../lib/motionInput'
import { RatingBadge } from './Bits'
import { PhoneIcon, PinIcon } from './Icons'
import { LazyScene } from './LazyScene'
import { PapelPicado } from './PapelPicado'

const HeroScene = lazy(() => import('../three/HeroScene'))

function PaintedTitle() {
  // SVG so we can "paint on" the letters: stroke reveal, then fill.
  return (
    <svg viewBox="-24 0 680 340" className="hero-title" aria-hidden focusable={false}>
      <g className="t-line t1">
        <text x="14" y="168" textLength="600" lengthAdjust="spacingAndGlyphs" className="t-shadow">
          Mago's
        </text>
        <text x="8" y="162" textLength="600" lengthAdjust="spacingAndGlyphs" className="t-outline">
          Mago's
        </text>
        <text x="8" y="162" textLength="600" lengthAdjust="spacingAndGlyphs" className="t-fill">
          Mago's
        </text>
        <text x="8" y="162" textLength="600" lengthAdjust="spacingAndGlyphs" className="t-draw">
          Mago's
        </text>
      </g>
      <g className="t-line t2" transform="rotate(-4 420 270)">
        <text x="258" y="306" textLength="340" lengthAdjust="spacingAndGlyphs" className="t-shadow">
          Cafe
        </text>
        <text x="252" y="300" textLength="340" lengthAdjust="spacingAndGlyphs" className="t-outline">
          Cafe
        </text>
        <text x="252" y="300" textLength="340" lengthAdjust="spacingAndGlyphs" className="t-fill blue">
          Cafe
        </text>
        <text x="252" y="300" textLength="340" lengthAdjust="spacingAndGlyphs" className="t-draw">
          Cafe
        </text>
      </g>
      <path d="M36 196c120 16 300 18 420 4" className="t-swash" />
    </svg>
  )
}

export function Hero() {
  const { t } = useLang()
  const allowed3D = use3DAllowed()
  const [needsTiltTap, setNeedsTiltTap] = useState(false)

  useEffect(() => {
    if (!allowed3D) return
    startInputListeners()
    enableTiltAuto()
    setNeedsTiltTap(tiltNeedsPermission() && window.matchMedia('(pointer: coarse)').matches)
  }, [allowed3D])

  const s = t.hero.subServices
  const subline = [t.hero.breakfastLunch, s.dineIn, s.takeout, s.delivery, business.priceRange]
  // Hover tags: Spanish name + English gloss.
  const labels = {
    cazuela: { es: esLabels.cazuela, en: 'Clay pot' },
    comal: { es: esLabels.comal, en: 'Griddle' },
    tortillero: { es: esLabels.tortillero, en: 'Tortilla basket' },
    jarrito: { es: esLabels.jarrito, en: 'Clay mug · café de olla' },
  }

  return (
    <section id="top" className="hero relative isolate overflow-hidden border-b-2 border-ink" aria-labelledby="hero-title">
      <LazyScene
        className="hero-scene absolute inset-0 -z-10"
        poster="posters/hero-wide.webp"
        posterTall="posters/hero-tall.webp"
        label={t.hero.canvasLabel}
        priority
        render={(active, onReady) => <HeroScene active={active} labels={labels} onReady={onReady} />}
      />
      <div className="hero-veil pointer-events-none absolute inset-0 -z-10" aria-hidden />
      {/* CSS papel picado ceiling only when the 3D scene (which has its own banners) is off */}
      {!allowed3D && <PapelPicado className="hero-picado pointer-events-none absolute inset-x-0 top-0" count={50} width={44} drop />}

      <div className="wrap hero-inner pointer-events-none relative">
        <div className="hero-copy">
          <h1 id="hero-title" className="m-0">
            <span className="sr-only">Mago's Cafe</span>
            <PaintedTitle />
          </h1>
          <p className="hero-tagline serif">
            <span lang="es-MX">Comida casera mexicana</span>
            <span aria-hidden className="dot">
              ·
            </span>
            <span lang="en">Homemade Mexican food</span>
          </p>
          <p className="hero-sub">
            {subline.map((x, i) => (
              <span key={i}>
                {i > 0 && (
                  <>
                    {' '}
                    <span aria-hidden className="text-[var(--barro-deep)]">
                      ·
                    </span>{' '}
                  </>
                )}
                <span className="whitespace-nowrap">{x}</span>
              </span>
            ))}
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
            <a className="btn btn--blue" href={business.links.directions} target="_blank" rel="noopener noreferrer">
              <PinIcon />
              {t.actions.getDirections}
            </a>
            <a className="btn" href={business.phone.tel}>
              <PhoneIcon />
              {t.actions.callNumber(business.phone.display)}
            </a>
          </div>
          <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-3">
            <RatingBadge compact />
            {needsTiltTap && (
              <button
                type="button"
                className="chip"
                onClick={async () => {
                  if (await requestTilt()) setNeedsTiltTap(false)
                }}
              >
                {t.hero.enableTilt}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
