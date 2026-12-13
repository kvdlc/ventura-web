import { ArrowUpRight, Building2, Compass, HardHat } from 'lucide-react'
import { DESARROLLADORES } from '~/data/ventura'
import { EncabezadoSeccion } from '~/components/ventura/comunes'
import { cn } from '~/lib/utils'

const ICONOS = [Building2, HardHat, Compass]

/**
 * Créditos del proyecto: desarrollador, constructora y proyectista, tal como
 * figuran en el plano técnico y en el sitio original. Sin cargos inventados.
 */
export function DesarrolladoresVentura() {
  return (
    <section id="desarrolladores" className="scroll-mt-24 bg-ventura-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="09"
            antetitulo="Desarrolladores"
            titulo="Las manos detrás del proyecto"
            texto="Residencial Ventura fue desarrollado por Blis Corp SAC, construido por Ibadango & Naranjo Constructores Cía. Ltda. y proyectado por el Arq. Sandro Paul Tipan C. Los créditos se conservan tal como figuran en el archivo técnico."
          />
          <p className="shrink-0 font-label text-[9px] font-bold uppercase tracking-[0.14em] text-ventura-texto/40">
            Créditos del archivo · 2023
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {DESARROLLADORES.map((persona, indice) => {
            const Icono = ICONOS[indice] ?? Building2
            return (
              <article
                key={persona.nombre}
                className={cn(
                  'group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ventura-noche/5',
                  indice === 0
                    ? 'border-ventura-oro/50 lg:col-span-1'
                    : 'border-ventura-linea hover:border-ventura-oro/50',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-ventura-oro/15 text-ventura-oro-texto transition-colors duration-300 group-hover:bg-ventura-oro group-hover:text-ventura-noche">
                    <Icono className="size-6" />
                  </span>
                  <span className="rounded-full border border-ventura-linea bg-ventura-papel px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-texto/55">
                    {persona.rol}
                  </span>
                </div>

                <div className="mt-5 flex min-h-[64px] items-center">
                  {persona.logo ? (
                    <img
                      src={persona.logo}
                      alt={`Logo de ${persona.nombre}`}
                      width={1080}
                      height={1080}
                      loading="lazy"
                      className="size-14 rounded-full border border-ventura-linea bg-white object-contain p-1"
                    />
                  ) : (
                    <span className="flex size-14 items-center justify-center rounded-full border border-ventura-oro/40 bg-ventura-papel font-display text-lg font-black tracking-[-0.02em] text-ventura-oro-texto">
                      {persona.monograma}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-ventura-noche">
                  {persona.nombre}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ventura-texto/75">
                  {persona.texto}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-ventura-linea pt-4">
                  <span className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/45">
                    {persona.firma ?? persona.rol}
                  </span>
                  {indice === 0 ? (
                    <a
                      href="https://blis-corp.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-oro-texto transition-colors hover:text-ventura-noche"
                    >
                      blis-corp.com
                      <ArrowUpRight className="size-3" />
                    </a>
                  ) : (
                    <span className="font-display text-[10px] font-bold tracking-[0.14em] text-ventura-oro/50">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 grid gap-4 rounded-[1.4rem] border border-ventura-linea bg-white p-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="font-label text-[9px] font-bold uppercase tracking-[0.16em] text-ventura-oro-texto">
              Nota de archivo
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ventura-texto/75">
              Los créditos de esta sección provienen del plano técnico de junio de 2023 y del sitio
              original del proyecto. No se agregaron cargos, oficinas ni datos de contacto que no
              estuvieran documentados.
            </p>
          </div>
          <a
            href="/documentos/plano-tecnico-lotizacion.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-ventura-linea bg-ventura-papel px-4 py-2.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-ventura-noche transition-colors hover:border-ventura-oro/60 hover:text-ventura-oro-texto"
          >
            Ver el plano técnico
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
