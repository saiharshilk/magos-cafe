import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { PAPEL_MOTIFS } from '../lib/papel'
import { clayTexture, papelAtlas, rng, steamTexture } from './textures'

/* ───────────────────────── Papel picado banners ───────────────────────── */

const FLAG_W3 = 0.34
const FLAG_H3 = FLAG_W3 * (76 / 60)

const papelVert = /* glsl */ `
  attribute float aMotif;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uWind;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vShade;
  void main() {
    vec3 p = position;
    float hang = clamp(-p.y / ${FLAG_H3.toFixed(4)}, 0.0, 1.0);
    float w = sin(uTime * 1.6 + aPhase + p.x * 3.0) * 0.09 + sin(uTime * 2.9 + aPhase * 1.7) * 0.035;
    p.z += w * hang * hang * uWind;
    p.x += sin(uTime * 1.1 + aPhase) * 0.025 * hang * uWind;
    vUv = vec2((uv.x + aMotif) / ${PAPEL_MOTIFS.length.toFixed(1)}, uv.y);
    vColor = aColor;
    vShade = 0.82 + 0.18 * cos(uTime * 1.6 + aPhase + p.x * 3.0) * hang;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  }
`
const papelFrag = /* glsl */ `
  uniform sampler2D uAtlas;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vShade;
  void main() {
    float a = texture2D(uAtlas, vUv).a;
    if (a < 0.5) discard;
    // translucent tissue paper: a touch brighter toward the light
    gl_FragColor = vec4(vColor * vShade * 1.05, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export interface BannerString {
  from: [number, number, number]
  to: [number, number, number]
  sag: number
  count: number
}

/** Strings of papel picado as one InstancedMesh + thin tube strings. */
export function PapelBanners({ strings, colors, wind = 1, animate = true }: { strings: BannerString[]; colors: string[]; wind?: number; animate?: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const total = strings.reduce((n, s) => n + s.count, 0)

  const { geometry, matrices, tubes } = useMemo(() => {
    const g = new THREE.PlaneGeometry(FLAG_W3, FLAG_H3, 5, 8)
    g.translate(0, -FLAG_H3 / 2, 0) // hang from top edge
    const motif = new Float32Array(total)
    const phase = new Float32Array(total)
    const col = new Float32Array(total * 3)
    const mats: THREE.Matrix4[] = []
    const tubeGeos: THREE.TubeGeometry[] = []
    const r = rng(42)
    let k = 0
    const tmp = new THREE.Object3D()
    const c = new THREE.Color()
    strings.forEach((s, si) => {
      const a = new THREE.Vector3(...s.from)
      const b = new THREE.Vector3(...s.to)
      const pointAt = (t: number) => {
        const p = a.clone().lerp(b, t)
        p.y -= s.sag * 4 * t * (1 - t)
        return p
      }
      const pts = Array.from({ length: 16 }, (_, i) => pointAt(i / 15))
      tubeGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.006, 4, false))
      for (let i = 0; i < s.count; i++) {
        const t = (i + 0.5) / s.count
        const p = pointAt(t)
        tmp.position.copy(p)
        tmp.rotation.set(0, (r() - 0.5) * 0.25, (r() - 0.5) * 0.06)
        tmp.updateMatrix()
        mats.push(tmp.matrix.clone())
        motif[k] = (i + si * 2) % PAPEL_MOTIFS.length
        phase[k] = r() * 6.28
        c.set(colors[(i + si) % colors.length])
        col.set([c.r, c.g, c.b], k * 3)
        k++
      }
    })
    g.setAttribute('aMotif', new THREE.InstancedBufferAttribute(motif, 1))
    g.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1))
    g.setAttribute('aColor', new THREE.InstancedBufferAttribute(col, 3))
    return { geometry: g, matrices: mats, tubes: tubeGeos }
  }, [strings, colors, total])

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uWind: { value: wind }, uAtlas: { value: papelAtlas() } }), [wind])


  useFrame((_, dt) => {
    if (animate && matRef.current) matRef.current.uniforms.uTime.value += Math.min(dt, 0.05)
  })

  return (
    <group>
      <instancedMesh
        ref={(m) => {
          if (m) {
            matrices.forEach((mt, i) => m.setMatrixAt(i, mt))
            m.instanceMatrix.needsUpdate = true
          }
        }}
        args={[geometry, undefined, total]}
        frustumCulled={false}
      >
        <shaderMaterial ref={matRef} vertexShader={papelVert} fragmentShader={papelFrag} uniforms={uniforms} side={THREE.DoubleSide} />
      </instancedMesh>
      {tubes.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#3b2a20" roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

/* ───────────────────────── Steam ───────────────────────── */

const steamVert = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uHeight;
  uniform float uSpread;
  uniform float uSize;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    float speed = 0.16 * (0.7 + aSeed * 0.6);
    float life = fract(uTime * speed + aSeed * 7.13);
    float ang = aSeed * 18.85;
    vec3 c;
    c.x = sin(ang) * uSpread * (0.25 + life * 0.9) + sin(uTime * 0.8 + aSeed * 10.0) * 0.07 * life;
    c.z = cos(ang) * uSpread * 0.6 * (0.25 + life * 0.9);
    c.y = life * uHeight;
    vec4 mv = modelViewMatrix * vec4(c, 1.0);
    float s = uSize * (0.35 + life * 1.5);
    float rot = aSeed * 6.28 + uTime * 0.2;
    vec2 q = mat2(cos(rot), -sin(rot), sin(rot), cos(rot)) * position.xy;
    mv.xy += q * s;
    gl_Position = projectionMatrix * mv;
    vUv = uv;
    vAlpha = smoothstep(0.0, 0.18, life) * (1.0 - life) * uIntensity;
  }
`
const steamFrag = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    float a = texture2D(uMap, vUv).a * vAlpha * 0.55;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vec3(1.0, 0.98, 0.95) * 1.15, a);
    #include <colorspace_fragment>
  }
