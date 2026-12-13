import { Compass, MapPin, Navigation, Route, Satellite, Signpost } from 'lucide-react'
import { sitio } from '~/data/site'
import { assets } from '~/data/assets'
import { MapaGoogle } from '~/components/MapaGoogle'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/ventura/comunes'

const FILAS = [
  { etiqueta: 'Sector', valor: 'San Fernando' },
  { etiqueta: 'Parroquia', valor: 'Selva Alegre' },
  { etiqueta: 'Cantón', valor: 'Rumiñahui' },
  { etiqueta: 'Provincia', valor: 'Pichincha' },
  { etiqueta: 'País', valor: 'Ecuador' },
  { etiqueta: 'Clave catastral', valor: '080300102000' },
]

/**
 * Ubicación real del predio en el Sector San Fernando, Sangolquí, con las
 * coordenadas -0.362834, -78.425072 y la calle Pedro Moncayo Gavilanes.
 */
export function UbicacionVentura() {
  const consulta = encodeURIComponent(sitio.mapaQuery)
  const mapaDirecciones = `https://www.google.com/maps/dir/?api=1&destination=${consulta}`
  const mapaAbierto = `https://www.google.com/maps/search/?api=1&query=${consulta}`

  return (
    <section id="ubicacion" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="08"
            antetitulo="Ubicación"
            titulo="Sector San Fernando, Sangolquí"
            texto="El predio está en la calle Pedro Moncayo Gavilanes, parroquia Selva Alegre, cantón Rumiñahui, provincia de Pichincha. El archivo conserva la dirección catastral y las coordenadas exactas del proyecto."
          />
          <p className="flex shrink-0 items-center gap-2 rounded-full border border-ventura-linea bg-ventura-papel px-3 py-2 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-ventura-texto/60">
            <Satellite className="size-3.5 text-ventura-oro-texto" />
            {sitio.coordenadas}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[1.4rem] border border-ventura-linea bg-white p-2 shadow-[0_24px_70px_-50px_rgba(23,29,37,0.5)]">
              <MapaGoogle
                consulta={sitio.mapaQuery}
                titulo="Mapa de Residencial Ventura en el Sector San Fernando, Sangolquí, Pichincha"
                className="h-[340px] w-full rounded-[1.1rem] sm:h-[460px]"
                zoomInicial={16}
                poster={assets.mapa}
                badge="San Fernando · Sangolquí"
              />
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="morado" className="group">
                <a href={mapaDirecciones} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo llegar
                </a>
              </Button>
              <Button asChild variant="contorno">
                <a href={mapaAbierto} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-4 text-ventura-oro-texto" />
                  Abrir en Google Maps
                </a>
              </Button>
            </div>
            <p className="mt-2 text-[11px] text-ventura-texto/50">
              Mapa referencial con el pin del predio sobre la calle Pedro Moncayo Gavilanes. Toca
              “Abrir mapa interactivo” para explorar las calles y el entorno.
            </p>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-[1.4rem] border border-ventura-linea bg-ventura-papel/70 p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-ventura-oro/15 text-ventura-oro-texto">
                  <MapPin className="size-5" />
                </span>
                <p className="mt-4 font-label text-[10px] font-bold uppercase tracking-[0.18em] text-ventura-oro-texto">
                  Predio del proyecto
                </p>
                <p className="mt-1.5 font-display text-xl font-extrabold leading-tight text-ventura-noche">
                  Sector San Fernando
                  <span className="block text-ventura-oro-texto">Sangolquí · Pichincha</span>
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-ventura-texto/65">
                  Calle Pedro Moncayo Gavilanes · parroquia Selva Alegre · cantón Rumiñahui.
                </p>

                <dl className="mt-5 divide-y divide-ventura-linea border-y border-ventura-linea">
                  {FILAS.map((fila) => (
                    <div
                      key={fila.etiqueta}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <dt className="font-label text-[10px] font-bold uppercase tracking-[0.12em] text-ventura-texto/50">
                        {fila.etiqueta}
                      </dt>
                      <dd className="text-right text-sm font-semibold text-ventura-noche">
                        {fila.valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[1.4rem] border border-ventura-noche/10 bg-ventura-noche p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-ventura-oro">
                    <Route className="size-4" />
                  </span>
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-ventura-oro">
                    Cómo llegar
                  </p>
                </div>
                <p className="mt-3 font-display text-sm font-bold leading-relaxed text-white">
                  {sitio.entrada}, parroquia Selva Alegre. El predio se ubica en el Sector San
                  Fernando, cantón Rumiñahui.
                </p>
                <a
                  href={mapaDirecciones}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-white/60 transition-colors hover:text-ventura-oro"
                >
                  Abrir la ruta en Maps
                  <Navigation className="size-3" />
                </a>
              </div>

              <div className="flex items-start gap-3 rounded-[1.4rem] border border-ventura-linea bg-white p-4">
                <Compass className="mt-0.5 size-4 shrink-0 text-ventura-oro-texto" />
                <p className="text-[11px] leading-relaxed text-ventura-texto/65">
                  Las coordenadas publicadas del proyecto son {sitio.coordenadas}. La web las
                  conserva como parte del archivo de Residencial Ventura.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-lg border border-ventura-linea bg-ventura-papel/60 p-4">
            <MapPin className="mt-0.5 size-4 shrink-0 text-ventura-oro-texto" />
            <div>
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/45">
                Dirección catastral
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-ventura-noche">
                Calle Pedro Moncayo Gavilanes, Selva Alegre
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-ventura-linea bg-ventura-papel/60 p-4">
            <Signpost className="mt-0.5 size-4 shrink-0 text-ventura-oro-texto" />
            <div>
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/45">
                Clave catastral
              </p>
              <p className="mt-1 text-xs font-semibold text-ventura-noche">080300102000</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-ventura-linea bg-ventura-papel/60 p-4">
            <Compass className="mt-0.5 size-4 shrink-0 text-ventura-oro-texto" />
            <div>
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/45">
                Desarrollador
              </p>
              <p className="mt-1 text-xs font-semibold text-ventura-noche">Blis Corp SAC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
