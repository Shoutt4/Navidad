import { type RefObject, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { TREE_CONFIG } from '../constants/tree-config'

/** Pulso suave de escala/rotación para la estrella de la cima. */
export function useStarPulse(groupRef: RefObject<THREE.Group | null>): void {
  const elapsedRef = useRef(0)

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return
    elapsedRef.current += Math.min(delta, 0.05)
    const pulse = 1 + Math.sin(elapsedRef.current * 2.4) * 0.06
    group.scale.setScalar(pulse)
    group.rotation.y = Math.sin(elapsedRef.current * 0.8) * 0.22
    group.position.y = TREE_CONFIG.starY + Math.sin(elapsedRef.current * 1.6) * 0.035
  })
}
