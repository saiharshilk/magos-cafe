import { About } from './components/About'
import { Favorites } from './components/Favorites'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Menu } from './components/Menu'
import { MobileActionBar, Nav } from './components/Nav'
import { Reviews } from './components/Reviews'
import { Visit } from './components/Visit'
import { useLang } from './lib/LangContext'

export default function App() {
  const { t } = useLang()
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Favorites />
        <Menu />
        <About />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileActionBar />
      <div className="grain" aria-hidden />
    </>
  )
}
