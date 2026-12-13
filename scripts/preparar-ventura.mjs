import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const RAIZ = '/workspace/ventura-web'
const IMG = path.join(RAIZ, 'public/img/ventura')

const carbon = '#212934'
const oro = '#FAB71B'
const papel = '#F6F3EC'

async function iconoPwa() {
  const base = path.join(IMG, 'logo-icono.png')
  await sharp(base).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(IMG, 'favicon.png'))
  for (const lado of [192, 512]) {
    await sharp(base)
      .resize(lado, lado, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(IMG, `icon-${lado}.png`))
  }

  const circulo = Buffer.from(
    `<svg width="600" height="600" xmlns="http://www.w3.org/2000/svg"><circle cx="300" cy="300" r="300" fill="${papel}"/></svg>`,
  )
  const v = await sharp(base).resize(430, 430, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  await sharp(circulo)
    .composite([{ input: v, left: 85, top: 85 }])
    .png()
    .toFile(path.join(IMG, 'logo-badge.png'))

  const appleFondo = Buffer.from(
    `<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" fill="${papel}"/></svg>`,
  )
  const appleIcono = await sharp(base)
    .resize(132, 132, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
  await sharp(appleFondo)
    .composite([{ input: appleIcono, left: 24, top: 24 }])
    .png()
    .toFile(path.join(IMG, 'apple-touch-icon.png'))
}

async function og() {
  const fondo = await sharp(path.join(IMG, 'hero.jpg'))
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.68, saturation: 0.9 })
    .toBuffer()

  const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${carbon}" stop-opacity="0.97"/>
        <stop offset="0.58" stop-color="${carbon}" stop-opacity="0.82"/>
        <stop offset="1" stop-color="${carbon}" stop-opacity="0.35"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="64" y="88" width="72" height="5" fill="${oro}"/>
    <text x="64" y="472" font-family="DejaVu Sans, Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="4.5" fill="${oro}">PROYECTO VENDIDO Y ENTREGADO · 100 %</text>
    <text x="64" y="522" font-family="DejaVu Sans, Arial, sans-serif" font-size="31" font-weight="700" fill="#ffffff">Sangolquí · Pichincha · Ecuador</text>
    <text x="64" y="562" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" fill="#ffffff" fill-opacity="0.72">30 lotes · 15.190,69 m² · Archivo del proyecto</text>
    <rect x="0" y="620" width="1200" height="10" fill="${oro}"/>
  </svg>`)

  const logo = await sharp(path.join(IMG, 'logo-blanco.png'))
    .resize({ width: 330 })
    .png()
    .toBuffer()

  await sharp(fondo)
    .composite([{ input: overlay }, { input: logo, left: 64, top: 112 }])
    .jpeg({ quality: 86, progressive: true, mozjpeg: true })
    .toFile(path.join(IMG, 'og.jpg'))
}

async function mapa() {
  const lat = -0.3628335527697898
  const lng = -78.42507237813554
  const z = 17
  const n = 2 ** z
  const x = ((lng + 180) / 360) * n
  const rad = (lat * Math.PI) / 180
  const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n
  const x0 = Math.floor(x) - 2
  const y0 = Math.floor(y) - 1
  const COLS = 5
  const FILAS = 3
  const mosaico = sharp({
    create: { width: COLS * 256, height: FILAS * 256, channels: 3, background: '#dfe6dc' },
  })
  const capas = []
  for (let j = 0; j < FILAS; j++) {
    for (let i = 0; i < COLS; i++) {
      const url = `https://tile.openstreetmap.org/${z}/${x0 + i}/${y0 + j}.png`
      const respuesta = await fetch(url, {
        headers: { 'User-Agent': 'BlisCorp-Ventura-Archive/1.0 (contacto@blis-corp.com)' },
      })
      if (!respuesta.ok) throw new Error(`tile ${url} → ${respuesta.status}`)
      capas.push({
        input: Buffer.from(await respuesta.arrayBuffer()),
        left: i * 256,
        top: j * 256,
      })
    }
  }
  const mapaBase = await mosaico.composite(capas).png().toBuffer()

  // Posición exacta del pin dentro del mosaico.
  const px = (x - x0) * 256
  const py = (y - y0) * 256
  const pin = Buffer.from(`<svg width="1280" height="768" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="s" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.35"/>
      </filter>
    </defs>
    <g filter="url(#s)">
      <path d="M${px} ${py + 4} c-15 -19 -23 -30 -23 -44 a23 23 0 1 1 46 0 c0 14 -8 25 -23 44 Z" fill="${oro}" stroke="#ffffff" stroke-width="4"/>
      <circle cx="${px}" cy="${py - 40}" r="8.5" fill="${carbon}"/>
    </g>
    <rect x="${px - 118}" y="${py + 20}" width="236" height="40" rx="20" fill="${carbon}" fill-opacity="0.94" stroke="${oro}" stroke-width="1.5"/>
    <text x="${px}" y="${py + 46}" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="15" font-weight="700" fill="#ffffff">Residencial Ventura</text>
    <rect x="0" y="738" width="1280" height="30" fill="#ffffff" fill-opacity="0.9"/>
    <text x="1264" y="758" text-anchor="end" font-family="DejaVu Sans, Arial, sans-serif" font-size="11" fill="#4b5158">© OpenStreetMap contributors</text>
  </svg>`)

  const pinPng = await sharp(pin).resize(1280, 768).png().toBuffer()
  const conPin = await sharp(mapaBase)
    .composite([{ input: pinPng, left: 0, top: 0 }])
    .png()
    .toBuffer()
  await sharp(conPin)
    .extract({ left: 40, top: 34, width: 1200, height: 700 })
    .jpeg({ quality: 84, progressive: true, mozjpeg: true })
    .toFile(path.join(IMG, 'mapa-predio.jpg'))
}

async function posterVideo() {
  await sharp(path.join(IMG, 'render-1.jpg'))
    .resize(1600, 900, { fit: 'cover' })
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toFile(path.join(IMG, 'video-poster.jpg'))
}

await mkdir(IMG, { recursive: true })
await iconoPwa()
await og()
await posterVideo()
await mapa()
console.log('assets generados')
