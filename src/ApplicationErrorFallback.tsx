import { Button } from './components/ui/button'

type ApplicationErrorFallbackProps = {
  resetErrorBoundary: () => void
}

export default function ApplicationErrorFallback({
  resetErrorBoundary,
}: ApplicationErrorFallbackProps) {
  return (
    <main role="alert" className="application-error">
      <h1>CommerceHub ran into a problem</h1>
      <p>Your data has not been intentionally deleted. Try loading the page again.</p>
      <Button type="button" onClick={resetErrorBoundary}>
        Try again
      </Button>
    </main>
  )
}
