import { business } from '../content/business'
import { useLang } from '../lib/LangContext'
import { Logo } from './Logo'
import { PapelPicado } from './PapelPicado'

export function Footer() {
  const { t } = useLang()
  const nap = `${business.name} · ${business.address.singleLine} · ${business.phone.display}`
  return (
    <footer className="relative border-t-2 border-ink bg-ink pb-28 pt-14 text-[var(--masa)] md:pb-12">
      <PapelPicado className="absolute inset-x-0 -top-[2px]" count={110} width={22} palette={['#e4007c', '#f2a900', '#3a7d44', '#1f4e9c', '#c1663c']} />
      <div className="wrap mt-6 grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
        <Logo size={96} title="Mago's Cafe" />
        <div>
          <p className="m-0 text-[1.05rem] font-semibold">
            {nap}
          </p>
          <p className="mt-2 text-[.95rem] opacity-90">
            <a href={business.links.googleMaps} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {t.footer.source}
            </a>
          </p>
          {business.social.length > 0 && (
            <ul className="mt-3 flex gap-4" role="list">
              {business.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {!business.isApprovedByOwner && <p className="mt-4 text-[.85rem] italic opacity-90">{t.footer.concept}</p>}
        </div>
      </div>
    </footer>
  )
}
