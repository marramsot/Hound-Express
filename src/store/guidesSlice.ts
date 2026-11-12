
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Guide, EstadoGuia } from '../types/Guide'

// Recuperamos las guías guardadas en localStorage.
const savedGuides = localStorage.getItem('hound-guides')

// Definimos el estado inicial de las guías.
const initialState: Guide[] = savedGuides
  ? JSON.parse(savedGuides)
  : []

// Creamos el slice que administrará nuestras guías.
const guidesSlice = createSlice({
  name: 'guides',
  initialState,
  reducers: {
    // Agregamos una nueva guía al arreglo.
    addGuide: (state, action: PayloadAction<Guide>) => {
      state.push(action.payload)
    },

    // Actualizamos el estado de una guía.
    updateGuideStatus: (
      state,
      action: PayloadAction<number>
    ) => {
      // Buscamos la guía por su número.
      const guide = state.find(
        (guide) => guide.numeroGuia === action.payload
      )

      // Si no existe o ya fue entregada, no hacemos cambios.
      if (!guide || guide.estado === 'Entregado') {
        return
      }

      // Determinamos el siguiente estado.
      const nuevoEstado: EstadoGuia =
        guide.estado === 'Pendiente'
          ? 'En tránsito'
          : 'Entregado'

      // Registramos la fecha del cambio.
      const fechaCambio = new Date().toLocaleString()

      // Agregamos el movimiento al historial.
      guide.historial.push({
        fechaCambio,
        estadoAnterior: guide.estado,
        estadoNuevo: nuevoEstado,
      })

      // Actualizamos los datos de la guía.
      guide.estado = nuevoEstado
      guide.fecha = fechaCambio
    },
  },
})

// Exportamos las acciones para utilizarlas en los componentes.
export const { addGuide, updateGuideStatus } = guidesSlice.actions

// Exportamos el reducer para registrarlo en el store.
export default guidesSlice.reducer
