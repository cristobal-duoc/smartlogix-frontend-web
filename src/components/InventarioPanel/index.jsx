import { useState, useEffect } from 'react'
import { getProductos, crearProducto } from '../../services/inventarioService'

// Componente InventarioPanel — lista los productos y permite crear uno nuevo.
//
// Patrón Observer con hooks de React:
//   - useState define el estado observado (productos, cargando, error, formulario)
//   - useEffect reacciona al montaje y carga los datos
//   - Cuando el estado cambia, React re-renderiza automáticamente
function InventarioPanel() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  // Estado del formulario de creación
  const [form, setForm] = useState({ nombre: '', stock: '', bodega: '', precio: '' })
  const [msg, setMsg] = useState(null)

  // Carga (o recarga) la lista desde el backend
  function recargar() {
    setCargando(true)
    getProductos()
      .then(data => { setProductos(data); setCargando(false) })
      .catch(err => { setError(err.message); setCargando(false) })
  }

  useEffect(() => { recargar() }, [])

  // Crea un producto con los datos del formulario y refresca la lista
  async function handleSubmit(e) {
    e.preventDefault()
    setMsg(null)
    try {
      await crearProducto({
        nombre: form.nombre,
        stock: Number(form.stock),
        bodega: form.bodega,
        precio: Number(form.precio)
      })
      setForm({ nombre: '', stock: '', bodega: '', precio: '' })
      setMsg('Producto creado')
      recargar()
    } catch (err) {
      setMsg('Error: ' + err.message)
    }
  }

  const set = campo => e => setForm({ ...form, [campo]: e.target.value })

  return (
    <div className="panel">
      <h2>Inventario de Productos</h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Nombre</label>
          <input value={form.nombre} onChange={set('nombre')} required />
        </div>
        <div className="field">
          <label>Stock</label>
          <input type="number" value={form.stock} onChange={set('stock')} required />
        </div>
        <div className="field">
          <label>Bodega</label>
          <input value={form.bodega} onChange={set('bodega')} required />
        </div>
        <div className="field">
          <label>Precio</label>
          <input type="number" value={form.precio} onChange={set('precio')} required />
        </div>
        <button className="btn" type="submit">Crear producto</button>
        {msg && <span className={msg.startsWith('Error') ? 'msg-error' : 'msg-ok'}>{msg}</span>}
      </form>

      {cargando ? (
        <p>Cargando inventario...</p>
      ) : error ? (
        <p className="msg-error">Error: {error}</p>
      ) : productos.length === 0 ? (
        <p>No hay productos registrados.</p>
      ) : (
        <table className="tabla">
          <thead>
            <tr><th>ID</th><th>Nombre</th><th>Stock</th><th>Bodega</th><th>Precio</th></tr>
          </thead>
          <tbody>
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
