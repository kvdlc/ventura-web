import { useState } from 'react'
import { Hand, Lock, Minus, Plus } from 'lucide-react'
import { cn } from '~/lib/utils'

interface MapaGoogleProps {
  /** Consulta cruda: "lat,lng" o una dirección. Se codifica dentro del componente. */
  consulta: string
  titulo: string
  /** Clases del contenedor (alto, bordes, radios). */
  className?: string
  zoomInicial?: number
  /** Botones + / − superpuestos. */
  controlesZoom?: boolean
  /**
   * Mapa referencial que se muestra antes de cargar el iframe. Evita el hueco
   * gris mientras Google Maps responde y permite una carga bajo demanda.
   */
  poster?: string
  /** Insignia breve sobre el mapa referencial (p. ej. altitud). */
  badge?: string
}

const ZOOM_MIN = 4
const ZOOM_MAX = 19

/**
 * Mapa del predio con carga bajo demanda.
 *
 * - Primero muestra un mapa referencial (OpenStreetMap) con el pin del predio.
 * - Al tocar "Abrir mapa interactivo" carga el embed de Google Maps.
 * - En desktop agrega controles de zoom propios; en móvil el iframe arranca
 *   bloqueado para que un swipe vertical siga haciendo scroll de la página.
 */
export function MapaGoogle({
  consulta,
  titulo,
  className,
  zoomInicial = 14,
  controlesZoom = true,
  poster,
  badge,
}: MapaGoogleProps) {
  const [zoom, setZoom] = useState(zoomInicial)
  const [activo, setActivo] = useState(false)
  const [interactivo, setInteractivo] = useState(!poster)

  const mapaEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    consulta,
  )}&z=${zoom}&hl=es&output=embed&gestureHandling=cooperative`

  const cambiarZoom = (delta: number) => {
    setZoom((actual) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, actual + delta)))
  }

  return (
    <div className={cn('relative overflow-hidden bg-ventura-morado-suave/60', className)}>
      {poster ? (
        <img
          src={poster}
          alt={titulo}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      ) : null}

      {interactivo ? (
        <>
          <iframe
            key={zoom}
            title={titulo}
            src={mapaEmbed}
            className={cn(
              'relative h-full w-full border-0',
              !activo && 'pointer-events-none sm:pointer-events-auto',
            )}
            loading="eager"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

          {controlesZoom && (
            <div className="absolute right-3 top-3 z-20 hidden flex-col overflow-hidden rounded-xl border border-ventura-morado/20 bg-white/95 text-ventura-noche shadow-lg shadow-ventura-noche/15 backdrop-blur sm:flex">
              <button
                type="button"
                onClick={() => cambiarZoom(1)}
                disabled={zoom >= ZOOM_MAX}
                aria-label="Acercar el mapa"
                title="Acercar"
                className="flex size-10 items-center justify-center transition-colors hover:bg-ventura-morado/10 hover:text-ventura-morado focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ventura-morado disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="size-4" aria-hidden="true" />
              </button>
              <span className="mx-2 h-px bg-ventura-linea" aria-hidden="true" />
              <button
                type="button"
                onClick={() => cambiarZoom(-1)}
                disabled={zoom <= ZOOM_MIN}
                aria-label="Alejar el mapa"
                title="Alejar"
                className="flex size-10 items-center justify-center transition-colors hover:bg-ventura-morado/10 hover:text-ventura-morado focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ventura-morado disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Overlay móvil: se toca una vez para habilitar el arrastre del mapa. */}
          {!activo && (
            <button
              type="button"
              onClick={() => setActivo(true)}
              aria-label="Activar el mapa interactivo. Después podrás arrastrarlo."
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-ventura-noche/45 px-6 text-center backdrop-blur-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ventura-morado sm:hidden"
            >
              <span className="flex size-11 items-center justify-center rounded-full border border-ventura-morado/50 bg-ventura-noche/70 text-ventura-morado-claro shadow-lg shadow-ventura-noche/40">
                <Hand className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-ventura-noche/80 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
                Toca para mover el mapa
              </span>
              <span className="max-w-[16rem] rounded-full bg-ventura-noche/75 px-3 py-1 text-[11px] leading-relaxed text-white/90">
                Así el scroll de la página no se queda atrapado.
              </span>
            </button>
          )}

          {activo && (
            <button
              type="button"
              onClick={() => setActivo(false)}
              className="absolute left-2 top-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-ventura-noche/80 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur transition-colors hover:border-ventura-morado hover:text-ventura-morado-claro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ventura-morado sm:hidden"
            >
              <Lock className="size-3" aria-hidden="true" />
              Bloquear mapa
            </button>
          )}
        </>
      ) : (
        <>
          <span className="absolute left-3 top-3 z-10 hidden items-center gap-1.5 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-noche shadow-sm backdrop-blur sm:inline-flex">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ventura-morado" />
            Mapa referencial · OpenStreetMap
          </span>
          {badge ? (
            <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-noche shadow-sm backdrop-blur">
              {badge}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setInteractivo(true)
              setActivo(false)
            }}
            className="absolute inset-x-4 bottom-4 z-20 inline-flex items-center justify-center gap-2 rounded-full bg-ventura-morado px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-xl shadow-ventura-noche/30 transition-colors hover:bg-ventura-morado-oscuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inset-x-auto sm:left-1/2 sm:w-auto sm:-translate-x-1/2"
          >
            <Hand className="size-4" aria-hidden="true" />
            Abrir mapa interactivo
          </button>
        </>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        Nivel de zoom {zoom}
      </span>
    </div>
  )
}
