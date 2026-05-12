import { useState, useEffect } from 'react'
import { getProductos } from '../../services/inventarioService'

// Componente InventarioPanel — muestra la lista de productos en inventario
//
// Patrón Observer aplicado con hooks de React:
//   - useState define el estado observado (productos, cargando, error)
//   - useEffect se suscribe a cambios y reacciona ejecutando la carga de datos
//   - Cuando el estado cambia, React re-renderiza el componente automáticamente
//
// Este comportamiento es análogo al patrón Observer clásico:
//   Subject   → el estado (productos)
//   Observer  → el componente que reacciona al cambio
//   notify()  → el re-render automático de React

function InventarioPanel() {
  // Estado observado: lista de productos
  // Cuando setProductos cambia el valor, React notifica al componente y re-renderiza
  const [productos, setProductos] = useState([])

  // Estado observado: indica si se están cargando los datos
  const [cargando, setCargando] = useState(true)

  // Estado observado: almacena el mensaje de error si la llamada falla
  const [error, setError] = useState(null)

  // useEffect: efecto que se ejecuta cuando el componente se monta
  // El array vacío [] como segundo argumento significa "ejecutar solo al montar"
  // Es la suscripción del Observer: reacciona al evento "componente listo"
  useEffect(() => {
    getProductos()
      .then(data => {
        setProductos(data)   // actualiza el estado → React notifica el cambio
        setCargando(false)
      })
      .catch(err => {
        setError(err.message)
        setCargando(false)
      })
  }, [])

  // Renderizado condicional según el estado observado
  if (cargando) return <p>Cargando inventario...</p>
  if (error)    return <p>Error: {error}</p>

  return (
    <div>
      <h2>Inventario de Productos</h2>
      {productos.length === 0 ? (
        <p>No hay productos registrados.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Stock</th>
              <th>Bodega</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {/* React re-renderiza esta lista cada vez que "productos" cambia */}
            {productos.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.nombre}</td>
                <td>{p.stock}</td>
                <td>{p.bodega}</td>
                <td>{p.precio ? `$${p.precio.toLocaleString('es-CL')}` : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default InventarioPanel
