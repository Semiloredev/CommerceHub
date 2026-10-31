import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createHead, UnheadProvider } from '@unhead/react/client'
import { ErrorBoundary } from 'react-error-boundary'
import './index.css'
import App from './App.tsx'
import ApplicationErrorFallback from './ApplicationErrorFallback.tsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

const head = createHead()
const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('The root element was not found. Check index.html.')
}

createRoot(rootElement).render(
  <StrictMode>
    <UnheadProvider value={head}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ErrorBoundary FallbackComponent={ApplicationErrorFallback}>
            <App />
          </ErrorBoundary>
        </BrowserRouter>
      </QueryClientProvider>
    </UnheadProvider>
  </StrictMode>,
)
