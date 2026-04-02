import React from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, Stars } from '@react-three/drei'
import Ingredients from './Ingredients'
import PlateAndChef from './PlateAndChef'

export default function Scene() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: false, powerPreference: 'default' }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height: '100%' }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />

      {/* Dark background */}
      <color attach="background" args={['#080808']} />
      <fog attach="fog" args={['#080808', 12, 35]} />

      {/* Lighting — safe, no SoftShadows or Environment */}
      <ambientLight intensity={0.3} color="#fef3c7" />
      
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        color="#fbbf24"
      />
      
      <pointLight position={[-6, 4, 3]} intensity={0.8} color="#f97316" distance={20} />
      <pointLight position={[4, -2, 6]} intensity={0.4} color="#a855f7" distance={15} />

      {/* Starfield background for depth */}
      <Stars radius={100} depth={60} count={1500} factor={3} saturation={0.2} fade speed={0.5} />

      {/* 3D Scene Objects */}
      <group position={[0, -1, 0]}>
        <Ingredients />
        <PlateAndChef />
      </group>
    </Canvas>
  )
}
