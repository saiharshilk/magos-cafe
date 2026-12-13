/**
 * Dev-only stage used by scripts/posters.mjs to render each 3D scene alone,
 * so a static poster image can be captured. Not linked from the site.
 */
import { lazy, Suspense, useEffect, useState } from 'react'
import type { DishModel } from '../content/business'
import { esLabels } from '../content/i18n'
import { Logo } from '../components/Logo'

const HeroScene = lazy(() => import('../three/HeroScene'))
const PedestalScene = lazy(() => import('../three/PedestalScene'))
const SignScene = lazy(() => import('../three/SignScene'))

const labels = {
  cazuela: { es: esLabels.cazuela, en: '' },
  comal: { es: esLabels.comal, en: '' },
  tortillero: { es: esLabels.tortillero, en: '' },
  jarrito: { es: esLabels.jarrito, en: '' },
}

export default function PosterStage({ which }: { which: string }) {
  const [ready, setReady] = useState(false)
  const onReady = () => {
    // let a few frames settle (steam, textures) before signalling
    window.setTimeout(() => {
      setReady(true)
      ;(window as unknown as { __posterReady: boolean }).__posterReady = true
    }, 2500)
  }
  const transparent = which.startsWith('dish') || which === 'sign'
  useEffect(() => {
    if (transparent) document.documentElement.style.background = document.body.style.background = 'transparent'
  }, [transparent])
  let scene = null
  if (which.startsWith('hero') || which === 'og') scene = <HeroScene active poster labels={labels} onReady={onReady} />
  else if (which.startsWith('dish-')) scene = <PedestalScene active poster model={which.slice(5) as DishModel} onReady={onReady} />
  else if (which === 'sign') scene = <SignScene active poster showAbierto={false} onReady={onReady} />

  return (
    <div id="poster" data-ready={ready} style={{ position: 'fixed', inset: 0, background: which.startsWith('dish') || which === 'sign' ? 'transparent' : '#f3e2c4' }}>
      <Suspense fallback={null}>{scene}</Suspense>
      {which === 'og' && (
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 760, display: 'flex', alignItems: 'center', gap: 28, paddingLeft: 56, background: 'linear-gradient(90deg, rgba(246,235,217,.96) 70%, rgba(246,235,217,0))' }}>
          <Logo size={200} />
          <div>
            <div className="rotulo" style={{ fontSize: 96, lineHeight: 1.05 }}>
              Mago's<br />Cafe
            </div>
            <div className="serif" style={{ fontSize: 40, marginTop: 18, fontWeight: 600 }}>
              Comida casera mexicana<br />Dallas, TX
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
