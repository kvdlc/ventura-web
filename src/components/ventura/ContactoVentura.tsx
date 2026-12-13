import {
  ArrowUpRight,
  Check,
  Facebook,
  Instagram,
  MapPin,
  Music2,
  Phone,
  Signpost,
} from 'lucide-react'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { Button } from '~/components/ui/button'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'
import { FormularioVentura } from '~/components/ventura/FormularioVentura'
import { ContornoTopografico, SelloEntregado } from '~/components/ventura/comunes'

const REDES = [
  { nombre: 'Instagram', usuario: '@residventura', href: sitio.redes.instagram, icono: Instagram },
  { nombre: 'TikTok', usuario: '@residventura', href: sitio.redes.tiktok, icono: Music2 },
  { nombre: 'Facebook', usuario: 'Residencial Ventura', href: sitio.redes.facebook, icono: Facebook },
]

/**
 * Cierre de la web: estado de archivo, CTA para el próximo proyecto y los
 * canales de contacto del equipo. El formulario es la única conversión.
 */
export function ContactoVentura() {
  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden bg-ventura-noche py-20 text-white sm:py-28"
    >
      <ContornoTopografico tono="oscuro" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_540px_at_8%_0%,rgba(250,183,27,0.18),transparent_65%),radial-gradient(700px_420px_at_96%_100%,rgba(250,183,27,0.08),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 size-72 -translate-y-1/2 rounded-full border border-white/5"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <SelloEntregado tono="oscuro" />
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                10 · Contacto
              </span>
            </div>

            <h2 className="mt-5 max-w-xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
              ¿Quieres tu lote en nuestro próximo proyecto?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
              Residencial Ventura está 100 % vendido y entregado. Déjanos tus datos y te avisamos
              cuando abra la siguiente etapa, con ubicación, superficies y precios confirmados.
            </p>

            <div className="mt-8 rounded-[1.4rem] border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ventura-oro font-display text-sm font-extrabold text-ventura-noche shadow-lg shadow-black/20">
                    BC
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-white">Equipo comercial</p>
                    <p className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-ventura-oro">
                      Blis Corp SAC · Desarrollador
                    </p>
                  </div>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-ventura-oro/30 bg-ventura-oro/10 px-2.5 py-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-ventura-oro sm:inline-flex">
                  <Check className="size-3" strokeWidth={3} />
                  Proyecto cerrado
                </span>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <a
                  href={urlWhatsapp(mensajeInfo())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-ventura-oro/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <WhatsAppIcon className="size-4 text-wa" />
                    <span>
                      <span className="block font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        WhatsApp principal
                      </span>
                      <span className="font-semibold text-white">{sitio.whatsappMostrar}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/35" />
                </a>

                {sitio.telefonos.filter((telefono) => telefono.llamada !== sitio.whatsapp).map((telefono) => (
                  <a
                    key={telefono.llamada}
                    href={`tel:+${telefono.llamada}`}
                    className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-ventura-oro/50 hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="size-4 text-ventura-oro" />
                      <span>
                        <span className="block font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                          {telefono.etiqueta}
                        </span>
                        <span className="font-semibold text-white">{telefono.mostrar}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-white/35" />
                  </a>
                ))}

                <div className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-ventura-oro" />
                    <span>
                      <span className="block font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        Ubicación del proyecto
                      </span>
                      <span className="text-xs font-semibold leading-relaxed text-white/80">
                        Sector San Fernando, calle Pedro Moncayo Gavilanes, parroquia Selva Alegre,
                        cantón Rumiñahui, Sangolquí, Pichincha, Ecuador
                      </span>
                      <span className="mt-0.5 block text-[10px] leading-relaxed text-white/50">
                        {sitio.coordenadas} · clave catastral {sitio.claveCatastral}
                      </span>
                    </span>
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="flex items-start gap-3">
                    <Signpost className="mt-0.5 size-4 shrink-0 text-ventura-oro" />
                    <span>
                      <span className="block font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        Acceso
                      </span>
                      <span className="text-xs font-semibold leading-relaxed text-white/80">
                        Calle Pedro Moncayo Gavilanes · Sector San Fernando
                      </span>
                    </span>
                  </span>
                </div>
              </div>

              <Button asChild variant="wa" className="mt-4 w-full">
                <a href={urlWhatsapp(mensajeInfo())} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-4" />
                  Hablar por WhatsApp
                </a>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {REDES.map((red) => (
                <a
                  key={red.nombre}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 font-label text-[9px] font-bold uppercase tracking-[0.08em] text-white/60 transition-colors hover:border-ventura-oro/50 hover:text-ventura-oro"
                  aria-label={`${red.nombre}: ${red.usuario}`}
                >
                  <red.icono className="size-3.5" />
                  {red.usuario}
                </a>
              ))}
            </div>

            <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-white/40">
              <MapPin className="mt-0.5 size-4 shrink-0 text-ventura-oro" />
              {sitio.barrio} · {sitio.coordenadas}. Proyecto vendido y entregado · 100 %.
            </p>
          </div>

          <div className="lg:pt-10">
            <FormularioVentura />
            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10">
              <div className="bg-ventura-noche/80 px-4 py-3">
                <p className="font-display text-lg font-extrabold leading-none text-white">30/30</p>
                <p className="mt-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/40">
                  lotes entregados
                </p>
              </div>
              <div className="bg-ventura-noche/80 px-4 py-3">
                <p className="font-display text-lg font-extrabold leading-none text-white">100 %</p>
                <p className="mt-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/40">
                  proyecto cerrado
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5">
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.18em] text-ventura-oro">
                Cómo sigue
              </p>
              <ol className="mt-4 space-y-3">
                {[
                  {
                    numero: '01',
                    titulo: 'Déjanos tus datos',
                    texto: 'Nombre, teléfono y, si quieres, un mensaje con lo que buscas.',
                  },
                  {
                    numero: '02',
                    titulo: 'Te contactamos',
                    texto: 'El equipo comercial revisa tu interés y se pone en contacto.',
                  },
                  {
                    numero: '03',
                    titulo: 'Recibes la información',
                    texto: 'Ubicación, superficies y precios cuando abra la próxima etapa.',
                  },
                ].map((paso) => (
                  <li key={paso.numero} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-ventura-oro/40 bg-ventura-oro/10 font-display text-[9px] font-extrabold text-ventura-oro">
                      {paso.numero}
                    </span>
                    <span>
                      <span className="block font-display text-[13px] font-bold text-white">
                        {paso.titulo}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-relaxed text-white/50">
                        {paso.texto}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-white/35">
                Sin compromiso. Tus datos se usan solo para contactarte sobre el próximo proyecto.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
