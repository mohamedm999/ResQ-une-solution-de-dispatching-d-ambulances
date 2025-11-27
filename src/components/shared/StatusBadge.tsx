import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
    status: string
    className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    const getVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'en service':
            case 'normal':
            case 'terminé':
                return 'default' // Primary color (usually blue/black) -> we might want custom colors
            case 'en cours':
            case 'critical':
                return 'destructive'
            case 'urgent':
            case 'pause':
                return 'secondary' // Usually gray/muted
            case 'maintenance':
            case 'hors service':
                return 'outline'
            default:
                return 'default'
        }
    }

    // Custom styling based on status for more specific colors than Shadcn variants
    const getCustomStyle = (status: string) => {
        switch (status.toLowerCase()) {
            case 'en service':
            case 'normal':
            case 'terminé':
                return 'bg-green-100 text-green-800 hover:bg-green-100 border-green-200'
            case 'en cours':
                return 'bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200'
            case 'critical':
                return 'bg-red-100 text-red-800 hover:bg-red-100 border-red-200'
            case 'urgent':
            case 'pause':
                return 'bg-orange-100 text-orange-800 hover:bg-orange-100 border-orange-200'
            case 'maintenance':
            case 'hors service':
                return 'bg-gray-100 text-gray-800 hover:bg-gray-100 border-gray-200'
            default:
                return ''
        }
    }

    return (
        <Badge
            variant="outline"
            className={cn('font-medium border', getCustomStyle(status), className)}
        >
            {status}
        </Badge>
    )
}
