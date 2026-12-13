import {
  ArrowRight,
  Check,
  Droplets,
  KeyRound,
  MapPin,
  PlugZap,
  Quote,
  Radio,
  Ruler,
  Trees,
} from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PREDIO,
  AREA_PROMEDIO,
  AREA_TOTAL,
  AREA_VERDE,
  AREA_VIAS,
  AREAS_PREDIO,
  CRONOLOGIA,
  LANZAMIENTO,
  PRECIO_HISTORICO,
  SERVICIOS,
  TOTAL_LOTES,
} from '~/data/ventura'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { ICONOS_SERVICIO } from '~/components/ventura/Iconos'
import {
  ContornoTopografico,
  DatoArchivo,
  EncabezadoSeccion,
  ListaChecks,
} from '~/components/ventura/comunes'

const PILARES = [
  {
    icono: Ruler,
    titulo: 'Lotes de 500 m²',
    texto: `Treinta lotes de ${formatoM2(AREA_MINIMA)} a ${formatoM2(AREA_MAXIMA)} m², con un promedio de ${formatoM2(AREA_PROMEDIO)} m².`,
  },
  {
    icono: Trees,
    titulo: 'Un entorno de valle',
    texto:
      'El predio está en el Sector San Fernando, en el valle de Sangolquí, con áreas verdes y una faja de protección de quebrada.',
  },
  {
    icono: KeyRound,
    titulo: 'Un proyecto cerrado',
    texto:
      'Los 30 lotes se vendieron y se entregaron. La web conserva la memoria del proyecto, no una oferta vigente.',
  },
]

const ENTIDADES = [
  { icono: Droplets, texto: 'Agua y alcantarillado' },
  { icono: PlugZap, texto: 'Red eléctrica' },
  { icono: Radio, texto: 'Red telefónica' },
]

/**
 * El proyecto: la ficha técnica, el terreno, el cuadro de áreas, los servicios
 * documentados y la cronología. No vende lotes: cuenta lo que se construyó y
 * cómo se cerró.
 */
