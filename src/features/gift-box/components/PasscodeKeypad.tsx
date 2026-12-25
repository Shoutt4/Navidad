import { GIFT_CODE_LENGTH, KEYPAD_DIGITS } from '../constants/gift-box-config'
import type { GiftBoxPanelProps } from '../types/gift-box'

const digitButtonClass =
  'h-10 rounded-xl border border-pino-profundo/10 bg-white/55 text-base font-semibold text-pino-profundo shadow-sm transition hover:bg-champan active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100'

/** Teclado numérico de 4 dígitos con mensaje de error y pista. */
export function PasscodeKeypad({
  enteredCode,
  status,
  errorNonce,
  onDigit,
  onDelete,
  onSubmit,
}: GiftBoxPanelProps) {
  const isComplete = enteredCode.length === GIFT_CODE_LENGTH
  const hasError = status === 'error'

  return (
    <div className="flex flex-col gap-3">
      <div className="text-center">
        <h2 className="text-base font-semibold tracking-tight text-pino-profundo">
          Ingresa la clave
        </h2>
        <p className="mt-0.5 text-[11px] font-medium tracking-wide text-pino-profundo/60">
          4 dígitos · un año muy especial
        </p>
      </div>

      <div
        key={hasError ? `error-${errorNonce}` : 'input'}
        className={`flex justify-center gap-2 ${
          hasError ? 'animate-[code-shake_0.35s_ease-in-out]' : ''
        }`}
      >
        {Array.from({ length: GIFT_CODE_LENGTH }, (_, index) => {
          const digit = enteredCode[index]
          return (
            <span
              key={index}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 text-lg font-semibold transition ${
                digit
                  ? 'border-oro-viejo bg-champan text-pino-profundo'
                  : 'border-pino-profundo/15 bg-white/35 text-transparent'
              }`}
            >
              {digit ?? '·'}
            </span>
          )
        })}
      </div>

      <p
        role={hasError ? 'alert' : 'status'}
        className={`min-h-4 text-center text-[11px] font-medium ${
          hasError ? 'text-rojo-fiesta' : 'text-pino-profundo/55'
        }`}
      >
        {hasError ? 'Clave incorrecta. Inténtalo de nuevo.' : 'Pista: el año de este regalo.'}
      </p>

      <div className="grid grid-cols-3 gap-2">
        {KEYPAD_DIGITS.map((digit) => (
          <button
            key={digit}
            type="button"
            onClick={() => onDigit(digit)}
            className={digitButtonClass}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          onClick={onDelete}
          disabled={enteredCode.length === 0}
          aria-label="Borrar último dígito"
          className={`${digitButtonClass} text-[10px] tracking-wider uppercase`}
        >
          Borrar
        </button>
        <button
          type="button"
          onClick={() => onDigit('0')}
          className={digitButtonClass}
        >
          0
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={!isComplete}
          className="h-10 rounded-xl bg-rojo-fiesta text-sm font-semibold tracking-wide text-champan shadow-sm transition hover:bg-rojo-fiesta/90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
        >
          Abrir
        </button>
      </div>
    </div>
  )
}
