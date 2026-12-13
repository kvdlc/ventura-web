import { PROYECTOS } from '~/config/proyectos'

const proyecto = PROYECTOS.ventura!

/** Assets de marca de Residencial Ventura. */
export const assets = {
  logos: {
    principal: proyecto.logo,
    blanco: proyecto.logoClaro,
    badge: proyecto.logoBadge,
    horizontal: '/img/ventura/logo-color.png',
    horizontalBlanco: '/img/ventura/logo-blanco.png',
    negro: '/img/ventura/logo-negro.png',
  },
  favicon: '/img/ventura/favicon.png',
  icon192: '/img/ventura/icon-192.png',
  icon512: '/img/ventura/icon-512.png',
  hero: proyecto.hero,
  og: proyecto.seo.imagen ?? proyecto.hero,
  mapa: '/img/ventura/mapa-predio.jpg',
  videoPoster: '/img/ventura/video-poster.jpg',
  plano: '/img/ventura/plano-lotes.jpg',
} as const
