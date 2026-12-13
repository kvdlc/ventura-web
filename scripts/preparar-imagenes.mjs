/**
 * Genera los assets publicados de Residencial Ventura.
 *
 * Lee del archivo del proyecto (`/workspace/ventura`):
 *  - canva/fotos/  → aéreos y terreno reales (2000×1500 / 1600×1200)
 *  - canva/planos/ → plano oficial de 19 lotes (2500×1170)
 *  - canva/logos/  → badge circular 950×950
 *  - imagenes/     → renders, amenidades y fotos de obra del backup
 *  - logos/        → favicon y monograma
 *
 * Publica en `public/img/ventura/` con JPEG de 1600–2000 px y menos de 500 KB.
 * Uso: node scripts/preparar-imagenes.mjs
 */
import { mkdir, rm, stat } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const ORIGEN = '/workspace/ventura'
const DESTINO = join(process.cwd(), 'public', 'img', 'ventura')
const MAX_BYTES = 500 * 1024

await rm(DESTINO, { recursive: true, force: true })
await mkdir(DESTINO, { recursive: true })

async function guardar(nombre, pipeline, { quality = 82, maxBytes = MAX_BYTES } = {}) {
  const ruta = join(DESTINO, nombre)
  let q = quality
  for (let intento = 0; intento < 8; intento += 1) {
    await pipeline.clone().jpeg({ quality: q, mozjpeg: true, progressive: true }).toFile(ruta)
    const { size } = await stat(ruta)
    if (size <= maxBytes) {
      console.log(`  ${nombre.padEnd(24)} ${String(Math.round(size / 1024)).padStart(4)} KB · q${q}`)
      return
    }
    q -= 6
  }
  throw new Error(`${nombre} no baja de ${Math.round(maxBytes / 1024)} KB`)
}

console.log('Fotos reales del terreno')
await guardar(
  'hero.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-aereo-03.jpg'))
    .rotate()
    .resize({ width: 2000, height: 1125, fit: 'cover', position: 'centre' }),
  { quality: 80 },
)
await guardar(
  'aereo-01.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-aereo-01-2000px.jpg')).rotate().resize({ width: 2000 }),
  { quality: 80 },
)
await guardar(
  'aereo-03.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-aereo-03.jpg')).rotate().resize({ width: 1600 }),
)
await guardar(
  'aereo-04.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-aereo-04.jpg')).rotate().resize({ width: 1600 }),
)
await guardar(
  'terreno-pinos.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-terreno-pinos-2000px.jpg')).rotate().resize({ width: 1600 }),
  { quality: 80 },
)
await guardar(
  'terreno-duotono.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-terreno-duotono-morado.jpg')).rotate().resize({ width: 1600 }),
  { quality: 80 },
)
await guardar(
  'terreno-aereo-2.jpg',
  sharp(join(ORIGEN, 'imagenes/terreno-aereo-2.jpg')).rotate().resize({ width: 1600 }),
)
await guardar(
  'terreno-aereo-3.jpg',
  sharp(join(ORIGEN, 'imagenes/terreno-aereo-3.jpg')).rotate().resize({ width: 1600 }),
)
await guardar('obra-1.jpg', sharp(join(ORIGEN, 'imagenes/obra-1.jpg')).rotate().resize({ width: 1400 }))
await guardar('obra-4.jpg', sharp(join(ORIGEN, 'imagenes/obra-4.jpg')).rotate().resize({ width: 1400 }))

console.log('Renders y amenidades del archivo')
for (let i = 1; i <= 5; i += 1) {
  await guardar(
    `render-${i}.jpg`,
    sharp(join(ORIGEN, `imagenes/render-${i}.jpg`)).rotate().resize({ width: 1400 }),
  )
}
for (let i = 1; i <= 9; i += 1) {
  await guardar(
    `amenidad-${i}.jpg`,
    sharp(join(ORIGEN, `imagenes/amenidad-${i}.jpg`)).rotate().resize({ width: 1600 }),
  )
}

