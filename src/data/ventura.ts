/**
 * Datos oficiales de Residencial Ventura.
 *
 * Fuente única de verdad: 30 lotes de 500,00 a 550,67 m², con una suma de
 * 15.190,69 m² sobre un predio de 31.134,43 m². El proyecto está vendido y
 * entregado; el precio de USD 85.000 es una referencia histórica de lista.
 *
 * Para sumar una foto a la galería, copia el archivo a `public/img/ventura/`
 * (máx. 2000 px de ancho y 500 KB), agrega una entrada a `GALERIA` y marca su
 * categoría. El visor y los textos alternativos se actualizan solos.
 */

export const TOTAL_LOTES = 30
export const LOTES_VENDIDOS = 30
export const AREA_MINIMA = 500.0
export const AREA_MAXIMA = 550.67
export const AREA_TOTAL = 15190.69
export const AREA_PROMEDIO = 506.36
export const AREA_PREDIO = 31134.43
export const AREA_VERDE = 5638.95
export const AREA_VIAS = 8063.64
export const PRECIO_HISTORICO = 85000
export const ESTADO_LOTE = 'Vendido' as const
export const ESTADO_PROYECTO = 'Vendido y entregado' as const
export const CLAVE_CATASTRAL = '080300102000'

export interface LoteVentura {
  numero: number
  /** Etiqueta de dos dígitos: 01 … 30. */
  codigo: string
  /** Superficie exacta del plano, en m². */
  area: number
  /** Precio histórico de lista, en USD. */
  precio: number
  estado: typeof ESTADO_LOTE
}

/** Superficies exactas del cuadro de áreas del plano técnico, lotes 1–30. */
const AREAS: number[] = [
  544.65, 544.41, 520.86, 500.09, 500.0, 500.0, 500.0, 500.02, 500.36, 516.26, 500.07, 500.07,
  500.0, 500.0, 500.07, 500.07, 500.0, 500.0, 500.07, 500.07, 512.68, 500.07, 500.0, 500.0, 500.0,
  550.67, 500.07, 500.13, 500.0, 500.0,
]

export const LOTES: LoteVentura[] = AREAS.map((area, indice) => ({
  numero: indice + 1,
  codigo: String(indice + 1).padStart(2, '0'),
  area,
  precio: PRECIO_HISTORICO,
  estado: ESTADO_LOTE,
}))

export const lotePorNumero = (numero: number): LoteVentura =>
  LOTES.find((lote) => lote.numero === numero) ?? LOTES[0]!

export type RangoId = 'todos' | 'exactos' | 'hasta-520' | '520-550' | 'mas-550'

export interface RangoSuperficie {
  id: RangoId
  nombre: string
  cantidad: number
  total: number
}

const DEFINICION_RANGOS: Array<{ id: RangoId; nombre: string }> = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'exactos', nombre: '500,00 m²' },
  { id: 'hasta-520', nombre: '500,01–520 m²' },
  { id: '520-550', nombre: '520,01–550 m²' },
  { id: 'mas-550', nombre: 'Más de 550 m²' },
]

export function enRango(area: number, rango: RangoId): boolean {
  switch (rango) {
    case 'exactos':
      return area === 500
    case 'hasta-520':
      return area > 500 && area <= 520
    case '520-550':
      return area > 520 && area <= 550
    case 'mas-550':
      return area > 550
    default:
      return true
  }
}

export const RANGOS: RangoSuperficie[] = DEFINICION_RANGOS.map((definicion) => {
  const lotes = LOTES.filter((lote) => enRango(lote.area, definicion.id))
  return {
    id: definicion.id,
    nombre: definicion.nombre,
    cantidad: lotes.length,
    total: Math.round(lotes.reduce((suma, lote) => suma + lote.area, 0) * 100) / 100,
  }
})

export interface PuntoPlano {
  x: number
  y: number
}

