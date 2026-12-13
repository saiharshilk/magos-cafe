import { Component, Suspense, useCallback, useState, type ReactNode } from 'react'
import { asset } from '../content/business'
import { use3DAllowed, useAfterFirstPaint, useInView } from '../lib/env'

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(e: unknown) {
    console.warn('3D scene disabled:', e)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/**
 * Poster-first 3D slot. Shows a static poster immediately; mounts the lazy Canvas only
 * after first paint, when on screen, and only if WebGL + motion are allowed.
 * The canvas is paused (`active=false`) while offscreen.
 */
export function LazyScene({
  poster,
  posterTall,
  label,
  className = '',
  priority = false,
  render,
}: {
  poster: string
  posterTall?: string
  label: string
  className?: string
  priority?: boolean
  render: (active: boolean, onReady: () => void) => ReactNode
}) {
  const allowed = use3DAllowed()
  const painted = useAfterFirstPaint(priority ? 150 : 0)
  const [ref, inView] = useInView<HTMLDivElement>('250px')
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  if (allowed && painted && inView && !mounted) setMounted(true)
  const onReady = useCallback(() => setReady(true), [])

  return (
    <div ref={ref} className={`scene ${className}`} role="img" aria-label={label}>
      <picture>
        {posterTall && <source media="(max-aspect-ratio: 19/20)" srcSet={asset(posterTall)} />}
        <img
          className="poster"
          src={asset(poster)}
          alt=""
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </picture>
      {mounted && (
        <div className={`canvas-host ${ready ? 'is-ready' : ''}`} aria-hidden>
          <SceneBoundary>
            <Suspense fallback={null}>{render(inView, onReady)}</Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
