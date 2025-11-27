import api from './api'
import type { Incident, IncidentStatus } from '@/types'

export const incidentService = {
  async getAll(): Promise<Incident[]> {
    const response = await api.get<Incident[]>('/incidents')
    return response.data
  },

  async getById(id: string): Promise<Incident> {
    const response = await api.get<Incident>(`/incidents/${id}`)
    return response.data
  },

  async create(incident: Omit<Incident, 'id' | 'createdAt'>): Promise<Incident> {
    const newIncident = {
      ...incident,
      createdAt: new Date().toISOString(),
    }
    const response = await api.post<Incident>('/incidents', newIncident)
    return response.data
  },

  async updateStatus(id: string, status: IncidentStatus): Promise<Incident> {
    const updates: Partial<Incident> = { status }
    if (status === 'Terminé') {
      updates.completedAt = new Date().toISOString()
    }
    const response = await api.patch<Incident>(`/incidents/${id}`, updates)
    return response.data
  },

  async assignAmbulance(incidentId: string, ambulanceId: string): Promise<Incident> {
    const response = await api.patch<Incident>(`/incidents/${incidentId}`, {
      assignedAmbulanceId: ambulanceId,
      status: 'En cours',
    })
    return response.data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/incidents/${id}`)
  },
}
