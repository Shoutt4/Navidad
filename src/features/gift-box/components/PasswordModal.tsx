import { useEffect } from 'react'
import { usePasscodeKeyboard } from '../hooks/usePasscodeKeyboard'
import type { PasswordModalProps } from '../types/gift-box'
import { PasscodeKeypad } from './PasscodeKeypad'

/** Modal transparente que pide la clave al hacer clic en la caja. */
export function PasswordModal({
  enteredCode,
  status,
  errorNonce,
  onDigit,
  onDelete,
  onSubmit,
  onClose,
}: PasswordModalProps) {
  usePasscodeKeyboard({ disabled: false, onDigit, onDelete, onSubmit })

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center bg-pino-profundo/25 p-4 backdrop-blur-md animate-[fade-in_0.25s_ease-out]"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Ingresa la clave del regalo"
        onClick={(event) => event.stopPropagation()}
        className="relative w-[17rem] max-w-[calc(100vw-2rem)] rounded-3xl border border-champan/60 bg-lino/80 p-4 shadow-[0_24px_70px_-20px_rgba(21,71,52,0.65)] backdrop-blur-xl animate-[modal-in_0.28s_ease-out] sm:w-[18.5rem] sm:p-5"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-pino-profundo/15 bg-white/40 text-sm font-semibold text-pino-profundo/70 transition hover:bg-champan hover:text-pino-profundo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo"
        >
          ✕
        </button>

        <PasscodeKeypad
          enteredCode={enteredCode}
          status={status}
          errorNonce={errorNonce}
          onDigit={onDigit}
          onDelete={onDelete}
          onSubmit={onSubmit}
        />
      </section>
    </div>
  )
}
