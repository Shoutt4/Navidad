import { OrbitControls, Sparkles } from '@react-three/drei'
import { PALETTE } from '../../../theme/palette'
import { ChristmasTree } from './ChristmasTree'

/** Luces, cámara, partículas y árbol que componen la escena 3D. */
export function ChristmasTreeScene() {
  return (
    <>
      <ambientLight intensity={1.15} color={PALETTE.champan} />
      <hemisphereLight
        intensity={1.1}
        color={PALETTE.champan}
        groundColor={PALETTE.pinoProfundo}
      />
      <directionalLight
        position={[5, 8, 6]}
        intensity={3}
        color={PALETTE.champan}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={6}
        shadow-camera-bottom={-2}
      />
      <directionalLight position={[-5, 4, -4]} intensity={1.4} color={PALETTE.rosaPonche} />

      <ChristmasTree />

      <Sparkles
        count={55}
        scale={[7, 5, 7]}
        position={[0, 2.6, 0]}
        size={3.5}
        speed={0.25}
        opacity={0.75}
        color={PALETTE.champan}
      />

      <OrbitControls
        makeDefault
        target={[0, 2, 0]}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={6.2}
        maxDistance={13}
        minPolarAngle={Math.PI * 0.24}
        maxPolarAngle={Math.PI * 0.55}
      />
    </>
  )
}
