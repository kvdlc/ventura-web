import { describe, expect, it } from 'vitest'
import {
  componerMensajeLead,
  MENSAJE_MAX,
  normalizarPresupuesto,
  normalizarTelefonoEc,
} from './lead'

describe('payload del lead', () => {
  it('envía "No definido" cuando no hay presupuesto', () => {
    expect(normalizarPresupuesto()).toBe('No definido')
    expect(normalizarPresupuesto('   ')).toBe('No definido')
    expect(normalizarPresupuesto('Próximo proyecto')).toBe('Próximo proyecto')
  })

  it('normaliza los teléfonos de Ventura a E.164', () => {
    expect(normalizarTelefonoEc('093 9011 068')).toBe('593939011068')
    expect(normalizarTelefonoEc('0939011068')).toBe('593939011068')
    expect(normalizarTelefonoEc('+593 93 901 1068')).toBe('593939011068')
    expect(normalizarTelefonoEc('097 912 9707')).toBe('593979129707')
    expect(normalizarTelefonoEc('0979129707')).toBe('593979129707')
    expect(normalizarTelefonoEc('+593 97 912 9707')).toBe('593979129707')
  })

  it('recorta el mensaje al máximo que acepta la API', () => {
    expect(componerMensajeLead('  hola  ')).toBe('hola')
    expect(componerMensajeLead('x'.repeat(1200)).length).toBe(MENSAJE_MAX)
    expect(componerMensajeLead(undefined)).toBe('')
  })
})
