import { useThree } from '@react-three/fiber'
import { GIFT_BOX_PLACEMENT } from '../constants/gift-box-config'
import type { GiftBoxPlacement } from '../types/gift-box'

/**
 * Coloca y escala la caja frente al árbol con el mismo factor de encuadre
 * responsive que usa el árbol, para que ambos mantengan proporción.
 */
export function useGiftBoxPlacement(): GiftBoxPlacement {
  const viewport = useThree((state) => state.viewport)
  const { sceneFrame, x, z, groundY, scaleFactor, rotationY } = GIFT_BOX_PLACEMENT
  const fit = Math.min(
    1,
    (viewport.width * sceneFrame.fill) / sceneFrame.width,
    (viewport.height * sceneFrame.fill) / sceneFrame.height,
  )

  return {
    position: [x * fit, groundY * fit, z * fit],
    rotationY,
    scale: fit * scaleFactor,
  }
}
