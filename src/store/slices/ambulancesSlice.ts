import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Ambulance, AmbulanceStatus } from '@/types'

interface AmbulancesState {
  items: Ambulance[]
  loading: boolean
  error: string | null
}

const initialState: AmbulancesState = {
  items: [],
  loading: false,
  error: null,
}

const ambulancesSlice = createSlice({
  name: 'ambulances',
  initialState,
  reducers: {
    setAmbulances: (state, action: PayloadAction<Ambulance[]>) => {
      state.items = action.payload
      state.loading = false
      state.error = null
    },
    updateAmbulanceStatus: (
      state,
      action: PayloadAction<{ id: string; status: AmbulanceStatus }>
    ) => {
      const ambulance = state.items.find((a) => a.id === action.payload.id)
      if (ambulance) {
        ambulance.status = action.payload.status
      }
    },
    updateAmbulancePosition: (
      state,
      action: PayloadAction<{ id: string; position: { lat: number; lng: number } }>
    ) => {
      const ambulance = state.items.find((a) => a.id === action.payload.id)
      if (ambulance) {
        ambulance.position = action.payload.position
      }
    },
    assignAmbulanceToIncident: (
      state,
      action: PayloadAction<{ ambulanceId: string; incidentId: string }>
    ) => {
      const ambulance = state.items.find((a) => a.id === action.payload.ambulanceId)
      if (ambulance) {
        ambulance.currentIncidentId = action.payload.incidentId
        ambulance.status = 'En service'
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.loading = false
    },
  },
})

export const {
  setAmbulances,
  updateAmbulanceStatus,
  updateAmbulancePosition,
  assignAmbulanceToIncident,
  setLoading,
  setError,
} = ambulancesSlice.actions

export default ambulancesSlice.reducer
