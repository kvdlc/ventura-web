import type { SVGProps } from 'react'

type IconoProps = SVGProps<SVGSVGElement>

const BASE = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Salón de eventos: pérgola, mesa y banderines. */
export function IconoSalon({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M3 20.5h18" />
      <path d="M4.5 20.5V9.2h15v11.3" />
      <path d="M3 9.2 12 3l9 6.2" />
      <path d="M9.2 20.5v-5.2h5.6v5.2" />
      <path d="M5.4 6.2 7 3.9M12 6.4V3.6M18.6 6.2 17 3.9" opacity=".65" />
      <path d="M7.5 12.2h9" opacity=".55" />
    </svg>
  )
}

/** Fútbol: balón con pentágonos. */
export function IconoFutbol({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 7.2 3.4 2.5-1.3 4h-4.2l-1.3-4L12 7.2Z" />
      <path d="m12 3.2-.1 4M5.1 9.6l3.8 1.4M8.4 20l1.5-3.9M15.6 20l-1.5-3.9M18.9 9.6l-3.8 1.4" />
    </svg>
  )
}

/** Tenis: raqueta y pelota. */
export function IconoTenis({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <ellipse cx="9.2" cy="8.4" rx="5.2" ry="6.1" transform="rotate(-38 9.2 8.4)" />
      <path d="m12.8 12.6 6.2 6.2M11.2 15.1l2.3-2.3" />
      <path d="M5.4 5.2c2.1-1.1 4.4-.6 5.6 1.2M5.2 10.8c1.2 1.8 3.4 2.3 5.5 1.2" opacity=".65" />
      <circle cx="19" cy="5" r="2.1" />
    </svg>
  )
}

/** Básquet: balón con líneas. */
export function IconoBasquet({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.4 9.2h17.2M3.4 14.8h17.2" opacity=".6" />
      <path d="M12 3v18" />
      <path d="M5.2 4.3c3.8 2.2 5.8 5.2 6.4 8.8.5 3 .2 5.7-.9 7.9M18.8 4.3c-3.8 2.2-5.8 5.2-6.4 8.8-.5 3-.2 5.7.9 7.9" opacity=".7" />
    </svg>
  )
}

/** Juegos infantiles: tobogán y columpio. */
export function IconoJuegos({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M3.5 20.5V5.5h4" />
      <path d="M4 5.5 11 15" />
      <path d="M9.5 15H13" />
      <circle cx="12" cy="16.6" r="1.1" />
      <path d="M15 5.5h5.5M15 5.5V20.5M20.5 5.5V20.5" />
      <path d="M16.7 5.5v6.2M18.8 5.5v6.2" />
      <path d="M16.7 11.7h2.1" />
      <path d="M2 20.5h20" />
    </svg>
  )
}

/** Área BBQ: parrilla y humo. */
export function IconoBBQ({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M4.5 12.5h15l-1.6 7H6.1l-1.6-7Z" />
      <path d="M4.5 12.5h15" />
      <path d="M9 19.5v-7M15 19.5v-7" opacity=".55" />
      <path d="M8.5 9.5c-1.4-1.4-1.4-2.8 0-4.2M12 9.5c-1.4-1.4-1.4-2.8 0-4.2M15.5 9.5c-1.4-1.4-1.4-2.8 0-4.2" opacity=".7" />
      <path d="M4.5 12.5 3.2 9.8M19.5 12.5l1.3-2.7" opacity=".5" />
    </svg>
  )
}

/** Ingreso: portón con pilares y reja. */
export function IconoPorton({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M3 21h18" />
      <path d="M4.5 21V8.5h4.2V21M15.3 21V8.5h4.2V21" />
      <path d="M8.7 21V3l6.6 2.2V21" />
      <path d="M10.5 9.2v2.4M12.3 9.7v2.4M14.1 10.2v2.4M10.5 14.6v2.4M12.3 15.1v2.4M14.1 15.6v2.4" opacity=".65" />
      <path d="M4.5 12h15.4" opacity=".55" />
    </svg>
  )
}

/** Agua potable: gota y onda. */
export function IconoAgua({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 2.8s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10Z" />
      <path d="M8.5 13.6c1.1 1 2.2 1 3.5 0s2.4-1 3.5 0" opacity=".65" />
    </svg>
  )
}

/** Energía eléctrica: rayo dentro de un círculo. */
export function IconoEnergia({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <circle cx="12" cy="12" r="9" opacity=".55" />
      <path d="m13.2 6.5-4.5 6.2h2.8l-.7 4.8 4.5-6.2h-2.8l.7-4.8Z" />
    </svg>
  )
}

/** Telecomunicaciones: antena y ondas. */
export function IconoTelecom({ className }: IconoProps) {
  return (
    <svg {...BASE} className={className}>
      <path d="M12 21v-7" />
      <path d="M8.5 14h7" />
      <circle cx="12" cy="12" r="1.1" />
      <path d="M8.4 8.4a5.1 5.1 0 0 1 7.2 0" />
      <path d="M5.9 5.9a8.6 8.6 0 0 1 12.2 0" />
      <path d="M3.5 3.5a12 12 0 0 1 17 0" opacity=".5" />
    </svg>
  )
}

export const ICONOS_AMENIDAD = {
  eventos: IconoSalon,
  futbol: IconoFutbol,
  tenis: IconoTenis,
  basquet: IconoBasquet,
  juegos: IconoJuegos,
  bbq: IconoBBQ,
  porton: IconoPorton,
} as const

export const ICONOS_SERVICIO = {
  agua: IconoAgua,
  energia: IconoEnergia,
  telecom: IconoTelecom,
} as const
