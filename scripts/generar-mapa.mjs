/**
 * Genera el mapa referencial de Residencial Ventura (1200×800) con tiles de
 * OpenStreetMap y el pin del predio en -0.938249, -78.689348.
 *
 * Uso: node scripts/generar-mapa.mjs
 * Requiere red para bajar los tiles (una sola vez).
 */
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const LAT = -0.938249
const LNG = -78.689348
const ZOOM = 15
const DESTINO = join(process.cwd(), 'public', 'img', 'ventura', 'mapa-predio.jpg')
const CACHE = '/tmp/ventura-map-tiles'

const n = 2 ** ZOOM
const xf = ((LNG + 180) / 360) * n
const latRad = (LAT * Math.PI) / 180
const yf = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n

const COLS = 6
const ROWS = 5
const startX = Math.floor(xf) - 3
const startY = Math.floor(yf) - 2
const ANCHO = COLS * 256
const ALTO = ROWS * 256
const centroX = (xf - startX) * 256
const centroY = (yf - startY) * 256
const SALIDA_ANCHO = 1200
const SALIDA_ALTO = 800

await mkdir(CACHE, { recursive: true })

async function bajarTile(x, y) {
  const url = `https://tile.openstreetmap.org/${ZOOM}/${x}/${y}.png`
  const respuesta = await fetch(url, {
    headers: {
      'User-Agent': 'BlisCorp-ResidencialVentura-Archive/1.0 (mapa referencial)',
      Accept: 'image/png',
    },
  })
  if (!respuesta.ok) throw new Error(`Tile ${x}/${y}: HTTP ${respuesta.status}`)
  return Buffer.from(await respuesta.arrayBuffer())
}

const comps = []
for (let fila = 0; fila < ROWS; fila += 1) {
  for (let col = 0; col < COLS; col += 1) {
    const tile = await bajarTile(startX + col, startY + fila)
    comps.push({
      input: tile,
      left: col * 256,
      top: fila * 256,
    })
  }
}

const lienzo = await sharp({
  create: { width: ANCHO, height: ALTO, channels: 3, background: '#f2efe9' },
})
  .composite(comps)
  .png()
  .toBuffer()

const recorteIzq = Math.round(centroX - SALIDA_ANCHO / 2)
const recorteArriba = Math.round(centroY - SALIDA_ALTO / 2)
const mapa = await sharp(lienzo)
  .extract({
    left: Math.max(0, Math.min(ANCHO - SALIDA_ANCHO, recorteIzq)),
    top: Math.max(0, Math.min(ALTO - SALIDA_ALTO, recorteArriba)),
    width: SALIDA_ANCHO,
    height: SALIDA_ALTO,
  })
  .toBuffer()

const pinX = SALIDA_ANCHO / 2
const pinY = SALIDA_ALTO / 2

const overlay = Buffer.from(`<svg width="${SALIDA_ANCHO}" height="${SALIDA_ALTO}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="sombra" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#38033F" flood-opacity=".45"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="${SALIDA_ANCHO}" height="${SALIDA_ALTO}" fill="#38033F" opacity=".05"/>
  <g filter="url(#sombra)">
    <path d="M${pinX} ${pinY + 34}c-9-24-34-42-34-76a34 34 0 1 1 68 0c0 34-25 52-34 76Z" fill="#6E2063" stroke="#F7CA00" stroke-width="5"/>
    <circle cx="${pinX}" cy="${pinY - 42}" r="21" fill="#F7CA00"/>
    <text x="${pinX}" y="${pinY - 32}" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="30" font-weight="700" fill="#38033F">A</text>
  </g>
  <g>
    <rect x="${pinX + 46}" y="${pinY - 92}" width="330" height="70" rx="12" fill="#38033F" opacity=".94"/>
    <text x="${pinX + 64}" y="${pinY - 64}" font-family="DejaVu Sans, sans-serif" font-size="15" font-weight="700" fill="#F7CA00" letter-spacing="1.6">RESIDENCIAL VENTURA</text>
    <text x="${pinX + 64}" y="${pinY - 43}" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#ffffff" opacity=".85">La Victoria · Pujilí · Cotopaxi</text>
  </g>
  <rect x="0" y="${SALIDA_ALTO - 34}" width="${SALIDA_ANCHO}" height="34" fill="#38033F" opacity=".82"/>
  <text x="${SALIDA_ANCHO - 16}" y="${SALIDA_ALTO - 12}" text-anchor="end" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#ffffff" opacity=".85">© OpenStreetMap contributors</text>
  <text x="16" y="${SALIDA_ALTO - 12}" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#ffffff" opacity=".85">-0.938249, -78.689348</text>
</svg>`)

await sharp(mapa)
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 86, mozjpeg: true, progressive: true })
  .toFile(DESTINO)

console.log(`mapa-predio.jpg · ${SALIDA_ANCHO}×${SALIDA_ALTO} · zoom ${ZOOM}`)
