import { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
    children?: ReactNode
}

interface State {
    hasError: boolean
    error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    }

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error }
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo)
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
                    <div className="rounded-full bg-red-100 p-4 dark:bg-red-900/20">
                        <AlertTriangle className="h-12 w-12 text-red-600 dark:text-red-400" />
                    </div>
                    <h2 className="mt-6 text-2xl font-bold tracking-tight">
                        Une erreur est survenue
                    </h2>
                    <p className="mt-2 text-muted-foreground max-w-md">
                        {this.state.error?.message ||
                            'Une erreur inattendue s\'est produite. Veuillez rafraîchir la page.'}
                    </p>
                    <div className="mt-6 flex gap-4">
                        <Button
                            variant="outline"
                            onClick={() => window.location.reload()}
                        >
                            Rafraîchir la page
                        </Button>
                        <Button
                            onClick={() => this.setState({ hasError: false, error: null })}
                        >
                            Réessayer
                        </Button>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}
