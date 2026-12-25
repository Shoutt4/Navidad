import { useEffect, useRef, useState } from 'react'
import {
  MUSIC_PLAYER_ELEMENT_ID,
  MUSIC_VIDEO_ID,
  MUSIC_VOLUME,
} from '../constants/music-config'
import type { MusicStatus, YouTubeApi, YouTubePlayer } from '../types/youtube'

interface MusicControls {
  readonly status: MusicStatus
  readonly toggle: () => void
}

const PLAYING_STATE = 1
const PAUSED_STATE = 2
const ENDED_STATE = 0
const BLOCKED_CHECK_DELAY = 1800

let apiPromise: Promise<YouTubeApi> | null = null

function loadYouTubeApi(): Promise<YouTubeApi> {
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT)
  }
  if (apiPromise) return apiPromise

  apiPromise = new Promise<YouTubeApi>((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      if (window.YT) resolve(window.YT)
      else reject(new Error('API de YouTube no disponible'))
    }

    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.async = true
    script.onerror = () => reject(new Error('No se pudo cargar la API de YouTube'))
    document.head.appendChild(script)
  })

  return apiPromise
}

function createEmbedUrl(): string {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '0',
    controls: '0',
    disablekb: '1',
    fs: '0',
    loop: '1',
    playlist: MUSIC_VIDEO_ID,
    modestbranding: '1',
    playsinline: '1',
    rel: '0',
    iv_load_policy: '3',
    enablejsapi: '1',
    origin: window.location.origin,
  })
  return `https://www.youtube.com/embed/${MUSIC_VIDEO_ID}?${params.toString()}`
}

/**
 * Música de fondo con la API de IFrame de YouTube.
 * El iframe se crea de inmediato con autoplay para sonar al entrar a la web;
 * si el navegador bloquea el audio automático, arranca con el primer gesto.
 */
export function useYouTubeMusic(): MusicControls {
  const [status, setStatus] = useState<MusicStatus>('loading')
  const playerRef = useRef<YouTubePlayer | null>(null)
  const statusRef = useRef<MusicStatus>('loading')
  const hasPlayedRef = useRef(false)

  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    let cancelled = false
    let iframe: HTMLIFrameElement | null = null
    let createdPlayer: YouTubePlayer | null = null
    const timeoutIds: number[] = []

    const start = async (): Promise<void> => {
      // 1) Iframe directo con autoplay: el navegador intenta reproducir de inmediato.
      iframe = document.createElement('iframe')
      iframe.id = MUSIC_PLAYER_ELEMENT_ID
      iframe.title = 'Música de fondo'
      iframe.setAttribute('aria-hidden', 'true')
      iframe.setAttribute('tabindex', '-1')
      iframe.allow = 'autoplay; encrypted-media'
      iframe.referrerPolicy = 'strict-origin-when-cross-origin'
      iframe.src = createEmbedUrl()
      iframe.style.position = 'fixed'
      iframe.style.right = '0'
      iframe.style.bottom = '0'
      iframe.style.width = '1px'
      iframe.style.height = '1px'
      iframe.style.border = '0'
      iframe.style.opacity = '0'
      iframe.style.pointerEvents = 'none'
      document.body.appendChild(iframe)

      // 2) API de YouTube para volumen, bucle y control de pausa.
      try {
        const yt = await loadYouTubeApi()
        if (cancelled) return

        createdPlayer = new yt.Player(iframe, {
          events: {
            onReady: (event) => {
              if (cancelled) {
                event.target.destroy()
                return
              }
              playerRef.current = event.target
              event.target.setVolume(MUSIC_VOLUME)
              event.target.unMute()
              event.target.playVideo()

              if (event.target.getPlayerState() === PLAYING_STATE) {
                hasPlayedRef.current = true
                setStatus('playing')
              }

              // Reintentos inmediatos por si el navegador tarda en permitir el audio.
              timeoutIds.push(
                window.setTimeout(() => {
                  if (!cancelled && statusRef.current !== 'playing') event.target.playVideo()
                }, 450),
                window.setTimeout(() => {
                  if (!cancelled && statusRef.current !== 'playing') event.target.playVideo()
                }, 1100),
                window.setTimeout(() => {
                  if (!cancelled && statusRef.current !== 'playing') {
                    setStatus((current) => (current === 'loading' ? 'blocked' : current))
                  }
                }, BLOCKED_CHECK_DELAY),
              )
            },
            onStateChange: (event) => {
              if (cancelled) return
              if (event.data === PLAYING_STATE) {
                hasPlayedRef.current = true
                setStatus('playing')
              } else if (event.data === PAUSED_STATE && hasPlayedRef.current) {
                setStatus('paused')
              } else if (event.data === ENDED_STATE) {
                event.target.seekTo(0, true)
                event.target.playVideo()
              }
            },
            onError: () => {
              if (!cancelled) setStatus('error')
            },
          },
        })
        playerRef.current = createdPlayer
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    void start()

    return () => {
      cancelled = true
      timeoutIds.forEach((id) => window.clearTimeout(id))
      timeoutIds.length = 0
      const player = playerRef.current ?? createdPlayer
      playerRef.current = null
      if (player) {
        try {
          player.destroy()
        } catch {
          // El iframe aún no existía cuando se desmontó.
        }
      }
      if (iframe) {
        iframe.remove()
        iframe = null
      }
    }
  }, [])

  // Si el autoplay fue bloqueado, el primer gesto del usuario inicia la música.
  useEffect(() => {
    if (status !== 'blocked') return

    const resume = (): void => {
      const player = playerRef.current
      if (!player) return
      player.unMute()
      player.setVolume(MUSIC_VOLUME)
      player.playVideo()
    }

    // Escucha varios gestos: en móvil la activación del audio llega al soltar/click,
    // no en el pointerdown inicial del toque.
    window.addEventListener('pointerdown', resume, { passive: true })
    window.addEventListener('pointerup', resume, { passive: true })
    window.addEventListener('touchend', resume, { passive: true })
    window.addEventListener('click', resume)
    window.addEventListener('keydown', resume)
    return () => {
      window.removeEventListener('pointerdown', resume)
      window.removeEventListener('pointerup', resume)
      window.removeEventListener('touchend', resume)
      window.removeEventListener('click', resume)
      window.removeEventListener('keydown', resume)
    }
  }, [status])

  const toggle = (): void => {
    const player = playerRef.current
    if (!player) return
    if (statusRef.current === 'playing') {
      player.pauseVideo()
      setStatus('paused')
      return
    }
    player.unMute()
    player.setVolume(MUSIC_VOLUME)
    player.playVideo()
  }

  return { status, toggle }
}
