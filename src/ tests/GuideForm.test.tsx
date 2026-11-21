
import { describe, test, expect } from '@jest/globals'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import guidesReducer from '../store/guidesSlice'
import GuideForm from '../components/GuideForm/GuideForm'

// Probamos el registro de guías desde el formulario.
describe('Componente GuideForm', () => {
  test('Debe registrar una guía correctamente', () => {
    // Creamos un store independiente para esta prueba.
    const testStore = configureStore({
      reducer: {
        guides: guidesReducer,
      },
      preloadedState: {
        guides: [],
      },
    })

    // Mostramos el formulario conectado a Redux.
    render(
      <Provider store={testStore}>
        <GuideForm />
      </Provider>
    )

    // Llenamos los campos del formulario.
    fireEvent.change(screen.getByLabelText('Número de guía'), {
      target: { value: '103' },
    })

    fireEvent.change(screen.getByLabelText('Origen'), {
      target: { value: 'Puebla' },
    })

    fireEvent.change(screen.getByLabelText('Destino'), {
      target: { value: 'Veracruz' },
    })

    fireEvent.change(screen.getByLabelText('Destinatario'), {
      target: { value: 'Juan Pérez' },
    })

    fireEvent.change(screen.getByLabelText('Fecha de creación'), {
      target: { value: '2026-11-20' },
    })

    fireEvent.click(screen.getByLabelText('Pendiente'))

    // Enviamos el formulario.
    fireEvent.click(
      screen.getByRole('button', { name: 'Registrar guía' })
    )

    // Comprobamos que Redux guardó la guía.
    const guias = testStore.getState().guides

    expect(guias).toHaveLength(1)
    expect(guias[0].numeroGuia).toBe(103)
    expect(guias[0].origen).toBe('Puebla')
    expect(guias[0].destino).toBe('Veracruz')
    expect(guias[0].destinatario).toBe('Juan Pérez')
    expect(guias[0].estado).toBe('Pendiente')
  })
})
