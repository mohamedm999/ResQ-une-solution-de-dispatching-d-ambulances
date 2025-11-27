import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Incident, IncidentStatus } from '@/types'

interface IncidentsState {
  items: Incident[]
  loading: boolean
  error: string | null
}

const initialState: IncidentsState = {
  items: [],
  loading: false,
  error: null,
}

const incidentsSlice = createSlice({
  name: 'incidents',
  initialState,
  reducers: {
    setIncidents: (state, action: PayloadAction<Incident[]>) => {
      state.items = action.payload
      state.loading = false
      state.error = null
    },
    addIncident: (state, action: PayloadAction<Incident>) => {
      state.items.unshift(action.payload)
    },
    updateIncidentStatus: (
      state,
      action: PayloadAction<{ id: string; status: IncidentStatus }>
    ) => {
      const incident = state.items.find((i) => i.id === action.payload.id)
      if (incident) {
        incident.status = action.payload.status
        if (action.payload.status === 'Terminé') {
          incident.completedAt = new Date().toISOString()
        }
      }
    },
    assignAmbulance: (
      state,
      action: PayloadAction<{ incidentId: string; ambulanceId: string }>
    ) => {
      const incident = state.items.find((i) => i.id === action.payload.incidentId)
      if (incident) {
        incident.assignedAmbulanceId = action.payload.ambulanceId
        incident.status = 'En cours'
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
  setIncidents,
  addIncident,
  updateIncidentStatus,
  assignAmbulance,
  setLoading,
  setError,
} = incidentsSlice.actions

export default incidentsSlice.reducer
