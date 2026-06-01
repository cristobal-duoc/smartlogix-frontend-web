import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App.jsx'
import * as inventarioService from './services/inventarioService'
import * as pedidosService from './services/pedidosService'

// Pruebas del componente raiz: verifica el titulo, el panel inicial (inventario)
// y el cambio de panel a pedidos al hacer click (estado observado con useState).
describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('muestra el titulo y el panel de inventario por defecto', async () => {
    vi.spyOn(inventarioService, 'getProductos').mockResolvedValue([])
    render(<App />)
    expect(screen.getByText('SmartLogix')).toBeInTheDocument()
    expect(await screen.findByText('Inventario de Productos')).toBeInTheDocument()
  })

  it('cambia al panel de pedidos al hacer click en la pestana Pedidos', async () => {
    vi.spyOn(inventarioService, 'getProductos').mockResolvedValue([])
    vi.spyOn(pedidosService, 'getPedidos').mockResolvedValue([])
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Pedidos' }))

    expect(await screen.findByText('Pedidos', { selector: 'h2' })).toBeInTheDocument()
  })
})