export function ProyectoVentura() {
  return (
    <section
      id="proyecto"
      className="relative scroll-mt-24 overflow-hidden bg-ventura-papel py-20 sm:py-28"
    >
      <ContornoTopografico className="opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <EncabezadoSeccion
              numero="01"
              antetitulo="El proyecto"
              titulo={
                <>
                  Treinta lotes,
                  <br className="hidden sm:block" /> una comunidad entregada.
                </>
              }
              texto="Residencial Ventura se desarrolló en el Sector San Fernando, parroquia Selva Alegre, cantón Rumiñahui, Sangolquí. Un predio de 31.134,43 m² sobre el valle, con 30 lotes y el espacio común resuelto."
            />

            <div className="mt-7">
              <ListaChecks
                items={[
                  `${TOTAL_LOTES} lotes numerados del 01 al 30, de ${formatoM2(AREA_MINIMA)} a ${formatoM2(AREA_MAXIMA)} m²`,
                  `${formatoM2(AREA_TOTAL)} m² de superficie vendible y ${formatoM2(AREA_PROMEDIO)} m² de promedio por lote`,
                  `${formatoM2(AREA_VERDE)} m² de áreas verdes y comunales; ${formatoM2(AREA_VIAS)} m² de vías proyectadas`,
                  'Agua potable y alcantarillado, energía eléctrica, red telefónica y cableado subterráneo',
                  'Proyecto vendido y entregado: los 30 lotes tienen propietario',
                ]}
              />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="morado" size="lg" className="group">
                <a href="#plano">
                  Ver el plano de lotes
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="contorno" size="lg">
                <a href="#galeria">Explorar la galería</a>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-ventura-linea pt-7">
              <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes" />
              <DatoArchivo valor={formatoM2(AREA_TOTAL)} etiqueta="m² vendibles" />
              <DatoArchivo valor={formatoM2(AREA_PREDIO)} etiqueta="m² de predio" />
              <DatoArchivo valor="100 %" etiqueta="entregado" />
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-3">
                <figure className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[1.4rem] bg-ventura-noche">
                  <img
                    src="/img/ventura/masterplan.jpg"
                    alt="Vista aérea maestra del conjunto Residencial Ventura en Sangolquí"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ventura-noche/90 via-ventura-noche/5 to-transparent"
                  />
                  <figcaption className="absolute inset-x-4 bottom-3">
                    <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-ventura-oro">
                      Vista aérea maestra
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                      Los 30 lotes y las vías internas, sobre el valle
                    </p>
                  </figcaption>
                </figure>

                <figure className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-ventura-noche">
                  <img
                    src="/img/ventura/obra-06.jpg"
                    alt="Vista aérea general del predio de Residencial Ventura en 2023"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ventura-noche/85 via-transparent to-transparent"
                  />
                  <figcaption className="absolute inset-x-3 bottom-3">
                    <p className="font-label text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
                      Registro de obra
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-white">
                      Aéreo general · 2023
                    </p>
                  </figcaption>
                </figure>

                <figure className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-ventura-noche">
                  <img
                    src="/img/ventura/obra-08.jpg"
                    alt="Equipo de obra y topografía de Residencial Ventura"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ventura-noche/80 via-transparent to-transparent"
                  />
                  <figcaption className="absolute inset-x-3 bottom-3">
                    <p className="font-label text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
                      Archivo de obra
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-white">
                      Equipo y topografía
                    </p>
                  </figcaption>
                </figure>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-ventura-linea">
                <div className="bg-ventura-hueso px-3 py-3 text-center">
                  <p className="font-display text-lg font-extrabold leading-none text-ventura-noche">
                    {formatoM2(AREA_MINIMA)}
                    <span className="ml-1 text-[10px] font-bold text-ventura-oro-texto">m²</span>
                  </p>
                  <p className="mt-1 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/55">
                    lote mínimo
                  </p>
                </div>
                <div className="bg-ventura-hueso px-3 py-3 text-center">
                  <p className="font-display text-lg font-extrabold leading-none text-ventura-noche">
                    {formatoM2(AREA_MAXIMA)}
                    <span className="ml-1 text-[10px] font-bold text-ventura-oro-texto">m²</span>
                  </p>
                  <p className="mt-1 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/55">
                    lote máximo
                  </p>
                </div>
                <div className="bg-ventura-hueso px-3 py-3 text-center">
                  <p className="font-display text-base font-extrabold leading-none text-ventura-noche sm:text-lg">
                    {formatoM2(AREA_PROMEDIO)}
                    <span className="ml-1 text-[10px] font-bold text-ventura-oro-texto">m²</span>
                  </p>
                  <p className="mt-1 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-ventura-texto/55">
                    promedio
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Cita original del sitio, conservada como memoria del proyecto. */}
        <Reveal className="mt-16">
          <figure className="relative overflow-hidden rounded-[1.6rem] border border-ventura-oro/25 bg-ventura-hueso p-6 sm:p-10">
            <Quote
              className="absolute right-6 top-6 size-14 text-ventura-oro/20"
              aria-hidden="true"
            />
            <blockquote className="max-w-4xl">
              <p className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-ventura-noche sm:text-2xl">
                “Nuestros lotes, de generosas dimensiones, te brindarán espacio más que suficiente
                para crear la casa de tus sueños, rodeado de lujosas comodidades y un entorno
                natural incomparable.”
              </p>
              <figcaption className="mt-4 font-label text-[10px] font-bold uppercase tracking-[0.18em] text-ventura-oro-texto">
                Texto original del sitio · Residencial Ventura, 2023
              </figcaption>
            </blockquote>
          </figure>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {PILARES.map((pilar, indice) => (
            <Reveal key={pilar.titulo} delay={indice * 0.08}>
              <div className="group h-full border-t-2 border-ventura-oro/40 pt-5 transition-colors duration-300 hover:border-ventura-oro">
                <pilar.icono className="size-5 text-ventura-oro-texto" />
                <h3 className="mt-3 font-display text-base font-bold text-ventura-noche">
                  {pilar.titulo}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ventura-texto/80">
                  {pilar.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Cuadro de áreas + servicios */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="overflow-hidden rounded-[1.4rem] border border-ventura-linea bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-ventura-linea px-5 py-4">
              <div>
                <p className="font-label text-[9px] font-bold uppercase tracking-[0.16em] text-ventura-oro-texto">
                  Cuadro general de áreas
                </p>
                <p className="mt-1 font-display text-sm font-bold text-ventura-noche">
                  Predio de {formatoM2(AREA_PREDIO)} m²
                </p>
              </div>
              <span className="rounded-full border border-ventura-linea bg-ventura-papel px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-texto/55">
                Plano · jun 2023
              </span>
            </div>

            <dl className="divide-y divide-ventura-linea/80">
              {AREAS_PREDIO.map((fila) => (
                <div
                  key={fila.nombre}
                  className={
                    fila.destacada
                      ? 'flex items-center justify-between gap-4 bg-ventura-papel px-5 py-3'
                      : 'flex items-center justify-between gap-4 px-5 py-2.5'
                  }
                >
                  <dt
                    className={
                      fila.destacada
                        ? 'text-[11px] font-bold uppercase tracking-[0.08em] text-ventura-noche'
                        : 'text-xs text-ventura-texto/75'
                    }
                  >
                    {fila.nombre}
                  </dt>
                  <dd className="flex shrink-0 items-baseline gap-3 tabular-nums">
                    <span
                      className={
                        fila.destacada
                          ? 'font-display text-sm font-extrabold text-ventura-noche'
                          : 'text-xs font-semibold text-ventura-noche'
                      }
                    >
                      {formatoM2(fila.area)} m²
                    </span>
                    <span className="w-12 text-right text-[10px] text-ventura-texto/45">
                      {fila.porcentaje}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="border-t border-ventura-linea bg-ventura-papel/60 px-5 py-3 text-[10px] leading-relaxed text-ventura-texto/55">
              Cifras transcritas del cuadro general del plano técnico. El desglose de vías y área
              verde suma 31.192,87 m², mientras que el total oficial del predio es 31.134,43 m²:
              una diferencia de 58,44 m² (0,19 %) que se conserva tal como figura en el documento.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {SERVICIOS.map((servicio, indice) => {
              const Icono = ICONOS_SERVICIO[servicio.icono]
              return (
                <article
                  key={servicio.titulo}
                  className="group flex flex-1 items-start gap-4 rounded-[1.2rem] border border-ventura-linea bg-ventura-hueso p-5 transition-colors duration-300 hover:border-ventura-oro/60"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ventura-oro/15 text-ventura-oro-texto transition-colors duration-300 group-hover:bg-ventura-oro group-hover:text-ventura-noche">
                    <Icono className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-sm font-bold text-ventura-noche">
                        {servicio.titulo}
                      </h3>
                      <span className="rounded-full border border-ventura-linea bg-white px-2 py-0.5 font-label text-[8px] font-bold uppercase tracking-[0.1em] text-ventura-texto/55">
                        {servicio.entidad}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ventura-texto/75">
                      {servicio.texto}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-oro-texto">
                      <Check className="size-3" strokeWidth={3} />
                      Documentado en el archivo
                    </span>
                  </div>
                  <span className="ml-auto hidden font-display text-[10px] font-bold tracking-[0.14em] text-ventura-oro/50 sm:block">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                </article>
              )
            })}
          </div>
        </div>

        {/* Cronología documentada */}
        <div className="mt-14 rounded-[1.4rem] border border-ventura-linea bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.18em] text-ventura-oro-texto">
                Memoria del proyecto
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-ventura-noche">
                La cronología documentada de 2023
              </h3>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-ventura-texto/55">
              La fecha de entrega no quedó registrada en el archivo. La cronología termina con las
              factibilidades de agua y alcantarillado.
            </p>
          </div>

          <ol className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {CRONOLOGIA.map((hito) => (
              <li key={hito.fecha} className="relative border-l-2 border-ventura-oro/50 pl-4">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 size-2 rounded-full bg-ventura-oro ring-4 ring-white"
                />
                <p className="font-label text-[9px] font-bold uppercase tracking-[0.14em] text-ventura-oro-texto">
                  {hito.fecha}
                </p>
                <p className="mt-1 text-xs font-semibold leading-snug text-ventura-noche">
                  {hito.titulo}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Ficha de lanzamiento */}
        <div className="mt-14 overflow-hidden rounded-[1.5rem] bg-ventura-noche text-white">
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-ventura-oro">
                Ficha de lanzamiento
              </p>
              <p className="mt-3 max-w-xl font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
                Precio histórico, no una oferta vigente.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
                Los 30 lotes se vendieron. La web conserva la referencia de lista con la que se
                lanzó el proyecto: {formatoMoneda(PRECIO_HISTORICO)}, sin desglose público por
                lote.
              </p>
              <a
                href="#ficha"
                className="mt-5 inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-ventura-oro transition-colors hover:text-white"
              >
                Ver la ficha histórica completa
                <ArrowRight className="size-3.5" />
              </a>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-3">
              {LANZAMIENTO.map((dato) => (
                <div key={dato.etiqueta} className="bg-ventura-noche px-4 py-4">
                  <dt className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                    {dato.etiqueta}
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-extrabold leading-tight text-white">
                    {dato.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 px-6 py-3.5 font-label text-[9px] font-bold uppercase tracking-[0.14em] text-white/40 sm:px-9">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-3.5 text-ventura-oro" />
              Sector San Fernando · Sangolquí
            </span>
            <span>30 lotes · {formatoM2(AREA_TOTAL)} m²</span>
            <span>Vendido y entregado · 100 %</span>
          </div>
        </div>
      </div>
    </section>
  )
}
