import { MUSIC_STATUS_LABELS } from '../constants/music-config'
import { useYouTubeMusic } from '../hooks/useYouTubeMusic'

/** Botón flotante para controlar la música de fondo de YouTube. */
export function MusicPlayer() {
  const { status, toggle } = useYouTubeMusic()
  const label = MUSIC_STATUS_LABELS[status]
  const isPlaying = status === 'playing'
  const isBlocked = status === 'blocked'

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={status === 'loading' || status === 'error'}
      aria-label={isPlaying ? 'Pausar música de fondo' : 'Activar música de fondo'}
      title={label}
      className={`fixed top-4 right-4 z-40 flex h-10 items-center gap-2 rounded-full border border-oro-viejo/40 bg-lino/80 px-3 text-pino-profundo shadow-lg backdrop-blur-md transition hover:bg-champan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo disabled:cursor-default disabled:opacity-70 sm:top-6 sm:right-6 ${
        isBlocked ? 'animate-pulse' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className={`text-base leading-none ${isPlaying ? 'animate-pulse' : ''}`}
      >
        {isPlaying ? '♫' : '♪'}
      </span>
      <span className="hidden text-[11px] font-semibold tracking-wide sm:inline">{label}</span>
      {isBlocked ? (
        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-rojo-fiesta" />
      ) : null}
    </button>
  )
}
