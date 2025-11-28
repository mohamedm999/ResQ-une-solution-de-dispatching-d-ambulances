import { useEffect } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import MarkerClusterGroup from 'react-leaflet-cluster'
import { useAppSelector, useAppDispatch } from '@/hooks/useRedux'
import { setMapView, selectIncident } from '@/store/slices/uiSlice'
import { cn } from '@/lib/utils'
import { useMapData } from '@/hooks/useMapData'
import { AmbulanceMarker } from './AmbulanceMarker'
import { IncidentMarker } from './IncidentMarker'
import { MapControls } from './MapControls'

// Component to handle map view updates from Redux state
function MapController() {
    const map = useMap()
    const { mapCenter, mapZoom } = useAppSelector((state) => state.ui)

    useEffect(() => {
        map.setView(mapCenter, mapZoom)
    }, [mapCenter, mapZoom, map])

    return null
}

// Component to handle map move events and update Redux state
function MapEvents() {
    const map = useMap()
    const dispatch = useAppDispatch()

    useEffect(() => {
        const onMoveEnd = () => {
            const center = map.getCenter()
            const zoom = map.getZoom()
            dispatch(
                setMapView({
                    center: { lat: center.lat, lng: center.lng },
                    zoom,
                })
            )
        }

        map.on('moveend', onMoveEnd)
        return () => {
            map.off('moveend', onMoveEnd)
        }
    }, [map, dispatch])

    return null
}

interface MapViewProps {
    className?: string
}

export default function MapView({ className }: MapViewProps) {
    const { mapCenter, mapZoom } = useAppSelector((state) => state.ui)
    const { items: ambulances } = useAppSelector((state) => state.ambulances)
    const { items: incidents } = useAppSelector((state) => state.incidents)
    const dispatch = useAppDispatch()

    // Initialize data fetching
    useMapData()

    return (
        <div className={cn('relative w-full h-full min-h-[500px]', className)}>
            <MapContainer
                center={mapCenter}
                zoom={mapZoom}
                scrollWheelZoom={true}
                zoomControl={false}
                className="w-full h-full z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapController />
                <MapEvents />
                <MapControls />

                {/* Ambulances Layer */}
                <MarkerClusterGroup chunkedLoading>
                    {ambulances.map((ambulance) => (
                        <AmbulanceMarker
                            key={ambulance.id}
                            ambulance={ambulance}
                            onClick={(amb) => console.log('Ambulance clicked:', amb)}
                        />
                    ))}
                </MarkerClusterGroup>

                {/* Incidents Layer */}
                {incidents.map((incident) => (
                    <IncidentMarker
                        key={incident.id}
                        incident={incident}
                        onClick={(inc) => dispatch(selectIncident(inc.id))}
                    />
                ))}
            </MapContainer>
        </div>
    )
}
