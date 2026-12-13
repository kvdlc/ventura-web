import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  ImageIcon,
  Info,
  X,
} from 'lucide-react'
import { CATEGORIAS, GALERIA, type CategoriaGaleria } from '~/data/ventura'
import { cn } from '~/lib/utils'
import { EncabezadoSeccion } from '~/components/ventura/comunes'
import { Recorrido360 } from '~/components/ventura/Recorrido360'

const ETIQUETA_CATEGORIA: Record<CategoriaGaleria, string> = {
  aereos: 'Aéreo',
  obra: 'Obra',
  renders: 'Render',
  amenidades: 'Amenidad',
  planos: 'Plano',
}

/**
 * Galería del archivo con visor y recorrido 360. Para sumar una foto alcanza
 * con agregar una entrada a `GALERIA` en `src/data/ventura.ts`: la grilla, el
 * contador y el visor se actualizan solos.
 */
export function GaleriaVentura() {
  const [categoria, setCategoria] = useState<CategoriaGaleria | 'todas'>('todas')
  const [indice, setIndice] = useState<number | null>(null)

  const visibles = useMemo(
    () => (categoria === 'todas' ? GALERIA : GALERIA.filter((foto) => foto.categoria === categoria)),
    [categoria],
  )
  const abierto = indice !== null
  const foto = indice !== null ? visibles[indice] : undefined

  const cerrar = useCallback(() => setIndice(null), [])
  const anterior = useCallback(
    () =>
      setIndice((actual) =>
        actual === null ? null : (actual - 1 + visibles.length) % visibles.length,
      ),
    [visibles.length],
  )
  const siguiente = useCallback(
    () => setIndice((actual) => (actual === null ? null : (actual + 1) % visibles.length)),
    [visibles.length],
  )

  useEffect(() => {
    if (!abierto) return
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'ArrowLeft') anterior()
      if (evento.key === 'ArrowRight') siguiente()
      if (evento.key === 'Escape') cerrar()
    }
    window.addEventListener('keydown', alTeclear)
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', alTeclear)
      document.body.style.overflow = overflowPrevio
    }
  }, [abierto, anterior, siguiente, cerrar])

  return (
    <section id="galeria" className="scroll-mt-24 bg-ventura-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="05"
            antetitulo="Galería"
            titulo="El archivo del proyecto"
            texto="Aéreos y registros de obra de 2023, los renders del proyecto, las amenidades y los planos. Un archivo visual del proyecto cerrado."
          />
          <p className="flex shrink-0 items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-ventura-texto/55">
            <ImageIcon className="size-3.5 text-ventura-oro-texto" />
            {GALERIA.length} piezas · archivo oficial
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {CATEGORIAS.map((item) => {
            const cantidad =
              item.id === 'todas'
                ? GALERIA.length
                : GALERIA.filter((foto) => foto.categoria === item.id).length
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCategoria(item.id)
                  setIndice(null)
                }}
                aria-pressed={categoria === item.id}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.1em] transition-colors duration-200',
                  categoria === item.id
                    ? 'border-ventura-noche bg-ventura-noche text-white'
                    : 'border-ventura-linea bg-white text-ventura-texto/65 hover:border-ventura-oro/60 hover:text-ventura-oro-texto',
                )}
              >
                {item.nombre}
                <span
                  className={cn(
                    'text-[9px] tabular-nums',
                    categoria === item.id ? 'text-ventura-oro' : 'text-ventura-texto/35',
                  )}
                >
                  {String(cantidad).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        {/* Recorrido 360 dentro de la galería. */}
        <Recorrido360 />

        <div className="mt-8 grid auto-rows-[200px] grid-cols-2 gap-2 sm:auto-rows-[260px] sm:gap-3 lg:grid-cols-3">
          {visibles.map((item, posicion) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setIndice(posicion)}
              className={cn(
                'group relative block h-full w-full overflow-hidden rounded-[1.2rem] border border-ventura-linea bg-ventura-noche text-left shadow-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-ventura-oro/60 hover:shadow-2xl hover:shadow-ventura-noche/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ventura-oro focus-visible:ring-offset-2',
                item.clase,
              )}
              aria-label={`Ampliar: ${item.titulo}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                style={{ objectPosition: item.posicion }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ventura-noche via-ventura-noche/20 to-transparent"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ventura-noche/50 px-2.5 py-1 font-label text-[8px] font-bold uppercase tracking-[0.1em] text-white/85 backdrop-blur sm:text-[9px] sm:tracking-[0.12em]">
                {ETIQUETA_CATEGORIA[item.categoria]}
                <span className="text-white/40">·</span>
                {String(posicion + 1).padStart(2, '0')}
              </span>
              <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full border border-white/30 bg-ventura-noche/55 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-3.5" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span className="block font-display text-[13px] font-bold leading-tight text-white sm:text-base">
                  {item.titulo}
                </span>
                <span className="mt-1 hidden line-clamp-2 text-[11px] leading-relaxed text-white/65 sm:block">
                  {item.descripcion}
                </span>
              </span>
            </button>
          ))}

          <a
            href="#contacto"
            className="group relative col-span-2 flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[0.9rem] bg-ventura-oro p-5 text-ventura-noche shadow-lg shadow-ventura-oro/20 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-ventura-oro-claro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ventura-oro focus-visible:ring-offset-2 sm:col-span-1 sm:min-h-[260px] sm:rounded-[1.2rem]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full border border-ventura-noche/15"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-8 size-40 rounded-full border border-ventura-noche/10"
            />
            <span className="font-label text-[9px] font-bold uppercase tracking-[0.18em] text-ventura-noche/60">
              Próximo proyecto
            </span>
            <span>
              <span className="block font-display text-xl font-extrabold leading-tight">
                ¿Quieres un lote en la siguiente etapa?
              </span>
              <span className="mt-2 inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.1em] text-ventura-noche/75">
                Déjanos tus datos
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </span>
          </a>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-ventura-oro/30 bg-ventura-oro-suave/60 p-4 sm:flex-row sm:items-start">
          <Info className="mt-0.5 size-4 shrink-0 text-ventura-oro-texto" />
          <p className="text-[11px] leading-relaxed text-ventura-texto/75">
            <span className="font-bold text-ventura-noche">Sobre estas imágenes:</span> el archivo
            no incluye fotografías de la entrega. Los aéreos y registros de obra son de 2023; los
            exteriores, las viviendas y las amenidades son renders del proyecto. Los dos recorridos
            360 también son renders equirectangulares. Se conservan tal como se publicaron, sin
            recreaciones ni imágenes de otros proyectos.
          </p>
        </div>
      </div>

      {/* Visor */}
      {foto ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-ventura-noche/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Visor de la galería: ${foto.titulo}`}
          onClick={cerrar}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-6">
            <div className="min-w-0">
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.16em] text-ventura-oro">
                {ETIQUETA_CATEGORIA[foto.categoria]}
              </p>
              <p className="truncate font-display text-sm font-bold sm:text-base">{foto.titulo}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs tabular-nums text-white/55">
                {String((indice ?? 0) + 1).padStart(2, '0')} / {visibles.length}
              </span>
              <a
                href={foto.src}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(evento) => evento.stopPropagation()}
                aria-label="Abrir la imagen en tamaño completo"
                className="hidden size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
              >
                <ArrowUpRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={cerrar}
                aria-label="Cerrar el visor"
                className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ventura-oro"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div
            className="flex flex-1 items-center justify-center gap-2 px-2 pb-4 sm:gap-4 sm:px-6"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              onClick={anterior}
              aria-label="Foto anterior"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:size-11"
            >
              <ChevronLeft className="size-5" />
            </button>

            <figure className="flex min-w-0 flex-1 flex-col items-center">
              <img
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
              <figcaption className="mt-3 max-w-2xl text-center">
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  {foto.titulo}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/60 sm:text-xs">
                  {foto.descripcion}
                </p>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={siguiente}
              aria-label="Foto siguiente"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:size-11"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <p className="pb-4 text-center font-label text-[10px] uppercase tracking-[0.14em] text-white/30">
            Usa las flechas para recorrer · Esc para cerrar
          </p>
        </div>
      ) : null}
    </section>
  )
}
