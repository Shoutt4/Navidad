import type { AlbumPhoto, Digit, GiftMessage } from '../types/gift-box'

/** Clave numérica que abre el regalo (un año muy importante). */
export const GIFT_BOX_CODE = '2023'
export const GIFT_CODE_LENGTH = 4

export const GIFT_MESSAGE: GiftMessage = {
  eyebrow: 'Para ti',
  title: '¡Feliz Navidad!',
  lines: [
    'Gracias por este 26 lleno de momentos',
    'que guardo siempre en el corazón.',
  ],
  signature: 'Con cariño y amar',
  year: '2026/12/24',
}

export const ALBUM_PHOTOS: readonly AlbumPhoto[] = [
  {
    id: 'foto-1',
    src: '/imagen1.jpeg',
    title: 'Compañere de richard jhon jaja',
    dedication:
      'Amar te amu bueno gracias por este 2026 emos echo muchas cosas y espero sigamos haciendolo  bueno gracias por estar aca conmigo  esta navidad y epero estes losque vienen , recuerdas esta imagen jaj es raro  pero paso hace mucho ya casi no vamos a ese lugar deberiamos regresar alla amor como en los viejos tiempos',
  },
  {
    id: 'foto-2',
    src: '/imagen2.jpeg',
    title: 'Entre colores y tradición',
    dedication:
      'ah y recuerdas esto : Esa noche quedó guardada entre mis favoritas: tu sonrisa brilló más que cualquier traje. ajja fue divertido bueno tienes la misma foto espero que aun la tengas yo la tengo guardada en mi ropero ajjaj no la perdera te dije que la tomomemos porque no se que pasara de aca en un futuro pero me quede con ese momento justo con ese momento para el recuerdo espero que tu tambien te amu y bueno que se repita jaaja gracias por incluirme en tu vida',
  },
  {
    id: 'foto-3',
    src: '/imagen3.jpeg',
    title: 'Sabores compartidos',
    dedication:
      'bueno tambien me gusta salir contigo y ps deseo que el año que viene hagamos mas actividades juntos quiza salir de paseo nose salir un peaton ir a comer ir ah hacer algo random etc y bueno siempre contigo y tambien volver a este lugar para ir a comer como antes ',
  },
  {
    id: 'foto-4',
    src: '/imagen4.jpeg',
    title: 'Un brindis por nosotros',
    dedication:
      'y bueno por ultimo gracias por todo amar este es el 3er año que estamos como amigos compañeros de vida y como mi novia lamento haberte echo talves lastimado en algun momento realmente te quiero , no no es cierto te amo espero que este en la otra navida conmigo y quiza bueno talvez las cosas sean diferentes desconozco el futuro pero espero que en ese futuro estes tu a mi lado como siempre animandome , siendo la luz de mi dia a dia , espero tambien ser yo esa persona para ti quiero ayudarte tanto como tu a mi gracias por todo y perdon por nada lo siento  deseo que seas feliz espero que ayas tenido un buen dia y una buena navidad y espero que tengas un futuro brillante y recuerda , vivamos una vida que podamos recordar tu conmigo y yo contigo te amu feliz navidad amor y espero que tengas un buen año nuevo cumple tus metas arriesgate y gana te amuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu',
  },
]

export const CONFETTI_CONFIG = {
  stripCount: 440,
  starCount: 120,
  gravity: 4.6,
  drag: 0.5,
  fadeOut: 0.9,
} as const

export const KEYPAD_DIGITS: readonly Digit[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
]

export const GIFT_BOX_LAYOUT = {
  width: 1.05,
  depth: 1.05,
  height: 0.68,
  wall: 0.07,
  lid: { width: 1.15, depth: 1.15, height: 0.16 },
  ribbon: { width: 0.16, thickness: 0.014 },
  letter: { width: 0.86, height: 0.6, thickness: 0.025 },
} as const

export const GIFT_BOX_ANIMATION = {
  lidRestY: 0.68,
  lidOpenX: 0.16,
  lidOpenY: 1.78,
  lidOpenZ: -0.08,
  lidOpenRotX: -0.15,
  lidOpenRotZ: -0.3,
  letterRestY: 0.16,
  letterOpenY: 1.0,
  letterOpenZ: 0.1,
  letterRestScale: 0.8,
  letterOpenRotX: -0.12,
  damping: 3.4,
} as const

export const GIFT_BOX_PLACEMENT = {
  x: 1.05,
  z: 2.1,
  groundY: -0.18,
  rotationY: -0.2,
  scaleFactor: 0.95,
  /** Debe coincidir con el encuadre del árbol para escalar ambos juntos. */
  sceneFrame: { width: 4.1, height: 5.2, fill: 0.9 },
} as const
