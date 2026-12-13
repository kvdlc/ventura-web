/**
 * Configuración de la instancia Residencial Ventura.
 *
 * La web es una pieza de archivo y memoria: el proyecto está 100 % vendido y
 * entregado. No hay disponibilidad, precios vigentes ni reservas; el contacto
 * existe para el próximo proyecto de la marca.
 */

export interface ColoresProyecto {
  /** Dorado principal de marca. Hex #rrggbb. */
  primario: string
  /** Carbón de texto y fondos. */
  secundario: string
  /** Carbón suave de apoyo. */
  acento: string
  /** Noche profunda de fondos editoriales. */
  nocturno: string
}

export interface SeoProyecto {
  titulo: string
  descripcion: string
  keywords: string
  /** Imagen absoluta o ruta pública para Open Graph. */
  imagen?: string
}

export interface Telefono {
  /** Número para `tel:`, con código de país y sin espacios. */
  llamada: string
  /** Número tal como se muestra. */
  mostrar: string
  etiqueta: string
}

export interface RedesProyecto {
  instagram: string
  tiktok: string
  facebook: string
}

export interface Proyecto {
  slug: string
  nombre: string
  eslogan: string
  /** Dominio sin protocolo, por ejemplo "ventura.blis-corp.com". */
  dominio: string
  titulo: string
  descripcion: string
  /** Línea de ubicación pública. */
  ubicacion: string
  /** Ubicación corta para el hero. */
  ubicacionCorta: string
  /** Sector y parroquia del predio. */
  barrio: string
  /** Vía publicada de acceso. */
  entrada: string
  /** Clave catastral del predio. */
  claveCatastral: string
  /** WhatsApp en formato internacional sin "+" ni espacios. */
  whatsapp: string
  whatsappMostrar: string
  telefonos: Telefono[]
  web: string
  estatus: string
  colores: ColoresProyecto
  logo: string
  logoClaro: string
  logoBadge: string
  hero: string
  redes: RedesProyecto
  seo: SeoProyecto
  geo: { lat: number; lng: number }
  /** Coordenadas decimales tal como se publican. */
  coordenadas: string
  mapaQuery: string
  /** Precio histórico de lista, en USD. */
  precioHistorico: number
}

const IMG = '/img/ventura'

export const PROYECTOS: Record<string, Proyecto> = {
  ventura: {
    slug: 'ventura',
    nombre: 'Residencial Ventura',
    eslogan: 'El lugar donde la vida perdura',
    dominio: 'ventura.blis-corp.com',
    titulo: 'Residencial Ventura · Proyecto vendido y entregado en Sangolquí',
    descripcion:
      'Residencial Ventura: 30 lotes de 500 a 550,67 m² en el Sector San Fernando, Sangolquí, Pichincha. 15.190,69 m² vendibles sobre un predio de 31.134,43 m². Proyecto 100 % vendido y entregado. Plano de lotes, ficha histórica, amenidades, recorrido 360 y contacto para el próximo proyecto.',
    ubicacion: 'Sector San Fernando · Sangolquí · Pichincha · Ecuador',
    ubicacionCorta: 'Sangolquí, Pichincha',
    barrio: 'Sector San Fernando · Selva Alegre',
    entrada: 'Calle Pedro Moncayo Gavilanes',
    claveCatastral: '080300102000',
    whatsapp: '593939011068',
    whatsappMostrar: '093 9011 068',
    telefonos: [
      { llamada: '593939011068', mostrar: '093 9011 068', etiqueta: 'Contacto principal' },
      { llamada: '593979129707', mostrar: '097 912 9707', etiqueta: 'Contacto alterno' },
    ],
    web: 'https://ventura.blis-corp.com',
    estatus: 'Proyecto vendido y entregado · 100 %',
    colores: {
      primario: '#FAB71B',
      secundario: '#212934',
      acento: '#363636',
      nocturno: '#171D25',
    },
    logo: `${IMG}/logo-badge.png`,
    logoClaro: `${IMG}/logo-blanco.png`,
    logoBadge: `${IMG}/logo-badge.png`,
    hero: `${IMG}/hero.jpg`,
    redes: {
      instagram: 'https://www.instagram.com/residventura/',
      tiktok: 'https://www.tiktok.com/@residventura',
      facebook: 'https://www.facebook.com/Residencial-Ventura-110849922017987',
    },
    seo: {
      titulo: 'Residencial Ventura · Proyecto vendido y entregado en Sangolquí',
      descripcion:
        '30 lotes de 500 a 550,67 m² en el Sector San Fernando, Sangolquí, Pichincha. 15.190,69 m² vendibles y un predio de 31.134,43 m². Proyecto 100 % vendido y entregado. Plano de lotes, ficha histórica, amenidades y contacto para el próximo proyecto.',
      keywords:
        'residencial ventura, sangolquí, san fernando, selva alegre, rumiñahui, pichincha, lotes sangolquí, lotes pichincha, urbanización sangolquí, ventura blis corp, proyecto vendido, bienes raíces ecuador',
      imagen: `${IMG}/og.jpg`,
    },
    geo: { lat: -0.3628335527697898, lng: -78.42507237813554 },
    coordenadas: '-0,362834, -78,425072',
    mapaQuery: '-0.3628335527697898,-78.42507237813554',
    precioHistorico: 85000,
  },
}

export const SLUG_POR_DEFECTO = 'ventura'

/** Normaliza un hostname o URL: minúsculas, sin protocolo, ruta, "www." ni puerto. */
export function normalizarHost(host: string | undefined | null): string {
  return (host ?? '')
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/:\d+$/, '')
    .replace(/^www\./, '')
}

/**
 * Devuelve el slug del proyecto para un hostname.
 * Cualquier host desconocido (incluido localhost) cae al proyecto por defecto.
 */
export function resolverSlug(hostname?: string | null): string {
  const host = normalizarHost(hostname)
  if (!host) return SLUG_POR_DEFECTO
  const proyecto = Object.values(PROYECTOS).find(
    (p) => normalizarHost(p.dominio) === host || normalizarHost(p.web) === host,
  )
  return proyecto?.slug ?? SLUG_POR_DEFECTO
}

export function obtenerProyecto(slug?: string | null): Proyecto {
  if (slug && PROYECTOS[slug]) return PROYECTOS[slug]
  return PROYECTOS[SLUG_POR_DEFECTO]!
}

/**
 * Slug activo al iniciar la app. Prioriza `VITE_PROYECTO` (fijado en el build)
 * y, si no existe, resuelve por hostname.
 */
export function resolverSlugActivo(): string {
  const desdeEnv = import.meta.env.VITE_PROYECTO as string | undefined
  if (desdeEnv && PROYECTOS[desdeEnv]) return desdeEnv
  if (typeof window !== 'undefined' && window.location?.hostname) {
    return resolverSlug(window.location.hostname)
  }
  return SLUG_POR_DEFECTO
}
