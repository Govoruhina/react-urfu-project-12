import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import App from './App.jsx'
import useChatStore from './stores/chatStore.js'

const init = async (socket) => {
  const queryClient = new QueryClient()

  const updateChannels = () => {
    queryClient.invalidateQueries({
      queryKey: ['channels'],
    })
  }

  const updateMessages = () => {
    queryClient.invalidateQueries({
      queryKey: ['messages'],
    })
  }

  socket.on('newMessage', updateMessages)
  socket.on('newChannel', updateChannels)
  socket.on('renameChannel', updateChannels)

  socket.on('removeChannel', ({ id }) => {
    const store = useChatStore.getState()

    if (store.currentChannelId === id) {
      store.setCurrentChannelId(null)
    }

    updateChannels()
    updateMessages()
  })

  socket.on('connect', () => {
    updateChannels()
    updateMessages()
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