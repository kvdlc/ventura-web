import { ArrowUpRight, ImageIcon } from 'lucide-react'
import { AMENIDADES } from '~/data/ventura'
import { ICONOS_AMENIDAD } from '~/components/ventura/Iconos'
import { ContornoTopografico, EncabezadoSeccion } from '~/components/ventura/comunes'
import { cn } from '~/lib/utils'

/**
 * Amenidades del proyecto: salón de eventos, canchas, juegos, BBQ e ingreso.
 * Los iconos son SVG propios, dibujados con el trazo de la marca; las imágenes
 * son renders de archivo.
 */
export function AmenidadesVentura() {
  return (
    <section
      id="amenidades"
      className="relative scroll-mt-24 overflow-hidden bg-ventura-papel py-20 sm:py-28"
    >
      <ContornoTopografico className="opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="04"
            antetitulo="Amenidades"
            titulo="El espacio común que se entregó"
            texto="Siete piezas pensadas para la vida de barrio: salón de eventos, canchas de fútbol, tenis y básquet, juegos infantiles, área BBQ e ingreso. Todas forman parte del proyecto entregado."
          />
          <p className="flex shrink-0 items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[0.16em] text-ventura-texto/50">
            <ImageIcon className="size-3.5 text-ventura-oro-texto" />
            07 amenidades · renders de archivo
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[230px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AMENIDADES.map((amenidad, indice) => {
            const Icono = ICONOS_AMENIDAD[amenidad.icono]
            const esGrande = amenidad.icono === 'futbol'
            return (
              <article
                key={amenidad.titulo}
                className={cn(
                  'group relative h-full overflow-hidden rounded-[1.4rem] bg-ventura-noche',
                  amenidad.clase,
                )}
              >
                <img
                  src={amenidad.imagen}
                  alt={amenidad.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  style={{ objectPosition: amenidad.posicion }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ventura-noche via-ventura-noche/40 to-ventura-noche/5"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'linear-gradient(140deg, rgba(250,183,27,0.26) 0%, transparent 55%)',
                  }}
                />

                <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-ventura-oro backdrop-blur transition-colors duration-300 group-hover:bg-ventura-oro group-hover:text-ventura-noche">
                      <Icono className="size-5" />
                    </span>
                    <span className="font-display text-[10px] font-bold tracking-[0.16em] text-white/45">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={cn(
                        'font-display font-extrabold leading-tight tracking-[-0.02em] text-white',
                        esGrande ? 'text-2xl sm:text-3xl' : 'text-xl',
                      )}
                    >
                      {amenidad.titulo}
                    </h3>
                    <p
                      className={cn(
                        'mt-2 leading-relaxed text-white/70',
                        esGrande
                          ? 'max-w-md text-sm sm:text-base'
                          : 'line-clamp-2 text-xs sm:text-sm',
                      )}
                    >
                      {amenidad.texto}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-ventura-linea pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-xs leading-relaxed text-ventura-texto/60">
            Las imágenes de esta sección son renders del proyecto y de sus amenidades. El espacio
            común se entregó junto con los 30 lotes; el archivo no incluye fotografías de la
            entrega.
          </p>
          <a
            href="#galeria"
            className="inline-flex shrink-0 items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-ventura-oro-texto transition-colors hover:text-ventura-noche"
          >
            Ver todo el archivo
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
