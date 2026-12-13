import { business } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { Logo } from './Logo'
import { PhoneIcon, PinIcon } from './Icons'

const ANCHORS = [
  { id: 'menu', key: 'menu' },
  { id: 'nosotros', key: 'about' },
  { id: 'visitanos', key: 'visit' },
  { id: 'resenas', key: 'reviews' },
] as const

const enLabels = { menu: 'Menu', about: 'About', visit: 'Visit', reviews: 'Reviews' }

export function Nav() {
  const { t, lang, setLang } = useLang()
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-[rgb(246_235_217/.94)] backdrop-blur-sm">
      <nav className="wrap flex items-center gap-4 py-2" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 rounded-full no-underline" aria-label={t.nav.home}>
          <Logo size={52} />
          <span className="rotulo hidden text-[1.6rem] sm:inline" style={{ textShadow: '2px 2px 0 var(--ink)' }} aria-hidden>
            Mago's
          </span>
        </a>
        <ul className="ml-auto hidden items-stretch gap-1 md:flex" role="list">
          {ANCHORS.map((a) => {
            const es = esLabels[a.key]
            const en = enLabels[a.key]
            const top = lang === 'es' ? es : en
            const sub = lang === 'es' ? en : es
            return (
              <li key={a.id}>
                <a href={`#${a.id}`} className="nav-link flex min-h-[48px] flex-col justify-center rounded-md px-3 text-center no-underline">
                  <span className="serif text-[1.05rem] font-semibold leading-tight" lang={lang === 'es' ? 'es-MX' : 'en'}>
                    {top}
                  </span>
                  <span className="text-[.75rem] leading-tight text-[var(--ink-soft)]" lang={lang === 'es' ? 'en' : 'es-MX'}>
                    {sub}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <a className="btn btn--ghost hidden !min-h-[44px] !px-3 !text-base lg:inline-flex" href={business.phone.tel}>
            <PhoneIcon />
            <span>{business.phone.display}</span>
          </a>
          <div role="group" aria-label={t.nav.langLabel} className="lang-toggle flex overflow-hidden rounded-full border-2 border-ink bg-[var(--paper)]">
            {(['en', 'es'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                lang={l === 'es' ? 'es-MX' : 'en'}
                aria-label={l === 'es' ? 'Español' : 'English'}
                className={`min-h-[44px] min-w-[48px] px-3 text-sm font-bold uppercase tracking-wide ${lang === l ? 'bg-ink text-[var(--masa)]' : 'text-ink'}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}

export function MobileActionBar() {
  const { t } = useLang()
  return (
    <div className="action-bar" role="region" aria-label={t.actions.call + ' / ' + t.actions.directions}>
      <a className="btn" href={business.phone.tel} aria-label={t.actions.callNumber(business.phone.display)}>
        <PhoneIcon />
        {t.actions.call}
      </a>
      <a className="btn btn--blue" href={business.links.directions} target="_blank" rel="noopener noreferrer">
        <PinIcon />
        {t.actions.directions}
      </a>
      {business.deliveryLinks.length > 0 && (
        <a className="btn btn--green" href={business.deliveryLinks[0].url} target="_blank" rel="noopener noreferrer">
          {t.actions.order}
        </a>
      )}
    </div>
  )
}