/**
 * Posición de cada hotspot, en porcentaje del ancho y alto del plano oficial.
 * Se ubicó a la izquierda del número impreso, dentro del lote, para no tapar
 * la lectura de la numeración ni de la superficie.
 */
export const PUNTOS_PLANO: Record<number, PuntoPlano> = {
  1: { x: 91.22, y: 35.28 },
  2: { x: 83.43, y: 34.76 },
  3: { x: 75.23, y: 27.78 },
  4: { x: 75.23, y: 38.4 },
  5: { x: 76.11, y: 51.41 },
  6: { x: 76.23, y: 67.53 },
  7: { x: 61.3, y: 83.98 },
  8: { x: 52.4, y: 84.08 },
  9: { x: 43.62, y: 83.87 },
  10: { x: 35.13, y: 84.08 },
  11: { x: 61.07, y: 55.25 },
  12: { x: 61.07, y: 67.12 },
  13: { x: 52.28, y: 67.12 },
  14: { x: 43.21, y: 67.12 },
  15: { x: 34.43, y: 67.12 },
  16: { x: 34.37, y: 55.05 },
  17: { x: 43.15, y: 55.25 },
  18: { x: 52.22, y: 55.25 },
  19: { x: 61.01, y: 37.88 },
  20: { x: 52.22, y: 37.98 },
  21: { x: 40.57, y: 23.83 },
  22: { x: 40.57, y: 38.19 },
  23: { x: 32.03, y: 38.19 },
  24: { x: 23.3, y: 38.19 },
  25: { x: 23.42, y: 24.14 },
  26: { x: 32.03, y: 24.35 },
  27: { x: 12.3, y: 23.93 },
  28: { x: 9.72, y: 5.1 },
  29: { x: 18.74, y: 5.1 },
  30: { x: 27.81, y: 5.1 },
}

export interface PlanoVentura {
  id: 'lotes'
  nombre: string
  descripcion: string
  src: string
  ancho: number
  alto: number
  alt: string
  puntos: Record<number, PuntoPlano>
}

export const PLANO: PlanoVentura = {
  id: 'lotes',
  nombre: 'Plano de lotes · diciembre 2023',
  descripcion:
    'Plano publicado en diciembre de 2023: los 30 lotes numerados, sus superficies redondeadas y las vías internas del residencial. El amarillo forma parte del marcado original del archivo.',
  src: '/img/ventura/plano-lotes.jpg',
  ancho: 1920,
  alto: 1080,
  alt: 'Plano de Residencial Ventura con los 30 lotes numerados, sus superficies y las vías internas',
  puntos: PUNTOS_PLANO,
}

export interface Amenidad {
  icono: 'eventos' | 'futbol' | 'tenis' | 'basquet' | 'juegos' | 'bbq' | 'porton'
  titulo: string
  texto: string
  imagen: string
  alt: string
  /** object-position para recortar la imagen dentro de la tarjeta. */
  posicion?: string
  /** Clases de la tarjeta dentro del bento. */
  clase?: string
}

