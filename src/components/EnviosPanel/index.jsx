import { useState, useEffect } from 'react'
import { getEnvios, crearEnvio } from '../../services/enviosService'

// Componente EnviosPanel — lista los envíos y permite crear uno nuevo.
// Patrón Observer con hooks de React (useState/useEffect).
function EnviosPanel() {
  const [envios, setEnvios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({ pedidoId: '', transportista: '', direccionDestino: '', estado: 'PREPARANDO', fechaEntregaEstimada: '' })
  const [msg, setMsg] = useState(null)

  function recargar() {
    setCargando(true)
    getEnvios()
      .then(data => { setEnvios(data); setCargando(false) })
      .catch(err => { setError(err.message); setCargando(false) })
  }

  useEffect(() => { recargar() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setMsg(null)
    try {
      await crearEnvio({
        pedidoId: Number(form.pedidoId),
        transportista: form.transportista,
        direccionDestino: form.direccionDestino,
        estado: form.estado,
        fechaEntregaEstimada: form.fechaEntregaEstimada || null
      })
      setForm({ pedidoId: '', transportista: '', direccionDestino: '', estado: 'PREPARANDO', fechaEntregaEstimada: '' })
      setMsg('Envío creado')
      recargar()
    } catch (err) {
      setMsg('Error: ' + err.message)
    }
  }

  const set = campo => e => setForm({ ...form, [campo]: e.target.value })

  function colorEstado(estado) {
    switch (estado) {
      case 'PREPARANDO': return '#FFA500'
      case 'EN_RUTA':    return '#2196F3'
      case 'ENTREGADO':  return '#4CAF50'
      case 'CANCELADO':  return '#F44336'
      default:           return '#777'
    }
  }

  return (
    <div className="panel">
      <h2>Envíos</h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Pedido ID</label>
          <input type="number" value={form.pedidoId} onChange={set('pedidoId')} required />
        </div>
        <div className="field">
          <label>Transportista</label>
          <input value={form.transportista} onChange={set('transportista')} required />
        </div>
        <div className="field">
          <label>Destino</label>
          <input value={form.direccionDestino} onChange={set('direccionDestino')} required />
        </div>
        <div className="field">
          <label>Estado</label>
          <select value={form.estado} onChange={set('estado')}>
            <option value="PREPARANDO">PREPARANDO</option>
            <option value="EN_RUTA">EN_RUTA</option>
            <option value="ENTREGADO">ENTREGADO</option>
            <option value="CANCELADO">CANCELADO</option>
          </select>
        </div>
        <div className="field">
          <label>Entrega estimada</label>
          <input type="date" value={form.fechaEntregaEstimada} onChange={set('fechaEntregaEstimada')} />
        </div>
        <button className="btn" type="submit">Crear envío</button>
        {msg && <span className={msg.startsWith('Error') ? 'msg-error' : 'msg-ok'}>{msg}</span>}
      </form>

      {cargando ? (
        <p>Cargando envíos...</p>
      ) : error ? (
        <p className="msg-error">Error: {error}</p>
      ) : envios.length === 0 ? (
        <p>No hay envíos registrados.</p>
      ) : (
        <table className="tabla">
          <thead>
            <tr><th>ID</th><th>Pedido</th><th>Transportista</th><th>Destino</th><th>Estado</th><th>Entrega estimada</th></tr>
          </thead>
          <tbody>
            {envios.map(e => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.pedidoId}</td>
                <td>{e.transportista}</td>
                <td>{e.direccionDestino}</td>
                <td><span className="badge" style={{ background: colorEstado(e.estado) }}>{e.estado}</span></td>
                <td>{e.fechaEntregaEstimada}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default EnviosPanel
