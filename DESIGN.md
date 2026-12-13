# Mago's Cafe — Design System: "Fonda de Barrio"

## Concept
A humble, sunlit Mexican home kitchen and the hand-painted storefront out front. Eight in the
morning, light coming in sideways through a window, a cazuela on the stove, café de olla in a clay
jarrito, papel picado overhead. Handmade, warm, bright, generous — like eating at your tía's table.
Proud of being bare-bones. Never slick, never a "fiesta" cartoon.

The page reads top to bottom like walking in: the kitchen (hero) → what's cooking (favorites) →
the counter where the menu lives → the sign on the wall ("Como en casa") → order tickets people left
(reviews) → the storefront and the street (visit).

## Honesty rules (design consequences)
- Every fact comes from `src/content/business.ts`. Components never hard-code facts.
- TODO values degrade: hidden element, or "Call us for details / Llámenos".
- No photos until the owner supplies them. Photo slots render a painted "Photo coming soon /
  Foto próximamente" plate.
- Concept-site footer line + `noindex` both follow `isApprovedByOwner`.

## Motif library
| Motif | Where | Notes |
|---|---|---|
| Papel picado | Hero ceiling (3D), section dividers (SVG), footer border | Original cut patterns: flower, bird, coffee cup, chile, letter "M". Colors rosa / cempasúchil / talavera / nopal. |
| Talavera tile | Hours table background, favorites card borders, 3D plate | Original 8-point star + petal geometry in cobalt on white. |
| Rótulo lettering | Section headers, "Como en casa" sign, buttons, logo | Shrikhand with layered `text-shadow` (outline + offset drop shadow) like brush-painted walls. |
| Hule (oilcloth) | Menu section background | Small repeating flower + lime print, low contrast. |
| Comanda ticket | Review cards | Lined paper, torn top edge (CSS mask), Caveat in carbon blue (#2B3A8C). |
| Barro / petate | Accents: chips, plate rims, footer weave | Terracotta gradients and a woven SVG pattern. |
| Logo | Nav + footer + OG | Circular painted badge: "Mago's" in rótulo lettering, steaming cazuela, ring text "Cafe · Dallas, TX". |

Rule: no screen shows more than two motifs at full strength.

**Strictly avoided:** sombreros, mustaches, cactus clip art, novelty "Mexican" typefaces,
calaveras, copied Lotería art.

## Color tokens (`src/theme/tokens.css`)
| Token | Hex | Use |
|---|---|---|
| `--masa` | #F6EBD9 | Page background |
| `--masa-deep` | #EEDDC2 | Alternate section background |
| `--ink` | #221A16 | Body text (15.6:1 on masa) |
| `--ink-soft` | #4A3C33 | Secondary text (9:1 on masa) |
| `--chile` | #B3261E | Primary buttons, rótulo fill (6.2:1 on masa — OK for text) |
| `--rosa` | #E4007C | Accent, large type only |
| `--cempasuchil` | #F2A900 | Accent, papel picado, highlights (never body text) |
| `--talavera` | #1F4E9C | Secondary buttons, tiles (7.4:1 on masa) |
| `--nopal` | #3A7D44 | Chips, papel picado (4.6:1 on masa — large/bold only) |
| `--barro` | #C1663C | Clay accents (decorative) |
| `--carbon` | #2B3A8C | Comanda handwriting |

## Typography
- Display / rótulo: **Shrikhand** — headings, logo, sign.
- Editorial serif: **Fraunces** (opsz 9–144, soft) — dish names, subheads.
- Handwritten: **Caveat** — comanda cards, notes ("¡Recién hecho!").
- Body: **Work Sans** 400/500/600.

Type scale (fluid, `clamp`):
| Step | Size | Use |
|---|---|---|
| display | clamp(3.5rem, 12vw, 9.5rem) | Hero "Mago's Cafe" |
| h2 | clamp(2.4rem, 6vw, 4.5rem) | Section titles (primary language) |
| h2-sub | clamp(1rem, 2vw, 1.25rem) Fraunces italic | Section title in the other language |
| h3 | clamp(1.5rem, 3vw, 2.1rem) Fraunces | Dish names |
| body | 1.0625rem / 1.6 | Copy |
| small | 0.875rem | Notes, attributions |

Bilingual headings: in EN mode the English title is large and Spanish sits beneath; in ES mode they
swap. All Spanish carries `lang="es-MX"`.

## Layout & texture
- Warm cream base, asymmetric 12-col editorial grid, max width 1240px, generous whitespace.
- Grain overlay: SVG turbulence noise, opacity 0.05, `pointer-events: none`, decorative.
- Cards: 8px radius, 1.5px ink border, paper shadow `0 2px 0 ink/10%, 0 12px 24px -12px ink/25%`,
  tilt between -0.5° and 1°.
- Buttons: painted plates — chile or talavera fill, cream Shrikhand label, inner 2px cream outline
  inset 4px; press = "stamp" (scale .96, shadow collapses) in 120ms.
- Icons: hand-drawn SVGs (cazuela, comal, jarrito, coffee cup, chile, phone, pin).
- Tap targets ≥ 44px. Visible focus ring: 3px cempasúchil + 2px ink offset.

## Motion
- Load: papel picado drops from above with a spring (stiffness 120, damping 14), then sways
  (CSS keyframes, 6s ambient loop). Hero headline: SVG stroke reveal (500ms), then fill.
- Scroll: sections rise 24px + fade (400ms). Hero steam intensity tied to scroll progress;
  tortilla puffs on scroll.
- Hover: cards lift 4px (plate pick-up); buttons stamp.
- All transitions < 600ms except ambient loops. `prefers-reduced-motion` → everything static,
  posters only.

## 3D plan
All geometry is procedural (LatheGeometry, ExtrudeGeometry, shaders). No external models.

### Hero — "La cocina de Mago's"
- Cazuela: lathe profile, terracotta `MeshStandardMaterial` with noise-driven roughness via
  `onBeforeCompile`, glossy glazed rim ring, two loop handles (torus).
- Guisado: disc with displacement shader (layered sine + noise), "bubble" pops from a time-hashed
  cell pattern; deep red-orange.
- Comal: thin black cylinder + handle stubs; tortilla disc with vertex puff driven by a uniform
  bound to scroll.
- Tortillero: woven cylinder (procedural stripe shader in palm tones) with a cloth draped over
  (displaced plane) and visible tortilla stack.
- Jarrito: lathe mug + handle, café de olla surface, thin steam.
- Papel picado: 4 strings × 7 flags, `InstancedMesh` of subdivided planes with an alpha texture
  drawn on a canvas (original patterns), wind vertex shader, per-instance color.
- Steam: instanced soft sprites (canvas radial gradient), noise drift, additive, intensity uniform.
- Light: warm key #FFD39A directional from window side with soft shadows off (cheap), hemisphere
  fill cream/barro, ACES tone mapping, bloom luminanceThreshold 0.85 intensity 0.35.
- Interaction: pointer parallax (desktop), device tilt (mobile, iOS permission button),
  hover → tooltip "Cazuela · Clay pot".
- Budget: < 40k triangles.

### Favorites pedestal
- Talavera plate (lathe, canvas-drawn tile texture) on a slow turntable. Dish swaps with carousel
  index: menudo bowl + steam, chile relleno, huevos rancheros, breakfast taco; other dishes reuse
  the closest model (fallback: guisado bowl). ~10k tris.

### Visit — storefront sign
- Extruded rounded plaque with painted "Mago's Cafe" (canvas texture with rótulo-style lettering),
  iron bracket, chains; swings with a damped sine. "Abierto" plaque only when `hasRealHours`.

### Performance
- Every Canvas lazy-loaded (`React.lazy`) after first paint and only when in view
  (IntersectionObserver). Static poster `<img>` underneath shown immediately; canvas fades in.
- DPR ≤ 1.75, `frameloop` switches to `"never"` offscreen, instancing for flags/steam.
- Reduced motion / no WebGL / Save-Data → posters + CSS papel picado (sway disabled for reduced
  motion).
