/** Shared pointer / device-tilt / scroll inputs for the 3D scenes (module singletons, no re-renders). */
export const input = {
  pointer: { x: 0, y: 0 },
  tilt: { x: 0, y: 0, active: false },
  heroScroll: 0,
}

let started = false
export function startInputListeners() {
  if (started || typeof window === 'undefined') return
  started = true
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      input.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      input.pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
  const onScroll = () => {
    input.heroScroll = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight * 0.9)))
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

function onOrient(e: DeviceOrientationEvent) {
  if (e.gamma == null || e.beta == null) return
  input.tilt.active = true
  input.tilt.x = Math.max(-1, Math.min(1, e.gamma / 30))
  input.tilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30))
}

type IOSOrientation = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<'granted' | 'denied'> }

/** True on iOS Safari where motion access needs an explicit tap. */
export function tiltNeedsPermission() {
  return typeof window !== 'undefined' && typeof (window.DeviceOrientationEvent as IOSOrientation | undefined)?.requestPermission === 'function'
}

export function enableTiltAuto() {
  if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window) || tiltNeedsPermission()) return
  if (!window.matchMedia('(pointer: coarse)').matches) return
  window.addEventListener('deviceorientation', onOrient, { passive: true })
}

export async function requestTilt(): Promise<boolean> {
  try {
    const res = await (window.DeviceOrientationEvent as IOSOrientation).requestPermission!()
    if (res === 'granted') {
      window.addEventListener('deviceorientation', onOrient, { passive: true })
      return true
    }
  } catch {
    /* denied */
  }
  return false
}
