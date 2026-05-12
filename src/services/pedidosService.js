// Servicio de pedidos: encapsula las llamadas HTTP al BFF para pedidos
// El componente PedidosPanel usa este servicio

const BASE_URL = '/api/bff'

// Obtiene todos los pedidos desde el BFF
// El BFF aplica Circuit Breaker antes de llamar a ms-pedidos
export async function getPedidos() {
  const response = await fetch(`${BASE_URL}/pedidos`)
  if (!response.ok) {
    throw new Error(`Error al obtener pedidos: ${response.status}`)
  }
  return response.json()
}
