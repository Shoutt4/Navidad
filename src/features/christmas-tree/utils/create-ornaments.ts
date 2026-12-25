import { ORNAMENT_COLOR_CYCLE, ORNAMENT_LAYOUT } from '../constants/tree-config'
import type { Ornament, TreeLayer } from '../types/christmas-tree'

/** PRNG determinista para que la decoración sea igual en cada carga. */
function mulberry32(seed: number): () => number {
  let state = seed
  return () => {
    state += 0x6d2b79f5
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Genera ornamentos apoyados sobre la superficie de cada capa cónica. */
export function createOrnaments(layers: readonly TreeLayer[]): Ornament[] {
  const random = mulberry32(ORNAMENT_LAYOUT.baseSeed)
  const ornaments: Ornament[] = []
  let colorIndex = 0

  for (const layer of layers) {
    for (let i = 0; i < ORNAMENT_LAYOUT.perLayer; i += 1) {
      const heightRatio = 0.14 + random() * 0.6
      const angle = random() * Math.PI * 2
      const radius =
        ORNAMENT_LAYOUT.minRadius +
        random() * (ORNAMENT_LAYOUT.maxRadius - ORNAMENT_LAYOUT.minRadius)
      const surfaceRadius = layer.radius * (1 - heightRatio) + radius * 0.4
      const color = ORNAMENT_COLOR_CYCLE[colorIndex % ORNAMENT_COLOR_CYCLE.length]
      colorIndex += 1

      ornaments.push({
        id: `${layer.id}-ornament-${i}`,
        position: [
          Math.cos(angle) * surfaceRadius,
          layer.baseY + heightRatio * layer.height,
          Math.sin(angle) * surfaceRadius,
        ],
        radius,
        color,
        emissiveIntensity: color === 'oroViejo' || color === 'champan' ? 0.5 : 0.28,
        metalness: color === 'oroViejo' || color === 'champan' ? 0.6 : 0.15,
      })
    }
  }

  return ornaments
}
