# frontend-web

Frontend React del sistema SmartLogix.

## Responsabilidad

Interfaz de usuario para que las PYMEs gestionen su inventario y pedidos. Se comunica exclusivamente con el BFF.

## Puerto

`3000` (desarrollo)

## Tecnologías

- React 18
- Vite 5
- JavaScript (ES Modules)

## Patrones de diseño

- **Observer (useState/useEffect)**: cada componente define estado observado con `useState`. `useEffect` reacciona al montaje del componente cargando datos del BFF. Cuando el estado cambia, React re-renderiza automáticamente el componente — comportamiento análogo al patrón Observer donde el estado es el Subject y el componente es el Observer.

## NPM modules reutilizables

El campo `exports` en `package.json` expone los componentes y servicios como módulos independientes reutilizables:

```json
"exports": {
  "./InventarioPanel": "./src/components/InventarioPanel/index.jsx",
  "./PedidosPanel": "./src/components/PedidosPanel/index.jsx"
}
```

## Estructura

```
src/
├── components/
│   ├── InventarioPanel/index.jsx   ← Lista productos (Observer con useState/useEffect)
│   └── PedidosPanel/index.jsx      ← Lista pedidos  (Observer con useState/useEffect)
├── services/
│   ├── inventarioService.js        ← Llamadas HTTP al BFF para inventario
│   └── pedidosService.js           ← Llamadas HTTP al BFF para pedidos
├── App.jsx                         ← Componente raíz, gestiona vista activa
└── main.jsx                        ← Punto de entrada React
```

## Instalación y ejecución

```bash
npm install
npm run dev
```

El proxy en `vite.config.js` redirige `/api` al BFF en `http://localhost:8080`.

## Prerequisitos

Tener el BFF corriendo en el puerto 8080 antes de iniciar el frontend.

## Pruebas y cobertura

Pruebas unitarias con **Vitest** + **Testing Library** (entorno jsdom). Cubren los
servicios (`inventarioService`, `pedidosService`) y los componentes
(`InventarioPanel`, `PedidosPanel`, `App`) en sus estados de carga, datos, vacío y error.

```bash
npm install
npm test               # ejecuta las pruebas
npm run test:coverage  # ejecuta las pruebas y genera el reporte de cobertura
```

El reporte HTML queda en `coverage/index.html`. El umbral mínimo está configurado en
`vite.config.js` (60%); si la cobertura baja de ese valor, el comando falla.
Cobertura actual de líneas: **100%**.

