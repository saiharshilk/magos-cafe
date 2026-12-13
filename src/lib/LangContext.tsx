import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { strings, type Lang, type Strings } from '../content/i18n'

const KEY = 'magos-lang'

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'es' || q === 'en') return q
    const saved = window.localStorage.getItem(KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    /* storage blocked — fall through */
  }
  return 'en'
}

interface Ctx {
  lang: Lang
  t: Strings
  setLang: (l: Lang) => void
  /** BCP-47 tag for lang attributes */
  tag: 'en' | 'es-MX'
}

const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      window.localStorage.setItem(KEY, l)
    } catch {
      /* ignore */
    }
    try {
      const url = new URL(window.location.href)
      if (l === 'es') url.searchParams.set('lang', 'es')
      else url.searchParams.delete('lang')
      window.history.replaceState(null, '', url)
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    const t = strings[lang]
    document.documentElement.lang = lang === 'es' ? 'es-MX' : 'en'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang])

  const value = useMemo<Ctx>(() => ({ lang, t: strings[lang], setLang, tag: lang === 'es' ? 'es-MX' : 'en' }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const c = useContext(LangContext)
  if (!c) throw new Error('useLang outside provider')
  return c
}
