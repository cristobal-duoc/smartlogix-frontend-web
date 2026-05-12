import { useState, useEffect } from 'react'
import { getPedidos } from '../../services/pedidosService'

// Componente PedidosPanel — muestra la lista de pedidos
//
// Patrón Observer con hooks de React (igual que InventarioPanel):
//   - useState: define el estado observado
//   - useEffect: reacciona al montaje del componente y carga los datos
//   - Re-render automático cuando el estado cambia

function PedidosPanel() {
  // Estado observado: lista de pedidos
  const [pedidos, setPedidos] = useState([])

  // Estado observado: indicador de carga
  const [cargando, setCargando] = useState(true)

  // Estado observado: mensaje de error
  const [error, setError] = useState(null)

  // useEffect: se ejecuta al montar el componente
  // Carga los pedidos desde el BFF y actualiza el estado
  useEffect(() => {
    getPedidos()
      .then(data => {
        setPedidos(data)    // notifica el cambio → React re-renderiza
        setCargando(false)
      })
      .catch(err => {
        setError(err.message)
        setCargando(false)
      })
  }, [])

  // Función auxiliar para definir el color según el estado del pedido
  function colorEstado(estado) {
    switch (estado) {
      case 'PENDIENTE':   return '#FFA500'
      case 'EN_PROCESO':  return '#2196F3'
      case 'ENTREGADO':   return '#4CAF50'
      case 'CANCELADO':   return '#F44336'
      default:            return '#000000'
    }
  }

  if (cargando) return <p>Cargando pedidos...</p>
  if (error)    return <p>Error: {error}</p>

  return (
    <div>
      <h2>Pedidos</h2>
      {pedidos.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Código</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Fecha Entrega</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.codigo}</td>
                <td>{p.tipo}</td>
                <td style={{ color: colorEstado(p.estado), fontWeight: 'bold' }}>
                  {p.estado}
                </td>
                <td>{p.fechaEntrega}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default PedidosPanel
