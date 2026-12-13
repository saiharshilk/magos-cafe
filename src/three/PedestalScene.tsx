import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { useMemo, useReducer, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import type { DishModel } from '../content/business'
import { ClayMaterial, Steam, lathe } from './parts'
import { rng, talaveraPlateTexture, tortillaTexture } from './textures'

interface Props {
  active: boolean
  model: DishModel
  onReady?: () => void
  poster?: boolean
}

/* ───────── small builders ───────── */

function Tortilla({ r = 0.55, y = 0, rot = 0, tint = '#ffffff' }: { r?: number; y?: number; rot?: number; tint?: string }) {
  return (
    <mesh position={[0, y, 0]} rotation={[0, rot, 0]}>
      <cylinderGeometry args={[r, r, 0.018, 40]} />
      <meshStandardMaterial map={tortillaTexture()} color={tint} roughness={0.85} />
    </mesh>
  )
}

/** Blobby organic geometry: sphere with seeded noise, scaled. */
function useBlob(seed: number, amp = 0.08, detail = 3) {
  return useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, detail)
    const p = g.attributes.position
    const r = rng(seed)
    const offs = Array.from({ length: 6 }, () => [r() * 6, r() * 6, r() * 6])
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, i)
      let n = 0
      offs.forEach(([a, b, c], k) => (n += Math.sin(v.x * (3 + k) + a) * Math.sin(v.y * (2.5 + k) + b) * Math.sin(v.z * (3.5 + k) + c) / (k + 1)))
      v.multiplyScalar(1 + n * amp)
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [seed, amp, detail])
}

function Sauce({ r = 0.6, color = '#a3230f', y = 0.0 }: { r?: number; color?: string; y?: number }) {
  const geo = useMemo(() => {
    const shape = new THREE.Shape()
    const rr = rng(Math.round(r * 100))
    const n = 28
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2
      const rad = r * (0.85 + rr() * 0.2)
      const x = Math.cos(a) * rad
      const z = Math.sin(a) * rad
      if (i === 0) shape.moveTo(x, z)
      else shape.lineTo(x, z)
    }
    return new THREE.ShapeGeometry(shape)
  }, [r])
  return (
    <mesh geometry={geo} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
  )
}

