import { divIcon } from 'leaflet'
import { Marker, Popup } from 'react-leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import { AlertCircle } from 'lucide-react'
import { Incident } from '@/types'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface IncidentMarkerProps {
    incident: Incident
    onClick?: (incident: Incident) => void
}

export function IncidentMarker({ incident, onClick }: IncidentMarkerProps) {
    const getColor = (severity: string) => {
        switch (severity) {
            case 'Critical':
                return 'text-red-600 bg-red-100 border-red-600 animate-pulse'
            case 'Urgent':
                return 'text-orange-600 bg-orange-100 border-orange-600'
            case 'Normal':
                return 'text-blue-600 bg-blue-100 border-blue-600'
            default:
                return 'text-gray-600 bg-gray-100 border-gray-600'
        }
    }

    const iconMarkup = renderToStaticMarkup(
        <div
            className={cn(
                'flex items-center justify-center w-8 h-8 rounded-full border-2 shadow-md',
                getColor(incident.severity)
            )}
        >
            <AlertCircle size={18} />
        </div>
    )

    const customIcon = divIcon({
        html: iconMarkup,
        className: 'custom-marker-icon',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
    })

    return (
        <Marker
            position={incident.position}
            icon={customIcon}
            eventHandlers={{
                click: () => onClick?.(incident),
            }}
        >
            <Popup>
                <div className="p-2 min-w-[250px]">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">Incident #{incident.id.split('-')[1]}</h3>
                        <StatusBadge status={incident.severity} />
                    </div>
                    <p className="text-sm font-medium mb-2">{incident.address}</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                        <p>
                            <span className="font-medium text-foreground">Patient:</span>{' '}
                            {incident.patientName}
                        </p>
                        <p>
                            <span className="font-medium text-foreground">Description:</span>{' '}
                            {incident.description}
                        </p>
                        <p>
                            <span className="font-medium text-foreground">Statut:</span>{' '}
                            <StatusBadge status={incident.status} className="ml-1 scale-90" />
                        </p>
                        <p className="text-xs pt-2 border-t mt-2">
                            Créé le {format(new Date(incident.createdAt), 'dd MMM HH:mm', { locale: fr })}
                        </p>
                    </div>
                </div>
            </Popup>
        </Marker>
    )
}
