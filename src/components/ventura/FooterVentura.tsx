import { ArrowUpRight, Facebook, Instagram, MapPin, Music2, Phone } from 'lucide-react'
import { assets } from '~/data/assets'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const ENLACES = [
  { href: '#proyecto', label: 'El proyecto' },
  { href: '#plano', label: 'Plano de lotes' },
  { href: '#ficha', label: 'Ficha histórica' },
  { href: '#amenidades', label: 'Amenidades' },
  { href: '#galeria', label: 'Galería' },
  { href: '#recorrido', label: 'Recorrido 360' },
  { href: '#video', label: 'Video' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#desarrolladores', label: 'Desarrolladores' },
  { href: '#contacto', label: 'Contacto' },
]

const REDES = [
  { nombre: 'Instagram', href: sitio.redes.instagram, icono: Instagram },
  { nombre: 'TikTok', href: sitio.redes.tiktok, icono: Music2 },
  { nombre: 'Facebook', href: sitio.redes.facebook, icono: Facebook },
]

export function FooterVentura() {
  const anio = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-ventura-noche text-white/70">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-ventura-oro via-ventura-oro-claro to-ventura-oro"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_88%_0%,rgba(250,183,27,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.65fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={assets.logos.badge}
                alt={`Logo de ${sitio.nombre}`}
                width={600}
                height={600}
                className="size-12 rounded-full object-cover ring-1 ring-ventura-oro/40"
              />
              <span className="flex flex-col leading-none">
                <span className="font-label text-[8px] font-bold uppercase tracking-[0.3em] text-ventura-oro">
                  Residencial
                </span>
                <span className="mt-1 font-display text-lg font-black uppercase tracking-[0.14em] text-white">
                  Ventura
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {sitio.descripcion}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 border border-ventura-oro/30 bg-ventura-oro/10 px-3 py-1.5 font-label text-[9px] font-bold uppercase tracking-[0.14em] text-ventura-oro">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ventura-oro" />
              {sitio.estatus}
            </p>
            <p className="mt-2 font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/30">
              Comercialización cerrada · archivo del proyecto
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="font-label text-[8px] font-bold uppercase tracking-[0.12em] text-white/25">
                Desarrollado por
              </span>
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white p-1">
                <img
                  src="/img/ventura/logo-blis-corp.png"
                  alt="Blis Corp SAC"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/50">
                Blis Corp SAC
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {REDES.map((red) => (
                <a
                  key={red.nombre}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${red.nombre} de Residencial Ventura`}
                  className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/55 transition-colors hover:border-ventura-oro/50 hover:text-ventura-oro"
                >
                  <red.icono className="size-4" />
                </a>
              ))}
              <span className="ml-1 font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/35">
                @residventura
              </span>
            </div>
          </div>

          <nav aria-label="Enlaces del proyecto">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-ventura-oro">
              El proyecto
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {ENLACES.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={`/${enlace.href}`}
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {enlace.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/politica-de-privacidad"
                  className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                >
                  Política de privacidad
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-ventura-oro">
              Contacto
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={urlWhatsapp(mensajeInfo())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/60 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-wa" />
                {sitio.whatsappMostrar} · WhatsApp
              </a>
              {sitio.telefonos.map((telefono) => (
                <a
                  key={telefono.llamada}
                  href={`tel:+${telefono.llamada}`}
                  className="flex items-start gap-3 text-white/60 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-ventura-oro" />
                  {telefono.mostrar}
                  <span className="text-white/35">· {telefono.etiqueta}</span>
                </a>
              ))}
              <p className="flex items-start gap-3 text-white/60">
                <MapPin className="mt-0.5 size-4 shrink-0 text-ventura-oro" />
                <span>
                  Sector San Fernando, calle Pedro Moncayo Gavilanes
                  <span className="mt-1 block text-white/45">
                    Selva Alegre · Rumiñahui · Sangolquí · Pichincha
                  </span>
                </span>
              </p>
              <a
                href="#contacto"
                className="flex items-start gap-3 text-white/60 transition-colors hover:text-white"
              >
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-ventura-oro" />
                ¿Quieres el próximo proyecto?
              </a>
            </div>

            <div className="mt-5 flex flex-col gap-2 border border-white/10 bg-white/[0.04] p-4">
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.12em] text-white/35">
                Archivo del proyecto
              </p>
              <p className="font-display text-sm font-bold text-white">
                {sitio.barrio} · {sitio.coordenadas}
              </p>
              <p className="font-label text-[9px] font-bold uppercase tracking-[0.1em] text-white/35">
                Clave catastral {sitio.claveCatastral}
              </p>
              <a
                href="#contacto"
                className="mt-1 inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-ventura-oro transition-colors hover:text-white"
              >
                Quiero el próximo proyecto
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[10px] text-white/30 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {anio} {sitio.nombre}. Todos los derechos reservados.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2">
            <span>Sangolquí · Pichincha · Ecuador</span>
            <span aria-hidden="true">·</span>
            <a
              href={sitio.web}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white/70"
            >
              ventura.blis-corp.com
            </a>
            <span aria-hidden="true">·</span>
            <span>Archivo del proyecto</span>
          </p>
        </div>
        <p className="mx-auto max-w-7xl px-4 pb-5 text-center font-label text-[9px] uppercase tracking-[0.14em] text-white/20 sm:px-6 sm:text-left lg:px-8">
          Desarrollado por Blis Corp SAC · Residencial Ventura
        </p>
      </div>
    </footer>
  )
}
