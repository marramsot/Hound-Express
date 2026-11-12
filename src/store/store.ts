
import { configureStore } from '@reduxjs/toolkit'
import guidesReducer from './guidesSlice'

// Creamos el store central de Redux.
// Registramos el reducer encargado de las guías.
export const store = configureStore({
  reducer: {
    guides: guidesReducer,
  },
})

// Guardamos las guías cada vez que cambia el estado de Redux.
store.subscribe(() => {
  const state = store.getState()

  localStorage.setItem(
    'hound-guides',
    JSON.stringify(state.guides)
  )
})

// Obtenemos el tipo del estado global.
export type RootState = ReturnType<typeof store.getState>

// Obtenemos el tipo de dispatch para TypeScript.
export type AppDispatch = typeof store.dispatch
