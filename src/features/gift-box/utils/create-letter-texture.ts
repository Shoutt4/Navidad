import * as THREE from 'three'
import { PALETTE } from '../../../theme/palette'
import { GIFT_MESSAGE } from '../constants/gift-box-config'

const WIDTH = 1024
const HEIGHT = 720

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  color: string,
): void {
  ctx.beginPath()
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (i / 10) * Math.PI * 2 - Math.PI / 2
    const x = cx + Math.cos(angle) * radius
    const y = cy + Math.sin(angle) * radius
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

function setFittedFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  family: string,
  weight: string,
  startSize: number,
  maxWidth: number,
): void {
  let size = startSize
  ctx.font = `${weight} ${size}px ${family}`
  while (ctx.measureText(text).width > maxWidth && size > 20) {
    size -= 2
    ctx.font = `${weight} ${size}px ${family}`
  }
}

/** Textura de la carta que sale de la caja: "¡Feliz Navidad!" y un mensaje. */
export function createLetterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No se pudo crear el contexto 2D de la carta.')

  // Fondo de papel con degradado cálido
  const background = ctx.createRadialGradient(
    WIDTH / 2,
    HEIGHT * 0.3,
    60,
    WIDTH / 2,
    HEIGHT / 2,
    WIDTH * 0.72,
  )
  background.addColorStop(0, PALETTE.champan)
  background.addColorStop(0.55, PALETTE.lino)
  background.addColorStop(1, PALETTE.lino)
  ctx.fillStyle = background
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  // Doble marco
  ctx.strokeStyle = PALETTE.oroViejo
  ctx.lineWidth = 10
  ctx.strokeRect(32, 32, WIDTH - 64, HEIGHT - 64)
  ctx.strokeStyle = PALETTE.rojoFiesta
  ctx.lineWidth = 3
  ctx.strokeRect(54, 54, WIDTH - 108, HEIGHT - 108)

  // Estrellas en las esquinas y puntos decorativos
  drawStar(ctx, 118, 118, 24, 10, PALETTE.oroViejo)
  drawStar(ctx, WIDTH - 118, 118, 24, 10, PALETTE.oroViejo)
  drawStar(ctx, 118, HEIGHT - 118, 24, 10, PALETTE.oroViejo)
  drawStar(ctx, WIDTH - 118, HEIGHT - 118, 24, 10, PALETTE.oroViejo)
  drawStar(ctx, 200, 108, 10, 4, PALETTE.rojoFiesta)
  drawStar(ctx, WIDTH - 200, 108, 10, 4, PALETTE.rojoFiesta)
  drawStar(ctx, 200, HEIGHT - 108, 10, 4, PALETTE.rojoFiesta)
  drawStar(ctx, WIDTH - 200, HEIGHT - 108, 10, 4, PALETTE.rojoFiesta)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // Antetítulo
  ctx.fillStyle = PALETTE.oroViejo
  ctx.font = '700 30px system-ui, "Segoe UI", sans-serif'
  ctx.fillText(GIFT_MESSAGE.eyebrow.toUpperCase().split('').join(' '), WIDTH / 2, 156)
  ctx.strokeStyle = PALETTE.oroViejo
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(310, 156)
  ctx.lineTo(382, 156)
  ctx.moveTo(WIDTH - 382, 156)
  ctx.lineTo(WIDTH - 310, 156)
  ctx.stroke()

  // Título principal
  const serif = 'Georgia, "Times New Roman", serif'
  setFittedFont(ctx, GIFT_MESSAGE.title, serif, '700', 104, 780)
  ctx.fillStyle = PALETTE.rojoFiesta
  ctx.fillText(GIFT_MESSAGE.title, WIDTH / 2, 306)

  // Separador con estrella central
  ctx.strokeStyle = PALETTE.oroViejo
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(330, 392)
  ctx.lineTo(482, 392)
  ctx.moveTo(542, 392)
  ctx.lineTo(694, 392)
  ctx.stroke()
  drawStar(ctx, WIDTH / 2, 392, 16, 7, PALETTE.oroViejo)

  // Mensaje
  ctx.fillStyle = PALETTE.pinoProfundo
  ctx.font = '500 42px system-ui, "Segoe UI", sans-serif'
  const startY = 474
  GIFT_MESSAGE.lines.forEach((line, index) => {
    ctx.fillText(line, WIDTH / 2, startY + index * 58)
  })

  // Firma
  ctx.fillStyle = PALETTE.oroViejo
  ctx.font = `italic 600 34px ${serif}`
  ctx.fillText(`${GIFT_MESSAGE.signature} · ${GIFT_MESSAGE.year}`, WIDTH / 2, 626)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
