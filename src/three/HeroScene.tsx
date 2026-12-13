import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Html } from '@react-three/drei'
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { input } from '../lib/motionInput'
import { ClayMaterial, GlazeMaterial, PapelBanners, Steam, lathe, type BannerString } from './parts'
import { clothTexture, guisadoTexture, huleTexture, tortillaTexture, weaveTexture } from './textures'

export type HoverKey = 'cazuela' | 'comal' | 'tortillero' | 'jarrito'
export interface HeroSceneProps {
  active: boolean
  labels: Record<HoverKey, { es: string; en: string }>
  onReady?: () => void
  /** Poster rendering: fixed time, no parallax, preserve buffer. */
  poster?: boolean
}

/* ───────── shared height-field shader chunk ───────── */
const guisadoHeight = /* glsl */ `
  uniform float uTime;
  float hash21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float hField(vec2 p) {
    float v = sin(p.x * 9.0 + uTime * 1.3) * 0.006 + sin(p.y * 11.0 - uTime * 1.1) * 0.006 + sin((p.x + p.y) * 17.0 + uTime * 2.0) * 0.003;
    vec2 g = p * 5.5;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float rnd = hash21(id);
    float cyc = fract(uTime * 0.33 + rnd * 7.0);
    float on = step(0.45, rnd);
    vec2 c = (vec2(fract(rnd * 13.7), fract(rnd * 29.3)) - 0.5) * 0.35;
    float r = length(f - c);
    float grow = smoothstep(0.0, 0.85, cyc) * (1.0 - step(0.93, cyc));
    float rad = 0.06 + 0.2 * grow;
    float b = on * grow * 0.03 * smoothstep(rad, 0.0, r);
    float edge = smoothstep(0.7, 0.52, length(p));
    return (v + b) * edge;
  }
`

function useGuisadoMaterial() {
  return useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ map: guisadoTexture(), roughness: 0.38, metalness: 0 })
    const uniforms = { uTime: { value: 2 } }
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = uniforms.uTime
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\n' + guisadoHeight)
        .replace(
          '#include <beginnormal_vertex>',
          `float e = 0.012;
           float hx = hField(position.xy + vec2(e, 0.0)) - hField(position.xy - vec2(e, 0.0));
           float hy = hField(position.xy + vec2(0.0, e)) - hField(position.xy - vec2(0.0, e));
           vec3 objectNormal = normalize(vec3(-hx / (2.0 * e), -hy / (2.0 * e), 1.0));
           #ifdef USE_TANGENT
             vec3 objectTangent = vec3(tangent.xyz);
           #endif`,
        )
        .replace('#include <begin_vertex>', 'vec3 transformed = position; transformed.z += hField(position.xy);')
    }
    return { material: m, uniforms }
  }, [])
}

function useTortillaMaterial() {
  return useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ map: tortillaTexture(), roughness: 0.85, side: THREE.DoubleSide })
    const uniforms = { uPuff: { value: 0.15 }, uTime: { value: 0 } }
    const chunk = /* glsl */ `
      uniform float uPuff;
      uniform float uTime;
      float tH(vec2 p) {
        float r = clamp(length(p) / 0.42, 0.0, 1.0);
        float dome = pow(1.0 - r * r, 1.4);
        float blister = sin(p.x * 31.0) * sin(p.y * 27.0) * 0.006;
        return uPuff * 0.16 * dome + blister * (0.4 + uPuff);
      }
    `
    m.onBeforeCompile = (s) => {
      s.uniforms.uPuff = uniforms.uPuff
      s.uniforms.uTime = uniforms.uTime
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\n' + chunk)
        .replace(
          '#include <beginnormal_vertex>',
          `float e = 0.01;
           float hx = tH(position.xy + vec2(e, 0.0)) - tH(position.xy - vec2(e, 0.0));
           float hy = tH(position.xy + vec2(0.0, e)) - tH(position.xy - vec2(0.0, e));
           vec3 objectNormal = normalize(vec3(-hx / (2.0 * e), -hy / (2.0 * e), 1.0));
           #ifdef USE_TANGENT
             vec3 objectTangent = vec3(tangent.xyz);
           #endif`,
        )
        .replace('#include <begin_vertex>', 'vec3 transformed = position; transformed.z += tH(position.xy);')
    }
    return { material: m, uniforms }
  }, [])
}

