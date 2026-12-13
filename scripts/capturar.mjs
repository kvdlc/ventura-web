/**
 * Capturas y verificación de Residencial Ventura.
 *
 * Uso: node scripts/capturar.mjs [url]
 *
 * Requiere Playwright + Chromium del entorno de Blis Corp. Deja las capturas en
 * `capturas/`, imprime un resumen JSON y cierra el navegador al terminar.
 */
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const require = createRequire('/workspace/.tools/package.json')
const { chromium } = require('playwright')

const URL = process.argv[2] ?? 'http://127.0.0.1:3111/'
const SALIDA = '/workspace/ventura-web/capturas'

await mkdir(SALIDA, { recursive: true })

const navegador = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

const resumen = {}

async function nuevaPagina(ancho, alto, url = URL) {
  const contexto = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'es-EC',
    serviceWorkers: 'block',
  })
  const pagina = await contexto.newPage()
  const errores = []
  pagina.on('console', (mensaje) => {
    if (mensaje.type() === 'error') errores.push(mensaje.text())
  })
  pagina.on('pageerror', (error) => errores.push(String(error)))
  await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.waitForTimeout(800)
  return { contexto, pagina, errores }
}

/** Recorre la página para que carguen las imágenes con lazy loading. */
async function cargarLazy(pagina) {
  const alto = await pagina.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < alto; y += 650) {
    await pagina.evaluate((posicion) => window.scrollTo(0, posicion), y)
    await pagina.waitForTimeout(60)
  }
  await pagina.evaluate(() => window.scrollTo(0, 0))
  await pagina.waitForTimeout(500)
}

async function desborde(pagina) {
  return pagina.evaluate(() => {
    const doc = document.documentElement
    const culpables = []
    if (doc.scrollWidth > doc.clientWidth + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.right > doc.clientWidth + 1 || r.left < -1) {
          culpables.push({
            tag: el.tagName,
            clase: (el.getAttribute('class') ?? '').slice(0, 140),
            derecha: Math.round(r.right),
            izquierda: Math.round(r.left),
          })
        }
      }
    }
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      culpables: culpables.slice(0, 12),
    }
  })
}

async function imagenesRotas(pagina) {
  return pagina.evaluate(() =>
    [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src')),
  )
}

async function ocultarFijos(pagina) {
  await pagina.addStyleTag({
    content:
      'header{display:none!important}.wa-flotante{display:none!important}.fixed.bottom-24{display:none!important}',
  })
}

async function irA(pagina, id) {
  const existe = await pagina.evaluate((seccion) => Boolean(document.getElementById(seccion)), id)
  if (!existe) return false
  await pagina.evaluate((seccion) => {
    const el = document.getElementById(seccion)
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 92, behavior: 'instant' })
  }, id)
  await pagina.waitForTimeout(350)
  return true
}

