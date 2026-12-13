/**
 * Original papel picado cut patterns, defined once as SVG path data so the same
 * designs are used by the SVG dividers (DOM) and by the 3D banners (canvas → texture).
 * Flag coordinate space: 60 × 76. Top hem 0–7, body 7–66, fringe 66–76.
 */
export type PapelMotif = 'flower' | 'bird' | 'cup' | 'chile' | 'M'

export const FLAG_W = 60
export const FLAG_H = 76

const f = (n: number) => +n.toFixed(2)

/** Outer flag silhouette with a scalloped/zig-zag fringe at the bottom. */
export function flagOutline(): string {
  let d = `M0 0 H${FLAG_W} V66`
  const teeth = 10
  const w = FLAG_W / teeth
  for (let i = teeth - 1; i >= 0; i--) {
    const x0 = (i + 1) * w
    const xm = x0 - w / 2
    d += ` L${f(xm)} ${i % 2 ? 76 : 73} L${f(x0 - w)} 66`
  }
  return d + ' Z'
}

function circle(cx: number, cy: number, r: number) {
  return `M${f(cx - r)} ${f(cy)} a${r} ${r} 0 1 0 ${f(2 * r)} 0 a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`
}
function diamond(cx: number, cy: number, rx: number, ry: number) {
  return `M${f(cx)} ${f(cy - ry)} L${f(cx + rx)} ${f(cy)} L${f(cx)} ${f(cy + ry)} L${f(cx - rx)} ${f(cy)}Z`
}
function petal(cx: number, cy: number, angle: number, len: number, wid: number) {
  const ca = Math.cos(angle)
  const sa = Math.sin(angle)
  const tip = [cx + ca * len, cy + sa * len]
  const c1 = [cx + ca * len * 0.5 - sa * wid, cy + sa * len * 0.5 + ca * wid]
  const c2 = [cx + ca * len * 0.5 + sa * wid, cy + sa * len * 0.5 - ca * wid]
  return `M${f(cx + ca * 3)} ${f(cy + sa * 3)} Q${f(c1[0])} ${f(c1[1])} ${f(tip[0])} ${f(tip[1])} Q${f(c2[0])} ${f(c2[1])} ${f(cx + ca * 3)} ${f(cy + sa * 3)}Z`
}

/** Perforated frame shared by all motifs. */
function frame(): string[] {
  const out: string[] = []
  for (let x = 6; x <= 54; x += 6) {
    out.push(diamond(x, 11.5, 1.8, 2.2))
    out.push(diamond(x, 61, 1.8, 2.2))
  }
  for (let y = 18; y <= 54; y += 6) {
    out.push(diamond(5, y, 1.6, 2))
    out.push(diamond(55, y, 1.6, 2))
  }
  // tiny drops in fringe teeth
  for (let i = 0; i < 10; i++) out.push(circle(3 + i * 6, 69.2, 0.9))
  return out
}

const CX = 30
const CY = 36

function motif(m: PapelMotif): string[] {
  switch (m) {
    case 'flower': {
      const p: string[] = []
      for (let i = 0; i < 8; i++) p.push(petal(CX, CY, (i / 8) * Math.PI * 2 - Math.PI / 2, 15, 4.6))
      p.push(circle(CX, CY, 2))
      // leaf corners
      p.push(petal(12, 54, -Math.PI * 0.25, 9, 3), petal(48, 54, -Math.PI * 0.75, 9, 3))
      p.push(petal(12, 19, Math.PI * 0.25, 7, 2.5), petal(48, 19, Math.PI * 0.75, 7, 2.5))
      return p
    }
    case 'bird':
      return [
        // stylized bird body, wing, tail — original silhouette
        'M15 40 Q20 30 31 31 Q38 31.5 42 26 Q44 23.5 47 24 L45 27 Q46 33 40 39 Q34 45 24 44 L14 49 Q16 45 15 40Z',
        'M24 36 Q30 29 38 33 Q33 39 24 36Z',
        circle(44.2, 26.2, 0.9),
        // branch & leaves
        'M10 53 Q30 49 50 53 L50 54.5 Q30 51 10 54.5Z',
        petal(20, 52, Math.PI * 1.25, 6, 2.2),
        petal(38, 52, -Math.PI * 0.3, 6, 2.2),
        circle(30, 16.5, 2.2),
        circle(21, 18, 1.4),
        circle(39, 18, 1.4),
      ]
    case 'cup':
      return [
        // coffee cup + saucer + steam (cut as negative space)
        'M17 33 H41 Q41 47 34 50 H24 Q17 47 17 33Z',
        'M41 36 Q48 36 47 41 Q46 45 39.5 45 L40 42.5 Q44 42.5 44.3 40.5 Q44.5 38.5 41 38.8Z',
        'M13 52 H45 Q43 55.5 29 55.5 Q15 55.5 13 52Z',
        'M23 29 Q20.5 25 23 21.5 Q25.5 18 23.2 14.5 L24.8 14 Q27.5 18 25 22 Q22.6 25.5 24.8 28.6Z',
        'M30.5 29 Q28 25 30.5 21.5 Q33 18 30.7 14.5 L32.3 14 Q35 18 32.5 22 Q30.1 25.5 32.3 28.6Z',
      ]
    case 'chile':
      return [
        // chile pod with stem, and two small hearts
        'M22 25 Q14 38 22 50 Q30 60 44 56 Q34 52 30 44 Q27 37 29 29 Q27 24 22 25Z',
        'M24 24.5 Q24 19 29 17 L30 18.6 Q26.5 20.2 26.4 24Z',
        'M46 24 q-3 -4 -6 -1 q-2 3 6 9 q8 -6 6 -9 q-3 -3 -6 1z',
        'M44 40 q-2 -2.6 -4 -.7 q-1.3 2 4 6 q5.3 -4 4 -6 q-2 -1.9 -4 .7z',
      ]
    case 'M':
      return [
        // Rótulo-ish letter M with a flourish
        'M15 50 L15 22 L22 22 L30 36 L38 22 L45 22 L45 50 L39 50 L39 33 L31.5 45 L28.5 45 L21 33 L21 50Z',
        'M11 55 Q30 59 49 55 L49 56.6 Q30 61 11 56.6Z',
        circle(30, 16, 2),
        diamond(14, 16, 2, 2.6),
        diamond(46, 16, 2, 2.6),
      ]
  }
}

/** All cutouts for a motif (frame + central motif). */
export function cutouts(m: PapelMotif): string[] {
  return [...frame(), ...motif(m)]
}

export const PAPEL_COLORS = ['#e4007c', '#f2a900', '#1f4e9c', '#3a7d44', '#b3261e', '#c1663c']
export const PAPEL_MOTIFS: PapelMotif[] = ['flower', 'bird', 'cup', 'chile', 'M']

/** Draws a flag into a 2D canvas context (for 3D textures). White fill, alpha cut. */
export function drawFlag(ctx: CanvasRenderingContext2D, m: PapelMotif, x: number, y: number, scale: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = '#ffffff'
  ctx.fill(new Path2D(flagOutline()))
  ctx.globalCompositeOperation = 'destination-out'
  for (const d of cutouts(m)) ctx.fill(new Path2D(d))
  // fold line under hem
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = 'rgba(0,0,0,0.12)'
  ctx.fillRect(0, 6.2, FLAG_W, 0.8)
  ctx.restore()
}
