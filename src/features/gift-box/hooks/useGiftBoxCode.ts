import { useState } from 'react'
import { GIFT_BOX_CODE, GIFT_CODE_LENGTH } from '../constants/gift-box-config'
import type { Digit, GiftBoxCodeState, GiftBoxStatus } from '../types/gift-box'

interface GiftBoxCodeInternalState {
  readonly enteredCode: string
  readonly status: GiftBoxStatus
  readonly errorNonce: number
}

const INITIAL_STATE: GiftBoxCodeInternalState = {
  enteredCode: '',
  status: 'locked',
  errorNonce: 0,
}

/** Estado de la clave numérica: entrada de dígitos, error y apertura. */
export function useGiftBoxCode(): GiftBoxCodeState {
  const [state, setState] = useState<GiftBoxCodeInternalState>(INITIAL_STATE)
  const isOpen = state.status === 'unlocked'

  const addDigit = (digit: Digit): void => {
    setState((current) => {
      if (current.status === 'unlocked' || current.enteredCode.length >= GIFT_CODE_LENGTH) {
        return current
      }
      return {
        enteredCode: current.enteredCode + digit,
        status: 'locked',
        errorNonce: current.errorNonce,
      }
    })
  }

  const removeDigit = (): void => {
    setState((current) => {
      if (current.status === 'unlocked' || current.enteredCode.length === 0) return current
      return {
        enteredCode: current.enteredCode.slice(0, -1),
        status: 'locked',
        errorNonce: current.errorNonce,
      }
    })
  }

  const submit = (): boolean => {
    if (state.status === 'unlocked' || state.enteredCode.length !== GIFT_CODE_LENGTH) {
      return false
    }
    const isCorrect = state.enteredCode === GIFT_BOX_CODE
    setState((current) => {
      if (current.status === 'unlocked' || current.enteredCode.length !== GIFT_CODE_LENGTH) {
        return current
      }
      if (isCorrect) {
        return {
          enteredCode: current.enteredCode,
          status: 'unlocked',
          errorNonce: current.errorNonce,
        }
      }
      return {
        enteredCode: '',
        status: 'error',
        errorNonce: current.errorNonce + 1,
      }
    })
    return isCorrect
  }

  return {
    enteredCode: state.enteredCode,
    status: state.status,
    isOpen,
    errorNonce: state.errorNonce,
    addDigit,
    removeDigit,
    submit,
  }
}
