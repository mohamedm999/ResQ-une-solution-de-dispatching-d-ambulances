import api from './api'
import type { Ambulance, AmbulanceStatus } from '@/types'

export const ambulanceService = {
  async getAll(): Promise<Ambulance[]> {
    const response = await api.get<Ambulance[]>('/ambulances')
    return response.data
  },

  async getById(id: string): Promise<Ambulance> {
    const response = await api.get<Ambulance>(`/ambulances/${id}`)
    return response.data
  },

  async create(ambulance: Omit<Ambulance, 'id'>): Promise<Ambulance> {
    const response = await api.post<Ambulance>('/ambulances', ambulance)
    return response.data
  },

  async updateStatus(id: string, status: AmbulanceStatus): Promise<Ambulance> {
    const response = await api.patch<Ambulance>(`/ambulances/${id}`, { status })
    return response.data
  },

  async updatePosition(
    id: string,
    position: { lat: number; lng: number }
  ): Promise<Ambulance> {
    const response = await api.patch<Ambulance>(`/ambulances/${id}`, { position })
    return response.data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/ambulances/${id}`)
  },
}
