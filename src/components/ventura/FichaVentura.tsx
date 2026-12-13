import { useState } from 'react'
import {
  BadgeCheck,
  Check,
  FileText,
  Info,
  KeyRound,
  Layers,
  Ruler,
  ScrollText,
} from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  DOCUMENTOS,
  LOTES,
  LOTES_VENDIDOS,
  PRECIO_HISTORICO,
  RANGOS,
  TOTAL_LOTES,
  enRango,
  type RangoId,
} from '~/data/ventura'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { DatoArchivo, EncabezadoSeccion, SelloEntregado } from '~/components/ventura/comunes'
import { cn } from '~/lib/utils'

/**
 * Ficha histórica: los 30 lotes con su superficie exacta, la referencia de
 * precio de lanzamiento y el estado final. Se puede filtrar por rango de
 * superficie.
 */
export function FichaVentura() {
  const [filtro, setFiltro] = useState<RangoId>('todos')
  const visibles = LOTES.filter((lote) => enRango(lote.area, filtro))
  const areaVisible = Math.round(visibles.reduce((total, lote) => total + lote.area, 0) * 100) / 100

  return (
    <section id="ficha" className="scroll-mt-24 bg-ventura-hueso py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="03"
            antetitulo="Ficha histórica"
            titulo={
              <>
                Los 30 lotes,
                <br className="hidden sm:block" /> uno por uno
              </>
            }
            texto="La ficha comercial del proyecto: cada lote con su superficie exacta, la referencia histórica de USD 85.000 y su estado final. Los 30 figuran como vendidos y entregados."
          />
          <div className="shrink-0">
            <SelloEntregado />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="border border-ventura-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes en total" />
          </div>
          <div className="border border-ventura-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor={`${formatoM2(AREA_TOTAL)} m²`} etiqueta="de lotes" />
          </div>
          <div className="border border-ventura-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor={formatoMoneda(PRECIO_HISTORICO)} etiqueta="referencia histórica" />
          </div>
          <div className="border border-ventura-linea bg-white p-4 sm:p-5">
            <DatoArchivo valor="100 %" etiqueta="vendido y entregado" />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {RANGOS.map((rango) => (
            <button
              key={rango.id}
              type="button"
              onClick={() => setFiltro(rango.id)}
              aria-pressed={filtro === rango.id}
              className={cn(
                'flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-200',
                filtro === rango.id
                  ? 'border-ventura-oro bg-ventura-oro text-ventura-noche'
                  : 'border-ventura-linea bg-ventura-papel/60 hover:border-ventura-oro/70',
              )}
            >
              <div className="min-w-0">
                <p
                  className={cn(
                    'truncate font-display text-sm font-bold',
                    filtro === rango.id ? 'text-ventura-noche' : 'text-ventura-noche',
                  )}
                >
                  {rango.nombre}
                </p>
                <p
                  className={cn(
                    'mt-0.5 text-[11px]',
                    filtro === rango.id ? 'text-ventura-noche/70' : 'text-ventura-texto/60',
                  )}
                >
                  {rango.cantidad} {rango.cantidad === 1 ? 'lote' : 'lotes'} ·{' '}
                  {formatoM2(rango.total)} m²
                </p>
              </div>
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full',
                  filtro === rango.id
                    ? 'bg-ventura-noche/15 text-ventura-noche'
                    : 'bg-ventura-oro/15 text-ventura-oro-texto',
                )}
              >
                <Layers className="size-4" />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-hidden border border-ventura-linea bg-white shadow-[0_20px_60px_-45px_rgba(23,29,37,0.4)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ventura-linea px-4 py-3.5 sm:px-5">
            <div>
              <p className="font-display text-sm font-bold text-ventura-noche">
                Ficha de lotes · {TOTAL_LOTES} registros
              </p>
              <p className="mt-0.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-ventura-texto/45">
                Referencia histórica {formatoMoneda(PRECIO_HISTORICO)} · {LOTES_VENDIDOS} de{' '}
                {TOTAL_LOTES} vendidos
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {RANGOS.map((rango) => (
                <button
                  key={rango.id}
                  type="button"
                  onClick={() => setFiltro(rango.id)}
                  aria-pressed={filtro === rango.id}
                  className={cn(
                    'rounded-full border px-3 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-200',
                    filtro === rango.id
                      ? 'border-ventura-oro bg-ventura-oro text-ventura-noche'
                      : 'border-ventura-linea bg-white text-ventura-texto/65 hover:border-ventura-oro/60 hover:text-ventura-oro-texto',
                  )}
                >
                  {rango.nombre}
                </button>
              ))}
            </div>
          </div>

          <div className="scroll-fino overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">
                Ficha histórica de los 30 lotes de Residencial Ventura: número, superficie, precio
                histórico de referencia y estado
              </caption>
              <thead className="bg-ventura-noche text-white">
                <tr>
                  <th
                    scope="col"
                    className="px-2 py-3 font-label text-[9px] font-bold uppercase tracking-[0.12em] sm:px-5 sm:text-[10px]"
                  >
                    Lote
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3 text-right font-label text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]"
                  >
                    Superficie
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3 text-right font-label text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]"
                  >
                    Precio ref.
                  </th>
                  <th
                    scope="col"
                    className="px-2 py-3 text-right font-label text-[9px] font-bold uppercase tracking-[0.12em] sm:px-5 sm:text-[10px]"
                  >
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ventura-linea/80">
                {visibles.map((lote, indice) => (
                  <tr
                    key={lote.numero}
                    className={cn(
                      'fila-ficha transition-colors duration-200',
                      indice % 2 === 1 ? 'bg-ventura-papel/40' : 'bg-white',
                    )}
                  >
                    <th scope="row" className="px-2 py-2.5 font-normal sm:px-5">
                      <span className="inline-flex items-center gap-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ventura-oro/15 font-display text-[10px] font-extrabold text-ventura-oro-texto sm:size-8 sm:text-[11px]">
                          {lote.codigo}
                        </span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums text-ventura-texto sm:px-3">
                      {formatoM2(lote.area)} m²
                    </td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-semibold tabular-nums text-ventura-noche sm:px-3">
                      {formatoMoneda(lote.precio)}
                    </td>
                    <td className="px-2 py-2.5 text-right sm:px-5">
                      <span
                        className="inline-flex size-6 items-center justify-center rounded-full bg-ventura-oro/20 text-ventura-oro-texto sm:hidden"
                        aria-label="Vendido"
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="hidden items-center gap-1 rounded-full bg-ventura-oro/20 px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.08em] text-ventura-oro-texto sm:inline-flex">
                        <Check className="size-2.5" strokeWidth={3} />
                        Vendido
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-ventura-papel">
                <tr>
                  <th
                    scope="row"
                    className="px-2 py-3 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-ventura-noche sm:px-5"
                  >
                    {visibles.length} lotes
                  </th>
                  <td className="px-2 py-3 text-right font-bold tabular-nums text-ventura-noche sm:px-3">
                    {formatoM2(areaVisible)} m²
                  </td>
                  <td className="px-2 py-3 text-right font-bold tabular-nums text-ventura-noche sm:px-3">
                    {formatoMoneda(PRECIO_HISTORICO)}
                  </td>
                  <td className="px-2 py-3 text-right sm:px-5">
                    <span className="font-label text-[9px] font-bold uppercase tracking-[0.08em] text-ventura-oro-texto">
                      100 % vendido
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-3 rounded-lg border border-ventura-oro/35 bg-ventura-oro-suave p-5 sm:flex-row sm:items-start">
            <Info className="mt-0.5 size-5 shrink-0 text-ventura-oro-texto" />
            <div>
              <p className="text-sm font-bold text-ventura-noche">
                Precio histórico, no disponibilidad actual
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ventura-texto/80">
                El sitio original publicó una referencia de {formatoMoneda(PRECIO_HISTORICO)} sin
                desglose por lote. Se conserva como precio histórico de lista; los 30 lotes están
                vendidos y entregados.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-ventura-linea bg-white p-5 sm:flex-row sm:items-start">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ventura-oro/20 text-ventura-oro-texto">
              <BadgeCheck className="size-3.5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ventura-noche">
                {formatoM2(AREA_TOTAL)} m² de superficie vendible
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ventura-texto/80">
                La suma de los 30 lotes da {formatoM2(AREA_TOTAL)} m², con un promedio de{' '}
                {formatoM2(AREA_PROMEDIO)} m². El rango va de {formatoM2(AREA_MINIMA)} m² (lote 5)
                a {formatoM2(AREA_MAXIMA)} m² (lote 26).
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-ventura-linea bg-white p-5 sm:flex-row sm:items-start">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ventura-oro/20 text-ventura-oro-texto">
              <KeyRound className="size-3.5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ventura-noche">Proyecto cerrado</p>
              <p className="mt-1 text-sm leading-relaxed text-ventura-texto/80">
                Los 30 lotes se vendieron y entregaron. No hay disponibilidad ni reservas; el
                formulario de esta web es para el próximo proyecto de la marca.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-ventura-texto/40">
          <Ruler className="size-3.5 text-ventura-oro-texto" />
          Superficies exactas del cuadro de áreas · plano técnico, junio 2023
        </p>

        {/* Documentos del archivo */}
        <div className="mt-12 border-t border-ventura-linea pt-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.18em] text-ventura-oro-texto">
                Archivo técnico
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ventura-noche">
                Documentos del proyecto
              </h3>
            </div>
            <p className="flex items-center gap-2 text-[11px] text-ventura-texto/55">
              <ScrollText className="size-3.5 text-ventura-oro-texto" />
              PDFs originales conservados para consulta
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DOCUMENTOS.map((documento) => (
              <a
                key={documento.archivo}
                href={documento.archivo}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-ventura-linea bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ventura-oro/70 hover:shadow-lg hover:shadow-ventura-noche/5"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-ventura-oro/15 text-ventura-oro-texto transition-colors group-hover:bg-ventura-oro group-hover:text-ventura-noche">
                  <FileText className="size-4" />
                </span>
                <span className="mt-3 font-display text-sm font-bold leading-snug text-ventura-noche">
                  {documento.titulo}
                </span>
                <span className="mt-1.5 flex-1 text-[11px] leading-relaxed text-ventura-texto/65">
                  {documento.descripcion}
                </span>
                <span className="mt-3 font-label text-[9px] font-bold uppercase tracking-[0.08em] text-ventura-texto/40">
                  {documento.meta}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
