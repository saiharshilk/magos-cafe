import { lazy, useEffect, useState } from 'react'
import { business, hasRealHours, type DayKey } from '../content/business'
import { esLabels } from '../content/i18n'
import { useLang } from '../lib/LangContext'
import { formatTime, getOpenStatus, nowInZone } from '../lib/hours'
import { BiHeading, Reveal } from './Bits'
import { BagIcon, CopyIcon, DeliveryIcon, JarritoIcon, PhoneIcon, PinIcon } from './Icons'
import { LazyScene } from './LazyScene'

const SignScene = lazy(() => import('../three/SignScene'))
const DAYS: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

function useOpenStatus() {
  const [status, setStatus] = useState(() => getOpenStatus())
  useEffect(() => {
    if (!hasRealHours()) return
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => clearInterval(id)
  }, [])
  return status
}

export function OpenBadge() {
  const { t, lang } = useLang()
  const s = useOpenStatus()
  if (!s.known) return null // hidden while hours are TODO
  return (
    <p className={`chip !border-2 ${s.open ? 'text-[var(--nopal-deep)]' : 'text-[var(--chile)]'}`} role="status">
      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: s.open ? 'var(--nopal)' : 'var(--chile)' }} aria-hidden />
      <span className="text-ink">
        {s.open ? t.visit.open : t.visit.closed}
        {s.open && ` · ${t.visit.closesAt(formatTime(s.closesAt, lang))}`}
        {!s.open && s.nextOpen && ` · ${t.visit.opensAt(`${t.days[s.nextOpen.day]} ${formatTime(s.nextOpen.at, lang)}`)}`}
      </span>
    </p>
  )
}

function Hours() {
  const { t, lang } = useLang()
  if (!hasRealHours() || !business.hours) {
    return (
      <p className="m-0 font-semibold">
        {t.visit.hoursFallback}{' '}
        <a href={business.phone.tel} className="whitespace-nowrap underline decoration-2 underline-offset-4">
          {business.phone.display}
        </a>
      </p>
    )
  }
  const today = nowInZone().day
  const hours = business.hours
  return (
    <table className="hours-table">
      <caption className="sr-only">{t.visit.hours}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">{t.visit.day}</th>
          <th scope="col">{t.visit.time}</th>
        </tr>
      </thead>
      <tbody>
        {DAYS.map((d) => {
          const v = hours[d]
          return (
            <tr key={d} className={d === today ? 'is-today' : ''}>
              <th scope="row" className="font-semibold">
                {t.days[d]}
              </th>
              <td>{v === 'closed' ? t.visit.closedDay : v.map((r) => `${formatTime(r.open, lang)} – ${formatTime(r.close, lang)}`).join(', ')}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export function Visit() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const status = useOpenStatus()
  const icons = { dineIn: JarritoIcon, takeout: BagIcon, delivery: DeliveryIcon }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(business.address.singleLine)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked — address is still selectable */
    }
  }

  return (
    <section id="visitanos" className="section" aria-labelledby="visit-title">
      <div className="wrap">
        <Reveal className="grid items-end gap-6 md:grid-cols-2">
          <BiHeading id="visit-title" en="Visit us" es={esLabels.visit} tone="blue" />
          <div className="md:justify-self-end">
            <OpenBadge />
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal>
            <div className="card p-6 sm:p-8" style={{ transform: 'rotate(-0.4deg)' }}>
              <dl className="visit-dl m-0">
                <div>
                  <dt>{t.visit.address}</dt>
                  <dd>
                    <address className="not-italic">
                      <a href={business.links.directions} target="_blank" rel="noopener noreferrer" className="serif text-[1.45rem] font-semibold leading-snug underline decoration-[var(--cempasuchil)] decoration-4 underline-offset-4">
                        {business.address.street}
                        <br />
                        {business.address.city}, {business.address.region} {business.address.postalCode}
                      </a>
                    </address>
                    <button type="button" onClick={copy} className="chip mt-3 cursor-pointer !min-h-[44px]" aria-live="polite">
                      <CopyIcon />
                      {copied ? t.visit.copied : t.visit.copy}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>{t.visit.plusCode}</dt>
                  <dd className="font-mono text-[.95rem]">{business.plusCode}</dd>
                </div>
                <div>
                  <dt>{t.visit.hours}</dt>
                  <dd>
                    <div className="talavera-frame talavera-bg">
                      <div className="rounded-[4px] bg-[var(--paper)] p-4">
                        <Hours />
                      </div>
                    </div>
                  </dd>
                </div>
                <div>
                  <dt>{t.visit.phone}</dt>
                  <dd>
                    <a href={business.phone.tel} className="serif text-[1.45rem] font-semibold underline decoration-[var(--cempasuchil)] decoration-4 underline-offset-4">
                      {business.phone.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{t.visit.services}</dt>
                  <dd>
                    <ul className="m-0 flex flex-wrap gap-2 p-0" role="list">
                      {business.services.map((s) => {
                        const Icon = icons[s]
                        return (
                          <li key={s} className="chip">
                            <Icon />
                            {t.hero.subServices[s]}
                          </li>
                        )
                      })}
                    </ul>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn btn--blue" href={business.links.directions} target="_blank" rel="noopener noreferrer">
                  <PinIcon />
                  {t.actions.getDirections}
                </a>
                <a className="btn" href={business.phone.tel}>
                  <PhoneIcon />
                  {t.actions.call}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-6">
            <LazyScene
              className="sign-scene h-[230px] sm:h-[280px]"
              poster="posters/sign.webp"
              label={t.visit.signLabel}
              render={(active, onReady) => <SignScene active={active} showAbierto={status.known && status.open} onReady={onReady} />}
            />
            <div className="card overflow-hidden" style={{ transform: 'rotate(0.4deg)' }}>
              <iframe
                title={t.visit.mapTitle}
                src={business.links.mapEmbed}
                className="block h-[340px] w-full border-0 sm:h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
