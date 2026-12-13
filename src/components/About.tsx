import { asset, business } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { BiHeading, PhotoSlot, Reveal } from './Bits'

export function About() {
  const { t, lang } = useLang()
  const interior = business.photos.interior
  return (
    <section id="nosotros" className="section" aria-labelledby="about-title">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Reveal>
          <BiHeading id="about-title" en="About" es={esLabels.about} tone="blue" />
          <div className="mt-6 max-w-[58ch] space-y-4 text-[1.125rem]" lang={lang === 'es' ? 'es-MX' : 'en'}>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <PhotoSlot
            src={interior ? asset(interior) : null}
            alt="Inside Mago's Cafe"
            label={t.about.photoSoon}
            className="mt-8 max-w-[420px] rotate-[-0.8deg]"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="wall" aria-labelledby="sign-cap">
            <div className="wall-sign">
              <p className="rotulo sign-text" lang="es-MX" aria-hidden>
                Como en casa
              </p>
              <span className="sign-flourish" aria-hidden />
            </div>
            <figcaption id="sign-cap" className="mt-4 text-center serif italic text-[var(--ink-soft)]">
              <span lang="es-MX">“{t.about.sign}”</span> — <span lang="en">{t.about.signSub}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
