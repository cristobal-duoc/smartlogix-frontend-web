import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Punto de entrada de la aplicación React
// createRoot: API moderna de React 18 para renderizar la aplicación
// El componente App se monta dentro del div#root definido en index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