function FriedEgg({ position, seed = 1 }: { position: [number, number, number]; seed?: number }) {
  const white = useMemo(() => {
    const shape = new THREE.Shape()
    const r = rng(seed * 13)
    const n = 22
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2
      const rad = 0.3 * (0.8 + r() * 0.35)
      i === 0 ? shape.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : shape.lineTo(Math.cos(a) * rad, Math.sin(a) * rad)
    }
    return new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.015, bevelSegments: 3 })
  }, [seed])
  return (
    <group position={position}>
      <mesh geometry={white} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#fbf7ee" roughness={0.4} />
      </mesh>
      <mesh position={[0.02, 0.045, -0.02]} scale={[1, 0.6, 1]}>
        <sphereGeometry args={[0.1, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#f2a900" roughness={0.25} />
      </mesh>
    </group>
  )
}

function Bits({ count, color, area, y, size, seed, shape = 'box' }: { count: number; color: string; area: number; y: number; size: number; seed: number; shape?: 'box' | 'ball' }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const mats = useMemo(() => {
    const r = rng(seed)
    const o = new THREE.Object3D()
    return Array.from({ length: count }, () => {
      const a = r() * Math.PI * 2
      const d = Math.sqrt(r()) * area
      o.position.set(Math.cos(a) * d, y + r() * size * 0.5, Math.sin(a) * d)
      o.rotation.set(r() * 3, r() * 3, r() * 3)
      o.scale.setScalar(0.6 + r() * 0.8)
      o.updateMatrix()
      return o.matrix.clone()
    })
  }, [count, area, y, size, seed])
  return (
    <instancedMesh
      ref={(m) => {
        ref.current = m
        if (m) {
          mats.forEach((mt, i) => m.setMatrixAt(i, mt))
          m.instanceMatrix.needsUpdate = true
        }
      }}
      args={[undefined, undefined, count]}
    >
      {shape === 'box' ? <boxGeometry args={[size, size * 0.7, size]} /> : <icosahedronGeometry args={[size * 0.5, 0]} />}
      <meshStandardMaterial color={color} roughness={0.6} />
    </instancedMesh>
  )
}

/* ───────── dishes ───────── */

function Menudo({ active }: { active: boolean }) {
  const bowl = useMemo(
    () =>
      lathe([
        [0.001, 0.0],
        [0.3, 0.0],
        [0.33, 0.04],
        [0.5, 0.18],
        [0.6, 0.38],
        [0.62, 0.42],
        [0.58, 0.42],
        [0.5, 0.25],
        [0.3, 0.1],
        [0.001, 0.1],
      ]),
    [],
  )
  const steam = useRef(0.9)
  return (
    <group position={[0, 0.06, 0]}>
      <mesh geometry={bowl}>
        <ClayMaterial color="#b85d35" seed={21} />
      </mesh>
      <mesh position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 40]} />
        <meshStandardMaterial color="#b0321a" roughness={0.22} />
      </mesh>
      <Bits count={14} color="#efe3c8" area={0.38} y={0.35} size={0.09} seed={3} />
      <Bits count={18} color="#f6f1e4" area={0.4} y={0.36} size={0.035} seed={4} />
      <Bits count={20} color="#3a7d44" area={0.42} y={0.36} size={0.02} seed={5} shape="ball" />
      {/* lime wedge */}
      <mesh position={[0.75, 0.06, 0.25]} rotation={[0, 0.6, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, 0.06, 20, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#7fb24a" roughness={0.4} />
      </mesh>
      <group position={[0, 0.38, 0]}>
        <Steam count={16} height={0.9} spread={0.2} size={0.22} intensity={steam} animate={active} seed={5} />
      </group>
    </group>
  )
}

function ChileRelleno() {
  const blob = useBlob(7, 0.07)
  return (
    <group>
      <Sauce r={0.62} color="#b52b14" y={0.065} />
      <mesh geometry={blob} position={[0, 0.2, 0]} scale={[0.62, 0.16, 0.27]} rotation={[0, 0.3, 0]}>
        <meshStandardMaterial color="#d99a3e" roughness={0.6} />
      </mesh>
      {/* stem */}
      <mesh position={[-0.58, 0.22, 0.18]} rotation={[0, 0.3, Math.PI / 2.4]}>
        <cylinderGeometry args={[0.025, 0.04, 0.18, 10]} />
        <meshStandardMaterial color="#3a7d44" roughness={0.5} />
      </mesh>
      <Bits count={10} color="#f6f1e4" area={0.35} y={0.3} size={0.04} seed={9} />
    </group>
  )
}

function HuevosRancheros() {
  return (
    <group>
      <group position={[-0.22, 0.07, 0]}>
        <Tortilla r={0.36} />
      </group>
      <group position={[0.24, 0.085, 0.05]}>
        <Tortilla r={0.36} rot={1} />
      </group>
      <group position={[0, 0.1, 0]}>
        <Sauce r={0.55} color="#b52b14" />
      </group>
      <FriedEgg position={[-0.22, 0.11, -0.02]} seed={1} />
      <FriedEgg position={[0.25, 0.12, 0.06]} seed={2} />
      <Bits count={14} color="#3a7d44" area={0.5} y={0.16} size={0.025} seed={11} shape="ball" />
    </group>
  )
}

function Taco() {
  // folded tortilla: open half-cylinder standing on its fold
  return (
    <group position={[0, 0.07, 0]} rotation={[0, 0.5, 0]}>
      {[-0.22, 0.22].map((z, i) => (
        <group key={i} position={[0, 0, z]}>
          <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.36, 28, 1, true, Math.PI / 2, Math.PI]} />
            <meshStandardMaterial map={tortillaTexture()} roughness={0.85} side={THREE.DoubleSide} />
          </mesh>
          {/* egg & potato filling */}
          <Bits count={10} color="#f2c84a" area={0.1} y={0.24} size={0.07} seed={13 + i} />
          <Bits count={6} color="#e8d4a4" area={0.1} y={0.27} size={0.06} seed={17 + i} />
          <Bits count={6} color="#9b2a1a" area={0.1} y={0.3} size={0.04} seed={19 + i} shape="ball" />
        </group>
      ))}
    </group>
  )
}

function Guisado() {
  const bowl = useMemo(
    () =>
      lathe([
        [0.001, 0],
        [0.3, 0],
        [0.44, 0.1],
        [0.48, 0.22],
        [0.45, 0.22],
        [0.4, 0.12],
        [0.001, 0.08],
      ]),
    [],
  )
  const blob = useBlob(31, 0.2, 2)
  return (
    <group>
      <group position={[-0.12, 0.06, 0]}>
        <mesh geometry={bowl}>
          <ClayMaterial color="#c1663c" seed={33} />
        </mesh>
        <mesh geometry={blob} position={[0, 0.17, 0]} scale={[0.4, 0.1, 0.4]}>
          <meshStandardMaterial color="#7a3318" roughness={0.55} />
        </mesh>
        <Bits count={16} color="#5c2410" area={0.3} y={0.22} size={0.06} seed={35} />
        <Bits count={12} color="#f6f1e4" area={0.3} y={0.25} size={0.025} seed={36} />
      </group>
      <group position={[0.55, 0.07, 0.15]}>
        <Tortilla r={0.24} y={0} />
        <Tortilla r={0.24} y={0.02} rot={0.5} />
      </group>
    </group>
  )
}

