import { business, hasRealHours, type DayKey, type TimeRange } from '../content/business'

const DAY_ORDER: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

/** Current weekday + minutes-since-midnight in the business time zone. */
export function nowInZone(date = new Date(), timeZone = business.timeZone): { day: DayKey; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const wd = parts.find((p) => p.type === 'weekday')!.value.toLowerCase().slice(0, 3) as DayKey
  const h = Number(parts.find((p) => p.type === 'hour')!.value) % 24
  const m = Number(parts.find((p) => p.type === 'minute')!.value)
  return { day: wd, minutes: h * 60 + m }
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function formatTime(hhmm: string, lang: 'en' | 'es'): string {
  const [h, m] = hhmm.split(':').map(Number)
  if (lang === 'es') return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`
  return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'AM' : 'PM'}`
}

export type OpenStatus =
  | { known: false }
  | { known: true; open: true; closesAt: string }
  | { known: true; open: false; nextOpen?: { day: DayKey; at: string } }

/** Open/closed status in America/Chicago. Returns {known:false} while hours are TODO. */
export function getOpenStatus(date = new Date()): OpenStatus {
  if (!hasRealHours() || !business.hours) return { known: false }
  const hours = business.hours
  const { day, minutes } = nowInZone(date)
  const today = hours[day]
  if (Array.isArray(today)) {
    for (const r of today as TimeRange[]) {
      const o = toMin(r.open)
      let c = toMin(r.close)
      if (c <= o) c += 24 * 60 // past midnight
      if (minutes >= o && minutes < c) return { known: true, open: true, closesAt: r.close }
    }
  }
  // Also handle a range from yesterday that runs past midnight.
  const yIdx = (DAY_ORDER.indexOf(day) + 6) % 7
  const yesterday = hours[DAY_ORDER[yIdx]]
  if (Array.isArray(yesterday)) {
    for (const r of yesterday) {
      const o = toMin(r.open)
      const c = toMin(r.close)
      if (c <= o && minutes < c) return { known: true, open: true, closesAt: r.close }
    }
  }
  // Find next opening.
  const idx = DAY_ORDER.indexOf(day)
  for (let i = 0; i < 7; i++) {
    const d = DAY_ORDER[(idx + i) % 7]
    const ranges = hours[d]
    if (!Array.isArray(ranges)) continue
    const sorted = [...ranges].sort((a, b) => toMin(a.open) - toMin(b.open))
    for (const r of sorted) {
      if (i === 0 && toMin(r.open) <= minutes) continue
      return { known: true, open: false, nextOpen: { day: d, at: r.open } }
    }
  }
  return { known: true, open: false }
}
