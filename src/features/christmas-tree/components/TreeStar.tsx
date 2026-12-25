import { useRef } from 'react'
import type * as THREE from 'three'
import { PALETTE } from '../../../theme/palette'
import { TREE_CONFIG } from '../constants/tree-config'
import { useStarPulse } from '../hooks/useStarPulse'
import { STAR_GEOMETRY } from '../utils/create-star-geometry'

/** Estrella dorada de la cima con pulso y luz cálida. */
export function TreeStar() {
  const groupRef = useRef<THREE.Group>(null)
  useStarPulse(groupRef)

  return (
    <group ref={groupRef} position={[0, TREE_CONFIG.starY, 0]}>
      <mesh geometry={STAR_GEOMETRY} castShadow>
        <meshStandardMaterial
          color={PALETTE.oroViejo}
          emissive={PALETTE.oroViejo}
          emissiveIntensity={0.45}
          metalness={0.7}
          roughness={0.28}
        />
      </mesh>
      <pointLight
        color={PALETTE.champan}
        intensity={9}
        distance={5}
        decay={2}
        position={[0, 0.1, 0.4]}
      />
    </group>
  )
}
