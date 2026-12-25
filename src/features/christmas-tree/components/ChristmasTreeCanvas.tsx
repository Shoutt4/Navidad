import { type ReactNode, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ChristmasTreeScene } from './ChristmasTreeScene'

interface ChristmasTreeCanvasProps {
  readonly className?: string
  /** Contenido 3D adicional que se dibuja dentro de la misma escena. */
  readonly children?: ReactNode
}

/** Contenedor responsive del canvas 3D. El fondo lo pone el layout que lo contiene. */
export function ChristmasTreeCanvas({ className, children }: ChristmasTreeCanvasProps) {
  return (
    <div
      role="img"
      aria-label="Árbol de Navidad en 3D"
      className={`relative h-full w-full overflow-hidden ${className ?? ''}`}
    >
      <Canvas
        className="relative touch-none"
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.6, 10.4], fov: 36, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ChristmasTreeScene />
          {children}
        </Suspense>
      </Canvas>
    </div>
  )
}
