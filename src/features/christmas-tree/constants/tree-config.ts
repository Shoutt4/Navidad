import type { PaletteName } from '../../../theme/palette'
import type { TreeLayer } from '../types/christmas-tree'

export const TREE_LAYERS: readonly TreeLayer[] = [
  { id: 'layer-1', radius: 1.5, height: 1.55, baseY: 0.55 },
  { id: 'layer-2', radius: 1.2, height: 1.45, baseY: 1.3 },
  { id: 'layer-3', radius: 0.9, height: 1.25, baseY: 2.0 },
  { id: 'layer-4', radius: 0.58, height: 1.05, baseY: 2.7 },
]

export const TREE_CONFIG = {
  rotationSpeed: 0.22,
  starY: 4.0,
  topY: 3.85,
  trunk: {
    height: 0.95,
    topRadius: 0.17,
    bottomRadius: 0.26,
  },
  pedestal: {
    radius: 1.62,
    height: 0.18,
  },
  framing: {
    /** Ancho y alto del árbol completo en unidades de mundo (para encuadre responsive). */
    width: 4.1,
    height: 5.2,
    fill: 0.9,
  },
} as const

/** Colores disponibles para ornamentos y luces (en orden de aparición). */
export const ORNAMENT_COLOR_CYCLE: readonly PaletteName[] = [
  'rojoFiesta',
  'oroViejo',
  'rosaPonche',
  'champan',
  'lino',
]

export const LIGHT_COLOR_CYCLE: readonly PaletteName[] = [
  'champan',
  'rosaPonche',
  'oroViejo',
  'rojoFiesta',
]

export const ORNAMENT_LAYOUT = {
  perLayer: 12,
  baseSeed: 20241224,
  minRadius: 0.075,
  maxRadius: 0.125,
} as const

export const LIGHT_LAYOUT = {
  count: 38,
  baseY: 0.72,
  topY: 3.65,
  turns: 4.5,
  radius: 0.045,
} as const
