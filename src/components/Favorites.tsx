import { lazy, useCallback, useEffect, useRef, useState } from 'react'
import { asset, business } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { BiHeading, Reveal } from './Bits'
import { DishArt } from './DishArt'
import { ArrowIcon, ChileIcon } from './Icons'
import { LazyScene } from './LazyScene'

const PedestalScene = lazy(() => import('../three/PedestalScene'))

export function Favorites() {
  const { t, lang } = useLang()
  const dishes = business.favorites
  const [index, setIndex] = useState(0)
  const track = useRef<HTMLUListElement>(null)
  const programmatic = useRef(false)

  const scrollToCard = useCallback((i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined
    if (!el || !track.current) return
    programmatic.current = true
    const left = el.offsetLeft - track.current.offsetLeft - 8
    track.current.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    window.setTimeout(() => (programmatic.current = false), 500)
  }, [])

  const go = (i: number) => {
    const n = (i + dishes.length) % dishes.length
    setIndex(n)
    scrollToCard(n)
  }

  // Sync index with manual swipes.
  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      if (programmatic.current) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const kids = Array.from(el.children) as HTMLElement[]
        const x = el.scrollLeft + 8
        let best = 0
        let bestD = Infinity
        kids.forEach((k, i) => {
          const d = Math.abs(k.offsetLeft - el.offsetLeft - x)
          if (d < bestD) {
            bestD = d
            best = i
          }
        })
        setIndex(best)
      })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const current = dishes[index]

  return (
    <section id="favoritos" className="section overflow-hidden" aria-labelledby="fav-title">
      <div className="wrap">
        <Reveal className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <BiHeading id="fav-title" en="House favorites" es={esLabels.favorites} tone="rosa" />
          <p className="kicker md:text-right" lang={lang === 'es' ? 'es-MX' : 'en'}>
            {t.favorites.kicker}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal className="relative">
            <div className="pedestal-wrap card relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden" style={{ transform: 'rotate(-0.6deg)' }}>
              <div className="talavera-bg absolute inset-0 opacity-25" aria-hidden />
              <LazyScene
                className="absolute inset-0"
                poster={`posters/dish-${current.model}.webp`}
                label={t.favorites.canvasLabel(current.nameEs)}
                render={(active, onReady) => <PedestalScene active={active} model={current.model} onReady={onReady} />}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-center">
                <p className="m-0 serif text-[1.9rem] font-semibold leading-none" lang="es-MX" aria-live="polite">
                  {current.nameEs}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button type="button" className="btn btn--ghost !min-h-[48px] !px-3" onClick={() => go(index - 1)} aria-label={t.favorites.prev}>
                <ArrowIcon dir="left" />
              </button>
              <span className="min-w-[4.5rem] text-center font-semibold tabular-nums" aria-hidden>
                {t.favorites.of(index + 1, dishes.length)}
              </span>
              <button type="button" className="btn btn--ghost !min-h-[48px] !px-3" onClick={() => go(index + 1)} aria-label={t.favorites.next}>
                <ArrowIcon />
              </button>
            </div>
          </Reveal>

          <div className="min-w-0">
            <ul ref={track} className="fav-track" role="list" aria-label={t.favorites.title}>
              {dishes.map((d, i) => {
                const photo = business.photos.dishes[d.id]
                const selected = i === index
                return (
                  <li key={d.id} className="fav-item">
                    <button
                      type="button"
                      className={`fav-card card ${selected ? 'is-selected' : ''}`}
                      style={{ ['--tilt' as string]: `${[-0.5, 0.8, -0.2, 1, 0.3][i % 5]}deg` }}
                      aria-pressed={selected}
                      onClick={() => setIndex(i)}
                    >
                      <span className="fav-art">
                        {photo ? (
                          <img src={asset(photo)} alt={d.descEn} loading="lazy" className="h-full w-full object-cover" />
                        ) : (
                          <>
                            <DishArt model={d.model} className="h-full w-full" />
                            <span className="fav-soon hand">{t.favorites.photoSoon}</span>
                          </>
                        )}
                      </span>
                      {d.mostMentioned && (
                        <span className="fav-flag">
                          <ChileIcon width={16} height={16} />
                          {t.favorites.mostMentioned}
                        </span>
                      )}
                      <span className="fav-name serif" lang="es-MX">
                        {d.nameEs}
                      </span>
                      <span className="fav-desc" lang={lang === 'es' ? 'es-MX' : 'en'}>
                        {lang === 'es' ? d.descEs : d.descEn}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 text-[var(--step-small)] text-[var(--ink-soft)]">{t.favorites.noPrices}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
