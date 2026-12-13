import { useEffect, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { mensajeInfo, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'
import { cn } from '~/lib/utils'

export function FloatingWhatsApp() {
  const [enContacto, setEnContacto] = useState(false)
  const [cercaDelInicio, setCercaDelInicio] = useState(true)
  const ruta = useRouterState({ select: (estado) => estado.location.pathname })

  useEffect(() => {
    const alScrollear = () => setCercaDelInicio(window.scrollY < 520)
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  useEffect(() => {
    const contacto = document.querySelector('#contacto')
    if (!contacto) return
    const observador = new IntersectionObserver(
      ([entrada]) => setEnContacto(Boolean(entrada?.isIntersecting)),
      { threshold: 0.08 },
    )
    observador.observe(contacto)
    return () => observador.disconnect()
  }, [ruta])

  if (ruta !== '/') return null
  const oculto = cercaDelInicio || enContacto

  return (
    <a
      href={urlWhatsapp(mensajeInfo())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir al equipo de Residencial Ventura por WhatsApp"
      tabIndex={oculto ? -1 : 0}
      aria-hidden={oculto}
      className={cn(
        'wa-flotante fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-wa text-white shadow-xl shadow-wa/40 transition-all duration-500 ease-out hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ventura-morado focus-visible:ring-offset-2',
        oculto && 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
