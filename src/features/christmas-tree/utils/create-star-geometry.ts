import * as THREE from 'three'

/** Geometría de estrella de 5 puntas extruida, creada una sola vez. */
export function createStarGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  const spikes = 5
  const outerRadius = 0.46
  const innerRadius = 0.2
  const totalPoints = spikes * 2

  for (let i = 0; i < totalPoints; i += 1) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius
    const angle = (i / totalPoints) * Math.PI * 2 - Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }

  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 2,
    curveSegments: 1,
  })
  geometry.center()
  return geometry
}

export const STAR_GEOMETRY = createStarGeometry()
