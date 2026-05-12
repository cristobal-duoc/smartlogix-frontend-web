// Servicio de inventario: encapsula todas las llamadas HTTP al BFF
// El componente InventarioPanel usa este servicio — no hace fetch directamente
// Separar la lógica de comunicación de la lógica de presentación facilita el mantenimiento

const BASE_URL = '/api/bff'

// Obtiene todos los productos desde el BFF
// El BFF aplica Circuit Breaker antes de llamar a ms-inventario
export async function getProductos() {
  const response = await fetch(`${BASE_URL}/productos`)
  if (!response.ok) {
    throw new Error(`Error al obtener productos: ${response.status}`)
  }
  return response.json()
}

// Obtiene un producto específico por su ID
export async function getProductoPorId(id) {
  const response = await fetch(`${BASE_URL}/productos/${id}`)
  if (!response.ok) {
    throw new Error(`Producto con id ${id} no encontrado`)
  }
  return response.json()
}
