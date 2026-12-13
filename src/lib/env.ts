import { useEffect, useRef, useState } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fn = () => setReduced(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return reduced
}

let webglCache: boolean | null = null
export function hasWebGL(): boolean {
  if (webglCache !== null) return webglCache
  try {
    const c = document.createElement('canvas')
    webglCache = !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    webglCache = false
  }
  return webglCache
}

/** Low-power heuristics: Save-Data, very few cores, or ?no3d in the URL (for testing). */
export function isLowPower(): boolean {
  try {
    if (new URLSearchParams(window.location.search).has('no3d')) return true
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    if (nav.connection?.saveData) return true
    if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return true
    if (nav.deviceMemory && nav.deviceMemory <= 2) return true
  } catch {
    /* ignore */
  }
  return false
}

/** Should 3D render at all? */
export function use3DAllowed() {
  const reduced = usePrefersReducedMotion()
  const [ok] = useState(() => typeof window !== 'undefined' && hasWebGL() && !isLowPower())
  return ok && !reduced
}

/** Tracks whether an element is on screen. `once` latches true after first sight. */
export function useInView<T extends Element>(rootMargin = '200px', once = false) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) setInView(false)
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin, once])
  return [ref, inView] as const
}

/** Resolves after first paint + idle, so 3D never blocks LCP. */
export function useAfterFirstPaint(delay = 0) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let id: number | undefined
    const go = () => {
      id = window.setTimeout(() => setReady(true), delay)
    }
    if (document.readyState === 'complete') requestAnimationFrame(() => requestAnimationFrame(go))
    else window.addEventListener('load', go, { once: true })
    return () => {
      window.removeEventListener('load', go)
      if (id) clearTimeout(id)
    }
  }, [delay])
  return ready
}
