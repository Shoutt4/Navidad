import { useEffect, useState } from 'react'
import { ChristmasTreeCanvas } from './features/christmas-tree'
import { AlbumModal, Confetti, GiftBox, PasswordModal, useGiftBoxCode } from './features/gift-box'
import { MusicPlayer } from './features/music'

type ModalKind = 'none' | 'password' | 'album'

function App() {
  const gift = useGiftBoxCode()
  const [modal, setModal] = useState<ModalKind>('none')

  // Al abrirse la caja, deja ver la carta y el confeti a pantalla completa y luego muestra el álbum.
  useEffect(() => {
    if (!gift.isOpen) return
    const timer = window.setTimeout(() => setModal('album'), 2200)
    return () => window.clearTimeout(timer)
  }, [gift.isOpen])

  const handleBoxClick = (): void => {
    setModal(gift.isOpen ? 'album' : 'password')
  }

  const handleSubmit = (): void => {
    const unlocked = gift.submit()
    if (unlocked) setModal('none')
  }

  const closeModal = (): void => {
    setModal('none')
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,var(--color-champan)_0%,var(--color-lino)_46%,var(--color-rosa-ponche)_100%)]">
      <div className="absolute inset-0 pt-16 sm:pt-20 lg:pt-0">
        <ChristmasTreeCanvas className="h-full w-full">
          <GiftBox isOpen={gift.isOpen} onBoxClick={handleBoxClick} />
          <Confetti burst={gift.isOpen} />
        </ChristmasTreeCanvas>
      </div>

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-center gap-1 px-6 pt-6 text-center sm:pt-8">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-oro-viejo uppercase sm:text-xs">
          Navidad
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-pino-profundo sm:text-4xl">
          Feliz Navidad
        </h1>
      </header>

      <p className="pointer-events-none absolute inset-x-0 bottom-5 z-10 px-6 text-center text-[11px] font-medium tracking-wide text-pino-profundo/70 sm:text-xs">
        {gift.isOpen
          ? 'Toca la caja para volver a ver el álbum de fotos'
          : 'Toca la caja de regalo para abrirla'}
      </p>

      <MusicPlayer />

      {modal === 'password' ? (
        <PasswordModal
          enteredCode={gift.enteredCode}
          status={gift.status}
          errorNonce={gift.errorNonce}
          onDigit={gift.addDigit}
          onDelete={gift.removeDigit}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      ) : null}

      {modal === 'album' ? <AlbumModal onClose={closeModal} /> : null}
    </main>
  )
}

export default App
