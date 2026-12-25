export type MusicStatus = 'loading' | 'playing' | 'paused' | 'blocked' | 'error'

export interface YouTubePlayer {
  playVideo(): void
  pauseVideo(): void
  mute(): void
  unMute(): void
  setVolume(volume: number): void
  seekTo(seconds: number, allowSeekAhead: boolean): void
  getPlayerState(): number
  destroy(): void
}

export interface YouTubeEvent {
  readonly target: YouTubePlayer
  readonly data: number
}

export interface YouTubePlayerOptions {
  readonly videoId?: string
  readonly playerVars?: Readonly<Record<string, number | string>>
  readonly events?: {
    readonly onReady?: (event: YouTubeEvent) => void
    readonly onStateChange?: (event: YouTubeEvent) => void
    readonly onError?: (event: YouTubeEvent) => void
  }
}

export interface YouTubePlayerConstructor {
  new (element: string | HTMLIFrameElement, options: YouTubePlayerOptions): YouTubePlayer
}

export interface YouTubeApi {
  readonly Player: YouTubePlayerConstructor
}

declare global {
  interface Window {
    YT?: YouTubeApi
    onYouTubeIframeAPIReady?: () => void
  }
}
