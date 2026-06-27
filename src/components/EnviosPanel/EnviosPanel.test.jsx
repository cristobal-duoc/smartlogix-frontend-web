import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import EnviosPanel from './index.jsx'
import * as enviosService from '../../services/enviosService'

// Pruebas del componente EnviosPanel (patrón Observer con useState/useEffect).
// Verifica los estados de carga, datos, vacío y error.
describe('EnviosPanel', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('muestra el mensaje de carga inicialmente', () => {
    vi.spyOn(enviosService, 'getEnvios').mockReturnValue(new Promise(() => {}))
    render(<EnviosPanel />)
    expect(screen.getByText('Cargando envíos...')).toBeInTheDocument()
  })

  it('renderiza la tabla de envíos con sus estados', async () => {
    vi.spyOn(enviosService, 'getEnvios').mockResolvedValue([
      { id: 1, pedidoId: 1, transportista: 'Chilexpress', direccionDestino: 'Av. 1', estado: 'EN_RUTA', fechaEntregaEstimada: '2026-06-01' },
      { id: 2, pedidoId: 2, transportista: 'Starken', direccionDestino: 'Calle 2', estado: 'PREPARANDO', fechaEntregaEstimada: '2026-06-02' }
    ])
    render(<EnviosPanel />)
    // Se consultan transportistas y destino (únicos) para evitar colisión con las opciones del formulario
    expect(await screen.findByText('Chilexpress')).toBeInTheDocument()
    expect(screen.getByText('Starken')).toBeInTheDocument()
    expect(screen.getByText('Av. 1')).toBeInTheDocument()
  })

  it('muestra mensaje cuando no hay envíos', async () => {
    vi.spyOn(enviosService, 'getEnvios').mockResolvedValue([])
    render(<EnviosPanel />)
    expect(await screen.findByText('No hay envíos registrados.')).toBeInTheDocument()
  })

  it('muestra el error cuando el servicio falla', async () => {
    vi.spyOn(enviosService, 'getEnvios').mockRejectedValue(new Error('sin conexion'))
    render(<EnviosPanel />)
    await waitFor(() => expect(screen.getByText('Error: sin conexion')).toBeInTheDocument())
  })
})
