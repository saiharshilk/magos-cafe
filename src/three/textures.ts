import * as THREE from 'three'
import { FLAG_H, FLAG_W, PAPEL_MOTIFS, drawFlag } from '../lib/papel'

function canvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')!] as const
}

function tex(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  t.needsUpdate = true
  return t
}

/** Seeded RNG so textures are identical every render (stable posters). */
export function rng(seed = 1) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const cache = new Map<string, THREE.Texture>()
function cached<T extends THREE.Texture>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make())
  return cache.get(key) as T
}

/** Atlas of all papel picado motifs, one per column (white, alpha-cut). */
export const papelAtlas = () =>
  cached('papel', () => {
    const scale = 4
    const [c, ctx] = canvas(FLAG_W * scale * PAPEL_MOTIFS.length, FLAG_H * scale)
    PAPEL_MOTIFS.forEach((m, i) => drawFlag(ctx, m, i * FLAG_W * scale, 0, scale))
    const t = tex(c, false)
    t.generateMipmaps = true
    return t
  })

/** Soft round puff for steam. */
export const steamTexture = () =>
  cached('steam', () => {
    const [c, ctx] = canvas(128, 128)
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,255,255,0.9)')
    g.addColorStop(0.35, 'rgba(255,255,255,0.45)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
    return tex(c, false)
  })

