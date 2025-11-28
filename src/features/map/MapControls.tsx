import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Locate, Plus, Minus, RefreshCw } from 'lucide-react'
import { useMap } from 'react-leaflet'
import { useAppDispatch } from '@/hooks/useRedux'
import { setMapView } from '@/store/slices/uiSlice'

export function MapControls() {
    const map = useMap()
    const dispatch = useAppDispatch()

    const handleZoomIn = () => {
        map.zoomIn()
    }

    const handleZoomOut = () => {
        map.zoomOut()
    }

    const handleResetView = () => {
        const defaultCenter = {
            lat: parseFloat(import.meta.env.VITE_MAP_CENTER_LAT || '33.5731'),
            lng: parseFloat(import.meta.env.VITE_MAP_CENTER_LNG || '-7.5898'),
        }
        const defaultZoom = parseInt(import.meta.env.VITE_MAP_DEFAULT_ZOOM || '12')

        map.setView(defaultCenter, defaultZoom)
        dispatch(setMapView({ center: defaultCenter, zoom: defaultZoom }))
    }

    return (
        <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
            <Card className="p-1 flex flex-col gap-1 shadow-md">
                <Button variant="ghost" size="icon" onClick={handleZoomIn} title="Zoom avant">
                    <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={handleZoomOut} title="Zoom arrière">
                    <Minus className="h-4 w-4" />
                </Button>
            </Card>

            <Card className="p-1 flex flex-col gap-1 shadow-md">
                <Button variant="ghost" size="icon" onClick={handleResetView} title="Vue par défaut">
                    <RefreshCw className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => map.locate()} title="Ma position">
                    <Locate className="h-4 w-4" />
                </Button>
            </Card>
        </div>
    )
}
