import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { store } from './store'

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
        },
    },
})

function App() {
    return (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <div className="min-h-screen bg-background">
                        <h1 className="text-4xl font-bold text-center p-8">
                            ResQ - Ambulance Dispatching System
                        </h1>
                        <p className="text-center text-muted-foreground">
                            Setting up foundation... 🚀
                        </p>
                    </div>
                    <Toaster position="top-right" richColors />
                </BrowserRouter>
            </QueryClientProvider>
        </Provider>
    )
}

export default App
