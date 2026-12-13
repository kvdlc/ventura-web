import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { PROYECTOS, resolverSlug } from '../config/proyectos'
import { sitio } from './site'
import {
  AMENIDADES,
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PREDIO,
  AREA_PROMEDIO,
  AREA_TOTAL,
  CATEGORIAS,
  DESARROLLADORES,
  DOCUMENTOS,
  ESTADO_PROYECTO,
  GALERIA,
  LANZAMIENTO,
  LOTES,
  LOTES_VENDIDOS,
  PLANO,
  PRECIO_HISTORICO,
  RANGOS,
  SERVICIOS,
  TOTAL_LOTES,
} from './ventura'

const ARCHIVO_MAX = 500 * 1024

const SUPERFICIES = [
  544.65, 544.41, 520.86, 500.09, 500.0, 500.0, 500.0, 500.02, 500.36, 516.26, 500.07, 500.07,
  500.0, 500.0, 500.07, 500.07, 500.0, 500.0, 500.07, 500.07, 512.68, 500.07, 500.0, 500.0, 500.0,
  550.67, 500.07, 500.13, 500.0, 500.0,
]

function existe(ruta: string) {
  return existsSync(join(process.cwd(), 'public', ruta.replace(/^\//, '')))
}

function peso(ruta: string) {
  return statSync(join(process.cwd(), 'public', ruta.replace(/^\//, ''))).size
}

describe('lotes de Residencial Ventura', () => {
  it('tiene 30 lotes 01 a 30, todos vendidos', () => {
    expect(TOTAL_LOTES).toBe(30)
    expect(LOTES).toHaveLength(30)
    expect(LOTES.map((lote) => lote.codigo)).toEqual(
      Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(2, '0')),
    )
    expect(LOTES_VENDIDOS).toBe(30)
    for (const lote of LOTES) expect(lote.estado).toBe('Vendido')
  })

  it('reproduce las superficies exactas del cuadro de áreas', () => {
    expect(LOTES.map((lote) => lote.area)).toEqual(SUPERFICIES)
    expect(AREA_MINIMA).toBe(500)
    expect(AREA_MAXIMA).toBe(550.67)
    expect(LOTES.find((lote) => lote.codigo === '05')!.area).toBe(500)
    expect(LOTES.find((lote) => lote.codigo === '26')!.area).toBe(550.67)
    expect(LOTES.find((lote) => lote.codigo === '01')!.area).toBe(544.65)
  })

  it('suma 15.190,69 m² y promedia 506,36 m²', () => {
    const suma = Math.round(LOTES.reduce((total, lote) => total + lote.area, 0) * 100) / 100
    expect(suma).toBe(15190.69)
    expect(AREA_TOTAL).toBe(15190.69)
    expect(AREA_PROMEDIO).toBe(506.36)
    expect(Math.round((AREA_TOTAL / TOTAL_LOTES) * 100) / 100).toBe(506.36)
    expect(AREA_PREDIO).toBe(31134.43)
  })

  it('usa el precio histórico de lista y el estado de archivo', () => {
    expect(PRECIO_HISTORICO).toBe(85000)
    for (const lote of LOTES) expect(lote.precio).toBe(85000)
    expect(ESTADO_PROYECTO).toBe('Vendido y entregado')
    expect(sitio.precioHistorico).toBe(85000)
  })

  it('agrupa los 30 lotes por rango de superficie sin perder ninguno', () => {
    expect(RANGOS.map((rango) => [rango.id, rango.cantidad])).toEqual([
      ['todos', 30],
      ['exactos', 12],
      ['hasta-520', 14],
      ['520-550', 3],
      ['mas-550', 1],
    ])
    const sumaRangos = RANGOS.filter((rango) => rango.id !== 'todos').reduce(
      (total, rango) => total + rango.total,
      0,
    )
    expect(Math.round(sumaRangos * 100) / 100).toBe(15190.69)
    expect(RANGOS.find((rango) => rango.id === 'exactos')!.total).toBe(6000)
    expect(RANGOS.find((rango) => rango.id === 'hasta-520')!.total).toBe(7030.1)
    expect(RANGOS.find((rango) => rango.id === '520-550')!.total).toBe(1609.92)
    expect(RANGOS.find((rango) => rango.id === 'mas-550')!.total).toBe(550.67)
  })
})

describe('plano interactivo de 30 lotes', () => {
  it('marca los 30 lotes con coordenadas dentro del plano', () => {
    const numeros = Object.keys(PLANO.puntos).map(Number)
    expect(numeros).toHaveLength(30)
    expect(new Set(numeros).size).toBe(30)
    for (const numero of numeros) {
      expect(LOTES.some((lote) => lote.numero === numero)).toBe(true)
      const punto = PLANO.puntos[numero]!
      expect(punto.x).toBeGreaterThan(0)
      expect(punto.x).toBeLessThan(100)
      expect(punto.y).toBeGreaterThan(0)
      expect(punto.y).toBeLessThan(100)
    }
  })

  it('publica el plano de diciembre de 2023 por debajo de 500 KB', () => {
    expect(PLANO.ancho).toBe(1920)
    expect(PLANO.alto).toBe(1080)
    expect(PLANO.src).toBe('/img/ventura/plano-lotes.jpg')
    expect(existe(PLANO.src), `falta ${PLANO.src}`).toBe(true)
    expect(peso(PLANO.src), `${PLANO.src} pesa más de 500 KB`).toBeLessThan(ARCHIVO_MAX)
  })
})

describe('galería, amenidades, servicios y documentos', () => {
  it('publica 24 piezas con categorías válidas', () => {
    expect(GALERIA).toHaveLength(24)
    const categorias = new Set(['aereos', 'obra', 'renders', 'amenidades', 'planos'])
    for (const foto of GALERIA) {
      expect(categorias.has(foto.categoria)).toBe(true)
      expect(foto.alt.trim().length).toBeGreaterThan(5)
      expect(foto.titulo.trim().length).toBeGreaterThan(3)
      expect(foto.descripcion.trim().length).toBeGreaterThan(10)
    }
    for (const categoria of categorias) {
      expect(GALERIA.some((foto) => foto.categoria === categoria)).toBe(true)
    }
    expect(CATEGORIAS.map((categoria) => categoria.id)).toEqual([
      'todas',
      'aereos',
      'obra',
      'renders',
      'amenidades',
      'planos',
    ])
  })

  it('todas las fotos de la galería existen y pesan menos de 500 KB', () => {
    for (const foto of GALERIA) {
      expect(existe(foto.src), `falta ${foto.src}`).toBe(true)
      expect(peso(foto.src), `${foto.src} pesa más de 500 KB`).toBeLessThan(ARCHIVO_MAX)
    }
  })

  it('las 7 amenidades existen con sus textos alternativos', () => {
    expect(AMENIDADES).toHaveLength(7)
    expect(AMENIDADES.map((amenidad) => amenidad.icono)).toEqual([
      'eventos',
      'futbol',
      'tenis',
      'basquet',
      'juegos',
      'bbq',
      'porton',
    ])
    for (const amenidad of AMENIDADES) {
      expect(existe(amenidad.imagen), `falta ${amenidad.imagen}`).toBe(true)
      expect(amenidad.alt.trim().length).toBeGreaterThan(5)
      expect(peso(amenidad.imagen)).toBeLessThan(ARCHIVO_MAX)
    }
  })

  it('documenta los servicios y la ficha de lanzamiento', () => {
    expect(SERVICIOS.map((servicio) => servicio.entidad)).toEqual([
      'GADMUR',
      'Red eléctrica',
      'Red telefónica',
    ])
    expect(LANZAMIENTO.map((dato) => dato.etiqueta)).toContain('Precio histórico')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('$85.000')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('500 m²')
    expect(LANZAMIENTO.map((dato) => dato.valor)).toContain('Vendido y entregado')
  })

  it('conserva los cuatro PDFs del archivo', () => {
    expect(DOCUMENTOS).toHaveLength(4)
    for (const documento of DOCUMENTOS) {
      expect(existe(documento.archivo), `falta ${documento.archivo}`).toBe(true)
      expect(peso(documento.archivo), `${documento.archivo} excede 1,5 MB`).toBeLessThan(1.5 * 1024 * 1024)
    }
  })

  it('incluye el visor 360 y dos videos locales de menos de 8 MB', () => {
    for (const src of ['/360/entrada-360.jpg', '/360/sala-360.jpg']) {
      expect(existe(src), `falta ${src}`).toBe(true)
      expect(peso(src)).toBeLessThan(ARCHIVO_MAX)
    }
    for (const src of ['/videos/proyecto-reel.mp4', '/videos/amenidad-salon.mp4']) {
      expect(existe(src), `falta ${src}`).toBe(true)
      expect(peso(src)).toBeLessThan(8 * 1024 * 1024)
    }
  })

  it('acredita a los tres responsables del proyecto', () => {
    expect(DESARROLLADORES.map((item) => item.nombre)).toEqual([
      'Blis Corp SAC',
      'Ibadango & Naranjo Constructores Cía. Ltda.',
      'Arq. Sandro Paul Tipan C.',
    ])
  })
})

describe('configuración de la instancia Ventura', () => {
  const proyecto = PROYECTOS.ventura!

  it('resuelve el dominio con y sin www', () => {
    expect(resolverSlug('ventura.blis-corp.com')).toBe('ventura')
    expect(resolverSlug('www.ventura.blis-corp.com')).toBe('ventura')
    expect(resolverSlug('localhost')).toBe('ventura')
  })

  it('usa la marca, el estado, la ubicación y el contacto exactos', () => {
    expect(proyecto.slug).toBe('ventura')
    expect(proyecto.nombre).toBe('Residencial Ventura')
    expect(proyecto.eslogan).toBe('El lugar donde la vida perdura')
    expect(proyecto.dominio).toBe('ventura.blis-corp.com')
    expect(proyecto.web).toBe('https://ventura.blis-corp.com')
    expect(proyecto.ubicacion).toBe('Sector San Fernando · Sangolquí · Pichincha · Ecuador')
    expect(proyecto.barrio).toBe('Sector San Fernando · Selva Alegre')
    expect(proyecto.entrada).toBe('Calle Pedro Moncayo Gavilanes')
    expect(proyecto.claveCatastral).toBe('080300102000')
    expect(proyecto.estatus).toBe('Proyecto vendido y entregado · 100 %')
    expect(proyecto.colores).toEqual({
      primario: '#FAB71B',
      secundario: '#212934',
      acento: '#363636',
      nocturno: '#171D25',
    })
    expect(proyecto.whatsapp).toBe('593939011068')
    expect(proyecto.whatsappMostrar).toBe('093 9011 068')
    expect(proyecto.telefonos.map((telefono) => telefono.mostrar)).toEqual([
      '093 9011 068',
      '097 912 9707',
    ])
    expect(proyecto.telefonos.map((telefono) => telefono.llamada)).toEqual([
      '593939011068',
      '593979129707',
    ])
    expect(proyecto.coordenadas).toBe('-0,362834, -78,425072')
    expect(proyecto.geo).toEqual({ lat: -0.3628335527697898, lng: -78.42507237813554 })
    expect(proyecto.mapaQuery).toBe('-0.3628335527697898,-78.42507237813554')
    expect(proyecto.precioHistorico).toBe(85000)
    expect(proyecto.redes.instagram).toContain('residventura')
    expect(proyecto.redes.tiktok).toContain('residventura')
    expect(proyecto.redes.facebook).toContain('Residencial-Ventura')
  })

  it('no publica ofertas ni datos de venta vigente', () => {
    const copy = JSON.stringify(proyecto).toLowerCase()
    expect(copy).not.toContain('disponible')
    expect(copy).not.toContain('reserva')
    expect(copy).not.toContain('en venta')
  })

  it('apunta a las imágenes de public/img/ventura', () => {
    expect(proyecto.hero).toBe('/img/ventura/hero.jpg')
    expect(proyecto.seo.imagen).toBe('/img/ventura/og.jpg')
    expect(proyecto.logo).toBe('/img/ventura/logo-badge.png')
    for (const src of [proyecto.hero, proyecto.seo.imagen!, proyecto.logo, proyecto.logoClaro]) {
      expect(existe(src), `falta ${src}`).toBe(true)
    }
  })

  it('expone el contacto de sitio sin inventar correo ni oficina', () => {
    expect(sitio.telefonos).toHaveLength(2)
    expect(sitio.whatsapp).toBe('593939011068')
    expect(sitio.coordenadas).toContain('78,425072')
    expect('email' in sitio).toBe(false)
    expect('oficina' in sitio).toBe(false)
    expect('altitud' in sitio).toBe(false)
  })

  it('envía el lead al CRM con proyecto ventura', () => {
    const formulario = readFileSync(
      join(process.cwd(), 'src/components/ventura/FormularioVentura.tsx'),
      'utf8',
    )
    expect(formulario).toContain("proyecto: 'ventura'")
    expect(formulario).toContain('Residencial Ventura')
  })
})

describe('plantilla limpia y dominio canónico', () => {
  const prohibidas = [
    new RegExp('arka' + 'dia', 'i'),
    new RegExp('mon' + 'tana', 'i'),
    new RegExp('monta' + 'ña', 'i'),
    new RegExp('cum' + 'bres', 'i'),
    new RegExp('monte' + 'bello', 'i'),
    new RegExp('vic' + 'toria', 'i'),
  ]

  function archivosFuente(dir: string): string[] {
    return readdirSync(dir).flatMap((nombre) => {
      const ruta = join(dir, nombre)
      if (statSync(ruta).isDirectory()) return archivosFuente(ruta)
      if (!['.ts', '.tsx', '.css'].includes(extname(nombre))) return []
      if (nombre.endsWith('.test.ts') || nombre.endsWith('.test.tsx')) return []
      return [ruta]
    })
  }

  it('no quedan menciones a otros proyectos en src', () => {
    for (const archivo of archivosFuente(join(process.cwd(), 'src'))) {
      const contenido = readFileSync(archivo, 'utf8')
      for (const patron of prohibidas) {
        expect(contenido, `${archivo} contiene ${patron}`).not.toMatch(patron)
      }
    }
  })

  it('no quedan menciones a otros proyectos en los estáticos públicos', () => {
    for (const nombre of ['sitemap.xml', 'robots.txt', 'manifest.webmanifest', 'sw.js']) {
      const contenido = readFileSync(join(process.cwd(), 'public', nombre), 'utf8')
      for (const patron of prohibidas) {
        expect(contenido, `${nombre} contiene ${patron}`).not.toMatch(patron)
      }
    }
  })

  it('el dominio canónico es ventura.blis-corp.com', () => {
    for (const nombre of ['sitemap.xml', 'robots.txt']) {
      const contenido = readFileSync(join(process.cwd(), 'public', nombre), 'utf8')
      expect(contenido).toContain('ventura.blis-corp.com')
      expect(contenido).not.toContain('bliscorp.pe')
    }
    const manifiesto = JSON.parse(
      readFileSync(join(process.cwd(), 'public', 'manifest.webmanifest'), 'utf8'),
    )
    expect(manifiesto.name).toBe('Residencial Ventura')
    expect(manifiesto.theme_color).toBe('#FAB71B')
  })
})
