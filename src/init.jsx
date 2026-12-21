import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import App from './App.jsx'

const init = async (socket) => {
  const queryClient = new QueryClient()

  socket.on('newMessage', () => {
    queryClient.invalidateQueries({
      queryKey: ['messages'],
    })
  })

  socket.on('connect', () => {
    queryClient.invalidateQueries({
      queryKey: ['messages'],
    })
  })

  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <App socket={socket} />
      </MantineProvider>
    </QueryClientProvider>
  )
}

export default init