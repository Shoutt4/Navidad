import { useEffect, useRef } from 'react'
import { type ThreeEvent } from '@react-three/fiber'
import { RoundedBox, Sparkles } from '@react-three/drei'
import type * as THREE from 'three'
import { PALETTE } from '../../../theme/palette'
import { GIFT_BOX_ANIMATION, GIFT_BOX_LAYOUT } from '../constants/gift-box-config'
import { useGiftBoxAnimation } from '../hooks/useGiftBoxAnimation'
import { useGiftBoxPlacement } from '../hooks/useGiftBoxPlacement'
import { useLetterTexture } from '../hooks/useLetterTexture'
import type { GiftBoxProps } from '../types/gift-box'

const { width, depth, height, wall, lid, ribbon, letter } = GIFT_BOX_LAYOUT
const halfW = width / 2
const halfD = depth / 2
const wallHeight = height - wall
const wallY = wall + wallHeight / 2
const ribbonHeight = height + 0.02
const ribbonY = ribbonHeight / 2
const halfLidW = lid.width / 2
const halfLidD = lid.depth / 2

/** Caja de regalo 3D con tapa animada, lazo, luz interior y carta emergente. */
export function GiftBox({ isOpen, onBoxClick }: GiftBoxProps) {
  const lidRef = useRef<THREE.Group>(null)
  const letterRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.PointLight>(null)
  const placement = useGiftBoxPlacement()
  const letterTexture = useLetterTexture()
  useGiftBoxAnimation(lidRef, letterRef, glowRef, isOpen)

  useEffect(() => {
    return () => {
      document.body.style.cursor = ''
    }
  }, [])

  const handlePointerOver = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation()
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation()
    document.body.style.cursor = ''
  }

  const handleClick = (event: ThreeEvent<MouseEvent>): void => {
    event.stopPropagation()
    onBoxClick()
  }

  return (
    <group
      position={placement.position}
      rotation={[0, placement.rotationY, 0]}
      scale={placement.scale}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Sombra suave bajo la caja */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]} scale={[1, 0.95, 1]}>
        <circleGeometry args={[0.86, 40]} />
        <meshBasicMaterial
          color={PALETTE.pinoProfundo}
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>

      {/* Cuerpo hueco: fondo y cuatro paredes */}
      <mesh position={[0, wall / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, wall, depth]} />
        <meshStandardMaterial color={PALETTE.rojoFiesta} roughness={0.42} metalness={0.05} />
      </mesh>
      <mesh position={[0, wallY, halfD - wall / 2]} castShadow receiveShadow>
        <boxGeometry args={[width, wallHeight, wall]} />
        <meshStandardMaterial color={PALETTE.rojoFiesta} roughness={0.42} metalness={0.05} />
      </mesh>
      <mesh position={[0, wallY, -(halfD - wall / 2)]} castShadow receiveShadow>
        <boxGeometry args={[width, wallHeight, wall]} />
        <meshStandardMaterial color={PALETTE.rojoFiesta} roughness={0.42} metalness={0.05} />
      </mesh>
      <mesh position={[-(halfW - wall / 2), wallY, 0]} castShadow receiveShadow>
        <boxGeometry args={[wall, wallHeight, depth - wall * 2]} />
        <meshStandardMaterial color={PALETTE.rojoFiesta} roughness={0.42} metalness={0.05} />
      </mesh>
      <mesh position={[halfW - wall / 2, wallY, 0]} castShadow receiveShadow>
        <boxGeometry args={[wall, wallHeight, depth - wall * 2]} />
        <meshStandardMaterial color={PALETTE.rojoFiesta} roughness={0.42} metalness={0.05} />
      </mesh>

      {/* Resplandor interior */}
      <mesh rotation-x={-Math.PI / 2} position={[0, wall + 0.006, 0]}>
        <circleGeometry args={[0.43, 36]} />
        <meshBasicMaterial color={PALETTE.champan} toneMapped={false} />
      </mesh>

      {/* Listón del cuerpo */}
      <mesh position={[0, ribbonY, halfD + ribbon.thickness / 2]} castShadow>
        <boxGeometry args={[ribbon.width, ribbonHeight, ribbon.thickness]} />
        <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
      </mesh>
      <mesh position={[0, ribbonY, -(halfD + ribbon.thickness / 2)]} castShadow>
        <boxGeometry args={[ribbon.width, ribbonHeight, ribbon.thickness]} />
        <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
      </mesh>
      <mesh position={[halfW + ribbon.thickness / 2, ribbonY, 0]} castShadow>
        <boxGeometry args={[ribbon.thickness, ribbonHeight, ribbon.width]} />
        <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
      </mesh>
      <mesh position={[-(halfW + ribbon.thickness / 2), ribbonY, 0]} castShadow>
        <boxGeometry args={[ribbon.thickness, ribbonHeight, ribbon.width]} />
        <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
      </mesh>

      {/* Carta que emerge al abrir */}
      <group
        ref={letterRef}
        position={[0, GIFT_BOX_ANIMATION.letterRestY, 0]}
        scale={GIFT_BOX_ANIMATION.letterRestScale}
      >
        <mesh castShadow>
          <boxGeometry args={[letter.width, letter.height, letter.thickness]} />
          <meshStandardMaterial color={PALETTE.lino} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, letter.thickness / 2 + 0.001]}>
          <planeGeometry args={[letter.width - 0.03, letter.height - 0.03]} />
          <meshBasicMaterial map={letterTexture} toneMapped={false} />
        </mesh>
      </group>

      {/* Luz cálida del interior */}
      <pointLight
        ref={glowRef}
        position={[0, 0.52, 0.12]}
        color={PALETTE.champan}
        intensity={0}
        distance={3.2}
        decay={2}
      />

      {/* Tapa con listón y lazo */}
      <group ref={lidRef} position={[0, GIFT_BOX_ANIMATION.lidRestY, 0]}>
        <RoundedBox
          args={[lid.width, lid.height, lid.depth]}
          radius={0.035}
          smoothness={4}
          position={[0, lid.height / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={PALETTE.rojoFiesta} roughness={0.38} metalness={0.05} />
        </RoundedBox>

        <mesh position={[0, lid.height + 0.007, 0]} castShadow>
          <boxGeometry args={[lid.width + 0.004, ribbon.thickness, ribbon.width]} />
          <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
        </mesh>
        <mesh position={[0, lid.height + 0.009, 0]} castShadow>
          <boxGeometry args={[ribbon.width, ribbon.thickness, lid.depth + 0.004]} />
          <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
        </mesh>
        <mesh position={[0, lid.height / 2, halfLidD + ribbon.thickness / 2]} castShadow>
          <boxGeometry args={[ribbon.width, lid.height + 0.02, ribbon.thickness]} />
          <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
        </mesh>
        <mesh position={[0, lid.height / 2, -(halfLidD + ribbon.thickness / 2)]} castShadow>
          <boxGeometry args={[ribbon.width, lid.height + 0.02, ribbon.thickness]} />
          <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
        </mesh>
        <mesh position={[halfLidW + ribbon.thickness / 2, lid.height / 2, 0]} castShadow>
          <boxGeometry args={[ribbon.thickness, lid.height + 0.02, ribbon.width]} />
          <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
        </mesh>
        <mesh position={[-(halfLidW + ribbon.thickness / 2), lid.height / 2, 0]} castShadow>
          <boxGeometry args={[ribbon.thickness, lid.height + 0.02, ribbon.width]} />
          <meshStandardMaterial color={PALETTE.champan} roughness={0.34} metalness={0.35} />
        </mesh>

        {/* Lazo */}
        <group position={[0, lid.height + 0.03, 0]}>
          <mesh position={[-0.14, 0.08, 0]} rotation={[0, 0, 0.38]} scale={[1.15, 0.72, 1]} castShadow>
            <torusGeometry args={[0.12, 0.036, 12, 28]} />
            <meshStandardMaterial
              color={PALETTE.oroViejo}
              emissive={PALETTE.oroViejo}
              emissiveIntensity={0.12}
              roughness={0.3}
              metalness={0.55}
            />
          </mesh>
          <mesh position={[0.14, 0.08, 0]} rotation={[0, 0, -0.38]} scale={[1.15, 0.72, 1]} castShadow>
            <torusGeometry args={[0.12, 0.036, 12, 28]} />
            <meshStandardMaterial
              color={PALETTE.oroViejo}
              emissive={PALETTE.oroViejo}
              emissiveIntensity={0.12}
              roughness={0.3}
              metalness={0.55}
            />
          </mesh>
          <mesh position={[0, 0.04, 0]} scale={[1, 0.9, 0.85]} castShadow>
            <sphereGeometry args={[0.085, 20, 20]} />
            <meshStandardMaterial
              color={PALETTE.oroViejo}
              emissive={PALETTE.oroViejo}
              emissiveIntensity={0.12}
              roughness={0.3}
              metalness={0.55}
            />
          </mesh>
        </group>
      </group>

      {/* Destellos al abrir */}
      {isOpen ? (
        <Sparkles
          count={22}
          scale={[1.6, 1.3, 1.4]}
          position={[0, 1.35, 0.1]}
          size={4}
          speed={0.35}
          opacity={0.85}
          color={PALETTE.champan}
        />
      ) : null}
    </group>
  )
}
