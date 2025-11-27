import { Outlet, NavLink } from 'react-router-dom'
import { LayoutDashboard, Map, Truck, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Carte', href: '/map', icon: Map },
    { name: 'Flotte', href: '/fleet', icon: Truck },
    { name: 'Incidents', href: '/incidents', icon: FileText },
]

export default function Layout() {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-white border-b border-border">
                <div className="px-6 py-4">
                    <h1 className="text-2xl font-bold text-primary">
                        🚑 ResQ
                        <span className="text-sm font-normal text-muted-foreground ml-2">
                            Système de Dispatching d'Ambulances
                        </span>
                    </h1>
                </div>
            </header>

            <div className="flex">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-border min-h-[calc(100vh-73px)]">
                    <nav className="p-4 space-y-2">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.href}
                                end={item.href === '/'}
                                className={({ isActive }) =>
                                    cn(
                                        'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                                        isActive
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                    )
                                }
                            >
                                <item.icon className="h-5 w-5" />
                                <span className="font-medium">{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 bg-muted/30">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
