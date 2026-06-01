import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import InventarioPanel from './index.jsx'
import * as inventarioService from '../../services/inventarioService'

// Pruebas del componente InventarioPanel (patron Observer con useState/useEffect).
// Se simula el servicio para controlar los datos y verificar los 3 estados:
// cargando, con datos (tabla), vacio y error.
describe('InventarioPanel', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('muestra el mensaje de carga inicialmente', () => {
    vi.spyOn(inventarioService, 'getProductos').mockReturnValue(new Promise(() => {}))
    render(<InventarioPanel />)
    expect(screen.getByText('Cargando inventario...')).toBeInTheDocument()
  })

  it('renderiza la tabla de productos cuando hay datos', async () => {
    vi.spyOn(inventarioService, 'getProductos').mockResolvedValue([
      { id: 1, nombre: 'Mouse Logitech', stock: 25, bodega: 'Bodega Norte', precio: 19990 }
    ])
    render(<InventarioPanel />)
    expect(await screen.findByText('Mouse Logitech')).toBeInTheDocument()
    expect(screen.getByText('Inventario de Productos')).toBeInTheDocument()
    expect(screen.getByText('$19.990')).toBeInTheDocument()
  })

  it('muestra mensaje cuando no hay productos', async () => {
    vi.spyOn(inventarioService, 'getProductos').mockResolvedValue([])
    render(<InventarioPanel />)
    expect(await screen.findByText('No hay productos registrados.')).toBeInTheDocument()
  })

  it('muestra el error cuando el servicio falla', async () => {
    vi.spyOn(inventarioService, 'getProductos').mockRejectedValue(new Error('BFF caido'))
    render(<InventarioPanel />)
    await waitFor(() => expect(screen.getByText('Error: BFF caido')).toBeInTheDocument())
  })
})
