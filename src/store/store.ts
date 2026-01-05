import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from './dashboardSlice'
import { api } from '../services/api'

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

