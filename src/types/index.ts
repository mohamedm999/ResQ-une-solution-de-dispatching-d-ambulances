export type AmbulanceStatus = 'En service' | 'Pause' | 'Maintenance' | 'Hors service'
export type EquipmentType = 'Ambulance' | 'SMUR' | 'VSAV'

export interface Ambulance {
  id: string
  registration: string
  status: AmbulanceStatus
  equipmentType: EquipmentType
  crewSize: number
  position: {
    lat: number
    lng: number
  }
  direction?: number // 0-360 degrees
  currentIncidentId?: string
}

export type IncidentSeverity = 'Normal' | 'Urgent' | 'Critical'
export type IncidentStatus = 'En attente' | 'En cours' | 'Terminé'

export interface Incident {
  id: string
  address: string
  patientName: string
  severity: IncidentSeverity
  description: string
  status: IncidentStatus
  position: {
    lat: number
    lng: number
  }
  assignedAmbulanceId?: string
  createdAt: string
  completedAt?: string
}

export interface Activity {
  id: string
  type: 'incident_created' | 'ambulance_assigned' | 'status_changed' | 'incident_completed'
  message: string
  timestamp: string
  incidentId?: string
  ambulanceId?: string
}
