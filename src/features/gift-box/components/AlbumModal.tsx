import { useEffect, useState } from 'react'
import { ALBUM_PHOTOS, GIFT_MESSAGE } from '../constants/gift-box-config'

interface AlbumModalProps {
  readonly onClose: () => void
}

interface IconProps {
  readonly className?: string
}

interface WashiTapeProps {
  readonly className: string
  readonly tone?: 'night' | 'gold'
}

function HeartDoodle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 22" aria-hidden="true" className={className}>
      <path
        d="M12 20.2S3 14.6 3 8.2A4.7 4.7 0 0 1 12 5.9a4.7 4.7 0 0 1 9 2.3c0 6.4-9 12-9 12Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Sparkle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 1.4c.8 5.8 4.8 9.8 10.6 10.6C16.8 12.8 12.8 16.8 12 22.6 11.2 16.8 7.2 12.8 1.4 12 7.2 11.2 11.2 7.2 12 1.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

function WashiTape({ className, tone = 'night' }: WashiTapeProps) {
  const texture =
    tone === 'night'
      ? 'bg-pino-profundo bg-[radial-gradient(circle,var(--color-champan)_1px,transparent_1.5px)] [background-size:9px_9px]'
      : 'bg-oro-viejo bg-[radial-gradient(circle,var(--color-champan)_1px,transparent_1.4px)] [background-size:8px_8px]'

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 block shadow-[0_3px_7px_rgba(0,0,0,0.3)] [clip-path:polygon(0_14%,3%_0,97%_6%,100%_0,98%_88%,95%_100%,4%_92%,1%_100%)] ${texture} ${className}`}
    />
  )
}

function MoonDoodle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="album-moon-fill" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="var(--color-champan)" />
          <stop offset="55%" stopColor="var(--color-lino)" />
          <stop offset="100%" stopColor="var(--color-oro-viejo)" />
        </linearGradient>
        <mask id="album-moon-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
          <rect width="120" height="120" fill="#ffffff" />
          <circle cx="76" cy="44" r="42" fill="#000000" />
        </mask>
      </defs>
      <circle cx="56" cy="62" r="46" fill="url(#album-moon-fill)" mask="url(#album-moon-cut)" />
      <g fill="var(--color-oro-viejo)" opacity="0.6" mask="url(#album-moon-cut)">
        <ellipse cx="30" cy="56" rx="6" ry="4" transform="rotate(-28 30 56)" />
        <ellipse cx="43" cy="82" rx="7" ry="4.5" transform="rotate(-8 43 82)" />
        <circle cx="26" cy="74" r="2.6" />
        <circle cx="49" cy="66" r="1.8" />
      </g>
      <path
        d="M30 28c6 2 10 6 12 12M20 44c5 1 9 4 11 8"
        fill="none"
        stroke="var(--color-champan)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  )
}

function CloudDoodle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 260 150" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="album-cloud-fill" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="var(--color-rosa-ponche)" />
          <stop offset="55%" stopColor="var(--color-rojo-fiesta)" />
          <stop offset="100%" stopColor="var(--color-rojo-fiesta)" stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <g fill="url(#album-cloud-fill)">
        <circle cx="54" cy="104" r="36" />
        <circle cx="96" cy="82" r="46" />
        <circle cx="152" cy="88" r="42" />
        <circle cx="198" cy="108" r="32" />
        <rect x="26" y="104" width="204" height="42" rx="21" />
      </g>
      <g fill="var(--color-champan)" opacity="0.38">
        <circle cx="86" cy="68" r="22" />
        <circle cx="142" cy="72" r="18" />
        <circle cx="50" cy="92" r="14" />
      </g>
      <path
        d="M42 116c15-9 34-9 48 0M108 110c12-7 29-7 41 0M168 122c10-6 24-6 34 0"
        fill="none"
        stroke="var(--color-champan)"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  )
}

function SprigDoodle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 110 150" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M60 148C56 118 62 92 80 58" />
        <path d="M58 122C44 108 34 92 30 72" />
        <path d="M62 100C72 86 84 78 96 74" />
        <path d="M66 82C60 68 60 54 66 40" />
      </g>
      <g fill="currentColor">
        <circle cx="80" cy="58" r="3.2" />
        <circle cx="86" cy="48" r="2.4" />
        <circle cx="76" cy="50" r="2.2" />
        <circle cx="30" cy="72" r="3" />
        <circle cx="38" cy="82" r="2.2" />
        <circle cx="26" cy="62" r="2.2" />
        <circle cx="96" cy="74" r="2.8" />
        <circle cx="88" cy="68" r="2" />
        <circle cx="66" cy="40" r="2.8" />
        <circle cx="72" cy="32" r="2" />
        <circle cx="60" cy="32" r="2" />
        <ellipse cx="52" cy="108" rx="3" ry="7" transform="rotate(-35 52 108)" opacity="0.55" />
        <ellipse cx="72" cy="116" rx="3" ry="7" transform="rotate(30 72 116)" opacity="0.55" />
        <ellipse cx="44" cy="94" rx="2.6" ry="6" transform="rotate(-20 44 94)" opacity="0.55" />
      </g>
    </svg>
  )
}

function ArrowIcon({ direction }: { readonly direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 sm:h-5 sm:w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === 'left' ? 'M14.5 5 7.5 12l7 7' : 'M9.5 5l7 7-7 7'} />
    </svg>
  )
}

/** Álbum scrapbook con la paleta navideña: noche de pino, luna champán, nubes rosa/rojo y papel lino. */
export function AlbumModal({ onClose }: AlbumModalProps) {
  const [index, setIndex] = useState(0)
  const total = ALBUM_PHOTOS.length
  const photo = ALBUM_PHOTOS[index]

  const goPrev = (): void => {
    setIndex((current) => (current - 1 + total) % total)
  }

  const goNext = (): void => {
    setIndex((current) => (current + 1) % total)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft') {
        setIndex((current) => (current - 1 + total) % total)
      } else if (event.key === 'ArrowRight') {
        setIndex((current) => (current + 1) % total)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, total])

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center bg-pino-profundo/70 p-2.5 backdrop-blur-md animate-[fade-in_0.3s_ease-out] sm:p-5"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Álbum de recuerdos"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[94dvh] w-full max-w-[26rem] overflow-y-auto rounded-[1.75rem] bg-pino-profundo shadow-[0_34px_90px_-18px_rgba(21,71,52,0.9)] animate-[modal-in_0.35s_ease-out] sm:max-w-[30rem] lg:max-h-[92dvh] lg:max-w-[66rem] lg:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar álbum"
          className="absolute top-3 right-3 z-50 flex h-9 w-9 items-center justify-center rounded-full border-2 border-pino-profundo/70 bg-lino text-base font-semibold text-pino-profundo shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition hover:rotate-90 hover:bg-champan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo"
        >
          ✕
        </button>

        <div className="grid lg:grid-cols-[0.86fr_1.14fr]">
          {/* Página izquierda: noche de pino con la foto tipo polaroid */}
          <div className="relative isolate flex flex-col items-center justify-center overflow-hidden bg-pino-profundo px-4 pt-12 pb-9 sm:px-6 sm:pt-14 sm:pb-10 lg:min-h-[36rem] lg:px-6 lg:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_12%,var(--color-oro-viejo)_0%,transparent_52%)] opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_12%_100%,var(--color-rosa-ponche)_0%,transparent_48%)] opacity-25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,var(--color-champan)_1px,transparent_1.6px)] opacity-65 [background-size:38px_38px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,var(--color-champan)_1px,transparent_1.4px)] opacity-35 [background-position:19px_27px] [background-size:57px_57px]"
            />

            <MoonDoodle className="absolute top-11 left-1 -z-10 w-20 -rotate-12 text-champan drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)] sm:top-16 sm:left-4 sm:w-24 lg:top-20 lg:left-1 lg:w-28" />
            <CloudDoodle className="absolute -bottom-5 -left-10 -z-10 w-48 opacity-95 sm:-left-8 sm:w-56 lg:-bottom-4 lg:-left-12 lg:w-64" />
            <CloudDoodle className="absolute -bottom-9 -right-12 -z-10 w-36 -scale-x-100 opacity-75 sm:-right-10 sm:w-44 lg:-right-14 lg:w-48" />

            <Sparkle className="absolute top-5 right-6 -z-10 h-5 w-5 rotate-12 text-champan sm:h-6 sm:w-6" />
            <Sparkle className="absolute top-24 right-5 -z-10 h-3 w-3 text-champan/70" />
            <Sparkle className="absolute top-1/2 left-2.5 -z-10 h-4 w-4 text-oro-viejo" />
            <Sparkle className="absolute right-5 bottom-24 -z-10 h-6 w-6 rotate-12 text-champan" />
            <Sparkle className="absolute bottom-5 left-1/2 -z-10 h-3 w-3 text-oro-viejo" />
            <HeartDoodle className="absolute top-22 left-1/2 -z-10 h-3 w-3 rotate-12 text-rosa-ponche/80" />

            {/* Etiqueta dorada con el número de recuerdo */}
            <div className="absolute top-3 left-3 z-30 flex -rotate-[5deg] items-center gap-1.5 rounded-[4px] border border-champan/60 bg-oro-viejo px-2.5 py-1 font-hand text-xl leading-none font-bold text-pino-profundo shadow-[0_6px_10px_rgba(0,0,0,0.4)] sm:top-4 sm:left-5 sm:text-2xl">
              <span>Recuerdo {String(index + 1).padStart(2, '0')}</span>
              <HeartDoodle className="h-3 w-3 text-rojo-fiesta" />
            </div>

            {/* Flechas sobre la noche, a los lados de la foto */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-oro-viejo/70 bg-lino text-pino-profundo shadow-[0_5px_0_rgba(0,0,0,0.3)] transition hover:scale-105 hover:bg-champan active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo sm:left-3 sm:h-10 sm:w-10"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Foto siguiente"
              className="absolute top-1/2 right-2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-oro-viejo/70 bg-lino text-pino-profundo shadow-[0_5px_0_rgba(0,0,0,0.3)] transition hover:scale-105 hover:bg-champan active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo sm:right-3 sm:h-10 sm:w-10"
            >
              <ArrowIcon direction="right" />
            </button>

            <div className="relative z-10 w-[11.75rem] sm:w-[14rem] lg:w-[18rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rotate-[3.5deg] rounded-[3px] bg-champan shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-1 -rotate-[2.5deg] rounded-[3px] bg-rojo-fiesta/90"
              />
              <figure className="relative -rotate-[1.5deg] rounded-[3px] bg-lino p-2 pb-8 shadow-[0_24px_40px_-14px_rgba(0,0,0,0.75)] sm:p-2.5 sm:pb-9">
                <WashiTape
                  tone="gold"
                  className="-top-3.5 -left-4 h-6 w-20 -rotate-[28deg] sm:-left-5 sm:h-7 sm:w-24"
                />
                <WashiTape
                  tone="night"
                  className="-top-3.5 -right-4 h-6 w-16 rotate-[30deg] sm:-right-5 sm:h-7 sm:w-20"
                />
                <div className="aspect-[4/5] w-full overflow-hidden bg-champan/40">
                  <img
                    key={photo.id}
                    src={photo.src}
                    alt={photo.title}
                    draggable={false}
                    className="h-full w-full object-cover animate-[fade-in_0.4s_ease-out]"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-1.5 text-center font-hand text-base leading-none font-semibold text-pino-profundo/85 sm:text-xl">
                  Un recuerdo especial
                </figcaption>
              </figure>
              <span className="absolute -right-2 -bottom-2 z-20 flex h-8 w-8 rotate-6 items-center justify-center rounded-full border border-champan/70 bg-rojo-fiesta text-lino shadow-md">
                <HeartDoodle className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* Página derecha: papel lino rasgado con la dedicatoria manuscrita */}
          <div className="relative isolate z-10 flex flex-col bg-lino px-5 pt-12 pb-5 text-pino-profundo max-lg:-mt-3 max-lg:[clip-path:polygon(0%_1.6%,4%_0.4%,8%_1.8%,13%_0.3%,18%_1.5%,23%_0.5%,28%_1.9%,34%_0.3%,40%_1.6%,46%_0.4%,52%_1.7%,58%_0.5%,64%_2%,70%_0.4%,76%_1.6%,82%_0.4%,88%_1.8%,94%_0.4%,100%_1.4%,100%_100%,0%_100%)] sm:px-8 sm:pt-14 sm:pb-6 lg:min-h-[36rem] lg:-ml-3 lg:px-10 lg:pt-12 lg:pb-6 lg:pl-12 lg:[clip-path:polygon(0%_0%,100%_0%,100%_100%,0%_100%,1.2%_94%,0.4%_88%,1.7%_82%,0.5%_75%,1.9%_69%,0.4%_63%,1.6%_56%,0.6%_50%,2%_43%,0.4%_36%,1.7%_30%,0.5%_24%,1.9%_17%,0.4%_11%,1.5%_5%)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle,var(--color-oro-viejo)_0.8px,transparent_1px)] opacity-[0.18] [background-size:10px_10px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,var(--color-champan)_0%,transparent_55%)] opacity-60"
            />

            <WashiTape
              tone="night"
              className="top-4 left-5 h-6 w-20 -rotate-[6deg] sm:left-8 sm:h-7 sm:w-24 lg:left-10 lg:top-5"
            />
            <Sparkle className="absolute top-24 right-8 -z-10 h-4 w-4 text-oro-viejo lg:top-28 lg:right-12" />
            <Sparkle className="absolute right-6 bottom-28 -z-10 h-3 w-3 text-rojo-fiesta/45" />
            <SprigDoodle className="pointer-events-none absolute -right-3 -bottom-2 -z-10 h-32 w-24 text-oro-viejo opacity-75 lg:-right-2 lg:-bottom-1 lg:h-36 lg:w-28" />

            <header className="relative pr-8">
              <p className="font-note text-[10px] font-bold tracking-[0.24em] text-rojo-fiesta uppercase sm:text-[11px]">
                Un año para recordar
              </p>
              <div className="mt-1 flex items-center gap-2">
                <h2 className="font-hand text-[2rem] leading-none font-bold text-pino-profundo sm:text-[2.3rem]">
                  Nuestros recuerdos
                </h2>
                <HeartDoodle className="h-4 w-4 shrink-0 -rotate-12 text-rojo-fiesta" />
              </div>
              <p className="mt-1.5 font-note text-[11px] text-pino-profundo/65 sm:text-xs">
                Álbum de fotos · {GIFT_MESSAGE.year}
              </p>
            </header>

            <div key={photo.id} className="relative mt-5 flex flex-1 flex-col animate-[fade-in_0.4s_ease-out] sm:mt-6">
              <h3 className="relative isolate inline w-fit font-hand text-[2.15rem] leading-[1.04] font-bold text-pino-profundo sm:text-[2.5rem] lg:text-[2.85rem]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.12em] bottom-[0.17em] -z-10 h-[0.36em] -rotate-1 rounded-sm bg-rosa-ponche/60"
                />
                {photo.title}
                <HeartDoodle className="ml-1.5 inline-block h-[0.4em] w-[0.4em] align-[0.08em] text-rojo-fiesta" />
              </h3>
              <svg
                viewBox="0 0 180 12"
                aria-hidden="true"
                className="mt-1.5 h-3 w-40 text-oro-viejo sm:w-44"
              >
                <path
                  d="M2 7c11-8 19 5 30-1s20-6 31 1 20 6 31-1 20-6 31 1 20 6 31-1 17-5 22 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <p className="mt-3 max-w-[27rem] font-hand text-[1.5rem] leading-[1.25] font-semibold text-pino-profundo sm:mt-4 sm:text-[1.75rem] lg:text-[2.05rem]">
                {photo.dedication}
              </p>
            </div>

            <footer className="relative z-10 mt-5 flex items-end justify-between gap-3">
              <div className="relative">
                <p className="font-hand text-[1.5rem] leading-none font-bold text-pino-profundo sm:text-[1.7rem]">
                  Con cariño, para ti
                  <HeartDoodle className="ml-1 inline-block h-4 w-4 align-[-1px] text-rojo-fiesta" />
                </p>
                <svg viewBox="0 0 200 10" aria-hidden="true" className="mt-1 h-2 w-full text-pino-profundo/75">
                  <path
                    d="M2 4c24 7 45-5 70 1s48 5 72-1 42-4 54 2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex items-center" role="group" aria-label="Seleccionar foto">
                {ALBUM_PHOTOS.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    aria-label={`Ir a la foto ${dotIndex + 1}`}
                    aria-current={dotIndex === index}
                    className="group flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro-viejo"
                  >
                    <Sparkle
                      className={`h-3.5 w-3.5 transition-all ${
                        dotIndex === index
                          ? 'scale-125 text-oro-viejo'
                          : 'text-pino-profundo/25 group-hover:text-rojo-fiesta/60'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </footer>
          </div>
        </div>
      </section>
    </div>
  )
}
