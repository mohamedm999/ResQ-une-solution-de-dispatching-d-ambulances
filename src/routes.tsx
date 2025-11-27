import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'

// Placeholder pages - will be implemented in later phases
const DashboardPage = () => (
    <div className="p-8">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-muted-foreground mt-2">Coming soon in Phase 5...</p>
    </div>
)

const MapPage = () => (
    <div className="p-8">
        <h2 className="text-2xl font-bold">Carte Interactive</h2>
        <p className="text-muted-foreground mt-2">Coming soon in Phase 2...</p>
    </div>
)

const FleetPage = () => (
    <div className="p-8">
        <h2 className="text-2xl font-bold">Gestion de Flotte</h2>
        <p className="text-muted-foreground mt-2">Coming soon in Phase 4...</p>
    </div>
)

const IncidentsPage = () => (
    <div className="p-8">
        <h2 className="text-2xl font-bold">Historique des Incidents</h2>
        <p className="text-muted-foreground mt-2">Coming soon in Phase 3...</p>
    </div>
)

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<DashboardPage />} />
                <Route path="map" element={<MapPage />} />
                <Route path="fleet" element={<FleetPage />} />
                <Route path="incidents" element={<IncidentsPage />} />
            </Route>
        </Routes>
    )
}
