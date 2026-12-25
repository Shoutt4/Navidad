/** Paleta navideña oficial del proyecto (hex para Three.js y UI). */
export const PALETTE = {
  lino: '#E4E3D3',
  rosaPonche: '#ED8997',
  rojoFiesta: '#D62B33',
  pinoProfundo: '#154734',
  oroViejo: '#BD8B13',
  champan: '#F2DFA7',
} as const

export type PaletteName = keyof typeof PALETTE
export type PaletteHex = (typeof PALETTE)[PaletteName]