`

/** Instanced soft steam sprites rising from the local origin. `intensity` may be a ref for scroll-driven values. */
export function Steam({
  count = 28,
  height = 1.2,
  spread = 0.18,
  size = 0.22,
  intensity,
  animate = true,
  seed = 1,
}: {
  count?: number
  height?: number
  spread?: number
  size?: number
  intensity: { current: number }
  animate?: boolean
  seed?: number
}) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1)
    const r = rng(seed * 97)
    const seeds = new Float32Array(count).map(() => r())
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1))
    return g
  }, [count, seed])
  const mat = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 3.7 },
      uIntensity: { value: intensity.current },
      uHeight: { value: height },
      uSpread: { value: spread },
      uSize: { value: size },
      uMap: { value: steamTexture() },
    }),
    [height, spread, size, intensity],
  )
  useFrame((_, dt) => {
    if (!mat.current) return
    if (animate) mat.current.uniforms.uTime.value += Math.min(dt, 0.05)
    const u = mat.current.uniforms.uIntensity
    u.value += (intensity.current - u.value) * 0.08
  })
  return (
    <instancedMesh args={[geometry, undefined, count]} frustumCulled={false} renderOrder={10}>
      <shaderMaterial ref={mat} vertexShader={steamVert} fragmentShader={steamFrag} uniforms={uniforms} transparent depthWrite={false} />
    </instancedMesh>
  )
}

/* ───────────────────────── Clay helpers ───────────────────────── */

export function lathe(points: [number, number][], segments = 48) {
  return new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    segments,
  )
}

export function ClayMaterial({ color = '#c1663c', roughness = 0.88, seed = 3 }: { color?: string; roughness?: number; seed?: number }) {
  const map = useMemo(() => clayTexture(color, seed), [color, seed])
  return <meshStandardMaterial map={map} roughness={roughness} metalness={0} />
}

/** Glazed (shiny) ceramic. */
export function GlazeMaterial({ color = '#7a2e14', map }: { color?: string; map?: THREE.Texture }) {
  return <meshPhysicalMaterial color={map ? '#ffffff' : color} map={map ?? null} roughness={0.28} clearcoat={0.7} clearcoatRoughness={0.25} />
}
