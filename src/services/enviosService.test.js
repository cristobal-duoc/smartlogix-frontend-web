import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getEnvios, crearEnvio } from './enviosService'

// Pruebas del servicio de envíos: se simula fetch para cubrir el caso OK y el de error.
// El modo demo está apagado por defecto (VITE_DEMO undefined), por lo que se prueba el camino real.
describe('enviosService', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('getEnvios retorna la lista cuando la respuesta es OK', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, transportista: 'Chilexpress', estado: 'EN_RUTA' }]
    })

    const envios = await getEnvios()

    expect(global.fetch).toHaveBeenCalledWith('/api/bff/envios')
    expect(envios).toHaveLength(1)
    expect(envios[0].transportista).toBe('Chilexpress')
  })

  it('getEnvios lanza error cuando la respuesta no es OK', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 503 })

    await expect(getEnvios()).rejects.toThrow('Error al obtener envíos: 503')
  })

  it('crearEnvio envía un POST al BFF y retorna el creado', async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ id: 7, transportista: 'Starken' }) })

    const creado = await crearEnvio({ pedidoId: 1, transportista: 'Starken', direccionDestino: 'X', estado: 'PREPARANDO' })

    expect(global.fetch).toHaveBeenCalledWith('/api/bff/envios', expect.objectContaining({ method: 'POST' }))
    expect(creado.transportista).toBe('Starken')
  })
})
