import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PALETTE } from '../../../theme/palette'
import { CONFETTI_CONFIG, GIFT_BOX_PLACEMENT } from '../constants/gift-box-config'

type EmitterKind = 'fountain' | 'left' | 'right' | 'rain'
type ConfettiShape = 'strip' | 'star'

interface ConfettiPiece {
  readonly position: THREE.Vector3
  readonly velocity: THREE.Vector3
  readonly rotation: THREE.Euler
  readonly angularVelocity: THREE.Vector3
  age: number
  life: number
  maxLife: number
  size: number
  phase: number
  flutter: number
}

interface SpawnBounds {
  readonly halfW: number
  readonly halfH: number
  readonly centerY: number
  readonly boxX: number
  readonly boxY: number
  readonly boxZ: number
}

const STRIP_COLORS: readonly string[] = [
  PALETTE.rojoFiesta,
  PALETTE.oroViejo,
  PALETTE.rosaPonche,
  PALETTE.champan,
  PALETTE.lino,
]

const STAR_COLORS: readonly string[] = [
  PALETTE.oroViejo,
  PALETTE.champan,
  PALETTE.rojoFiesta,
  PALETTE.rosaPonche,
]

const DUMMY = new THREE.Object3D()
const TWO_PI = Math.PI * 2
const SCENE_TARGET_Y = 2
const VIEW_OVERSCAN = 0.56

