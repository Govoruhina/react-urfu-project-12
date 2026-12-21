import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'

import { MantineProvider } from '@mantine/core'
import {
  Notifications,
  notifications,
} from '@mantine/notifications'
import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
  MutationCache,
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

  const showError = (key) => {
    notifications.show({
      id: key,
      message: i18n.t(key),
      color: 'red',
      autoClose: 5000,
    })
  }

  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: () => {
        showError('notifications.loadError')
      },
    }),

    mutationCache: new MutationCache({
      onError: (error) => {
        if (error instanceof TypeError) {
          showError('notifications.networkError')
        } else {
          showError('notifications.operationError')
        }
      },
    }),
  })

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
          <Notifications
            position="top-right"
            limit={3}
          />

          <App socket={socket} />
        </MantineProvider>
      </QueryClientProvider>
    </I18nextProvider>
  )
}

export default init