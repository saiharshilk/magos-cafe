/** Sanity test for the open/closed logic. Run: npm run test:hours */
import { business } from '../src/content/business'
import { getOpenStatus } from '../src/lib/hours'

let fail = 0
const check = (label: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) fail++
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}: ${JSON.stringify(got)}${ok ? '' : ' (want ' + JSON.stringify(want) + ')'}`)
}

// 1. While hours are TODO, status is unknown (badge hidden).
check('TODO hours → unknown', getOpenStatus(new Date('2026-12-12T15:00:00Z')), { known: false })

// 2. With sample hours (test only — not real data).
business.hours = {
  mon: [{ open: '07:00', close: '15:00' }],
  tue: [{ open: '07:00', close: '15:00' }],
  wed: [{ open: '07:00', close: '15:00' }],
  thu: [{ open: '07:00', close: '15:00' }],
  fri: [{ open: '07:00', close: '15:00' }],
  sat: [{ open: '07:00', close: '15:00' }],
  sun: 'closed',
}
// Sat 2026-12-12 09:00 CST = 15:00 UTC
check('Sat 9:00 CST open', getOpenStatus(new Date('2026-12-12T15:00:00Z')), { known: true, open: true, closesAt: '15:00' })
// Sat 15:30 CST = 21:30 UTC → closed, next Mon 07:00
check('Sat 15:30 CST closed', getOpenStatus(new Date('2026-12-12T21:30:00Z')), { known: true, open: false, nextOpen: { day: 'mon', at: '07:00' } })
// Fri 06:59 CST = 12:59 UTC → closed, opens today 07:00
check('Fri 6:59 CST closed', getOpenStatus(new Date('2026-12-11T12:59:00Z')), { known: true, open: false, nextOpen: { day: 'fri', at: '07:00' } })
// DST: Wed 2026-07-15 14:59 CDT = 19:59 UTC → open
check('Summer CDT 14:59 open', getOpenStatus(new Date('2026-07-15T19:59:00Z')), { known: true, open: true, closesAt: '15:00' })
// 2026-12-12 05:30 UTC is still Fri 23:30 in Chicago → closed, next Sat 07:00
check('UTC Sat but Chicago Fri night', getOpenStatus(new Date('2026-12-12T05:30:00Z')), { known: true, open: false, nextOpen: { day: 'sat', at: '07:00' } })

process.exit(fail ? 1 : 0)
