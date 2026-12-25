import { LIGHT_COLOR_CYCLE, LIGHT_LAYOUT } from '../constants/tree-config'
import type { TreeLight } from '../types/christmas-tree'

/** Radio del follaje a una altura dada (aproximación del perfil exterior del árbol). */
function foliageRadiusAt(y: number): number {
  const t = (y - 0.55) / (3.85 - 0.55)
  return Math.max(0, 1.5 * (1 - t))
}

/** Genera una guirnalda de luces en espiral alrededor del árbol. */
export function createTreeLights(): TreeLight[] {
  const lights: TreeLight[] = []

  for (let i = 0; i < LIGHT_LAYOUT.count; i += 1) {
    const progress = i / (LIGHT_LAYOUT.count - 1)
    const y = LIGHT_LAYOUT.baseY + progress * (LIGHT_LAYOUT.topY - LIGHT_LAYOUT.baseY)
    const angle = progress * LIGHT_LAYOUT.turns * Math.PI * 2
    const distance = foliageRadiusAt(y) + 0.05
    const color = LIGHT_COLOR_CYCLE[i % LIGHT_COLOR_CYCLE.length]

    lights.push({
      id: `light-${i}`,
      position: [Math.cos(angle) * distance, y, Math.sin(angle) * distance],
      color,
      radius: LIGHT_LAYOUT.radius,
    })
  }

  return lights
}