export const AMENIDADES: Amenidad[] = [
  {
    icono: 'eventos',
    titulo: 'Salón de eventos',
    texto:
      'El espacio cubierto para reuniones y celebraciones de la comunidad, junto al área común del residencial.',
    imagen: '/img/ventura/amenidad-salon-eventos.jpg',
    alt: 'Render del salón de eventos de Residencial Ventura',
    clase: 'lg:col-span-2',
  },
  {
    icono: 'futbol',
    titulo: 'Cancha de fútbol',
    texto: 'Una cancha de fútbol dentro del área deportiva, rodeada de jardines.',
    imagen: '/img/ventura/amenidad-cancha-futbol.jpg',
    alt: 'Render de la cancha de fútbol de Residencial Ventura',
    clase: 'lg:col-span-2 lg:row-span-2',
  },
  {
    icono: 'tenis',
    titulo: 'Tenis y alameda',
    texto: 'Cancha de tenis junto a la alameda y el recorrido peatonal del proyecto.',
    imagen: '/img/ventura/amenidad-tenis.jpg',
    alt: 'Render de la cancha de tenis y la alameda de Residencial Ventura',
  },
  {
    icono: 'basquet',
    titulo: 'Cancha de básquet',
    texto: 'Una cancha de básquet al aire libre, integrada al espacio deportivo.',
    imagen: '/img/ventura/amenidad-basquet.jpg',
    alt: 'Render de la cancha de básquet de Residencial Ventura',
  },
  {
    icono: 'juegos',
    titulo: 'Juegos infantiles',
    texto: 'El área de juegos para niños, dentro del espacio común y cerca de las canchas.',
    imagen: '/img/ventura/amenidad-juegos.jpg',
    alt: 'Render de los juegos infantiles de Residencial Ventura',
  },
  {
    icono: 'bbq',
    titulo: 'Área BBQ',
    texto: 'Pérgola y parrilla para las reuniones al aire libre de la comunidad.',
    imagen: '/img/ventura/amenidad-bbq.jpg',
    alt: 'Render del área BBQ y la pérgola de Residencial Ventura',
  },
  {
    icono: 'porton',
    titulo: 'Ingreso y oficina',
    texto: 'El portón principal y la oficina de ventas, con el sello de la marca en el acceso.',
    imagen: '/img/ventura/amenidad-oficina.jpg',
    alt: 'Render del ingreso y la oficina de ventas de Residencial Ventura',
    clase: 'lg:col-span-2',
  },
]

export interface ServicioVentura {
  icono: 'agua' | 'energia' | 'telecom'
  entidad: string
  titulo: string
  texto: string
}

export const SERVICIOS: ServicioVentura[] = [
  {
    icono: 'agua',
    entidad: 'GADMUR',
    titulo: 'Agua potable y alcantarillado',
    texto:
      'Factibilidad municipal GADMUR-DAPA-2023-1838-O, del 6 de noviembre de 2023, para la urbanización de 30 lotes.',
  },
  {
    icono: 'energia',
    entidad: 'Red eléctrica',
    titulo: 'Energía y alumbrado',
    texto:
      'Factibilidad eléctrica presentada el 6 de octubre de 2023; red eléctrica y alumbrado de las vías internas.',
  },
  {
    icono: 'telecom',
    entidad: 'Red telefónica',
    titulo: 'Telecomunicaciones',
    texto:
      'Red telefónica y cableado subterráneo previstos en el proyecto, junto con las obras de urbanización.',
  },
]

export interface DatoLanzamiento {
  etiqueta: string
  valor: string
}

/** Ficha histórica de lanzamiento (archivo del proyecto, no oferta vigente). */
export const LANZAMIENTO: DatoLanzamiento[] = [
  { etiqueta: 'Precio histórico', valor: '$85.000' },
  { etiqueta: 'Superficie de referencia', valor: '500 m²' },
  { etiqueta: 'Lotes', valor: '30 de 30' },
  { etiqueta: 'Estado final', valor: 'Vendido y entregado' },
  { etiqueta: 'Comercialización', valor: 'Cerrada' },
  { etiqueta: 'Archivo', valor: '2023 – 2026' },
]

export interface AreaPredio {
  nombre: string
  area: number
  porcentaje: string
  destacada?: boolean
}

/** Cuadro general de áreas del plano técnico (junio 2023). */
export const AREAS_PREDIO: AreaPredio[] = [
  { nombre: 'Área útil de lotes', area: 15190.69, porcentaje: '48,79 %' },
  { nombre: 'Áreas verdes y comunales', area: 5638.95, porcentaje: '18,11 %' },
  { nombre: 'Vías proyectadas', area: 8063.64, porcentaje: '25,71 %' },
  { nombre: 'Afectación vial', area: 185.38, porcentaje: '0,60 %' },
  { nombre: 'Faja de protección de quebrada', area: 2114.21, porcentaje: '6,79 %' },
  { nombre: 'Total del predio', area: 31134.43, porcentaje: '100 %', destacada: true },
]

