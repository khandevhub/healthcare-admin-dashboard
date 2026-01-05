import { createSlice } from '@reduxjs/toolkit'

interface DashboardState {
  title: string
}

const initialState: DashboardState = {
  title: 'Dashboard',
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setTitle(state, action) {
      state.title = action.payload
    },
  },
})

export const { setTitle } = dashboardSlice.actions
export default dashboardSlice.reducer
