import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/shrikhand/400.css'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/standard-italic.css'
import '@fontsource/caveat/500.css'
import '@fontsource-variable/work-sans/index.css'
import './index.css'
import App from './App'
import { LangProvider } from './lib/LangContext'

// ?poster=hero-wide|hero-tall|dish-<model>|sign|og renders a bare scene for generating static posters.
const posterMode = new URLSearchParams(window.location.search).get('poster')
const PosterStage = lazy(() => import('./dev/PosterStage'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      {posterMode ? (
        <Suspense fallback={null}>
          <PosterStage which={posterMode} />
        </Suspense>
      ) : (
        <App />
      )}
    </LangProvider>
  </StrictMode>,
)
