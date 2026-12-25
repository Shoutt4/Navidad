import { type RefObject, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { TREE_CONFIG } from '../constants/tree-config'

/**
 * Gira el árbol suavemente sobre su eje Y.
 * Se detiene si el usuario prefiere movimiento reducido.
 */
export function useTreeRotation(groupRef: RefObject<THREE.Group | null>): void {
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      reducedMotionRef.current = query.matches
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group || reducedMotionRef.current) return
    group.rotation.y += Math.min(delta, 0.05) * TREE_CONFIG.rotationSpeed
  })
}
