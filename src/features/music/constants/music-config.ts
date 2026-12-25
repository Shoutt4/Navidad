import type { MusicStatus } from '../types/youtube'

/** "Let Her Go" — Passenger (video de YouTube proporcionado). */
export const MUSIC_VIDEO_ID = 'RBumgq5yVrA'
export const MUSIC_VOLUME = 45
export const MUSIC_PLAYER_ELEMENT_ID = 'youtube-background-music'

export const MUSIC_STATUS_LABELS: Readonly<Record<MusicStatus, string>> = {
  loading: 'Cargando música…',
  playing: 'Música sonando',
  paused: 'Música en pausa',
  blocked: 'Activar música',
  error: 'Sin música',
}
