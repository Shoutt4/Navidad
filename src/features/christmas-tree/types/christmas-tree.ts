import type { PaletteName } from '../../../theme/palette'

/** Capa cónica del follaje del árbol. */
export interface TreeLayer {
  readonly id: string
  readonly radius: number
  readonly height: number
  /** Altura (eje Y) donde empieza la base del cono. */
  readonly baseY: number
}

/** Esfera decorativa sobre el follaje. */
export interface Ornament {
  readonly id: string
  readonly position: [number, number, number]
  readonly radius: number
  readonly color: PaletteName
  readonly emissiveIntensity: number
  readonly metalness: number
}

/** Punto de luz/guirnalda sobre el árbol. */
export interface TreeLight {
  readonly id: string
  readonly position: [number, number, number]
  readonly color: PaletteName
  readonly radius: number
}