/* ───────── Objects ───────── */

function Cazuela({ steam }: { steam: { current: number } }) {
  const outer = useMemo(
    () =>
      lathe([
        [0.001, 0.02],
        [0.42, 0.0],
        [0.6, 0.07],
        [0.72, 0.2],
        [0.78, 0.34],
        [0.8, 0.44],
        [0.84, 0.47],
        [0.84, 0.5],
      ]),
    [],
  )
  const inner = useMemo(
    () =>
      lathe([
        [0.8, 0.5],
        [0.76, 0.42],
        [0.7, 0.28],
        [0.56, 0.15],
        [0.3, 0.1],
        [0.001, 0.1],
      ]),
    [],
  )
  const surface = useMemo(() => new THREE.RingGeometry(0.0, 0.735, 72, 22), [])
  const { material, uniforms } = useGuisadoMaterial()
  useFrame((_, dt) => {
    uniforms.uTime.value += Math.min(dt, 0.05)
  })
  return (
    <group>
      <mesh geometry={outer}>
        <ClayMaterial color="#c1663c" />
      </mesh>
      <mesh geometry={inner}>
        <meshStandardMaterial color="#5a2412" roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.82, 0.028, 10, 64]} />
        <GlazeMaterial color="#5e2a14" />
      </mesh>
      {/* loop handles */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[s * 0.84, 0.38, 0]} rotation={[0, s > 0 ? 0 : Math.PI, Math.PI / 2]}>
          <torusGeometry args={[0.09, 0.03, 8, 16, Math.PI]} />
          <ClayMaterial color="#b85d35" />
        </mesh>
      ))}
      {/* painted cream dots band */}
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.775, 0.3, Math.sin(a) * 0.775]} rotation={[0, -a + Math.PI / 2, 0]}>
            <circleGeometry args={[0.025, 8]} />
            <meshStandardMaterial color="#f6e7c8" roughness={0.9} />
          </mesh>
        )
      })}
      <mesh geometry={surface} material={material} position={[0, 0.39, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      <group position={[0, 0.45, 0]}>
        <Steam count={34} height={1.35} spread={0.32} size={0.34} intensity={steam} seed={1} />
      </group>
    </group>
  )
}

function Comal({ puff }: { puff: { current: number } }) {
  const tortilla = useMemo(() => new THREE.RingGeometry(0, 0.42, 48, 14), [])
  const { material, uniforms } = useTortillaMaterial()
  useFrame((state) => {
    const breathe = 0.12 + Math.sin(state.clock.elapsedTime * 0.9) * 0.04
    uniforms.uPuff.value += (Math.max(breathe, puff.current) - uniforms.uPuff.value) * 0.06
  })
  return (
    <group>
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.7, 0.66, 0.05, 56]} />
        <meshStandardMaterial color="#1d1a19" roughness={0.55} metalness={0.55} />
      </mesh>
      {[0, Math.PI].map((r) => (
        <mesh key={r} position={[Math.cos(r) * 0.74, 0.04, Math.sin(r) * 0.74]}>
          <boxGeometry args={[0.1, 0.025, 0.07]} />
          <meshStandardMaterial color="#1d1a19" roughness={0.6} metalness={0.5} />
        </mesh>
      ))}
      <mesh geometry={tortilla} material={material} position={[0.02, 0.054, 0.02]} rotation={[-Math.PI / 2, 0, 0.4]} />
    </group>
  )
}

