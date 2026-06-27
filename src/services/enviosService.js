// Servicio de envíos: encapsula las llamadas HTTP al BFF para envíos.
// El componente EnviosPanel usa este servicio.

const BASE_URL = '/api/bff'

// Modo demo (ver inventarioService): con `npm run demo` muestra datos de ejemplo
// sin backend. Apagado por defecto, no afecta las pruebas unitarias.
const DEMO = import.meta.env?.VITE_DEMO === 'true'
const ENVIOS_DEMO = [
  { id: 1, pedidoId: 1, transportista: 'Chilexpress', direccionDestino: 'Av. Siempre Viva 123', estado: 'EN_RUTA', fechaEntregaEstimada: '2026-05-18' },
  { id: 2, pedidoId: 2, transportista: 'Starken', direccionDestino: 'Calle Falsa 456', estado: 'PREPARANDO', fechaEntregaEstimada: '2026-05-15' },
  { id: 3, pedidoId: 3, transportista: 'Correos Chile', direccionDestino: 'Pasaje Los Olmos 789', estado: 'ENTREGADO', fechaEntregaEstimada: '2026-05-21' }
]

// Obtiene todos los envíos desde el BFF.
// El BFF aplica Circuit Breaker antes de llamar a ms-envios.
export async function getEnvios() {
  if (DEMO) return ENVIOS_DEMO
  const response = await fetch(`${BASE_URL}/envios`)
  if (!response.ok) {
    throw new Error(`Error al obtener envíos: ${response.status}`)
  }
  return response.json()
}

// Crea un envío a través del BFF (POST). En modo demo, lo agrega a la lista local.
export async function crearEnvio(envio) {
  if (DEMO) {
    const nuevo = { id: ENVIOS_DEMO.length + 1, ...envio }
    ENVIOS_DEMO.push(nuevo)
    return nuevo
  }
  const response = await fetch(`${BASE_URL}/envios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(envio)
  })
  if (!response.ok) {
    throw new Error(`Error al crear envío: ${response.status}`)
  }
  return response.json()
}
