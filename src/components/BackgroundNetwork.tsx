import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const Particles = () => {
  const ref = useRef<THREE.Points<THREE.BufferGeometry, THREE.Material | THREE.Material[]> | null>(null)
  const positions = useMemo(() => {
    const points = new Float32Array(5000)
    for (let i = 0; i < points.length; i += 3) {
      const radius = Math.random() * 4 + 1.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      points[i] = radius * Math.sin(phi) * Math.cos(theta)
      points[i + 1] = radius * Math.sin(phi) * Math.sin(theta)
      points[i + 2] = radius * Math.cos(phi)
    }
    return points
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const elapsed = state.clock.getElapsedTime()
    ref.current.rotation.x = Math.sin(elapsed / 6) * 0.3
    ref.current.rotation.y = elapsed / 10
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#25c9df"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  )
}

export const BackgroundNetwork = () => {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full opacity-60">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <Suspense fallback={null}>
          <Particles />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/40 to-slate-950" />
    </div>
  )
}