export interface Hito {
  fecha: string
  titulo: string
}

/** Cronología documentada en la web original del proyecto. */
export const CRONOLOGIA: Hito[] = [
  { fecha: '13 ABR 2023', titulo: 'Negociación de la propiedad' },
  { fecha: '24 MAY 2023', titulo: 'Firma de la escritura de compra' },
  { fecha: '30 MAY 2023', titulo: 'Levantamiento topográfico' },
  { fecha: '20 JUN 2023', titulo: 'Apertura de vías con maquinaria' },
  { fecha: '06 OCT 2023', titulo: 'Factibilidad eléctrica' },
  { fecha: '06 NOV 2023', titulo: 'Factibilidad de agua y alcantarillado' },
]

export type CategoriaGaleria = 'aereos' | 'obra' | 'renders' | 'amenidades' | 'planos'

export interface FotoVentura {
  src: string
  categoria: CategoriaGaleria
  titulo: string
  descripcion: string
  alt: string
  /** object-position para recortar la imagen dentro de la tarjeta. */
  posicion?: string
  /** Clases de la tarjeta en la grilla (para las piezas destacadas). */
  clase?: string
}

/**
 * Galería del archivo: los aéreos y registros de obra de 2023, los renders del
 * proyecto, las amenidades y los dos planos. No hay fotos de la entrega.
 */
