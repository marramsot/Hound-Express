

import guidesReducer, { addGuide, updateGuideStatus } from '../store/guidesSlice'
import type { Guide } from '../types/Guide'
import { describe, test, expect } from '@jest/globals'

// Verificamos que Redux registre correctamente una nueva guía.
describe('Registro de guías', () => {
  test('Debe agregar una nueva guía al estado', () => {
    // Creamos una guía de prueba.
    const nuevaGuia: Guide = {
      numeroGuia: 101,
      origen: 'Puebla',
      destino: 'Ciudad de México',
      destinatario: 'Juan Pérez',
      fecha: '20/11/2026',
      estado: 'Pendiente',
      historial: [],
    }

    // Ejecutamos el reducer con un estado inicialmente vacío.
    const nuevoEstado = guidesReducer([], addGuide(nuevaGuia))

    // Verificamos que se haya agregado una guía.
    expect(nuevoEstado).toHaveLength(1)

    // Verificamos que la guía registrada sea la correcta.
    expect(nuevoEstado[0]).toEqual(nuevaGuia)
  })
})

describe('Actualización de estados', () => {
  test('Debe actualizar una guía respetando el orden de estados', () => {
    // Creamos una guía con estado Pendiente.
    const guia: Guide = {
      numeroGuia: 102,
      origen: 'Puebla',
      destino: 'Veracruz',
      destinatario: 'María López',
      fecha: '20/11/2026',
      estado: 'Pendiente',
      historial: [],
    }

    // Primer cambio: Pendiente a En tránsito.
    const primerEstado = guidesReducer(
      [guia],
      updateGuideStatus(102)
    )

    expect(primerEstado[0].estado).toBe('En tránsito')
    expect(primerEstado[0].historial).toHaveLength(1)
    expect(primerEstado[0].historial[0].estadoAnterior).toBe('Pendiente')
    expect(primerEstado[0].historial[0].estadoNuevo).toBe('En tránsito')

    // Segundo cambio: En tránsito a Entregado.
    const segundoEstado = guidesReducer(
      primerEstado,
      updateGuideStatus(102)
    )

    expect(segundoEstado[0].estado).toBe('Entregado')
    expect(segundoEstado[0].historial).toHaveLength(2)
    expect(segundoEstado[0].historial[1].estadoAnterior).toBe('En tránsito')
    expect(segundoEstado[0].historial[1].estadoNuevo).toBe('Entregado')

    // Una guía entregada ya no debe cambiar de estado.
    const tercerEstado = guidesReducer(
      segundoEstado,
      updateGuideStatus(102)
    )

    expect(tercerEstado).toEqual(segundoEstado)
  })
})
