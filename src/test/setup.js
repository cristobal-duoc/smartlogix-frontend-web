// Configuracion global de las pruebas (Vitest).
// Importa los matchers de jest-dom (toBeInTheDocument, etc.) y limpia el DOM
// despues de cada test para que las pruebas no se afecten entre si.
import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})
