import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Info,
  Maximize2,
  MousePointerClick,
  Ruler,
} from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  LOTES,
  PLANO,
  PRECIO_HISTORICO,
  TOTAL_LOTES,
  lotePorNumero,
} from '~/data/ventura'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { cn } from '~/lib/utils'
import { ContornoTopografico, EncabezadoSeccion } from '~/components/ventura/comunes'

/**
 * Plano de 30 lotes con un hotspot por lote. Al pasar el cursor o tocar un
 * punto se actualiza la ficha del panel derecho con la superficie exacta. Es un
 * plano de archivo: los 30 lotes figuran vendidos y entregados.
 */
export function PlanosVentura() {
  const [seleccionado, setSeleccionado] = useState(1)
  const [resaltado, setResaltado] = useState<number | null>(null)

  const numeroActivo = resaltado ?? seleccionado
  const lote = lotePorNumero(numeroActivo)

  const mover = (delta: number) => {
    const actual = LOTES.findIndex((item) => item.numero === seleccionado)
    const siguiente = (actual + delta + LOTES.length) % LOTES.length
    setSeleccionado(LOTES[siguiente]!.numero)
    setResaltado(null)
  }

  return (
    <section
      id="plano"
      className="relative scroll-mt-24 overflow-hidden bg-ventura-noche py-20 text-white sm:py-28"
    >
      <ContornoTopografico tono="oscuro" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_460px_at_85%_0%,rgba(250,183,27,0.14),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            tono="oscuro"
            numero="02"
            antetitulo="Plano de lotes"
            titulo="30 lotes sobre el aéreo del proyecto"
            texto="La numeración y las superficies del plano de diciembre de 2023. Toca un punto para revisar la ficha histórica de cada lote: del 01 al 30, de 500,00 a 550,67 m²."
          />
          <div className="flex flex-wrap items-center gap-3 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-ventura-oro" />
              {TOTAL_LOTES} de {TOTAL_LOTES} vendidos
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <MousePointerClick className="size-3.5 text-ventura-oro" />
              Lotes interactivos
            </span>
          </div>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-start">
          <div className="min-w-0">
            <div className="rounded-[1.5rem] border border-white/15 bg-white/[0.04] p-2 shadow-2xl shadow-black/20 sm:p-3">
              <div className="flex flex-col gap-2 border-b border-white/10 px-1 pb-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-ventura-oro/15 text-ventura-oro">
                    <Ruler className="size-4" />
                  </span>
                  <div>
                    <p className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      Plano de lotes · {TOTAL_LOTES} lotes
                    </p>
                    <p className="font-label text-[9px] uppercase tracking-[0.1em] text-white/40">
                      01–30 · superficies exactas
                    </p>
                  </div>
                </div>
                <a
                  href={PLANO.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-white/70 transition-colors hover:border-ventura-oro/60 hover:text-ventura-oro"
                >
                  <Maximize2 className="size-3" />
                  Abrir en tamaño completo
                </a>
              </div>

              <div className="mt-2 flex items-center justify-between gap-3 px-1">
                <p className="text-[10px] leading-relaxed text-white/45">
                  Toca un punto del plano para ver su superficie.
                </p>
                <span
                  aria-live="polite"
                  className="shrink-0 rounded-full border border-ventura-oro/50 bg-ventura-oro/10 px-3 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.08em] text-ventura-oro"
                >
                  Lote {lote.codigo} · {formatoM2(lote.area)} m²
                </span>
              </div>

              <div className="mt-2">
                <div className="scroll-fino overflow-x-auto rounded-[1.1rem]">
                  <div className="relative min-w-[820px] overflow-hidden rounded-[1.1rem] bg-ventura-papel sm:min-w-0">
                    <img
                      src={PLANO.src}
                      alt={PLANO.alt}
                      width={PLANO.ancho}
                      height={PLANO.alto}
                      loading="lazy"
                      className="block h-auto w-full"
                    />

                    {LOTES.map((item) => {
                      const punto = PLANO.puntos[item.numero]
                      if (!punto) return null
                      const activo = item.numero === numeroActivo
                      return (
                        <button
                          key={item.numero}
                          type="button"
                          data-lote={item.numero}
                          onClick={() => setSeleccionado(item.numero)}
                          onMouseEnter={() => setResaltado(item.numero)}
                          onMouseLeave={() => setResaltado(null)}
                          onFocus={() => setResaltado(item.numero)}
                          onBlur={() => setResaltado(null)}
                          aria-label={`Lote ${item.codigo}: ${formatoM2(item.area)} m², vendido y entregado`}
                          aria-pressed={item.numero === seleccionado}
                          title={`Lote ${item.codigo} · ${formatoM2(item.area)} m² · Vendido`}
                          style={{ left: `${punto.x}%`, top: `${punto.y}%` }}
                          className={cn(
                            'absolute z-10 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 text-[8px] font-black tabular-nums shadow-[0_2px_8px_rgba(0,0,0,0.45)] hotspot-lote transition-all duration-200 sm:size-7 sm:text-[9px]',
                            activo
                              ? 'scale-125 bg-ventura-oro text-ventura-noche ring-2 ring-white'
                              : 'bg-ventura-noche text-white hover:scale-125 hover:bg-ventura-oro hover:text-ventura-noche',
                          )}
                        >
                          {item.numero}
                        </button>
                      )
                    })}

                    <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/40 bg-ventura-noche/85 px-3 py-1.5 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                      Plano de lotes · {TOTAL_LOTES}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3">
                <p className="text-[10px] leading-relaxed text-white/45">{PLANO.descripcion}</p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/60 sm:hidden">
                  Desliza para recorrer
                  <ArrowDown className="size-3" />
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45">
              <span className="inline-flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-ventura-noche text-white ring-1 ring-white/60">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Lote vendido y entregado
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-5 rounded-full border border-white bg-ventura-oro" />
                Lote seleccionado
              </span>
              <span className="hidden sm:inline">Numeración y superficies del plano oficial</span>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-[1.4rem] border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-label text-[9px] font-bold uppercase tracking-[0.18em] text-ventura-oro">
                    Lote seleccionado
                  </p>
                  <p
                    data-testid="lote-seleccionado"
                    className="mt-1 font-display text-[3.4rem] font-black leading-[0.85] tracking-[-0.05em] text-white"
                  >
                    {lote.codigo}
                  </p>
                </div>
                <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-ventura-oro/40 bg-ventura-oro/15 px-2.5 py-1.5 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-oro">
                  <Check className="size-3" strokeWidth={3} />
                  Vendido
                </span>
              </div>

              <p className="mt-3 font-display text-2xl font-bold text-white">
                {formatoM2(lote.area)}{' '}
                <span className="text-base font-semibold text-white/55">m²</span>
              </p>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Precio histórico</dt>
                  <dd className="font-display text-lg font-bold text-ventura-oro">
                    {formatoMoneda(PRECIO_HISTORICO)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Referencia</dt>
                  <dd className="text-right font-semibold text-white/85">Lista de lanzamiento</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Estado</dt>
                  <dd className="font-semibold text-white">Vendido y entregado</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Superficie</dt>
                  <dd className="font-semibold text-white/85">{formatoM2(lote.area)} m²</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Plano</dt>
                  <dd className="text-right font-semibold text-white/70">Diciembre 2023</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => mover(-1)}
                  aria-label="Lote anterior"
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-ventura-oro hover:text-ventura-oro"
                >
                  <ArrowRight className="size-4 rotate-180" />
                </button>
                <div className="flex-1 text-center font-label text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
                  {lote.numero} / {LOTES.length}
                </div>
                <button
                  type="button"
                  onClick={() => mover(1)}
                  aria-label="Lote siguiente"
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-ventura-oro hover:text-ventura-oro"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>

              <a
                href="#ficha"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12px] font-bold text-ventura-noche transition-colors duration-300 hover:bg-ventura-oro"
              >
                Ver en la ficha histórica
                <ArrowDown className="size-3.5" />
              </a>

              <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-label text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
                  Resumen del plano
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                  {TOTAL_LOTES} lotes · {formatoM2(AREA_TOTAL)} m² · promedio{' '}
                  {formatoM2(AREA_PROMEDIO)} m² · rango {formatoM2(AREA_MINIMA)}–
                  {formatoM2(AREA_MAXIMA)} m².
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[1.4rem] border border-ventura-oro/25 bg-ventura-oro/10 p-4">
              <p className="flex items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[0.12em] text-ventura-oro">
                <Info className="size-3.5" />
                Marcado original
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                El amarillo del plano forma parte del marcado original de diciembre de 2023. Hoy
                los 30 lotes están vendidos y entregados.
              </p>
            </div>

            <div className="mt-4 grid gap-2">
              <a
                href="/documentos/plano-tecnico-lotizacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold text-white/65 transition-colors hover:border-ventura-oro/40 hover:text-white"
              >
                <FileText className="size-3.5 shrink-0 text-ventura-oro" />
                Plano técnico completo (PDF)
                <ArrowUpRight className="ml-auto size-3.5" />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-1.5 px-1 pt-1 font-label text-[10px] font-semibold text-white/45 transition-colors hover:text-white"
              >
                ¿Buscas el próximo proyecto?
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
