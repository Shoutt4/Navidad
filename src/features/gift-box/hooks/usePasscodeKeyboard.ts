import { useEffect } from 'react'
import type { Digit } from '../types/gift-box'
import { isDigit } from '../utils/is-digit'

interface PasscodeKeyboardOptions {
  readonly disabled: boolean
  readonly onDigit: (digit: Digit) => void
  readonly onDelete: () => void
  readonly onSubmit: () => void
}

/** Permite escribir la clave con el teclado físico (dígitos, borrar, Enter). */
export function usePasscodeKeyboard({
  disabled,
  onDigit,
  onDelete,
  onSubmit,
}: PasscodeKeyboardOptions): void {
  useEffect(() => {
    if (disabled) return

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (isDigit(event.key)) {
        event.preventDefault()
        onDigit(event.key)
        return
      }
      if (event.key === 'Backspace') {
        event.preventDefault()
        onDelete()
        return
      }
      if (event.key === 'Enter') {
        // Si el foco está en un botón, su clic nativo ya maneja la acción.
        if (event.target instanceof HTMLButtonElement) return
        event.preventDefault()
        onSubmit()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [disabled, onDigit, onDelete, onSubmit])
}
