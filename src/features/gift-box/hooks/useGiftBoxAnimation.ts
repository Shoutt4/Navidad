import { type RefObject, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, type Group, type PointLight } from 'three'
import { GIFT_BOX_ANIMATION } from '../constants/gift-box-config'

/**
 * Anima la apertura de la caja: la tapa se eleva y flota, la carta sale
 * del interior y se enciende la luz cálida de dentro.
 */
export function useGiftBoxAnimation(
  lidRef: RefObject<Group | null>,
  letterRef: RefObject<Group | null>,
  glowRef: RefObject<PointLight | null>,
  isOpen: boolean,
): void {
  const progressRef = useRef(0)
  const timeRef = useRef(0)

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05)
    timeRef.current += step
    const time = timeRef.current
    const target = isOpen ? 1 : 0
    const progress = MathUtils.damp(progressRef.current, target, GIFT_BOX_ANIMATION.damping, step)
    progressRef.current = progress
    const eased = MathUtils.smoothstep(progress, 0, 1)

    const lid = lidRef.current
    if (lid) {
      lid.position.set(
        eased * GIFT_BOX_ANIMATION.lidOpenX,
        MathUtils.lerp(GIFT_BOX_ANIMATION.lidRestY, GIFT_BOX_ANIMATION.lidOpenY, eased) +
          Math.sin(time * 1.7) * 0.035 * eased,
        eased * GIFT_BOX_ANIMATION.lidOpenZ,
      )
      lid.rotation.set(
        eased * GIFT_BOX_ANIMATION.lidOpenRotX,
        Math.sin(time * 0.8) * 0.1 * eased,
        eased * GIFT_BOX_ANIMATION.lidOpenRotZ,
      )
    }

    const letter = letterRef.current
    if (letter) {
      const letterY =
        MathUtils.lerp(GIFT_BOX_ANIMATION.letterRestY, GIFT_BOX_ANIMATION.letterOpenY, eased) +
        Math.sin(time * 1.5) * 0.022 * eased
      letter.position.set(0, letterY, eased * GIFT_BOX_ANIMATION.letterOpenZ)
      letter.rotation.x = eased * GIFT_BOX_ANIMATION.letterOpenRotX
      letter.scale.setScalar(
        MathUtils.lerp(GIFT_BOX_ANIMATION.letterRestScale, 1, eased),
      )
    }

    const glow = glowRef.current
    if (glow) {
      glow.intensity = eased * 16
    }
  })
}
