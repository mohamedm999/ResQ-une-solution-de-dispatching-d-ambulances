import { cn } from '@/lib/utils'

interface StatusIndicatorProps {
    status: 'online' | 'offline' | 'busy' | 'warning' | 'maintenance' | string
    className?: string
}

export function StatusIndicator({ status, className }: StatusIndicatorProps) {
    const getColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'online':
            case 'en service':
            case 'normal':
                return 'bg-green-500'
            case 'busy':
            case 'en cours':
            case 'occupied':
                return 'bg-red-500'
            case 'warning':
            case 'urgent':
            case 'pause':
                return 'bg-orange-500'
            case 'critical':
                return 'bg-red-600 animate-pulse'
            case 'maintenance':
            case 'hors service':
                return 'bg-gray-500'
            default:
                return 'bg-blue-500'
        }
    }

    return (
        <span
            className={cn(
                'inline-block h-3 w-3 rounded-full ring-2 ring-white dark:ring-slate-900',
                getColor(status),
                className
            )}
        />
    )
}
