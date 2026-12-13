import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { abiertoTexture, signTexture } from './textures'

interface Props {
  active: boolean
  showAbierto: boolean
  onReady?: () => void
  poster?: boolean
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

function Plaque({ w, h, map, depth = 0.08, edge = '#8c1c16' }: { w: number; h: number; map: THREE.Texture; depth?: number; edge?: string }) {
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRect(w, h, 0.08), { depth, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 8 })
    g.translate(0, 0, -depth / 2)
    return g
  }, [w, h, depth])
  const face = useMemo(() => {
    const t = map.clone()
    t.needsUpdate = true
    t.repeat.set(1 / (w + 0.04), 1 / (h + 0.04))
    t.offset.set(0.5, 0.5)
    return t
  }, [map, w, h])
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial attach="material-0" map={face} roughness={0.8} />
      <meshStandardMaterial attach="material-1" color={edge} roughness={0.7} />
    </mesh>
  )
}

function Chain({ from, to }: { from: THREE.Vector3; to: THREE.Vector3 }) {
  const links = 6
  const items = useMemo(() => {
    const out: { p: THREE.Vector3; r: number }[] = []
    for (let i = 0; i < links; i++) out.push({ p: from.clone().lerp(to, (i + 0.5) / links), r: i % 2 ? Math.PI / 2 : 0 })
    return out
  }, [from, to])
  return (
    <>
      {items.map((it, i) => (
        <mesh key={i} position={it.p} rotation={[0, it.r, Math.PI / 2]}>
          <torusGeometry args={[0.035, 0.009, 6, 12]} />
          <meshStandardMaterial color="#2a2522" metalness={0.6} roughness={0.45} />
        </mesh>
      ))}
    </>
  )
}

function Sign({ active, showAbierto, onReady, poster }: Props) {
  const swing = useRef<THREE.Group>(null)
  const [map, setMap] = useState<THREE.Texture | null>(null)
  const t0 = useRef(0)

  useEffect(() => {
    let alive = true
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    Promise.all([fonts?.load('170px Shrikhand'), fonts?.load('600 52px "Work Sans Variable"')])
      .catch(() => undefined)
      .then(() => {
        if (alive) setMap(signTexture())
      })
    return () => {
      alive = false
    }
  }, [])

  useFrame((_, dt) => {
    if (!swing.current) return
    if (active && !poster) t0.current += Math.min(dt, 0.05)
    const t = t0.current
    swing.current.rotation.z = Math.sin(t * 1.25) * 0.045 + Math.sin(t * 0.53) * 0.02
    swing.current.rotation.x = Math.sin(t * 0.9 + 1) * 0.03
  })

  useEffect(() => {
    if (map) requestAnimationFrame(() => onReady?.())
  }, [map, onReady])

  const W = 2.6
  const H = 1.07
  const hookY = 1.05
  return (
    <group position={[0, -0.72, 0]}>
      {/* wall bracket — wrought iron */}
      <mesh position={[-1.55, hookY + 0.08, -0.1]}>
        <boxGeometry args={[0.1, 0.5, 0.06]} />
        <meshStandardMaterial color="#2a2522" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, hookY + 0.22, 0]}>
        <boxGeometry args={[3.2, 0.05, 0.05]} />
        <meshStandardMaterial color="#2a2522" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[-1.2, hookY + 0.02, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.55, 0.035, 0.035]} />
        <meshStandardMaterial color="#2a2522" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[1.62, hookY + 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.07, 0.016, 8, 20, Math.PI * 1.6]} />
        <meshStandardMaterial color="#2a2522" metalness={0.5} roughness={0.5} />
      </mesh>
      <group ref={swing} position={[0, hookY + 0.2, 0]}>
        <Chain from={new THREE.Vector3(-0.95, 0, 0)} to={new THREE.Vector3(-0.95, -0.42, 0)} />
        <Chain from={new THREE.Vector3(0.95, 0, 0)} to={new THREE.Vector3(0.95, -0.42, 0)} />
        <group position={[0, -0.42 - H / 2, 0]}>
          {map && <Plaque w={W} h={H} map={map} />}
          {showAbierto && (
            <group position={[0, -H / 2 - 0.32, 0]}>
              <Chain from={new THREE.Vector3(-0.4, 0.3, 0)} to={new THREE.Vector3(-0.4, 0.13, 0)} />
              <Chain from={new THREE.Vector3(0.4, 0.3, 0)} to={new THREE.Vector3(0.4, 0.13, 0)} />
              <Plaque w={1.1} h={0.34} map={abiertoTexture()} depth={0.05} edge="#2c6234" />
            </group>
          )}
        </group>
      </group>
    </group>
  )
}

export default function SignScene(props: Props) {
  return (
    <Canvas
      frameloop={props.active || props.poster ? 'always' : 'never'}
      dpr={[1, props.poster ? 2 : 1.75]}
      camera={{ fov: 32, position: [0.3, 0.05, 4.6] }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: !!props.poster }}
    >
      <hemisphereLight args={['#fff4e2', '#c1663c', 0.9]} />
      <directionalLight position={[-3, 3, 4]} intensity={2.4} color="#ffd39a" />
      <directionalLight position={[3, -1, 3]} intensity={0.4} color="#fbf0dc" />
      <Sign {...props} />
    </Canvas>
  )
}
