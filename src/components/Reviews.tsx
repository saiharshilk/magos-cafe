import { business } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { BiHeading, RatingBadge, Reveal } from './Bits'

const TILTS = [-1, 0.8, -0.4, 1]

export function Reviews() {
  const { t, lang } = useLang()
  return (
    <section id="resenas" className="section bg-[var(--masa-deep)] border-y-2 border-ink" aria-labelledby="reviews-title">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <BiHeading id="reviews-title" en="Reviews" es={esLabels.reviews} />
            <p className="mt-4 max-w-[46ch] text-[var(--ink-soft)]">{t.reviews.lead}</p>
          </div>
          <RatingBadge />
        </Reveal>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {business.reviews.map((r, i) => (
            <li key={i}>
              <Reveal delay={i * 0.06}>
                <figure className="comanda m-0" style={{ transform: `rotate(${TILTS[i % 4]}deg)` }}>
                  <span className="absolute right-4 top-3 text-xs font-bold uppercase tracking-widest text-[var(--chile)]" aria-hidden>
                    Nº {String(i + 1).padStart(3, '0')}
                  </span>
                  <blockquote className="m-0" lang={r.lang}>
                    <p className="hand-quote">“{r.quote}”</p>
                  </blockquote>
                  {r.translation && (
                    <p className="mt-2 pl-4 text-[.95rem] text-[var(--ink-soft)]" lang="en">
                      <span className="mr-1 rounded bg-[var(--masa-deep)] px-1.5 py-0.5 text-[.7rem] font-bold uppercase tracking-wide">{t.reviews.translated}</span>
                      {r.translation}
                    </p>
                  )}
                  <figcaption className="mt-4 pl-4 text-[.95rem] font-semibold">
                    — {r.author}
                    {r.source ? `, ${r.source}` : ''}, {r.date}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a className="btn btn--blue" href={business.links.googleMaps} target="_blank" rel="noopener noreferrer">
            {t.reviews.readAll(business.rating.count)}
          </a>
          <p className="m-0 text-[var(--step-small)] text-[var(--ink-soft)]" lang={lang === 'es' ? 'es-MX' : 'en'}>
            {t.reviews.topics}{' '}
            {business.reviewTopics.map((rt, i) => (
              <span key={rt.label}>
                {i > 0 && ' · '}
                <span lang="en">{rt.label}</span> ({rt.count})
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
