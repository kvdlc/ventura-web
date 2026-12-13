import type { ReactNode } from 'react'
import { BadgeCheck, Check } from 'lucide-react'
import { cn } from '~/lib/utils'

/**
 * Sello de estado del proyecto. Se reutiliza en el hero, la ficha, el footer y
 * el contacto para que el mensaje "Proyecto vendido y entregado · 100 %" sea
 * consistente.
 */
export function SelloEntregado({
  className,
  tono = 'claro',
}: {
  className?: string
  tono?: 'claro' | 'oscuro'
}) {
  return (
    <span className={cn('sello', tono === 'oscuro' && 'sello--oscuro', 'rotate-[-1.5deg]', className)}>
      <BadgeCheck className="size-4 shrink-0" strokeWidth={2.2} />
      Proyecto vendido y entregado · 100 %
    </span>
  )
}

/** Encabezado editorial de sección: número, antetítulo, título y bajada. */
export function EncabezadoSeccion({
  numero,
  antetitulo,
  titulo,
  texto,
  alineacion = 'izquierda',
  tono = 'claro',
  className,
}: {
  numero?: string
  antetitulo: string
  titulo: ReactNode
  texto?: ReactNode
  alineacion?: 'izquierda' | 'centro'
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <div className={cn('max-w-2xl', alineacion === 'centro' && 'mx-auto text-center', className)}>
      <div className={cn('flex items-center gap-3', alineacion === 'centro' && 'justify-center')}>
        {numero ? (
          <span
            className={cn(
              'font-display text-[11px] font-extrabold tabular-nums tracking-[0.18em]',
              tono === 'claro' ? 'text-ventura-carbon/45' : 'text-ventura-oro/70',
            )}
          >
            {numero}
          </span>
        ) : null}
        <p className={cn('etiqueta', tono === 'claro' ? 'text-ventura-oro-texto' : 'text-ventura-oro')}>
          {antetitulo}
        </p>
      </div>
      <h2
        className={cn(
          'titulo-seccion texto-balanceado mt-4',
          tono === 'claro' ? 'text-ventura-noche' : 'text-white',
        )}
      >
        {titulo}
      </h2>
      {texto ? (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            tono === 'claro' ? 'text-ventura-texto' : 'text-white/70',
          )}
        >
          {texto}
        </p>
      ) : null}
    </div>
  )
}

/** Dato suelto con número grande y etiqueta; se usa en las franjas de cifras. */
export function DatoArchivo({
  valor,
  etiqueta,
  tono = 'claro',
  className,
}: {
  valor: string
  etiqueta: string
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <p
        className={cn(
          'font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-none tracking-[-0.03em]',
          tono === 'claro' ? 'text-ventura-noche' : 'text-white',
        )}
      >
        {valor}
      </p>
      <p
        className={cn(
          'mt-2 text-[10px] font-bold uppercase leading-snug tracking-[0.14em]',
          tono === 'claro' ? 'text-ventura-texto/70' : 'text-white/55',
        )}
      >
        {etiqueta}
      </p>
    </div>
  )
}

/** Lista de checks con el dorado de marca. */
export function ListaChecks({
  items,
  tono = 'claro',
  className,
}: {
  items: string[]
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <ul className={cn('space-y-2.5', className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'flex items-start gap-2.5 text-sm leading-relaxed',
            tono === 'claro' ? 'text-ventura-texto' : 'text-white/75',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full',
              tono === 'claro'
                ? 'bg-ventura-oro/15 text-ventura-oro-texto'
                : 'bg-white/15 text-ventura-oro',
            )}
          >
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

/**
 * Curvas de nivel decorativas: el motivo topográfico del archivo.
 * Es puramente ornamental; no transmite datos del plano.
 */
export function ContornoTopografico({
  tono = 'claro',
  className,
}: {
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  const trazo = tono === 'claro' ? '#8c5a00' : '#fab71b'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 620"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      <g fill="none" stroke={trazo} strokeWidth="1" opacity={tono === 'claro' ? 0.1 : 0.14}>
        <path d="M-40 460c120-70 210-120 320-118 120 2 212 70 330 74 132 4 234-70 360-88 96-14 178 2 262 34" />
        <path d="M-40 500c126-66 218-112 330-110 124 2 214 72 334 76 130 4 232-68 356-86 92-14 168 0 248 30" />
        <path d="M-40 420c116-76 204-130 312-128 118 2 208 68 326 72 130 4 236-72 362-90 100-14 186 4 272 40" />
        <path d="M-40 380c112-82 200-140 306-138 116 2 204 66 320 70 128 4 238-74 366-92 104-14 194 6 282 44" />
        <path d="M-40 340c108-88 196-150 300-148 114 2 200 64 314 68 126 4 240-76 370-94 108-14 202 8 292 48" />
        <path d="M-40 300c104-94 192-160 294-158 112 2 196 62 308 66 124 4 242-78 374-96 112-14 210 10 302 52" />
        <path d="M-40 260c100-100 188-170 288-168 110 2 192 60 302 64 122 4 244-80 378-98 116-14 218 12 314 56" />
        <path d="M-40 220c96-106 184-180 282-178 108 2 188 58 296 62 120 4 246-82 382-100 120-14 226 14 326 60" />
        <path d="M-40 180c92-112 180-190 276-188 106 2 184 56 290 60 118 4 248-84 386-102 124-14 234 16 338 64" />
      </g>
    </svg>
  )
}

/** Filete y número para separar bloques dentro de una sección. */
export function FileteNumero({ numero, texto }: { numero: string; texto: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-display text-[11px] font-extrabold tabular-nums tracking-[0.16em] text-ventura-oro-texto/70">
        {numero}
      </span>
      <span className="h-px w-8 bg-ventura-oro/60" aria-hidden="true" />
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ventura-texto/60">
        {texto}
      </span>
    </div>
  )
}
