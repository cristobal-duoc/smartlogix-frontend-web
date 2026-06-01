import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getProductos, getProductoPorId } from './inventarioService'

// Pruebas del servicio de inventario: se simula fetch (global) para verificar
// que el servicio construye la URL correcta y maneja respuestas OK y de error.
describe('inventarioService', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('getProductos retorna la lista cuando la respuesta es OK', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1, nombre: 'Mouse' }]
    })

    const productos = await getProductos()

    expect(global.fetch).toHaveBeenCalledWith('/api/bff/productos')
    expect(productos).toHaveLength(1)
    expect(productos[0].nombre).toBe('Mouse')
  })

  it('getProductos lanza error cuando la respuesta no es OK', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 500 })

    await expect(getProductos()).rejects.toThrow('Error al obtener productos: 500')
  })

  it('getProductoPorId retorna el producto cuando existe', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ id: 5, nombre: 'Teclado' })
    })

    const producto = await getProductoPorId(5)

    expect(global.fetch).toHaveBeenCalledWith('/api/bff/productos/5')
    expect(producto.nombre).toBe('Teclado')
  })

  it('getProductoPorId lanza error cuando no se encuentra', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 404 })

    await expect(getProductoPorId(99)).rejects.toThrow('Producto con id 99 no encontrado')
  })
})