console.log('Detalles de cancha y juegos')
await guardar(
  'canchas.jpg',
  sharp(join(ORIGEN, 'imagenes/amenidad-9.jpg'))
    .extract({ left: 240, top: 190, width: 660, height: 420 })
    .resize({ width: 960, height: 610, fit: 'cover' }),
)
await guardar(
  'juegos.jpg',
  sharp(join(ORIGEN, 'imagenes/amenidad-9.jpg'))
    .extract({ left: 620, top: 190, width: 660, height: 420 })
    .resize({ width: 960, height: 610, fit: 'cover' }),
)

console.log('Plano oficial de 19 lotes')
await guardar(
  'plano-lotes.jpg',
  sharp(join(ORIGEN, 'canva/planos/plano-lotes-ventura-aereo-2500px.png'))
    .resize({ width: 2000 })
    .flatten({ background: '#ffffff' }),
  { quality: 86 },
)

console.log('Video')
await guardar(
  'video-poster.jpg',
  sharp(join(ORIGEN, 'canva/fotos/ventura-aereo-04.jpg'))
    .rotate()
    .resize({ width: 1600, height: 900, fit: 'cover' }),
)

console.log('Logos y favicons')
const badgeBase = await sharp(join(ORIGEN, 'canva/logos/logo-ventura-badge-600dpi.png'))
  .ensureAlpha()
  .resize({ width: 600, height: 600, fit: 'cover' })
  .png()
  .toBuffer()
const mascara = await sharp(
  Buffer.from('<svg width="600" height="600"><circle cx="301" cy="315" r="291" fill="#fff"/></svg>'),
)
  .png()
  .toBuffer()
await sharp(badgeBase)
  .composite([{ input: mascara, blend: 'dest-in' }])
  .png({ compressionLevel: 9 })
  .toFile(join(DESTINO, 'logo-badge.png'))
console.log('  logo-badge.png')

await sharp(join(ORIGEN, 'logos/logo-ventura-color.png')).resize({ width: 283 }).png().toFile(join(DESTINO, 'logo-color.png'))
await sharp(join(ORIGEN, 'logos/logo-ventura-blanco.png')).resize({ width: 283 }).png().toFile(join(DESTINO, 'logo-blanco.png'))
await sharp(join(ORIGEN, 'logos/logo-ventura-monograma.png')).resize({ height: 232 }).png().toFile(join(DESTINO, 'logo-monograma.png'))
await sharp(join(ORIGEN, 'logos/favicon-ventura-512.png')).resize(512).png().toFile(join(DESTINO, 'icon-512.png'))
await sharp(join(ORIGEN, 'logos/favicon-ventura-512.png')).resize(192).png().toFile(join(DESTINO, 'icon-192.png'))
await sharp(join(ORIGEN, 'logos/favicon-ventura-512.png')).resize(32).png().toFile(join(DESTINO, 'favicon.png'))
await sharp(join(ORIGEN, 'logos/apple-touch-icon.png')).resize(180).png().toFile(join(DESTINO, 'apple-touch-icon.png'))
console.log('  iconos 512/192/32/180')
await sharp(join(ORIGEN, 'logos/logo-blis-corp-oscuro.png')).resize(200).png().toFile(join(DESTINO, 'logo-blis-corp.png'))
console.log('  logo-blis-corp.png')

console.log('Open Graph 1200×630')
const ogBase = await sharp(join(ORIGEN, 'canva/fotos/ventura-aereo-03.jpg'))
  .rotate()
  .resize({ width: 1200, height: 630, fit: 'cover' })
  .jpeg({ quality: 86 })
  .toBuffer()
const degradado = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38033F" stop-opacity=".96"/>
      <stop offset="52%" stop-color="#6E2063" stop-opacity=".72"/>
      <stop offset="100%" stop-color="#212934" stop-opacity=".35"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="0" y="0" width="1200" height="8" fill="#F7CA00"/>
</svg>`)
const ogBadge = await sharp(join(DESTINO, 'logo-badge.png')).resize(250).png().toBuffer()
await sharp(ogBase)
  .composite([
    { input: Buffer.from(degradado), top: 0, left: 0 },
    { input: ogBadge, top: 330, left: 88 },
  ])
  .jpeg({ quality: 84, mozjpeg: true, progressive: true })
  .toFile(join(DESTINO, 'og.jpg'))
console.log('  og.jpg')
