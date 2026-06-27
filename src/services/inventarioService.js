// Servicio de inventario: encapsula todas las llamadas HTTP al BFF
// El componente InventarioPanel usa este servicio — no hace fetch directamente
// Separar la lógica de comunicación de la lógica de presentación facilita el mantenimiento

const BASE_URL = '/api/bff'

// Modo demo: al ejecutar `npm run demo` (Vite con mode=demo) el frontend muestra
// datos de ejemplo sin necesidad de levantar el backend. En el despliegue real
// (npm run dev o npm run build) consume el BFF normalmente. El flag está apagado
// por defecto, así que las pruebas unitarias siguen probando el camino real.
const DEMO = import.meta.env?.VITE_DEMO === 'true'
const PRODUCTOS_DEMO = [
  { id: 1, nombre: 'Mouse Logitech', stock: 25, bodega: 'Bodega Norte', precio: 19990 },
  { id: 2, nombre: 'Teclado Mecanico', stock: 12, bodega: 'Bodega Central', precio: 45990 },
  { id: 3, nombre: 'Monitor 24', stock: 8, bodega: 'Bodega Sur', precio: 129990 }
]

// Obtiene todos los productos desde el BFF
// El BFF aplica Circuit Breaker antes de llamar a ms-inventario
export async function getProductos() {
  if (DEMO) return PRODUCTOS_DEMO
  const response = await fetch(`${BASE_URL}/productos`)
  if (!response.ok) {
    throw new Error(`Error al obtener productos: ${response.status}`)
  }
  return response.json()
}

// Obtiene un producto específico por su ID
export async function getProductoPorId(id) {
  if (DEMO) {
    const producto = PRODUCTOS_DEMO.find(p => p.id === Number(id))
    if (!producto) {
      throw new Error(`Producto con id ${id} no encontrado`)
    }
    return producto
  }
  const response = await fetch(`${BASE_URL}/productos/${id}`)
  if (!response.ok) {
    throw new Error(`Producto con id ${id} no encontrado`)
  }
  return response.json()
}

// Crea un producto a través del BFF (POST). En modo demo, lo agrega a la lista local.
export async function crearProducto(producto) {
  if (DEMO) {
    const nuevo = { id: PRODUCTOS_DEMO.length + 1, ...producto }
    PRODUCTOS_DEMO.push(nuevo)
    return nuevo
  }
  const response = await fetch(`${BASE_URL}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto)
  })
  if (!response.ok) {
    throw new Error(`Error al crear producto: ${response.status}`)
  }
  return response.json()
}
