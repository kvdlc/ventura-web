import { ArrowDown, ArrowRight, MapPin, Ruler, ShieldCheck, Trees } from 'lucide-react'
import { assets } from '~/data/assets'
import { sitio } from '~/data/site'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PREDIO,
  AREA_PROMEDIO,
  AREA_TOTAL,
  LOTES_VENDIDOS,
  PRECIO_HISTORICO,
  TOTAL_LOTES,
} from '~/data/ventura'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { SelloEntregado } from '~/components/ventura/comunes'

const DATOS_HERO = [
  { valor: String(TOTAL_LOTES), etiqueta: 'lotes 01–30' },
  { valor: `${formatoM2(AREA_TOTAL)} m²`, etiqueta: 'vendibles' },
  { valor: `${formatoM2(AREA_PREDIO)} m²`, etiqueta: 'predio total' },
  { valor: `${formatoM2(AREA_PROMEDIO)} m²`, etiqueta: 'promedio por lote' },
  { valor: '100 %', etiqueta: 'vendido y entregado' },
]

/**
 * Hero de archivo: el render del ingreso, el logo de la marca, la ubicación y
 * el sello "Proyecto vendido y entregado". No hay llamada a la venta ni
 * selector de disponibilidad.
 */
export function HeroVentura() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ventura-noche pt-20 text-white"
    >
      <img
        src={assets.hero}
        alt="Render de archivo del ingreso principal de Residencial Ventura en Sangolquí"
        width={1800}
        height={1013}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[58%_45%] opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(23,29,37,0.98)_0%,rgba(23,29,37,0.94)_38%,rgba(23,29,37,0.66)_70%,rgba(33,41,52,0.5)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(760px_460px_at_12%_18%,rgba(250,183,27,0.16),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ventura-noche via-ventura-noche/70 to-transparent"
      />

      {/* Retícula editorial muy sutil. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-4 px-8">
          {[0, 1, 2, 3].map((linea) => (
            <div key={linea} className="border-l border-white/[0.06]" />
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 xl:gap-16">
          <Reveal>
            <img
              src={assets.logos.blanco}
              alt="Residencial Ventura"
              width={1400}
              height={905}
              className="h-auto w-[210px] drop-shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:w-[250px]"
            />

            <p className="mt-6 flex items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[0.24em] text-ventura-oro">
              <MapPin className="size-3.5" />
              Residencial Ventura · Sangolquí, Pichincha
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.8rem,6.2vw,5.9rem)] font-black leading-[0.88] tracking-[-0.055em] text-white">
              <span className="sr-only">Residencial Ventura — </span>
              El lugar donde
              <span className="texto-oro mt-1 block">la vida perdura</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {TOTAL_LOTES} lotes de {formatoM2(AREA_MINIMA)} a {formatoM2(AREA_MAXIMA)} m² en el
              Sector San Fernando, parroquia Selva Alegre, Sangolquí. Un residencial cerrado,
              vendido y entregado: esta web conserva su archivo.
            </p>

            <div className="mt-6">
              <SelloEntregado tono="oscuro" />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="oro" size="lg" className="group">
                <a href="#proyecto">
                  Recorrer el archivo
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="outlineBlanco" size="lg">
                <a href="#plano">
                  <Ruler className="size-4 text-ventura-oro" />
                  Ver el plano de {TOTAL_LOTES} lotes
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <Trees className="size-4 text-ventura-oro" />
                {LOTES_VENDIDOS}/{TOTAL_LOTES} lotes entregados
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-ventura-oro" />
                {formatoMoneda(PRECIO_HISTORICO)} · precio histórico
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-ventura-oro" />
                {sitio.entrada}
              </span>
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.12}>
            <div className="relative mx-auto w-full max-w-[430px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-ventura-oro/20 via-transparent to-ventura-oro/5 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[1.4rem] border border-white/15 bg-ventura-noche/80 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <img
                    src="/img/ventura/masterplan.jpg"
                    alt="Vista aérea maestra del conjunto Residencial Ventura"
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_45%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ventura-noche via-ventura-noche/15 to-transparent"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ventura-noche/60 px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-ventura-oro" />
                    Render aéreo · archivo 2023
                  </span>
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
                    <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
                      Predio del proyecto · Sangolquí
                    </p>
                    <img
                      src={assets.logos.badge}
                      alt=""
                      width={600}
                      height={600}
                      className="size-12 rounded-full object-cover ring-1 ring-ventura-oro/40"
                    />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="font-label text-[9px] font-bold uppercase tracking-[0.2em] text-ventura-oro">
                    Ficha del proyecto
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10">
                    <div className="bg-ventura-noche/85 p-3">
                      <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Lotes
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {TOTAL_LOTES}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">
                          / {TOTAL_LOTES}
                        </span>
                      </p>
                    </div>
                    <div className="bg-ventura-noche/85 p-3">
                      <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Vendibles
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {formatoM2(AREA_TOTAL)}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">m²</span>
                      </p>
                    </div>
                    <div className="bg-ventura-noche/85 p-3">
                      <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Predio
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {formatoM2(AREA_PREDIO)}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">m²</span>
                      </p>
                    </div>
                    <div className="bg-ventura-noche/85 p-3">
                      <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Rango
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold leading-none text-white">
                        {formatoM2(AREA_MINIMA)}–{formatoM2(AREA_MAXIMA)}
                        <span className="ml-1 text-[10px] font-semibold text-white/50">m²</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-ventura-oro/25 bg-ventura-oro/10 px-3 py-2.5">
                    <span className="font-label text-[9px] font-bold uppercase tracking-[0.14em] text-ventura-oro">
                      Estado
                    </span>
                    <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.08em] text-white">
                      {TOTAL_LOTES}/{TOTAL_LOTES} entregados
                    </span>
                  </div>

                  <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-white/45">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-ventura-oro" />
                    {sitio.coordenadas} · {sitio.barrio}
                  </p>

                  <a
                    href="#ficha"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-bold text-ventura-noche transition-colors duration-300 hover:bg-ventura-oro"
                  >
                    Ver la ficha histórica
                    <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </div>

              <p className="mx-auto mt-3 w-fit rounded-full bg-ventura-noche/65 px-4 py-1.5 text-center text-[10px] leading-relaxed text-white/55 backdrop-blur">
                Archivo comercial. No hay lotes disponibles.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-ventura-noche/55 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {DATOS_HERO.map((dato, indice) => (
              <div
                key={dato.etiqueta}
                className={
                  indice === DATOS_HERO.length - 1
                    ? 'col-span-2 bg-ventura-noche/85 px-4 py-3 sm:col-span-1'
                    : 'bg-ventura-noche/85 px-4 py-3'
                }
              >
                <p className="font-display text-base font-extrabold leading-none tracking-[-0.02em] text-white sm:text-lg">
                  {dato.valor}
                </p>
                <p className="mt-1.5 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                  {dato.etiqueta}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 font-label text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
            <span>Sangolquí · Pichincha · Ecuador</span>
            <a
              href="#proyecto"
              className="hidden items-center gap-2 text-white/55 transition-colors hover:text-ventura-oro sm:inline-flex"
            >
              Desliza para recorrer el archivo
              <ArrowDown className="size-3.5 animate-bounce" />
            </a>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ventura-oro" />
              100 % vendido y entregado
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
