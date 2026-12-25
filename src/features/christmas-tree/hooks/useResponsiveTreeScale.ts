import { useThree } from '@react-three/fiber'
import { TREE_CONFIG } from '../constants/tree-config'

/**
 * Escala el grupo del árbol para que quepa completo en cualquier viewport.
 * En pantallas verticales (móvil) reduce la escala; en escritorio se mantiene en 1.
 */
export function useResponsiveTreeScale(): number {
  const viewport = useThree((state) => state.viewport)
  const { width, height, fill } = TREE_CONFIG.framing
  const fitByWidth = (viewport.width * fill) / width
  const fitByHeight = (viewport.height * fill) / height
  return Math.min(1, fitByWidth, fitByHeight)
}
