import { divIcon } from 'leaflet'
import { Marker, Popup } from 'react-leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import { Truck as AmbulanceIcon } from 'lucide-react'
import { Ambulance } from '@/types'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { cn } from '@/lib/utils'

interface AmbulanceMarkerProps {
    ambulance: Ambulance
    onClick?: (ambulance: Ambulance) => void
}

export function AmbulanceMarker({ ambulance, onClick }: AmbulanceMarkerProps) {
    const getColor = (status: string) => {
        switch (status) {
            case 'En service':
                return 'text-green-600 bg-green-100 border-green-600'
            case 'En cours': // Assuming 'En cours' is mapped to 'En service' but occupied
                return 'text-blue-600 bg-blue-100 border-blue-600'
            case 'Pause':
                return 'text-orange-600 bg-orange-100 border-orange-600'
            case 'Maintenance':
            case 'Hors service':
                return 'text-gray-600 bg-gray-100 border-gray-600'
            default:
                return 'text-blue-600 bg-blue-100 border-blue-600'
        }
    }

    // Create custom icon using Lucide icon
    const iconMarkup = renderToStaticMarkup(
        <div
            className={cn(
                'flex items-center justify-center w-8 h-8 rounded-full border-2 shadow-md transform transition-transform duration-300',
                getColor(ambulance.status)
            )}
            style={{ transform: `rotate(${ambulance.direction || 0}deg)` }}
        >
            <AmbulanceIcon size={16} />
        </div>
    )

    const customIcon = divIcon({
        html: iconMarkup,
        className: 'custom-marker-icon', // Remove default leaflet styles
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
    })

    return (
        <Marker
            position={ambulance.position}
            icon={customIcon}
            eventHandlers={{
                click: () => onClick?.(ambulance),
            }}
        >
            <Popup>
                <div className="p-2 min-w-[200px]">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">{ambulance.registration}</h3>
                        <StatusBadge status={ambulance.status} />
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                        <p>
                            <span className="font-medium text-foreground">Type:</span>{' '}
                            {ambulance.equipmentType}
                        </p>
                        <p>
                            <span className="font-medium text-foreground">Équipage:</span>{' '}
                            {ambulance.crewSize} pers.
                        </p>
                        {ambulance.currentIncidentId && (
                            <p className="text-blue-600 font-medium">
                                En intervention (ID: {ambulance.currentIncidentId})
                            </p>
                        )}
                    </div>
                </div>
            </Popup>
        </Marker>
    )
}
