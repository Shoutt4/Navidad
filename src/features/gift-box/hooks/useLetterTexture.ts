import { useState } from 'react'
import type * as THREE from 'three'
import { createLetterTexture } from '../utils/create-letter-texture'

/** Crea la textura de la carta una sola vez por montaje. */
export function useLetterTexture(): THREE.CanvasTexture {
  const [texture] = useState(createLetterTexture)
  return texture
}
