/**
 * Regenerates the static 3D posters. Needs the dev server running (npm run dev) and
 * Google Chrome installed. One-off tool deps: npm i --no-save puppeteer-core
 * Usage: node scripts/posters.mjs <outDir>   (writes .png + .webp via cwebp; copy og.png to public/)
 */
import puppeteer from 'puppeteer-core'
import { execFileSync } from 'node:child_process'
const OUT = process.argv[2]
const BASE = 'http://localhost:5173/magos-cafe/'
const jobs = [
  ['hero-wide', 1600, 900, 'webp', false],
  ['hero-tall', 600, 1480, 'webp', false],
  ...['menudo', 'chileRelleno', 'huevosRancheros', 'taco', 'guisado', 'enchiladas', 'porkChop'].map((m) => [`dish-${m}`, 640, 640, 'webp', true]),
  ['sign', 1000, 400, 'webp', true],
  ['og', 1200, 630, 'png', false],
]
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'],
})
for (const [which, w, h, fmt, transparent] of jobs) {
  const page = await browser.newPage()
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 })
  await page.goto(`${BASE}?poster=${which}`, { waitUntil: 'networkidle0' })
  await page.waitForFunction('window.__posterReady === true', { timeout: 60000 })
  await new Promise((r) => setTimeout(r, 400))
  const png = `${OUT}/${which}.png`
  await page.screenshot({ path: png, omitBackground: transparent })
  if (fmt === 'webp') {
    execFileSync('cwebp', ['-q', which.startsWith('hero') ? '72' : '78', '-alpha_q', '90', '-m', '6', png, '-o', `${OUT}/${which}.webp`], { stdio: 'ignore' })
  }
  console.log('done', which)
  await page.close()
}
// apple touch icon from the logo
const page = await browser.newPage()
await page.setViewport({ width: 180, height: 180 })
await page.goto(`${BASE}favicon.svg`)
await page.screenshot({ path: `${OUT}/apple-touch-icon.png` })
await browser.close()
