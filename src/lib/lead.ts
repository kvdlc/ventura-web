/**
 * Utilidades puras del formulario de leads.
 *
 * Viven fuera de `src/server/lead.ts` para probarlas con Vitest sin levantar
 * la server function de TanStack Start.
 */

/** Largo máximo del campo `mensaje` que acepta la API de Blis Corp. */
export const MENSAJE_MAX = 1000

/**
 * El endpoint de Blis Corp exige `presupuesto`. Esta web no vende lotes: el
 * contacto es para el próximo proyecto, así que se envía ese valor.
 */
export function normalizarPresupuesto(valor?: string | null): string {
  const limpio = (valor ?? '').trim()
  return limpio || 'No definido'
}

/**
 * Normaliza el teléfono a E.164 con código de Ecuador (+593).
 * El formulario pide formato local (`09X XXX XXXX`) y la API de Blis Corp
 * interpreta los números sin código de país como Perú; por eso se envía
 * siempre con `593`.
 */
export function normalizarTelefonoEc(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('593')) return digits
  if (/^0\d{8,9}$/.test(digits)) return `593${digits.slice(1)}`
  return digits
}

/** Compone el mensaje que viaja al CRM, recortado al máximo permitido. */
export function componerMensajeLead(mensaje?: string | null): string {
  return (mensaje ?? '').trim().slice(0, MENSAJE_MAX)
}