export const GALERIA: FotoVentura[] = [
  {
    src: '/img/ventura/masterplan.jpg',
    categoria: 'aereos',
    titulo: 'Vista aérea maestra',
    descripcion:
      'La implantación del residencial sobre el valle: lotes, vías internas y áreas verdes.',
    alt: 'Vista aérea maestra del conjunto Residencial Ventura en Sangolquí',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/ventura/obra-06.jpg',
    categoria: 'aereos',
    titulo: 'Vista aérea general · 2023',
    descripcion: 'El predio y las vías abiertas, registrados desde el dron en octubre de 2023.',
    alt: 'Vista aérea general del predio de Residencial Ventura en octubre de 2023',
  },
  {
    src: '/img/ventura/obra-04.jpg',
    categoria: 'aereos',
    titulo: 'Vías y lotes desde el aire',
    descripcion: 'La traza de las calles y la delimitación de los lotes durante la obra.',
    alt: 'Aéreo de las vías y los lotes de Residencial Ventura durante la obra',
  },
  {
    src: '/img/ventura/obra-05.jpg',
    categoria: 'aereos',
    titulo: 'Lotes delimitados',
    descripcion: 'Los lotes marcados sobre el terreno, vistos desde el dron.',
    alt: 'Aéreo de los lotes delimitados de Residencial Ventura',
  },
  {
    src: '/img/ventura/obra-01.jpg',
    categoria: 'obra',
    titulo: 'Inicio de obra',
    descripcion: 'Los trabajos de excavación y preparación del terreno al inicio del proyecto.',
    alt: 'Excavación al inicio de la obra de Residencial Ventura',
  },
  {
    src: '/img/ventura/obra-02.jpg',
    categoria: 'obra',
    titulo: 'Apertura de vías',
    descripcion: 'La maquinaria abriendo las calles internas del residencial.',
    alt: 'Maquinaria abriendo las vías internas de Residencial Ventura',
  },
  {
    src: '/img/ventura/obra-03.jpg',
    categoria: 'obra',
    titulo: 'Delimitación de lotes',
    descripcion: 'El trabajo de campo para marcar los 30 lotes sobre el predio.',
    alt: 'Delimitación de los lotes de Residencial Ventura sobre el terreno',
  },
  {
    src: '/img/ventura/obra-07.jpg',
    categoria: 'obra',
    titulo: 'Levantamiento topográfico',
    descripcion: 'El equipo de topografía durante el levantamiento del predio.',
    alt: 'Levantamiento topográfico del predio de Residencial Ventura',
  },
  {
    src: '/img/ventura/obra-08.jpg',
    categoria: 'obra',
    titulo: 'Equipo de obra',
    descripcion: 'El equipo técnico y de topografía que acompañó la habilitación del terreno.',
    alt: 'Equipo de obra y topografía de Residencial Ventura',
  },
  {
    src: '/img/ventura/hero.jpg',
    categoria: 'renders',
    titulo: 'Ingreso al residencial',
    descripcion: 'El portón principal con el sello de Ventura y la oficina de acceso.',
    alt: 'Render del portón de ingreso de Residencial Ventura',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/ventura/hero-2.jpg',
    categoria: 'renders',
    titulo: 'Calle interior',
    descripcion: 'Una de las calles del residencial, con viviendas, aceras y áreas verdes.',
    alt: 'Render de una calle interior con viviendas de Residencial Ventura',
  },
  {
    src: '/img/ventura/render-1.jpg',
    categoria: 'renders',
    titulo: 'Viviendas y jardines',
    descripcion: 'La perspectiva de las viviendas y el paisajismo del render oficial.',
    alt: 'Render de las viviendas y jardines de Residencial Ventura',
  },
  {
    src: '/img/ventura/render-2.jpg',
    categoria: 'renders',
    titulo: 'Perspectiva de calle',
    descripcion: 'El perfil de una calle arbolada, con alumbrado y aceras.',
    alt: 'Render de una calle arbolada de Residencial Ventura',
  },
  {
    src: '/img/ventura/render-3.jpg',
    categoria: 'renders',
    titulo: 'Esquina y áreas verdes',
    descripcion: 'Una esquina del residencial con jardines y viviendas.',
    alt: 'Render de una esquina con áreas verdes de Residencial Ventura',
  },
  {
    src: '/img/ventura/render-4.jpg',
    categoria: 'renders',
    titulo: 'Vías internas',
    descripcion: 'El trazado de las calles y la relación de las casas con el espacio público.',
    alt: 'Render de las vías internas de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-salon-eventos.jpg',
    categoria: 'amenidades',
    titulo: 'Salón de eventos',
    descripcion: 'El espacio cubierto para las reuniones de la comunidad.',
    alt: 'Render del salón de eventos de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-cancha-futbol.jpg',
    categoria: 'amenidades',
    titulo: 'Cancha de fútbol',
    descripcion: 'La cancha de fútbol dentro del área deportiva del residencial.',
    alt: 'Render de la cancha de fútbol de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-oficina.jpg',
    categoria: 'amenidades',
    titulo: 'Ingreso y oficina',
    descripcion: 'El acceso principal y la oficina de ventas del proyecto.',
    alt: 'Render del ingreso y la oficina de ventas de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-tenis.jpg',
    categoria: 'amenidades',
    titulo: 'Cancha de tenis y alameda',
    descripcion: 'La cancha de tenis junto a la alameda y el recorrido peatonal.',
    alt: 'Render de la cancha de tenis y la alameda de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-basquet.jpg',
    categoria: 'amenidades',
    titulo: 'Cancha de básquet',
    descripcion: 'La cancha de básquet al aire libre, integrada al espacio deportivo.',
    alt: 'Render de la cancha de básquet de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-bbq.jpg',
    categoria: 'amenidades',
    titulo: 'Área BBQ',
    descripcion: 'La pérgola y la parrilla para las reuniones al aire libre.',
    alt: 'Render del área BBQ y la pérgola de Residencial Ventura',
  },
  {
    src: '/img/ventura/amenidad-juegos.jpg',
    categoria: 'amenidades',
    titulo: 'Juegos infantiles',
    descripcion: 'El área de juegos para niños dentro del espacio común.',
    alt: 'Render de los juegos infantiles de Residencial Ventura',
  },
  {
    src: '/img/ventura/plano-lotes.jpg',
    categoria: 'planos',
    titulo: 'Plano de lotes · 30 lotes',
    descripcion: 'El plano numerado de diciembre de 2023, con las superficies de cada lote.',
    alt: 'Plano de los 30 lotes de Residencial Ventura con sus superficies',
    clase: 'sm:col-span-2',
  },
  {
    src: '/img/ventura/plano-tecnico.jpg',
    categoria: 'planos',
    titulo: 'Plano técnico de lotización',
    descripcion: 'El plano A1 de junio de 2023: implantación, cuadro de áreas y ubicación.',
    alt: 'Plano técnico de lotización de Residencial Ventura, junio de 2023',
  },
]