function createStarShape(): THREE.Shape {
  const shape = new THREE.Shape()
  const points = 10
  for (let index = 0; index < points; index += 1) {
    const radius = index % 2 === 0 ? 0.5 : 0.23
    const angle = (index / points) * TWO_PI + Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (index === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
}

const STAR_SHAPE = createStarShape()

function createPiece(): ConfettiPiece {
  return {
    position: new THREE.Vector3(),
    velocity: new THREE.Vector3(),
    rotation: new THREE.Euler(),
    angularVelocity: new THREE.Vector3(),
    age: 0,
    life: 0,
    maxLife: 0,
    size: 0.16,
    phase: 0,
    flutter: 0.5,
  }
}

function pickEmitter(index: number, total: number): EmitterKind {
  const ratio = index / total
  if (ratio < 0.3) return 'fountain'
  if (ratio < 0.5) return 'left'
  if (ratio < 0.7) return 'right'
  return 'rain'
}

function createBounds(viewportWidth: number, viewportHeight: number): SpawnBounds {
  const { sceneFrame, x, z } = GIFT_BOX_PLACEMENT
  const fit = Math.min(
    1,
    (viewportWidth * sceneFrame.fill) / sceneFrame.width,
    (viewportHeight * sceneFrame.fill) / sceneFrame.height,
  )
  return {
    halfW: viewportWidth * VIEW_OVERSCAN,
    halfH: viewportHeight * VIEW_OVERSCAN,
    centerY: SCENE_TARGET_Y,
    boxX: x * fit,
    boxY: 0.66 * fit,
    boxZ: z * fit,
  }
}

function resetPiece(
  piece: ConfettiPiece,
  bounds: SpawnBounds,
  emitter: EmitterKind,
  shape: ConfettiShape,
): void {
  const bottom = bounds.centerY - bounds.halfH
  const top = bounds.centerY + bounds.halfH

  piece.age = 0
  piece.phase = Math.random() * TWO_PI
  piece.flutter = 0.4 + Math.random() * 0.7
  piece.rotation.set(Math.random() * TWO_PI, Math.random() * TWO_PI, Math.random() * TWO_PI)
  piece.angularVelocity.set(
    (Math.random() - 0.5) * 18,
    (Math.random() - 0.5) * 16,
    (Math.random() - 0.5) * 20,
  )
  piece.size = shape === 'star' ? 0.17 + Math.random() * 0.16 : 0.13 + Math.random() * 0.15

  if (emitter === 'rain') {
    // Lluvia repartida por toda la pantalla desde el primer instante.
    piece.position.set(
      (Math.random() * 2 - 1) * bounds.halfW * 1.05,
      bottom + Math.random() * (top - bottom),
      0.5 + Math.random() * 1.8,
    )
    piece.velocity.set((Math.random() - 0.5) * 1.1, -0.2 + Math.random() * 1.2, (Math.random() - 0.5) * 0.5)
    piece.maxLife = 4.8 + Math.random() * 2.2
  } else if (emitter === 'fountain') {
    // Fuente que estalla desde la caja de regalo.
    piece.position.set(
      bounds.boxX + (Math.random() - 0.5) * 0.55,
      bounds.boxY + Math.random() * 0.25,
      bounds.boxZ + (Math.random() - 0.5) * 0.6,
    )
    piece.velocity.set(-3.6 + Math.random() * 5.2, 4.8 + Math.random() * 4.2, (Math.random() - 0.5) * 2.4)
    piece.maxLife = 4.0 + Math.random() * 2.2
  } else if (emitter === 'left') {
    // Cañón desde la esquina inferior izquierda hacia toda la pantalla.
    piece.position.set(
      -bounds.halfW + Math.random() * 0.4,
      bottom + 0.2 + Math.random() * 0.8,
      1.2 + Math.random() * 1.2,
    )
    piece.velocity.set(3.4 + Math.random() * 4.6, 4.2 + Math.random() * 4.4, (Math.random() - 0.5) * 1.8)
    piece.maxLife = 4.4 + Math.random() * 2.0
  } else {
    // Cañón desde la esquina inferior derecha.
    piece.position.set(
      bounds.halfW - Math.random() * 0.4,
      bottom + 0.2 + Math.random() * 0.8,
      1.2 + Math.random() * 1.2,
    )
    piece.velocity.set(-3.4 - Math.random() * 4.6, 4.2 + Math.random() * 4.4, (Math.random() - 0.5) * 1.8)
    piece.maxLife = 4.4 + Math.random() * 2.0
  }

  piece.life = piece.maxLife
}

function hideInstance(mesh: THREE.InstancedMesh, index: number): void {
  DUMMY.position.set(0, -200, 0)
  DUMMY.rotation.set(0, 0, 0)
  DUMMY.scale.setScalar(0)
  DUMMY.updateMatrix()
  mesh.setMatrixAt(index, DUMMY.matrix)
}

function updatePieces(pieces: readonly ConfettiPiece[], mesh: THREE.InstancedMesh, step: number): number {
  const { gravity, drag, fadeOut } = CONFETTI_CONFIG
  let alive = 0

  pieces.forEach((piece, index) => {
    piece.life -= step
    if (piece.life > 0) {
      alive += 1
      piece.age += step
      piece.velocity.y -= gravity * step
      const dragFactor = Math.max(0, 1 - drag * step)
      piece.velocity.x *= dragFactor
      piece.velocity.z *= dragFactor

      const sway = Math.sin(piece.age * 5.5 + piece.phase) * piece.flutter
      piece.position.x += (piece.velocity.x + sway) * step
      piece.position.y += piece.velocity.y * step
      piece.position.z += piece.velocity.z * step
      piece.rotation.x += piece.angularVelocity.x * step
      piece.rotation.y += piece.angularVelocity.y * step
      piece.rotation.z += piece.angularVelocity.z * step

      const growIn = Math.min(1, piece.age / 0.1)
      const shrinkOut = Math.min(1, piece.life / fadeOut)
      DUMMY.position.copy(piece.position)
      DUMMY.rotation.copy(piece.rotation)
      DUMMY.scale.setScalar(piece.size * growIn * shrinkOut)
    } else {
      DUMMY.position.set(0, -200, 0)
      DUMMY.rotation.set(0, 0, 0)
      DUMMY.scale.setScalar(0)
    }
    DUMMY.updateMatrix()
    mesh.setMatrixAt(index, DUMMY.matrix)
  })

  mesh.instanceMatrix.needsUpdate = true
  return alive
}

/** Confeti 3D a pantalla completa (tiras y estrellas) que estalla al abrir el regalo. */
export function Confetti({ burst }: { readonly burst: boolean }) {
  const stripRef = useRef<THREE.InstancedMesh>(null)
  const starRef = useRef<THREE.InstancedMesh>(null)
  const stripPiecesRef = useRef<ConfettiPiece[] | null>(null)
  const starPiecesRef = useRef<ConfettiPiece[] | null>(null)
  const colorsReadyRef = useRef(false)
  const activeRef = useRef(false)
  const wasBurstRef = useRef(false)

  if (stripPiecesRef.current === null) {
    stripPiecesRef.current = Array.from({ length: CONFETTI_CONFIG.stripCount }, createPiece)
  }
  if (starPiecesRef.current === null) {
    starPiecesRef.current = Array.from({ length: CONFETTI_CONFIG.starCount }, createPiece)
  }

  const viewportWidth = useThree((state) => state.viewport.width)
  const viewportHeight = useThree((state) => state.viewport.height)

  // Colores de la paleta y estado inicial oculto para cada pieza.
  useEffect(() => {
    const strips = stripRef.current
    const stars = starRef.current
    const stripPieces = stripPiecesRef.current
    const starPieces = starPiecesRef.current
    if (!strips || !stars || !stripPieces || !starPieces || colorsReadyRef.current) return

    const color = new THREE.Color()

    stripPieces.forEach((_, index) => {
      color.set(STRIP_COLORS[index % STRIP_COLORS.length])
      strips.setColorAt(index, color)
      hideInstance(strips, index)
    })
    if (strips.instanceColor) strips.instanceColor.needsUpdate = true
    strips.instanceMatrix.needsUpdate = true
    strips.visible = false

    starPieces.forEach((_, index) => {
      color.set(STAR_COLORS[index % STAR_COLORS.length])
      stars.setColorAt(index, color)
      hideInstance(stars, index)
    })
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true
    stars.instanceMatrix.needsUpdate = true
    stars.visible = false

    colorsReadyRef.current = true
  }, [])

  // Dispara el estallido en el flanco de subida de `burst`.
  useEffect(() => {
    if (!burst || wasBurstRef.current) {
      wasBurstRef.current = burst
      return
    }
    const strips = stripRef.current
    const stars = starRef.current
    const stripPieces = stripPiecesRef.current
    const starPieces = starPiecesRef.current

    if (strips && stars && stripPieces && starPieces) {
      const bounds = createBounds(viewportWidth, viewportHeight)
      stripPieces.forEach((piece, index) => {
        resetPiece(piece, bounds, pickEmitter(index, stripPieces.length), 'strip')
      })
      starPieces.forEach((piece, index) => {
        resetPiece(piece, bounds, pickEmitter(index, starPieces.length), 'star')
      })
      activeRef.current = true
      strips.visible = true
      stars.visible = true
    }
    wasBurstRef.current = burst
  }, [burst, viewportWidth, viewportHeight])

  useFrame((_, delta) => {
    if (!activeRef.current) return
    const strips = stripRef.current
    const stars = starRef.current
    const stripPieces = stripPiecesRef.current
    const starPieces = starPiecesRef.current
    if (!strips || !stars || !stripPieces || !starPieces) return

    const step = Math.min(delta, 0.033)
    const alive = updatePieces(stripPieces, strips, step) + updatePieces(starPieces, stars, step)

    if (alive === 0) {
      activeRef.current = false
      strips.visible = false
      stars.visible = false
    }
  })

  return (
    <>
      <instancedMesh
        ref={stripRef}
        args={[undefined, undefined, CONFETTI_CONFIG.stripCount]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 0.62, 0.06]} />
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} toneMapped={false} />
      </instancedMesh>

      <instancedMesh
        ref={starRef}
        args={[undefined, undefined, CONFETTI_CONFIG.starCount]}
        frustumCulled={false}
      >
        <shapeGeometry args={[STAR_SHAPE]} />
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} toneMapped={false} />
      </instancedMesh>
    </>
  )
}
