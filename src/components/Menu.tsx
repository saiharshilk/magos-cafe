import { business } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { BiHeading, Reveal } from './Bits'
import { CazuelaIcon, ComalIcon, JarritoIcon, PhoneIcon } from './Icons'
import { PapelPicado } from './PapelPicado'

export function Menu() {
  const { t, lang } = useLang()
  // Only categories that actually have items render (all are TODO for now).
  const categories = business.menu.filter((c) => c.items.length > 0)

  return (
    <section id="menu" className="section hule-bg border-y-2 border-ink" aria-labelledby="menu-title">
      <PapelPicado className="absolute inset-x-0 top-0" count={70} width={34} offset={2} palette={['#b3261e', '#f2a900', '#1f4e9c', '#e4007c']} />
      <div className="wrap relative">
        <Reveal>
          <BiHeading id="menu-title" en="Menu" es={esLabels.menu} />
        </Reveal>

        <Reveal className="mt-10">
          <div className="menu-board card relative mx-auto max-w-[860px] p-6 sm:p-10" style={{ transform: 'rotate(0.5deg)' }}>
            <div className="talavera-bg absolute inset-x-0 top-0 h-4 rounded-t-[7px] border-b-[1.5px] border-ink" aria-hidden />
            <div className="absolute -right-3 -top-6 rotate-[8deg] rounded-md bg-[var(--cempasuchil)] px-3 py-1 hand text-[1.6rem] leading-none text-ink shadow-[2px_2px_0_var(--ink)]" lang="es-MX" aria-hidden>
              {t.menu.note}
            </div>
            <div className="flex items-center gap-3 text-[var(--barro-deep)]" aria-hidden>
              <CazuelaIcon width={40} height={40} />
              <ComalIcon width={40} height={40} />
              <JarritoIcon width={40} height={40} />
            </div>
            <p className="serif mt-4 text-[clamp(1.6rem,3.6vw,2.6rem)] font-semibold leading-[1.15]" lang={lang === 'es' ? 'es-MX' : 'en'}>
              {t.menu.lead}
            </p>
            <p className="mt-3 max-w-[52ch] text-[var(--ink-soft)]">{t.menu.body}</p>
            <a className="btn mt-6" href={business.phone.tel}>
              <PhoneIcon />
              {t.menu.cta(business.phone.display)}
            </a>

            {categories.length > 0 && (
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {categories.map((c) => (
                  <section key={c.id} aria-labelledby={`cat-${c.id}`}>
                    <h3 id={`cat-${c.id}`} className="rotulo rotulo--blue text-[2rem]" lang={lang === 'es' ? 'es-MX' : 'en'}>
                      {lang === 'es' ? c.nameEs : c.nameEn}
                    </h3>
                    <ul className="mt-3 space-y-2" role="list">
                      {c.items.map((it) => (
                        <li key={it.name} className="flex items-baseline gap-2">
                          <span className="serif font-semibold" lang="es-MX">
                            {it.name}
                          </span>
                          <span className="flex-1 border-b border-dotted border-ink/40" aria-hidden />
                          {it.price && <span className="font-semibold tabular-nums">{it.price}</span>}
                          {it.description && <span className="sr-only">{it.description}</span>}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