function Tortillero() {
  const cloth = useMemo(() => {
    const g = new THREE.PlaneGeometry(1.15, 1.15, 40, 40)
    g.rotateX(-Math.PI / 2)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      const z = p.getZ(i)
      const r = Math.hypot(x, z)
      const a = Math.atan2(z, x)
      const R = 0.43
      let y: number
      let nx = x
      let nz = z
      if (r < R) y = 0.33 + 0.05 * (1 - (r * r) / (R * R))
      else {
        const d = r - R
        y = 0.33 - d * 1.5 + Math.sin(a * 7) * 0.02 * d * 4
        const pull = R + d * 0.25
        nx = Math.cos(a) * pull
        nz = Math.sin(a) * pull
        y = Math.max(y, 0.05)
      }
      p.setXYZ(i, nx, y, nz)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <group>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.43, 0.38, 0.32, 40, 1, true]} />
        <meshStandardMaterial map={weaveTexture()} roughness={0.95} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.38, 32]} />
        <meshStandardMaterial color="#a87a3c" roughness={1} />
      </mesh>
      <mesh geometry={cloth}>
        <meshStandardMaterial map={clothTexture()} roughness={0.95} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Jarrito({ steam }: { steam: { current: number } }) {
  const body = useMemo(
    () =>
      lathe(
        [
          [0.001, 0],
          [0.16, 0],
          [0.21, 0.07],
          [0.235, 0.18],
          [0.215, 0.3],
          [0.198, 0.37],
          [0.215, 0.405],
          [0.2, 0.415],
          [0.182, 0.38],
          [0.182, 0.12],
          [0.001, 0.12],
        ],
        40,
      ),
    [],
  )
  return (
    <group>
      <mesh geometry={body}>
        <ClayMaterial color="#a9542f" seed={9} />
      </mesh>
      {/* painted band */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.2375, 0.2375, 0.035, 40, 1, true]} />
        <meshStandardMaterial color="#f2e2c2" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.355, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.186, 32]} />
        <meshStandardMaterial color="#3a1a0c" roughness={0.18} />
      </mesh>
      <mesh position={[0.235, 0.21, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.085, 0.022, 8, 18, Math.PI]} />
        <ClayMaterial color="#a9542f" seed={9} />
      </mesh>
      <group position={[0, 0.38, 0]}>
        <Steam count={12} height={0.75} spread={0.06} size={0.13} intensity={steam} seed={2} />
      </group>
    </group>
  )
}

function Hoverable({ k, label, children, labelY, onHover, hovered }: { k: HoverKey; label: { es: string; en: string }; children: ReactNode; labelY: number; onHover: (k: HoverKey | null) => void; hovered: boolean }) {
  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(k)
      }}
      onPointerOut={() => onHover(null)}
    >
      {children}
      {hovered && (
        <Html position={[0, labelY, 0]} center zIndexRange={[20, 0]}>
          <div className="scene-tip" style={{ transform: 'translate(0, -50%)' }}>
            <b lang="es-MX">{label.es}</b> · {label.en}
          </div>
        </Html>
      )}
    </group>
  )
}

const BANNER_COLORS = ['#e4007c', '#f2a900', '#1f4e9c', '#3a7d44']

function Rig({ poster, tall }: { poster?: boolean; tall: boolean }) {
  const { camera } = useThree()
  const base = useMemo(
    () => (tall ? { pos: new THREE.Vector3(0, 3.1, 7.6), look: new THREE.Vector3(0, 1.55, 0) } : { pos: new THREE.Vector3(0, 2.9, 6.6), look: new THREE.Vector3(0.3, 0.95, 0) }),
    [tall],
  )
  const cur = useRef(new THREE.Vector2())
  useFrame(() => {
    if (poster) {
      camera.position.copy(base.pos)
      camera.lookAt(base.look)
      return
    }
    const tx = input.tilt.active ? input.tilt.x : input.pointer.x
    const ty = input.tilt.active ? input.tilt.y : input.pointer.y
    cur.current.x += (tx - cur.current.x) * 0.05
    cur.current.y += (ty - cur.current.y) * 0.05
    camera.position.set(base.pos.x + cur.current.x * 0.45, base.pos.y - cur.current.y * 0.22, base.pos.z)
    camera.lookAt(base.look)
  })
  return null
}