export const CATEGORIAS: Array<{ id: CategoriaGaleria | 'todas'; nombre: string }> = [
  { id: 'todas', nombre: 'Todo el archivo' },
  { id: 'aereos', nombre: 'Aéreos' },
  { id: 'obra', nombre: 'Obra' },
  { id: 'renders', nombre: 'Renders' },
  { id: 'amenidades', nombre: 'Amenidades' },
  { id: 'planos', nombre: 'Planos' },
]

export interface Documento {
  titulo: string
  descripcion: string
  archivo: string
  meta: string
}

export const DOCUMENTOS: Documento[] = [
  {
    titulo: 'Plano técnico de lotización',
    descripcion:
      'Plano A1 de junio de 2023: implantación, cuadro de áreas, ubicación y cronograma.',
    archivo: '/documentos/plano-tecnico-lotizacion.pdf',
    meta: 'PDF · 1 página · 792 KB',
  },
  {
    titulo: 'Factibilidad de agua y alcantarillado',
    descripcion: 'Oficio GADMUR-DAPA-2023-1838-O, del 6 de noviembre de 2023.',
    archivo: '/documentos/certificado-factibilidad-agua.pdf',
    meta: 'PDF · 4 páginas · 315 KB',
  },
  {
    titulo: 'Solicitud de factibilidad eléctrica',
    descripcion: 'Solicitud de certificación eléctrica presentada el 6 de octubre de 2023.',
    archivo: '/documentos/solicitud-factibilidad-luz.pdf',
    meta: 'PDF · 1 página · 203 KB',
  },
  {
    titulo: 'Solicitud de línea de fábrica',
    descripcion: 'Documento de octubre de 2023 para las factibilidades del proyecto.',
    archivo: '/documentos/solicitud-linea-fabrica.pdf',
    meta: 'PDF · 1 página · 302 KB',
  },
]

export interface Desarrollador {
  rol: string
  nombre: string
  texto: string
  firma?: string
  logo?: string
  monograma: string
}

export const DESARROLLADORES: Desarrollador[] = [
  {
    rol: 'Desarrollador',
    nombre: 'Blis Corp SAC',
    texto:
      'Desarrolladora del proyecto y responsable de su comercialización. Empresa peruana con enfoque en innovación digital y construcción de alta calidad.',
    firma: 'Kevin Valdez · CEO',
    logo: '/img/ventura/logo-blis-corp.png',
    monograma: 'BC',
  },
  {
    rol: 'Constructora',
    nombre: 'Ibadango & Naranjo Constructores Cía. Ltda.',
    texto:
      'Diseño, planificación, construcción y topografía digital. Constructora del proyecto según el plano técnico de junio de 2023.',
    monograma: 'IN',
  },
  {
    rol: 'Proyectista',
    nombre: 'Arq. Sandro Paul Tipan C.',
    texto:
      'Proyectista de la lotización. Registros profesionales LP-5944 y AM-7023, consignados en el plano técnico.',
    monograma: 'ST',
  },
]
