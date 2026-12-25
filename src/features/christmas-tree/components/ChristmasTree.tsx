import { useRef } from 'react'
import type * as THREE from 'three'
import { PALETTE } from '../../../theme/palette'
import { TREE_CONFIG, TREE_LAYERS } from '../constants/tree-config'
import { useResponsiveTreeScale } from '../hooks/useResponsiveTreeScale'
import { useTreeRotation } from '../hooks/useTreeRotation'
import { createOrnaments } from '../utils/create-ornaments'
import { createTreeLights } from '../utils/create-tree-lights'
import { TreeStar } from './TreeStar'

const ORNAMENTS = createOrnaments(TREE_LAYERS)
const TREE_LIGHTS = createTreeLights()

const TRUNK_Y = TREE_CONFIG.trunk.height / 2
const PEDESTAL_Y = -(TREE_CONFIG.pedestal.height / 2)

/** Árbol de Navidad procedural: capas cónicas, tronco, base, ornamentos, luces y estrella. */
export function ChristmasTree() {
  const groupRef = useRef<THREE.Group>(null)
  useTreeRotation(groupRef)
  const scale = useResponsiveTreeScale()

  return (
    <group ref={groupRef} scale={scale}>
      {/* Base */}
      <mesh position={[0, PEDESTAL_Y, 0]} receiveShadow castShadow>
        <cylinderGeometry
          args={[
            TREE_CONFIG.pedestal.radius,
            TREE_CONFIG.pedestal.radius,
            TREE_CONFIG.pedestal.height,
            64,
          ]}
        />
        <meshStandardMaterial color={PALETTE.lino} roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Tronco */}
      <mesh position={[0, TRUNK_Y, 0]} castShadow receiveShadow>
        <cylinderGeometry
          args={[
            TREE_CONFIG.trunk.topRadius,
            TREE_CONFIG.trunk.bottomRadius,
            TREE_CONFIG.trunk.height,
            24,
          ]}
        />
        <meshStandardMaterial
          color={PALETTE.oroViejo}
          roughness={0.72}
          metalness={0.25}
        />
      </mesh>

      {/* Follaje por capas */}
      {TREE_LAYERS.map((layer) => (
        <mesh
          key={layer.id}
          position={[0, layer.baseY + layer.height / 2, 0]}
          castShadow
          receiveShadow
        >
          <coneGeometry args={[layer.radius, layer.height, 48]} />
          <meshStandardMaterial
            color={PALETTE.pinoProfundo}
            roughness={0.74}
            metalness={0.04}
          />
        </mesh>
      ))}

      {/* Ornamentos */}
      {ORNAMENTS.map((ornament) => (
        <mesh key={ornament.id} position={ornament.position} castShadow>
          <sphereGeometry args={[ornament.radius, 24, 24]} />
          <meshStandardMaterial
            color={PALETTE[ornament.color]}
            emissive={PALETTE[ornament.color]}
            emissiveIntensity={ornament.emissiveIntensity}
            metalness={ornament.metalness}
            roughness={0.28}
          />
        </mesh>
      ))}

      {/* Luces de la guirnalda */}
      {TREE_LIGHTS.map((light) => (
        <mesh key={light.id} position={light.position}>
          <sphereGeometry args={[light.radius, 12, 12]} />
          <meshStandardMaterial
            color={PALETTE[light.color]}
            emissive={PALETTE[light.color]}
            emissiveIntensity={2.8}
            roughness={0.3}
          />
        </mesh>
      ))}

      <TreeStar />
    </group>
  )
}
