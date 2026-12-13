import { useEffect, useRef, useState } from 'react'
import type { Viewer } from '@photo-sphere-viewer/core'
import { Compass, Expand, Loader2, Play, RotateCcw } from 'lucide-react'
import '@photo-sphere-viewer/core/index.css'
import { cn } from '~/lib/utils'

type VistaId = 'entrada' | 'sala'

interface Panorama {
  id: VistaId
  titulo: string
  descripcion: string
  src: string
  poster: string
}

const PANORAMAS: Panorama[] = [
  {
    id: 'entrada',
    titulo: 'Ingreso principal',
    descripcion: 'El portón, la oficina de acceso y la vía de entrada al residencial.',
    src: '/360/entrada-360.jpg',
    poster: '/img/ventura/amenidad-oficina.jpg',
  },
  {
    id: 'sala',
    titulo: 'Sala de ventas',
    descripcion: 'El espacio de recepción y sala de ventas del proyecto.',
    src: '/360/sala-360.jpg',
    poster: '/img/ventura/amenidad-salon-eventos.jpg',
  },
]

/**
 * Recorrido 360 con Photo Sphere Viewer (dependencia local, sin CDN).
 *
 * El visor se monta recién cuando la persona lo abre, para no cargar Three.js
 * ni los equirectangulares en la primera visita. Los dos panoramas son renders
 * de archivo, no fotografías de la entrega.
 */
export function Recorrido360() {
  const [activo, setActivo] = useState(false)
  const [vista, setVista] = useState<VistaId>('entrada')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(false)
  const contenedor = useRef<HTMLDivElement>(null)
  const visor = useRef<Viewer | null>(null)

  const panorama = PANORAMAS.find((item) => item.id === vista) ?? PANORAMAS[0]!

  useEffect(() => {
    if (!activo) return
    let cancelado = false

    const iniciar = async () => {
      setCargando(true)
      setError(false)
      try {
        const { Viewer: Constructor } = await import('@photo-sphere-viewer/core')
        if (cancelado || !contenedor.current) return

        visor.current?.destroy()
        visor.current = new Constructor({
          container: contenedor.current,
          panorama: panorama.src,
          caption: `Residencial Ventura · ${panorama.titulo}`,
          navbar: ['zoom', 'fullscreen'],
          defaultZoomLvl: 38,
          minFov: 35,
          maxFov: 100,
          mousewheel: false,
          touchmoveTwoFingers: true,
          loadingTxt: 'Cargando recorrido…',
          canvasBackground: '#171d25',
          lang: {
            loading: 'Cargando recorrido…',
            loadingError: 'No se pudo cargar el recorrido.',
            zoom: 'Acercar',
            zoomOut: 'Alejar',
            fullscreen: 'Pantalla completa',
            fullscreenExit: 'Salir de pantalla completa',
          },
        })
        visor.current.addEventListener('panorama-loaded', () => {
          if (!cancelado) setCargando(false)
        })
        visor.current.addEventListener('panorama-error', () => {
          if (!cancelado) {
            setCargando(false)
            setError(true)
          }
        })
      } catch {
        if (!cancelado) {
          setCargando(false)
          setError(true)
        }
      }
    }

    void iniciar()

    return () => {
      cancelado = true
      visor.current?.destroy()
      visor.current = null
    }
  }, [activo, panorama.src, panorama.titulo])

  return (
    <div
      id="recorrido"
      className="mt-8 scroll-mt-28 overflow-hidden rounded-[1.6rem] border border-white/15 bg-ventura-noche text-white"
    >
      <div className="grid gap-0 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div>
            <p className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-ventura-oro">
              Recorrido 360
            </p>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
              Mira el proyecto por dentro.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
              Dos panoramas equirectangulares del archivo: el ingreso principal y la sala de
              ventas. Son renders del proyecto, no fotografías de la entrega.
            </p>

            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Panoramas 360">
              {PANORAMAS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={vista === item.id}
                  onClick={() => setVista(item.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-label text-[10px] font-bold uppercase tracking-[0.1em] transition-colors duration-200',
                    vista === item.id
                      ? 'border-ventura-oro bg-ventura-oro text-ventura-noche'
                      : 'border-white/20 bg-white/5 text-white/65 hover:border-ventura-oro/60 hover:text-white',
                  )}
                >
                  <Compass className="size-3.5" />
                  {item.titulo}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.14em] text-ventura-oro">
                {panorama.titulo}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-white/60">
                {panorama.descripcion}
              </p>
            </div>

            {!activo ? (
              <button
                type="button"
                onClick={() => setActivo(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ventura-oro px-5 py-3.5 text-sm font-extrabold text-ventura-noche transition-colors hover:bg-ventura-oro-claro"
              >
                <Play className="size-4" fill="currentColor" />
                Abrir recorrido 360
              </button>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5">
                <span className="inline-flex items-center gap-2 text-[11px] text-white/60">
                  <RotateCcw className="size-3.5 text-ventura-oro" />
                  Arrastra para mirar · rueda o pellizco para acercar
                </span>
                <button
                  type="button"
                  onClick={() => setActivo(false)}
                  className="font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/45 transition-colors hover:text-ventura-oro"
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative min-h-[320px] border-t border-white/10 bg-ventura-noche lg:min-h-[460px] lg:border-l lg:border-t-0">
          {!activo ? (
            <div className="absolute inset-0">
              <img
                src={panorama.poster}
                alt={`Vista del ${panorama.titulo.toLowerCase()} de Residencial Ventura`}
                loading="lazy"
                className="h-full w-full object-cover opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ventura-noche via-ventura-noche/20 to-transparent"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-white/30 bg-ventura-noche/60 text-ventura-oro backdrop-blur">
                  <Compass className="size-7" />
                </span>
                <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                  Panorama interactivo
                </p>
                <p className="max-w-xs px-6 text-[11px] leading-relaxed text-white/50">
                  Ábrelo para recorrer el espacio con el mouse o el dedo.
                </p>
              </div>
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ventura-noche/60 px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/70 backdrop-blur">
                <Expand className="size-3" />
                360°
              </span>
            </div>
          ) : (
            <>
              <div ref={contenedor} className="visor-360 absolute inset-0" aria-label={`Recorrido 360 de ${panorama.titulo}`} />
              {cargando ? (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ventura-noche/70">
                  <Loader2 className="size-7 animate-spin text-ventura-oro" />
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Cargando recorrido…
                  </p>
                </div>
              ) : null}
              {error ? (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ventura-noche/90 px-6 text-center">
                  <p className="font-display text-sm font-bold text-white">
                    No se pudo cargar el recorrido 360.
                  </p>
                  <p className="max-w-xs text-[11px] leading-relaxed text-white/55">
                    Tu navegador puede no tener WebGL disponible. Las panorámicas siguen en el
                    archivo de la galería.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActivo(false)
                      setError(false)
                    }}
                    className="mt-1 rounded-full border border-white/20 px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-white/70"
                  >
                    Volver
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