try {
  // ---------- Desktop 1440 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(1440, 900)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-desktop.png') })

    const hotspots = await pagina.locator('#plano button[data-lote]').count()
    const filas = await pagina.locator('#ficha tbody tr').count()
    const fotos = await pagina.locator('#galeria button[aria-label^="Ampliar:"]').count()

    await irA(pagina, 'proyecto')
    await pagina.screenshot({ path: join(SALIDA, 'proyecto-desktop.png') })

    await irA(pagina, 'plano')
    const lote26 = pagina.locator('#plano button[aria-label^="Lote 26"]').first()
    if (await lote26.count()) {
      await lote26.click()
      await pagina.waitForTimeout(350)
    }
    const panel = (await pagina.locator('[data-testid="lote-seleccionado"]').textContent())?.trim()
    const panelMuestra550 = (await pagina.locator('#plano').innerText()).includes('550,67')
    await pagina.screenshot({ path: join(SALIDA, 'plano-desktop.png') })

    await irA(pagina, 'ficha')
    await pagina.screenshot({ path: join(SALIDA, 'ficha-desktop.png') })

    await irA(pagina, 'amenidades')
    await pagina.screenshot({ path: join(SALIDA, 'amenidades-desktop.png') })

    await irA(pagina, 'galeria')
    await pagina.screenshot({ path: join(SALIDA, 'galeria-desktop.png') })

    // Recorrido 360: abrir y esperar el canvas de Photo Sphere Viewer.
    await irA(pagina, 'recorrido')
    let visor360 = 'no abierto'
    const abrir360 = pagina.getByRole('button', { name: 'Abrir recorrido 360' })
    if (await abrir360.count()) {
      await abrir360.click()
      try {
        await pagina.waitForSelector('#recorrido .psv-container canvas', { timeout: 30000 })
        await pagina.waitForTimeout(1800)
        visor360 = 'canvas ok'
      } catch {
        visor360 = 'sin canvas'
      }
    }
    await pagina.locator('#recorrido').screenshot({ path: join(SALIDA, 'recorrido-desktop.png') })

    await irA(pagina, 'video')
    const video = await pagina.evaluate(() => {
      const v = document.querySelector('#video video')
      return v ? { readyState: v.readyState, duration: v.duration, width: v.videoWidth, height: v.videoHeight } : null
    })
    await pagina.screenshot({ path: join(SALIDA, 'video-desktop.png') })

    await irA(pagina, 'ubicacion')
    await pagina.screenshot({ path: join(SALIDA, 'ubicacion-desktop.png') })

    await irA(pagina, 'desarrolladores')
    await pagina.screenshot({ path: join(SALIDA, 'desarrolladores-desktop.png') })

    await irA(pagina, 'contacto')
    const formulario = await pagina.locator('#contacto form').count()
    await pagina.screenshot({ path: join(SALIDA, 'contacto-desktop.png') })

    await pagina.evaluate(() => window.scrollTo(0, 0))
    await pagina.waitForTimeout(300)
    await pagina.screenshot({ path: join(SALIDA, 'home-desktop-full.png'), fullPage: true })

    // Secciones completas, sin header fijo, para revisión de diseño.
    await ocultarFijos(pagina)
    for (const [id, archivo] of [
      ['proyecto', 'sec-proyecto.png'],
      ['plano', 'sec-plano.png'],
      ['ficha', 'sec-ficha.png'],
      ['amenidades', 'sec-amenidades.png'],
      ['video', 'sec-video.png'],
      ['ubicacion', 'sec-ubicacion.png'],
      ['desarrolladores', 'sec-desarrolladores.png'],
      ['contacto', 'sec-contacto.png'],
    ]) {
      const el = pagina.locator(`#${id}`)
      if (await el.count()) {
        await el.scrollIntoViewIfNeeded()
        await pagina.waitForTimeout(250)
        await el.screenshot({ path: join(SALIDA, archivo) }).catch(() => {})
      }
    }

    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    const titulo = await pagina.title()
    const canonical = await pagina.getAttribute('link[rel="canonical"]', 'href')

    resumen.desktop = {
      ...datos,
      rotas,
      errores,
      titulo,
      canonical,
      hotspots,
      filas,
      fotos,
      loteSeleccionado: panel,
      panelMuestra550,
      visor360,
      video,
      formulario,
    }
    await contexto.close()
  }

  // ---------- Tablet 1024 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(1024, 768)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-tablet.png') })
    await irA(pagina, 'plano')
    await pagina.screenshot({ path: join(SALIDA, 'plano-tablet.png') })
    await irA(pagina, 'contacto')
    await pagina.screenshot({ path: join(SALIDA, 'contacto-tablet.png') })
    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    resumen.tablet = { ...datos, rotas, errores }
    await contexto.close()
  }

  // ---------- Móvil 390 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(390, 844)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-movil.png') })

    const abrir = pagina.getByRole('button', { name: 'Abrir menú' })
    if (await abrir.count()) {
      await abrir.click()
      await pagina.waitForTimeout(500)
      await pagina.screenshot({ path: join(SALIDA, 'menu-movil.png') })
      const cerrar = pagina.getByRole('button', { name: 'Cerrar menú' })
      if (await cerrar.count()) await cerrar.click()
      await pagina.waitForTimeout(400)
    }

    await ocultarFijos(pagina)

    if (await irA(pagina, 'plano')) {
      await pagina.screenshot({ path: join(SALIDA, 'plano-movil.png') })
    }

    if (await irA(pagina, 'ficha')) {
      await pagina.screenshot({ path: join(SALIDA, 'ficha-movil.png') })
    }

    if (await irA(pagina, 'galeria')) {
      await pagina.screenshot({ path: join(SALIDA, 'galeria-movil.png') })
      const foto = pagina.locator('#galeria button[aria-label^="Ampliar:"]').first()
      if (await foto.count()) {
        await foto.click()
        await pagina.waitForTimeout(500)
        await pagina.screenshot({ path: join(SALIDA, 'galeria-visor.png') })
        const cerrarVisor = pagina.getByRole('button', { name: 'Cerrar el visor' })
        if (await cerrarVisor.count()) await cerrarVisor.click()
        await pagina.waitForTimeout(300)
      }
    }

    if (await irA(pagina, 'recorrido')) {
      const abrir360 = pagina.getByRole('button', { name: 'Abrir recorrido 360' })
      if (await abrir360.count()) {
        await abrir360.click()
        try {
          await pagina.waitForSelector('#recorrido .psv-container canvas', { timeout: 30000 })
          await pagina.waitForTimeout(1500)
        } catch {
          /* se reporta abajo */
        }
      }
      await pagina.locator('#recorrido').screenshot({ path: join(SALIDA, 'recorrido-movil.png') })
    }

    if (await irA(pagina, 'video')) {
      await pagina.screenshot({ path: join(SALIDA, 'video-movil.png') })
    }

    if (await irA(pagina, 'contacto')) {
      await pagina.screenshot({ path: join(SALIDA, 'contacto-movil.png') })
    }

    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    resumen.movil = { ...datos, rotas, errores }
    await contexto.close()
  }

  // ---------- Política de privacidad ----------
  for (const [ancho, alto, archivo] of [
    [1440, 900, 'politica-desktop.png'],
    [390, 844, 'politica-movil.png'],
  ]) {
    const { contexto, pagina, errores } = await nuevaPagina(
      ancho,
      alto,
      `${URL.replace(/\/$/, '')}/politica-de-privacidad`,
    )
    await pagina.screenshot({ path: join(SALIDA, archivo) })
    const datos = await desborde(pagina)
    resumen[archivo.includes('movil') ? 'privacidadMovil' : 'privacidadDesktop'] = {
      ...datos,
      errores,
    }
    await contexto.close()
  }
} finally {
  await navegador.close()
}

console.log(JSON.stringify(resumen, null, 2))
