import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'
import * as Sentry from '@sentry/react'
import init from './init.jsx'

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  enabled: Boolean(import.meta.env.VITE_SENTRY_DSN),
  environment: import.meta.env.MODE,
  sendDefaultPii: false,
})

const socket = io()

const run = async () => {
  const app = await init(socket)

  createRoot(document.getElementById('root')).render(
    <Sentry.ErrorBoundary>
      {app}
    </Sentry.ErrorBoundary>,
  )
}

run().catch((error) => {
  Sentry.captureException(error)
  console.error(error)
})