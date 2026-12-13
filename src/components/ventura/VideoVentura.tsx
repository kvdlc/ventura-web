import { useState } from 'react'
import { ArrowUpRight, Clapperboard, Compass, Film, Info, Play } from 'lucide-react'
import { EncabezadoSeccion } from '~/components/ventura/comunes'
import { cn } from '~/lib/utils'

interface Pieza {
  id: 'reel' | 'salon'
  titulo: string
  descripcion: string
  src: string
  poster: string
  meta: string
}

const PIEZAS: Pieza[] = [
  {
    id: 'reel',
    titulo: 'Recorrido general',
    descripcion:
      'Un recorrido por el conjunto: ingreso, vías internas, viviendas y áreas verdes del render.',
    src: '/videos/proyecto-reel.mp4',
    poster: '/img/ventura/video-poster.jpg',
    meta: 'MP4 · 1,2 MB',
  },
  {
    id: 'salon',
    titulo: 'Salón de eventos',
    descripcion:
      'El espacio cubierto para las reuniones de la comunidad, presentado en el video del proyecto.',
    src: '/videos/amenidad-salon.mp4',
    poster: '/img/ventura/amenidad-salon-eventos.jpg',
    meta: 'MP4 · loop · 1,5 MB',
  },
]

/**
 * Video del archivo. Dos piezas locales, ya publicadas en 720p y por debajo de
 * 2 MB; no se recomprime nada en el cliente ni se depende de YouTube.
 */
export function VideoVentura() {
  const [activa, setActiva] = useState<Pieza['id']>('reel')
  const pieza = PIEZAS.find((item) => item.id === activa) ?? PIEZAS[0]!

  return (
    <section id="video" className="scroll-mt-24 bg-ventura-hueso py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="07"
            antetitulo="Video"
            titulo="El proyecto, en movimiento"
            texto="Dos piezas audiovisuales del archivo: un recorrido general por el conjunto y el salón de eventos. Son loops de render, no un registro de la entrega."
          />
          <p className="flex shrink-0 items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-ventura-texto/55">
            <Film className="size-3.5 text-ventura-oro-texto" />
            02 piezas · video local
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="overflow-hidden rounded-[1.5rem] border border-ventura-linea bg-ventura-noche shadow-2xl shadow-ventura-noche/10">
            <div className="relative aspect-video w-full">
              <video
                key={pieza.src}
                className="absolute inset-0 h-full w-full bg-ventura-noche object-contain"
                controls
                playsInline
                preload="metadata"
                poster={pieza.poster}
                aria-label={`Video: ${pieza.titulo} de Residencial Ventura`}
              >
                <source src={pieza.src} type="video/mp4" />
                Tu navegador no puede reproducir este video.
              </video>
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-sm font-bold text-white">{pieza.titulo}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-white/50">
                  {pieza.descripcion}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.08em] text-white/55">
                {pieza.meta}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {PIEZAS.map((item, indice) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiva(item.id)}
                aria-pressed={activa === item.id}
                className={cn(
                  'group flex items-center gap-4 rounded-[1.2rem] border p-3 text-left transition-all duration-300',
                  activa === item.id
                    ? 'border-ventura-oro bg-ventura-oro/10'
                    : 'border-ventura-linea bg-white hover:border-ventura-oro/60',
                )}
              >
                <span className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-ventura-noche">
                  <img
                    src={item.poster}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-ventura-noche/30">
                    <span
                      className={cn(
                        'flex size-8 items-center justify-center rounded-full transition-colors',
                        activa === item.id
                          ? 'bg-ventura-oro text-ventura-noche'
                          : 'bg-white/90 text-ventura-noche',
                      )}
                    >
                      <Play className="ml-0.5 size-3.5" fill="currentColor" />
                    </span>
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-oro-texto">
                    Pieza {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-bold text-ventura-noche">
                    {item.titulo}
                  </span>
                  <span className="mt-1 block text-[11px] leading-relaxed text-ventura-texto/60">
                    {item.meta}
                  </span>
                </span>
              </button>
            ))}

            <div className="mt-2 flex items-start gap-3 rounded-xl border border-ventura-oro/30 bg-ventura-oro-suave/60 p-4">
              <Info className="mt-0.5 size-4 shrink-0 text-ventura-oro-texto" />
              <p className="text-[11px] leading-relaxed text-ventura-texto/75">
                Los videos se conservan en su versión de archivo. No hay material audiovisual de la
                entrega ni de las viviendas construidas.
              </p>
            </div>

            <a
              href="#recorrido"
              className="group flex items-center gap-4 rounded-[1.2rem] border border-ventura-linea bg-white p-4 transition-colors duration-300 hover:border-ventura-oro/60"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ventura-oro/15 text-ventura-oro-texto transition-colors group-hover:bg-ventura-oro group-hover:text-ventura-noche">
                <Compass className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-oro-texto">
                  También en 360
                </span>
                <span className="mt-0.5 block font-display text-sm font-bold text-ventura-noche">
                  Recorre el ingreso y la sala de ventas
                </span>
                <span className="mt-0.5 block text-[11px] text-ventura-texto/55">
                  Dos panoramas interactivos del archivo.
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-ventura-texto/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="flex items-center gap-2 px-1 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/40">
              <Clapperboard className="size-3.5 text-ventura-oro-texto" />
              Archivo audiovisual · 2023
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
