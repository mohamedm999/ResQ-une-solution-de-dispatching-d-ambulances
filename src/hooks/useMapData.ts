import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useAppDispatch } from '@/hooks/useRedux'
import { setAmbulances } from '@/store/slices/ambulancesSlice'
import { setIncidents } from '@/store/slices/incidentsSlice'
import { ambulanceService } from '@/services/ambulanceService'
import { incidentService } from '@/services/incidentService'

export function useMapData() {
  const dispatch = useAppDispatch()

  const { data: ambulances } = useQuery({
    queryKey: ['ambulances'],
    queryFn: ambulanceService.getAll,
    refetchInterval: 5000, // Poll every 5 seconds
  })

  const { data: incidents } = useQuery({
    queryKey: ['incidents'],
    queryFn: incidentService.getAll,
    refetchInterval: 5000,
  })

  useEffect(() => {
    if (ambulances) {
      dispatch(setAmbulances(ambulances))
    }
  }, [ambulances, dispatch])

  useEffect(() => {
    if (incidents) {
      dispatch(setIncidents(incidents))
    }
  }, [incidents, dispatch])

  return { ambulances, incidents }
}
