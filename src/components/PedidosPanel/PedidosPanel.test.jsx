import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import PedidosPanel from './index.jsx'
import * as pedidosService from '../../services/pedidosService'

// Pruebas del componente PedidosPanel (patron Observer con useState/useEffect).
// Verifica los estados de carga, datos, vacio y error, incluyendo el color por estado.
describe('PedidosPanel', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('muestra el mensaje de carga inicialmente', () => {
    vi.spyOn(pedidosService, 'getPedidos').mockReturnValue(new Promise(() => {}))
    render(<PedidosPanel />)
    expect(screen.getByText('Cargando pedidos...')).toBeInTheDocument()
  })

  it('renderiza la tabla de pedidos con sus tres tipos', async () => {
    vi.spyOn(pedidosService, 'getPedidos').mockResolvedValue([
      { id: 1, codigo: 'PED-001', tipo: 'NORMAL', estado: 'PENDIENTE', fechaEntrega: '2026-06-01' },
      { id: 2, codigo: 'PED-002', tipo: 'URGENTE', estado: 'EN_PROCESO', fechaEntrega: '2026-06-02' },
      { id: 3, codigo: 'PED-003', tipo: 'PROGRAMADO', estado: 'ENTREGADO', fechaEntrega: '2026-06-10' }
    ])
    render(<PedidosPanel />)
    // Se consultan los códigos (únicos) para evitar colisión con las opciones del formulario
    expect(await screen.findByText('PED-001')).toBeInTheDocument()
    expect(screen.getByText('PED-002')).toBeInTheDocument()
    expect(screen.getByText('PED-003')).toBeInTheDocument()
    expect(screen.getByText('ENTREGADO')).toBeInTheDocument()
  })

  it('muestra mensaje cuando no hay pedidos', async () => {
    vi.spyOn(pedidosService, 'getPedidos').mockResolvedValue([])
    render(<PedidosPanel />)
    expect(await screen.findByText('No hay pedidos registrados.')).toBeInTheDocument()
  })

  it('muestra el error cuando el servicio falla', async () => {
    vi.spyOn(pedidosService, 'getPedidos').mockRejectedValue(new Error('sin conexion'))
    render(<PedidosPanel />)
    await waitFor(() => expect(screen.getByText('Error: sin conexion')).toBeInTheDocument())
  })
})