function Kitchen({ labels, poster, onReady }: Omit<HeroSceneProps, 'active'>) {
  const { size } = useThree()
  const tall = size.width / size.height < 0.95
  const steam = useRef(0.7)
  const puff = useRef(0)
  const [hover, setHover] = useState<HoverKey | null>(null)
  const readyOnce = useRef(false)

  useFrame(() => {
    if (!poster) {
      steam.current = 0.6 + input.heroScroll * 1.3
      puff.current = Math.min(1, input.heroScroll * 1.8)
    } else {
      steam.current = 0.85
    }
    if (!readyOnce.current) {
      readyOnce.current = true
      requestAnimationFrame(() => onReady?.())
    }
  })

  const banners: BannerString[] = useMemo(
    () =>
      tall
        ? [
            { from: [-3.2, 3.95, -1.6], to: [3.2, 4.0, -1.4], sag: 0.25, count: 13 },
            { from: [-3.0, 3.75, 0.0], to: [3.0, 3.7, -0.2], sag: 0.3, count: 12 },
            { from: [-2.8, 3.6, 1.4], to: [2.8, 3.55, 1.3], sag: 0.22, count: 11 },
          ]
        : [
            { from: [-6.5, 3.3, -2.6], to: [6.5, 3.35, -2.4], sag: 0.3, count: 28 },
            { from: [-6.0, 3.25, -1.3], to: [6.0, 3.2, -1.5], sag: 0.34, count: 25 },
            { from: [-5.4, 3.2, -0.1], to: [5.4, 3.15, -0.2], sag: 0.28, count: 22 },
          ],
    [tall],
  )

  const hule = useMemo(() => huleTexture(), [])

  // objects shift right on wide screens so the headline has room on the left
  const groupPos: [number, number, number] = tall ? [0, 0, 0.4] : [1.85, 0, 0.1]
  const groupScale = tall ? 0.92 : 1.22

  return (
    <>
      <color attach="background" args={['#f3e2c4']} />
      <fog attach="fog" args={['#f3e2c4', 7, 16]} />
      <hemisphereLight args={['#fff4e2', '#c1663c', 0.75]} />
      <directionalLight position={[-4.5, 5, 3]} intensity={2.7} color="#ffd39a" />
      <directionalLight position={[4, 2.5, 4]} intensity={0.45} color="#fbf0dc" />
      <Rig poster={poster} tall={tall} />

      {/* window light patch on the back wall */}
      <mesh position={[-1.5, 2.2, -4]}>
        <planeGeometry args={[14, 7]} />
        <meshBasicMaterial color="#f2dcb6" toneMapped={false} />
      </mesh>
      <mesh position={[-2.2, 2.4, -3.95]} rotation={[0, 0, 0.12]}>
        <planeGeometry args={[3.2, 2.4]} />
        <meshBasicMaterial color="#fff0cf" transparent opacity={0.55} toneMapped={false} />
      </mesh>

      {/* table with hule oilcloth */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <planeGeometry args={[30, 12]} />
        <meshStandardMaterial map={hule} roughness={0.55} />
      </mesh>

      <group position={groupPos} scale={groupScale}>
        <Hoverable k="cazuela" label={labels.cazuela} labelY={1.05} onHover={setHover} hovered={hover === 'cazuela'}>
          <Cazuela steam={steam} />
        </Hoverable>
        <group position={[-1.05, 0, -1.05]}>
          <Hoverable k="comal" label={labels.comal} labelY={0.45} onHover={setHover} hovered={hover === 'comal'}>
            <Comal puff={puff} />
          </Hoverable>
        </group>
        <group position={[1.3, 0, -0.9]}>
          <Hoverable k="tortillero" label={labels.tortillero} labelY={0.65} onHover={setHover} hovered={hover === 'tortillero'}>
            <Tortillero />
          </Hoverable>
        </group>
        <group position={[0.95, 0, 0.75]}>
          <Hoverable k="jarrito" label={labels.jarrito} labelY={0.75} onHover={setHover} hovered={hover === 'jarrito'}>
            <Jarrito steam={steam} />
          </Hoverable>
        </group>
        <ContactShadows position={[0, 0.002, 0]} scale={6} blur={2.4} opacity={0.45} far={1.2} frames={1} resolution={512} color="#5a2412" />
      </group>

      <PapelBanners strings={banners} colors={BANNER_COLORS} />
    </>
  )
}

export default function HeroScene({ active, labels, onReady, poster }: HeroSceneProps) {
  const [wide] = useState(() => window.innerWidth >= 900)
  const useComposer = wide
  return (
    <Canvas
      frameloop={active || poster ? 'always' : 'never'}
      dpr={[1, poster ? 2 : 1.75]}
      camera={{ fov: 36, near: 0.1, far: 40, position: [0, 2.3, 5.6] }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: !!poster,
        toneMapping: useComposer ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping,
      }}
      style={{ touchAction: 'pan-y' }}
    >
      <Kitchen labels={labels} poster={poster} onReady={onReady} />
      {useComposer && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.35} luminanceThreshold={0.85} luminanceSmoothing={0.2} mipmapBlur />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
