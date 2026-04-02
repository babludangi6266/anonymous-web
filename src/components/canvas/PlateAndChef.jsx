import React, { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'

export default function PlateAndChef() {
  const groupRef = useRef()
  const chefGroupRef = useRef()
  const plateGroupRef = useRef()
  const spotlightRef = useRef()

  // Subtle plate rotation
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (plateGroupRef.current) {
      plateGroupRef.current.rotation.y = t * 0.1
    }
  })

  // Order button click handler
  useEffect(() => {
    const btn = document.getElementById('order-button')
    if (!btn) return

    const handleOrder = () => {
      // Plate + chef slide toward camera
      gsap.to(groupRef.current.position, {
        z: 5,
        y: -0.5,
        duration: 2.5,
        ease: 'power3.out'
      })

      // Spotlight intensifies
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          intensity: 3,
          duration: 1.5,
          ease: 'power2.out'
        })
      }

      // Chef bows
      gsap.to(chefGroupRef.current.rotation, {
        x: 0.3,
        duration: 1.2,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      })

      // Plate does a little spin
      gsap.to(plateGroupRef.current.rotation, {
        y: Math.PI * 2 + plateGroupRef.current.rotation.y,
        duration: 2,
        ease: 'power3.inOut'
      })
    }

    btn.addEventListener('click', handleOrder)
    return () => btn.removeEventListener('click', handleOrder)
  }, [])

  return (
    <group ref={groupRef} position={[0, -2, -5]}>
      {/* Warm spotlight on the plate */}
      <pointLight
        ref={spotlightRef}
        position={[0, 3, 0]}
        intensity={0.5}
        color="#fbbf24"
        distance={10}
      />

      {/* The Plate — flat disc with rim */}
      <group ref={plateGroupRef} position={[0, 0, 0]}>
        {/* Main plate surface */}
        <mesh receiveShadow>
          <cylinderGeometry args={[2, 2, 0.08, 48]} />
          <meshStandardMaterial
            color="#f5f5f4"
            roughness={0.15}
            metalness={0.3}
          />
        </mesh>
        {/* Plate rim */}
        <mesh receiveShadow position={[0, 0.05, 0]}>
          <torusGeometry args={[2, 0.06, 8, 48]} />
          <meshStandardMaterial
            color="#e7e5e4"
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      </group>

      {/* The Chef (Placeholder) */}
      <group ref={chefGroupRef} position={[0, 0, -3]}>
        {/* Body */}
        <mesh position={[0, 2.2, 0]}>
          <capsuleGeometry args={[0.7, 2.2, 8, 16]} />
          <meshStandardMaterial color="#fafaf9" roughness={0.6} />
        </mesh>
        {/* Apron */}
        <mesh position={[0, 1.2, 0.5]}>
          <boxGeometry args={[1.2, 1.8, 0.1]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.7} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 4, 0]}>
          <sphereGeometry args={[0.55, 24, 24]} />
          <meshStandardMaterial color="#fed7aa" roughness={0.8} />
        </mesh>
        {/* Chef Hat */}
        <mesh position={[0, 4.85, 0]}>
          <cylinderGeometry args={[0.55, 0.45, 0.9, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        {/* Hat top puff */}
        <mesh position={[0, 5.4, 0]}>
          <sphereGeometry args={[0.55, 16, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        {/* Left arm */}
        <mesh position={[-1.1, 2.5, 0]} rotation={[0, 0, 0.4]}>
          <capsuleGeometry args={[0.2, 1.2, 4, 8]} />
          <meshStandardMaterial color="#fafaf9" roughness={0.6} />
        </mesh>
        {/* Right arm */}
        <mesh position={[1.1, 2.5, 0]} rotation={[0, 0, -0.4]}>
          <capsuleGeometry args={[0.2, 1.2, 4, 8]} />
          <meshStandardMaterial color="#fafaf9" roughness={0.6} />
        </mesh>
      </group>
    </group>
  )
}
