import { useState } from 'react'
import './styles.css'
import InventarioPanel from './components/InventarioPanel/index.jsx'
import PedidosPanel from './components/PedidosPanel/index.jsx'
import EnviosPanel from './components/EnviosPanel/index.jsx'

// Componente raíz de SmartLogix.
// Gestiona qué panel está activo con useState (patrón Observer): al hacer click en
// una pestaña, setVistaActiva cambia el estado y React re-renderiza el panel correcto.
function App() {
  const [vistaActiva, setVistaActiva] = useState('inventario')

  const tabs = [
    ['inventario', 'Inventario'],
    ['pedidos', 'Pedidos'],
    ['envios', 'Envíos']
  ]

  return (
    <div className="app">
      <header className="app-header">
        <h1>SmartLogix</h1>
        <p>Sistema de gestión logística para eCommerce PYMEs</p>
      </header>

      <nav className="nav">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            className={vistaActiva === id ? 'tab tab-active' : 'tab'}
            onClick={() => setVistaActiva(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {vistaActiva === 'inventario' && <InventarioPanel />}
      {vistaActiva === 'pedidos' && <PedidosPanel />}
      {vistaActiva === 'envios' && <EnviosPanel />}
    </div>
  )
}

export default App
