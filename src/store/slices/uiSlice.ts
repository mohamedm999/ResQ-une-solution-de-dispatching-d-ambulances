import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { AmbulanceStatus, IncidentSeverity } from '@/types'

interface UIState {
  selectedIncidentId: string | null
  dispatchPanelOpen: boolean
  filters: {
    ambulanceStatuses: AmbulanceStatus[]
    incidentSeverities: IncidentSeverity[]
  }
  mapCenter: {
    lat: number
    lng: number
  }
  mapZoom: number
}

const initialState: UIState = {
  selectedIncidentId: null,
  dispatchPanelOpen: false,
  filters: {
    ambulanceStatuses: [],
    incidentSeverities: [],
  },
  mapCenter: {
    lat: parseFloat(import.meta.env.VITE_MAP_CENTER_LAT || '33.5731'),
    lng: parseFloat(import.meta.env.VITE_MAP_CENTER_LNG || '-7.5898'),
  },
  mapZoom: parseInt(import.meta.env.VITE_MAP_DEFAULT_ZOOM || '12'),
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    selectIncident: (state, action: PayloadAction<string | null>) => {
      state.selectedIncidentId = action.payload
      state.dispatchPanelOpen = action.payload !== null
    },
    toggleDispatchPanel: (state) => {
      state.dispatchPanelOpen = !state.dispatchPanelOpen
      if (!state.dispatchPanelOpen) {
        state.selectedIncidentId = null
      }
    },
    setAmbulanceStatusFilter: (state, action: PayloadAction<AmbulanceStatus[]>) => {
      state.filters.ambulanceStatuses = action.payload
    },
    setIncidentSeverityFilter: (state, action: PayloadAction<IncidentSeverity[]>) => {
      state.filters.incidentSeverities = action.payload
    },
    resetFilters: (state) => {
      state.filters = {
        ambulanceStatuses: [],
        incidentSeverities: [],
      }
    },
    setMapView: (
      state,
      action: PayloadAction<{ center: { lat: number; lng: number }; zoom: number }>
    ) => {
      state.mapCenter = action.payload.center
      state.mapZoom = action.payload.zoom
    },
  },
})

export const {
  selectIncident,
  toggleDispatchPanel,
  setAmbulanceStatusFilter,
  setIncidentSeverityFilter,
  resetFilters,
  setMapView,
} = uiSlice.actions

export default uiSlice.reducer
