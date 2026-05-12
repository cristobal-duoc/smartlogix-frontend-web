import { useState } from 'react'
import InventarioPanel from './components/InventarioPanel/index.jsx'
import PedidosPanel from './components/PedidosPanel/index.jsx'

// Componente raíz de la aplicación SmartLogix
// Gestiona qué panel está activo usando useState (patrón Observer)
// Cuando el usuario hace click en una pestaña, setVistaActiva actualiza el estado
// React detecta el cambio y re-renderiza el componente mostrando el panel correcto

function App() {
  // Estado observado: controla qué panel se muestra ('inventario' o 'pedidos')
  // useState devuelve [valor actual, función para actualizar el valor]
  const [vistaActiva, setVistaActiva] = useState('inventario')

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>SmartLogix</h1>
      <p>Sistema de gestión logística para eCommerce PYMEs</p>

      {/* Navegación entre paneles */}
      <nav style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setVistaActiva('inventario')}
          style={{
            marginRight: '10px',
            padding: '8px 16px',
            backgroundColor: vistaActiva === 'inventario' ? '#1976D2' : '#eee',
            color: vistaActiva === 'inventario' ? 'white' : 'black',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Inventario
        </button>
        <button
          onClick={() => setVistaActiva('pedidos')}
          style={{
            padding: '8px 16px',
            backgroundColor: vistaActiva === 'pedidos' ? '#1976D2' : '#eee',
            color: vistaActiva === 'pedidos' ? 'white' : 'black',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Pedidos
        </button>
      </nav>

      {/* Renderizado condicional: React re-renderiza cuando vistaActiva cambia */}
      {vistaActiva === 'inventario' && <InventarioPanel />}
      {vistaActiva === 'pedidos' && <PedidosPanel />}
    </div>
  )
}

export default App
