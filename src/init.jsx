import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { createInstance } from 'i18next'
import {
  I18nextProvider,
  initReactI18next,
} from 'react-i18next'

import App from './App.jsx'
import useChatStore from './stores/chatStore.js'
import ru from './locales/ru.js'

const init = async (socket) => {
  const i18n = createInstance()

  await i18n.use(initReactI18next).init({
    resources: {
      ru,
    },
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false,
    },
  })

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
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <MantineProvider>
          <App socket={socket} />
        </MantineProvider>
      </QueryClientProvider>
    </I18nextProvider>
  )
}

export default init