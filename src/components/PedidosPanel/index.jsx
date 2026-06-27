import { useState, useEffect } from 'react'
import { getPedidos, crearPedido } from '../../services/pedidosService'

// Componente PedidosPanel — lista los pedidos y permite crear uno nuevo.
// Patrón Observer con hooks de React (useState/useEffect).
function PedidosPanel() {
  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({ codigo: '', tipo: 'NORMAL', clienteId: '', fechaProgramada: '' })
  const [msg, setMsg] = useState(null)

  function recargar() {
    setCargando(true)
    getPedidos()
      .then(data => { setPedidos(data); setCargando(false) })
      .catch(err => { setError(err.message); setCargando(false) })
  }

  useEffect(() => { recargar() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setMsg(null)
    try {
      const body = { codigo: form.codigo, tipo: form.tipo, clienteId: form.clienteId }
      // La fecha solo se envía para pedidos PROGRAMADO
      if (form.tipo === 'PROGRAMADO' && form.fechaProgramada) {
        body.fechaProgramada = form.fechaProgramada
      }
      await crearPedido(body)
      setForm({ codigo: '', tipo: 'NORMAL', clienteId: '', fechaProgramada: '' })
      setMsg('Pedido creado')
      recargar()
    } catch (err) {
      setMsg('Error: ' + err.message)
    }
  }

  const set = campo => e => setForm({ ...form, [campo]: e.target.value })

  // Color del estado del pedido
  function colorEstado(estado) {
    switch (estado) {
      case 'PENDIENTE':  return '#FFA500'
      case 'EN_PROCESO': return '#2196F3'
      case 'ENTREGADO':  return '#4CAF50'
      case 'CANCELADO':  return '#F44336'
      default:           return '#777'
    }
  }

  return (
    <div className="panel">
      <h2>Pedidos</h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Código</label>
          <input value={form.codigo} onChange={set('codigo')} required />
        </div>
        <div className="field">
          <label>Tipo</label>
          <select value={form.tipo} onChange={set('tipo')}>
            <option value="NORMAL">NORMAL</option>
            <option value="URGENTE">URGENTE</option>
            <option value="PROGRAMADO">PROGRAMADO</option>
          </select>
        </div>
        <div className="field">
          <label>Cliente ID</label>
          <input type="number" value={form.clienteId} onChange={set('clienteId')} required />
        </div>
        {form.tipo === 'PROGRAMADO' && (
          <div className="field">
            <label>Fecha programada</label>
            <input type="date" value={form.fechaProgramada} onChange={set('fechaProgramada')} />
          </div>
        )}
        <button className="btn" type="submit">Crear pedido</button>
        {msg && <span className={msg.startsWith('Error') ? 'msg-error' : 'msg-ok'}>{msg}</span>}
      </form>

      {cargando ? (
        <p>Cargando pedidos...</p>
      ) : error ? (
        <p className="msg-error">Error: {error}</p>
      ) : pedidos.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        <table className="tabla">
          <thead>
            <tr><th>ID</th><th>Código</th><th>Tipo</th><th>Estado</th><th>Fecha Entrega</th></tr>
          </thead>
          <tbody>
            {pedidos.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.codigo}</td>
                <td>{p.tipo}</td>
                <td><span className="badge" style={{ background: colorEstado(p.estado) }}>{p.estado}</span></td>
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
