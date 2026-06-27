import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getPedidos, crearPedido } from './pedidosService'

// Pruebas del servicio de pedidos: se simula fetch para cubrir el caso OK y el de error.
describe('pedidosService', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('getPedidos retorna la lista cuando la respuesta es OK', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, codigo: 'PED-001' }]
    })

    const pedidos = await getPedidos()

    expect(global.fetch).toHaveBeenCalledWith('/api/bff/pedidos')
    expect(pedidos).toHaveLength(1)
    expect(pedidos[0].codigo).toBe('PED-001')
  })

  it('getPedidos lanza error cuando la respuesta no es OK', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 503 })

    await expect(getPedidos()).rejects.toThrow('Error al obtener pedidos: 503')
  })

  it('crearPedido envía un POST al BFF y retorna el creado', async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ id: 9, codigo: 'PED-009', tipo: 'URGENTE' }) })

    const creado = await crearPedido({ codigo: 'PED-009', tipo: 'URGENTE', clienteId: '1' })

    expect(global.fetch).toHaveBeenCalledWith('/api/bff/pedidos', expect.objectContaining({ method: 'POST' }))
    expect(creado.tipo).toBe('URGENTE')
  })
})
