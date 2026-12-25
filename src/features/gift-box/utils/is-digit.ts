import type { Digit } from '../types/gift-box'

const DIGITS: readonly Digit[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

export function isDigit(value: string): value is Digit {
  return DIGITS.some((digit) => digit === value)
}