function Enchiladas() {
  return (
    <group position={[0, 0.07, 0]}>
      {[-0.2, 0, 0.2].map((z, i) => (
        <mesh key={i} position={[0, 0.07, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.085, 0.085, 0.75, 20]} />
          <meshStandardMaterial color="#b52b14" roughness={0.35} />
        </mesh>
      ))}
      <Sauce r={0.5} color="#a3230f" y={0.0} />
      <Bits count={30} color="#f4e4b0" area={0.32} y={0.15} size={0.035} seed={41} />
      {/* crema drizzle */}
      <mesh position={[0, 0.165, 0]} rotation={[-Math.PI / 2, 0, 0.2]}>
        <torusGeometry args={[0.22, 0.012, 6, 40]} />
        <meshStandardMaterial color="#fbf7ee" roughness={0.4} />
      </mesh>
    </group>
  )
}

function PorkChop() {
  const chop = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.38, 0.05)
    s.bezierCurveTo(-0.4, 0.26, -0.05, 0.3, 0.12, 0.2)
    s.bezierCurveTo(0.3, 0.12, 0.4, 0.06, 0.36, -0.1)
    s.bezierCurveTo(0.3, -0.24, -0.1, -0.24, -0.25, -0.16)
    s.bezierCurveTo(-0.34, -0.1, -0.37, -0.04, -0.38, 0.05)
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 18 })
  }, [])
  const beans = useBlob(51, 0.15, 2)
  return (
    <group>
      <mesh geometry={chop} position={[-0.12, 0.09, 0.05]} rotation={[-Math.PI / 2, 0, 0.3]}>
        <meshStandardMaterial color="#8a4a22" roughness={0.6} />
      </mesh>
      <FriedEgg position={[0.33, 0.08, -0.18]} seed={3} />
      <mesh geometry={beans} position={[0.36, 0.1, 0.3]} scale={[0.22, 0.07, 0.18]}>
        <meshStandardMaterial color="#5b3420" roughness={0.7} />
      </mesh>
    </group>
  )
}

const DISHES: Record<DishModel, (p: { active: boolean }) => ReactNode> = {
  menudo: Menudo,
  chileRelleno: ChileRelleno,
  huevosRancheros: HuevosRancheros,
  taco: Taco,
  guisado: Guisado,
  enchiladas: Enchiladas,
  porkChop: PorkChop,
}

function Plate() {
  const geo = useMemo(
    () =>
      lathe(
        [
          [0.001, 0.05],
          [0.55, 0.05],
          [0.72, 0.08],
          [0.92, 0.15],
          [0.95, 0.15],
          [0.93, 0.12],
          [0.72, 0.04],
          [0.45, 0.0],
          [0.001, 0.0],
        ],
        64,
      ),
    [],
  )
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial map={talaveraPlateTexture()} roughness={0.25} clearcoat={0.8} clearcoatRoughness={0.2} />
    </mesh>
  )
}

function Turntable({ model, active, poster, onReady }: Props) {
  const root = useRef<THREE.Group>(null)
  const dishGroup = useRef<THREE.Group>(null)
  const shown = useRef<DishModel>(model)
  const scale = useRef(1)
  const ready = useRef(false)
  const [, force] = useRefState()

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05)
    if (root.current && !poster) root.current.rotation.y += d * 0.35
    // swap: shrink current → change → grow
    const target = shown.current === model ? 1 : 0
    scale.current += (target - scale.current) * Math.min(1, d * 12)
    if (target === 0 && scale.current < 0.04) {
      shown.current = model
      force()
    }
    if (dishGroup.current) dishGroup.current.scale.setScalar(Math.max(0.001, scale.current))
    if (!ready.current) {
      ready.current = true
      requestAnimationFrame(() => onReady?.())
    }
  })
  const Dish = DISHES[shown.current]
  return (
    <group ref={root} rotation={[0, poster ? 0.6 : 0, 0]}>
      <Plate />
      <group ref={dishGroup}>
        <Dish active={active} />
      </group>
    </group>
  )
}

function useRefState() {
  return useReducer((x: number) => x + 1, 0)
}

export default function PedestalScene(props: Props) {
  return (
    <Canvas
      frameloop={props.active || props.poster ? 'always' : 'never'}
      dpr={[1, props.poster ? 2 : 1.75]}
      camera={{ fov: 30, position: [0, 2.0, 3.3], near: 0.1, far: 20 }}
      gl={{ antialias: true, preserveDrawingBuffer: !!props.poster, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0.15, 0)}
    >
      <hemisphereLight args={['#fff4e2', '#c1663c', 0.8]} />
      <directionalLight position={[-3, 4, 2]} intensity={2.4} color="#ffd39a" />
      <directionalLight position={[3, 2, -2]} intensity={0.5} color="#fbf0dc" />
      <Turntable {...props} />
      <ContactShadows position={[0, -0.001, 0]} scale={3} blur={2.2} opacity={0.4} far={1} resolution={256} color="#5a2412" frames={props.poster ? Infinity : 1} />
    </Canvas>
  )
}
