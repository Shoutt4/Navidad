export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'

export type GiftBoxStatus = 'locked' | 'error' | 'unlocked'

/** Contenido textual del regalo (se muestra en la carta 3D y en el panel). */
export interface GiftMessage {
  readonly eyebrow: string
  readonly title: string
  readonly lines: readonly string[]
  readonly signature: string
  readonly year: string
}

export interface GiftBoxCodeState {
  readonly enteredCode: string
  readonly status: GiftBoxStatus
  readonly isOpen: boolean
  readonly errorNonce: number
  readonly addDigit: (digit: Digit) => void
  readonly removeDigit: () => void
  /** Devuelve true si la clave introducida es correcta. */
  readonly submit: () => boolean
}

export interface GiftBoxProps {
  readonly isOpen: boolean
  readonly onBoxClick: () => void
}

export interface GiftBoxPanelProps {
  readonly enteredCode: string
  readonly status: GiftBoxStatus
  readonly errorNonce: number
  readonly onDigit: (digit: Digit) => void
  readonly onDelete: () => void
  readonly onSubmit: () => void
}

export interface PasswordModalProps extends GiftBoxPanelProps {
  readonly onClose: () => void
}

export interface AlbumPhoto {
  readonly id: string
  readonly src: string
  readonly title: string
  readonly dedication: string
}

export interface GiftBoxPlacement {
  readonly position: [number, number, number]
  readonly rotationY: number
  readonly scale: number
}
