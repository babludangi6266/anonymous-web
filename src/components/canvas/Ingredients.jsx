import React, { useRef, useMemo, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Individual floating ingredient component
function FloatingIngredient({ groupRef, meshRef, geometry, color, emissive, emissiveIntensity = 0.15, initialPos, floatSpeed, floatAmplitude, rotSpeed }) {
  return (
    <group ref={groupRef} position={initialPos}>
      <mesh ref={meshRef}>
        {geometry}
        <meshStandardMaterial
          color={color}
          emissive={emissive || color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
    </group>
  )
}

export default function Ingredients() {
  // Parent groups — GSAP animates these positions on scroll
  const tomatoGroup = useRef()
  const basilGroup = useRef()
  const pastaGroup = useRef()
  const cheeseGroup = useRef()
  const pepperGroup = useRef()

  // Inner meshes — useFrame drives continuous float/rotation
  const tomatoMesh = useRef()
  const basilMesh = useRef()
  const pastaMesh = useRef()
  const cheeseMesh = useRef()
  const pepperMesh = useRef()

  // Setup GSAP ScrollTrigger for plating animation
  useLayoutEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      const menuSection = document.getElementById('menu-section')
      if (!menuSection) return

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: menuSection,
            start: 'top 80%',
            end: 'center center',
            scrub: 1.5,
          }
        })

        // All ingredients converge toward center plate area
        if (tomatoGroup.current) {
          tl.to(tomatoGroup.current.position, { x: -0.6, y: 0.3, z: 0.4, duration: 1 }, 0)
        }
        if (basilGroup.current) {
          tl.to(basilGroup.current.position, { x: 0.7, y: 0.4, z: -0.2, duration: 1 }, 0)
        }
        if (pastaGroup.current) {
          tl.to(pastaGroup.current.position, { x: 0, y: 0.2, z: 0, duration: 1 }, 0)
        }
        if (cheeseGroup.current) {
          tl.to(cheeseGroup.current.position, { x: -0.3, y: 0.5, z: -0.3, duration: 1 }, 0.1)
        }
        if (pepperGroup.current) {
          tl.to(pepperGroup.current.position, { x: 0.4, y: 0.1, z: 0.5, duration: 1 }, 0.1)
        }
      })

      return () => ctx.revert()
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  // Continuous anti-gravity floating animation
  useFrame((state) => {
    const t = state.clock.elapsedTime

    // Tomato — slow tumble
    if (tomatoMesh.current) {
      tomatoMesh.current.rotation.x = t * 0.15
      tomatoMesh.current.rotation.y = t * 0.25
      tomatoMesh.current.position.y = Math.sin(t * 0.8) * 0.25
    }

    // Basil — gentle sway
    if (basilMesh.current) {
      basilMesh.current.rotation.x = Math.sin(t * 0.3) * 0.3
      basilMesh.current.rotation.z = t * 0.15
      basilMesh.current.position.y = Math.cos(t * 1.2) * 0.18
    }

    // Pasta — spinning ring
    if (pastaMesh.current) {
      pastaMesh.current.rotation.x = t * 0.1
      pastaMesh.current.rotation.y = t * 0.35
      pastaMesh.current.position.y = Math.sin(t * 1.5 + 1) * 0.15
    }

    // Cheese — wobble
    if (cheeseMesh.current) {
      cheeseMesh.current.rotation.y = t * 0.2
      cheeseMesh.current.rotation.z = Math.sin(t * 0.7) * 0.2
      cheeseMesh.current.position.y = Math.sin(t * 0.9 + 2) * 0.2
    }

    // Pepper — fast spin
    if (pepperMesh.current) {
      pepperMesh.current.rotation.x = t * 0.3
      pepperMesh.current.rotation.y = t * 0.4
      pepperMesh.current.position.y = Math.cos(t * 1.1 + 3) * 0.12
    }
  })

  return (
    <>
      {/* Tomato — Red Sphere */}
      <group ref={tomatoGroup} position={[-3.5, 3.5, 1]}>
        <mesh ref={tomatoMesh}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#dc2626"
            emissiveIntensity={0.12}
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Basil — Green Half-disc leaf */}
      <group ref={basilGroup} position={[3.2, 4.5, -1.5]}>
        <mesh ref={basilMesh}>
          <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#16a34a"
            emissive="#16a34a"
            emissiveIntensity={0.15}
            roughness={0.5}
            metalness={0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Pasta — Golden Torus */}
      <group ref={pastaGroup} position={[0.5, 5, -0.5]}>
        <mesh ref={pastaMesh}>
          <torusGeometry args={[0.45, 0.12, 16, 48]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.18}
            roughness={0.35}
            metalness={0.15}
          />
        </mesh>
      </group>

      {/* Cheese — Warm yellow wedge (cone) */}
      <group ref={cheeseGroup} position={[-2, 5.5, -2]}>
        <mesh ref={cheeseMesh}>
          <coneGeometry args={[0.4, 0.6, 4]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={0.1}
            roughness={0.4}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Pepper — Dark red octahedron */}
      <group ref={pepperGroup} position={[2.5, 3, 2]}>
        <mesh ref={pepperMesh}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color="#b91c1c"
            emissive="#b91c1c"
            emissiveIntensity={0.15}
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>
      </group>
    </>
  )
}