/** Speckled clay albedo (barro), tinted by material color. */
export const clayTexture = (base = '#c1663c', seed = 3) =>
  cached('clay' + base + seed, () => {
    const [c, ctx] = canvas(256, 256)
    ctx.fillStyle = base
    ctx.fillRect(0, 0, 256, 256)
    const r = rng(seed)
    for (let i = 0; i < 2600; i++) {
      const l = r()
      ctx.fillStyle = l > 0.5 ? `rgba(255,220,180,${r() * 0.12})` : `rgba(60,20,10,${r() * 0.14})`
      ctx.fillRect(r() * 256, r() * 256, 1 + r() * 2.2, 1 + r() * 2.2)
    }
    // faint wheel lines
    for (let y = 0; y < 256; y += 6 + r() * 6) {
      ctx.fillStyle = `rgba(80,30,10,${0.03 + r() * 0.05})`
      ctx.fillRect(0, y, 256, 1)
    }
    const t = tex(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    return t
  })

/** Hule oilcloth for the tabletop: small flowers and limes on cream. */
export const huleTexture = () =>
  cached('hule', () => {
    const [c, ctx] = canvas(512, 512)
    ctx.fillStyle = '#f4e6cc'
    ctx.fillRect(0, 0, 512, 512)
    ctx.globalAlpha = 0.55
    const r = rng(11)
    const flower = (x: number, y: number, s: number, col: string) => {
      ctx.fillStyle = col
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2
        ctx.beginPath()
        ctx.arc(x + Math.cos(a) * s, y + Math.sin(a) * s, s * 0.75, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#f2a900'
      ctx.beginPath()
      ctx.arc(x, y, s * 0.55, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let gy = 0; gy < 4; gy++)
      for (let gx = 0; gx < 4; gx++) {
        const x = gx * 128 + 40 + (gy % 2) * 50
        const y = gy * 128 + 44
        flower(x % 512, y, 9, gx % 2 ? '#e4007c' : '#b3261e')
        ctx.fillStyle = '#3a7d44'
        ctx.beginPath()
        ctx.ellipse((x + 22) % 512, y + 16, 9, 4, 0.7, 0, Math.PI * 2)
        ctx.fill()
        // lime
        const lx = (x + 70) % 512
        const ly = y + 62
        ctx.fillStyle = '#3a7d44'
        ctx.beginPath()
        ctx.arc(lx, ly, 10, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#cfe08a'
        ctx.beginPath()
        ctx.arc(lx, ly, 7, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#1f4e9c'
        ctx.beginPath()
        ctx.arc((x + 100) % 512, y + 20 + r() * 8, 3, 0, Math.PI * 2)
        ctx.fill()
      }
    const t = tex(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(7, 3)
    return t
  })

/** Woven palm (tortillero). */
export const weaveTexture = () =>
  cached('weave', () => {
    const [c, ctx] = canvas(256, 256)
    const cell = 16
    for (let y = 0; y < 256; y += cell)
      for (let x = 0; x < 256; x += cell) {
        const odd = ((x + y) / cell) % 2 === 0
        const g = odd ? ctx.createLinearGradient(x, y, x + cell, y) : ctx.createLinearGradient(x, y, x, y + cell)
        g.addColorStop(0, '#b98a4a')
        g.addColorStop(0.5, '#e2c07e')
        g.addColorStop(1, '#a87a3c')
        ctx.fillStyle = g
        ctx.fillRect(x, y, cell, cell)
      }
    // colored band
    ctx.fillStyle = 'rgba(179,38,30,.75)'
    ctx.fillRect(0, 96, 256, 14)
    ctx.fillStyle = 'rgba(58,125,68,.75)'
    ctx.fillRect(0, 116, 256, 8)
    const t = tex(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(3, 1)
    return t
  })

/** Embroidered cloth (servilleta) over the tortillas. */
export const clothTexture = () =>
  cached('cloth', () => {
    const [c, ctx] = canvas(256, 256)
    ctx.fillStyle = '#fbf6ec'
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = '#b3261e'
    ctx.fillRect(0, 20, 256, 6)
    ctx.fillRect(0, 230, 256, 6)
    ctx.fillRect(20, 0, 6, 256)
    ctx.fillRect(230, 0, 6, 256)
    // cross-stitch flowers
    const stitch = (x: number, y: number, col: string) => {
      ctx.fillStyle = col
      for (const [dx, dy] of [[0, -6], [6, 0], [0, 6], [-6, 0], [0, 0]]) ctx.fillRect(x + dx - 2, y + dy - 2, 4, 4)
    }
    for (let i = 0; i < 6; i++) {
      stitch(60 + i * 28, 60, i % 2 ? '#1f4e9c' : '#e4007c')
      stitch(60 + i * 28, 196, i % 2 ? '#e4007c' : '#3a7d44')
    }
    return tex(c)
  })

/** Tortilla with toasted spots. */
export const tortillaTexture = () =>
  cached('tortilla', () => {
    const [c, ctx] = canvas(256, 256)
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128)
    g.addColorStop(0, '#f1dca6')
    g.addColorStop(1, '#e2c27f')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
    const r = rng(7)
    for (let i = 0; i < 70; i++) {
      const x = r() * 256
      const y = r() * 256
      const s = 2 + r() * 7
      const gg = ctx.createRadialGradient(x, y, 0, x, y, s)
      gg.addColorStop(0, 'rgba(110,60,20,.55)')
      gg.addColorStop(1, 'rgba(110,60,20,0)')
      ctx.fillStyle = gg
      ctx.fillRect(x - s, y - s, s * 2, s * 2)
    }
    return tex(c)
  })

/**
 * Talavera glaze for a lathe plate. Lathe UVs: u = around, v = along profile (center → rim → underside).
 * So horizontal bands in the canvas become concentric rings on the plate.
 */
export const talaveraPlateTexture = () =>
  cached('talaveraPlate', () => {
    const W = 1024
    const H = 512
    const [c, ctx] = canvas(W, H)
    ctx.fillStyle = '#fbf8f2'
    ctx.fillRect(0, 0, W, H)
    const blue = '#1f4e9c'
    const yellow = '#f2a900'
    const green = '#3a7d44'
    // center rosette band (v 0..0.12)
    ctx.fillStyle = yellow
    ctx.fillRect(0, 0, W, 18)
    ctx.fillStyle = blue
    ctx.fillRect(0, 18, W, 10)
    // petals band (v 0.1..0.35): repeating petal shapes → radial petals on plate
    const n = 16
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * (W / n)
      ctx.fillStyle = blue
      ctx.beginPath()
      ctx.moveTo(x, 34)
      ctx.quadraticCurveTo(x + 26, 100, x, 160)
      ctx.quadraticCurveTo(x - 26, 100, x, 34)
      ctx.fill()
      ctx.fillStyle = yellow
      ctx.beginPath()
      ctx.arc(x, 112, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = green
      ctx.beginPath()
      ctx.ellipse(x + W / n / 2, 150, 7, 14, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // rim bands (v 0.35..0.55)
    ctx.fillStyle = blue
    ctx.fillRect(0, 184, W, 6)
    for (let i = 0; i < 48; i++) {
      const x = (i + 0.5) * (W / 48)
      ctx.beginPath()
      ctx.arc(x, 212, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillRect(0, 232, W, 14)
    ctx.fillStyle = yellow
    ctx.fillRect(0, 246, W, 6)
    // underside — plain glaze with blue line
    ctx.fillStyle = blue
    ctx.fillRect(0, 300, W, 4)
    const t = tex(c)
    t.wrapS = THREE.RepeatWrapping
    return t
  })

/** Painted lettering for the storefront sign. Call after the Shrikhand font has loaded. */
export function signTexture(w = 1024, h = 420) {
  return cached('sign', () => {
    const [c, ctx] = canvas(w, h)
    // sun-faded painted board
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#f8eedb')
    g.addColorStop(1, '#efdcbb')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const r = rng(5)
    for (let i = 0; i < 1500; i++) {
      ctx.fillStyle = `rgba(120,80,40,${r() * 0.06})`
      ctx.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3)
    }
    // border stripes
    ctx.strokeStyle = '#b3261e'
    ctx.lineWidth = 14
    ctx.strokeRect(22, 22, w - 44, h - 44)
    ctx.strokeStyle = '#1f4e9c'
    ctx.lineWidth = 5
    ctx.strokeRect(44, 44, w - 88, h - 88)
    // corner flourishes
    ctx.fillStyle = '#f2a900'
    for (const [x, y] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
      ctx.beginPath()
      ctx.arc(x, y, 12, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.font = '170px Shrikhand, Georgia, serif'
    const tx = w / 2
    const ty = h * 0.62
    // drop shadow
    ctx.fillStyle = '#221a16'
    ctx.fillText("Mago's", tx + 9, ty + 9)
    ctx.lineWidth = 14
    ctx.strokeStyle = '#fffaf0'
    ctx.lineJoin = 'round'
    ctx.strokeText("Mago's", tx, ty)
    ctx.fillStyle = '#b3261e'
    ctx.fillText("Mago's", tx, ty)
    ctx.font = '600 52px "Work Sans Variable", "Work Sans", sans-serif'
    ctx.fillStyle = '#1f4e9c'
    ctx.save()
    ctx.letterSpacing = '22px'
    ctx.fillText('C A F E', tx + 10, h * 0.84)
    ctx.restore()
    return tex(c)
  })
}

/** Painted "Abierto" plaque. */
export const abiertoTexture = () =>
  cached('abierto', () => {
    const [c, ctx] = canvas(512, 160)
    ctx.fillStyle = '#3a7d44'
    ctx.fillRect(0, 0, 512, 160)
    ctx.strokeStyle = '#fffaf0'
    ctx.lineWidth = 6
    ctx.strokeRect(14, 14, 484, 132)
    ctx.textAlign = 'center'
    ctx.font = '96px Shrikhand, Georgia, serif'
    ctx.fillStyle = '#221a16'
    ctx.fillText('Abierto', 260, 114)
    ctx.fillStyle = '#fffaf0'
    ctx.fillText('Abierto', 256, 110)
    return tex(c)
  })

/** Red guisado surface: mottled chile sauce with meat pieces and oil glints. */
export const guisadoTexture = () =>
  cached('guisado', () => {
    const [c, ctx] = canvas(512, 512)
    ctx.fillStyle = '#9a2512'
    ctx.fillRect(0, 0, 512, 512)
    const r = rng(17)
    for (let i = 0; i < 260; i++) {
      const x = r() * 512
      const y = r() * 512
      const s = 6 + r() * 26
      const g = ctx.createRadialGradient(x, y, 0, x, y, s)
      const dark = r() > 0.5
      g.addColorStop(0, dark ? 'rgba(90,20,8,.5)' : 'rgba(200,70,30,.45)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - s, y - s, s * 2, s * 2)
    }
    // meat chunks
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = r() > 0.5 ? '#6e2410' : '#7d3016'
      ctx.beginPath()
      ctx.ellipse(r() * 512, r() * 512, 6 + r() * 10, 4 + r() * 7, r() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    // oil glints
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(242,150,40,${0.25 + r() * 0.35})`
      ctx.beginPath()
      ctx.arc(r() * 512, r() * 512, 1.5 + r() * 4, 0, Math.PI * 2)
      ctx.fill()
    }
    return tex(c)
  })
