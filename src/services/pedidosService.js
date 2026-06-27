// Servicio de pedidos: encapsula las llamadas HTTP al BFF para pedidos
// El componente PedidosPanel usa este servicio

const BASE_URL = '/api/bff'

// Modo demo (ver inventarioService): con `npm run demo` muestra datos de ejemplo
// sin backend. Apagado por defecto, no afecta las pruebas unitarias.
const DEMO = import.meta.env?.VITE_DEMO === 'true'
const PEDIDOS_DEMO = [
  { id: 1, codigo: 'PED-001', tipo: 'NORMAL', estado: 'PENDIENTE', fechaEntrega: '2026-05-17' },
  { id: 2, codigo: 'PED-002', tipo: 'URGENTE', estado: 'EN_PROCESO', fechaEntrega: '2026-05-13' },
  { id: 3, codigo: 'PED-003', tipo: 'PROGRAMADO', estado: 'ENTREGADO', fechaEntrega: '2026-05-20' }
]

// Obtiene todos los pedidos desde el BFF
// El BFF aplica Circuit Breaker antes de llamar a ms-pedidos
export async function getPedidos() {
  if (DEMO) return PEDIDOS_DEMO
  const response = await fetch(`${BASE_URL}/pedidos`)
  if (!response.ok) {
    throw new Error(`Error al obtener pedidos: ${response.status}`)
  }
  return response.json()
}

// Crea un pedido a través del BFF (POST). En modo demo, lo agrega a la lista local.
export async function crearPedido(pedido) {
  if (DEMO) {
    const nuevo = { id: PEDIDOS_DEMO.length + 1, estado: 'PENDIENTE', fechaEntrega: '—', ...pedido }
    PEDIDOS_DEMO.push(nuevo)
    return nuevo
  }
  const response = await fetch(`${BASE_URL}/pedidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido)
  })
  if (!response.ok) {
    throw new Error(`Error al crear pedido: ${response.status}`)
  }
  return response.json()
}
