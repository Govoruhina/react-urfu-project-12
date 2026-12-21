import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'

import { MantineProvider } from '@mantine/core'
import {
  Notifications,
  notifications,
  createNotificationsStore,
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
import createAuthStore from './stores/authStore.js'
import createChatStore from './stores/chatStore.js'
import { ServicesContext } from './stores/services.js'
import createApiClient from './api/client.js'
import SocketSubscriptions from './components/SocketSubscriptions.jsx'
import ru from './locales/ru.js'

const init = async (socket) => {
  const authStore = createAuthStore()
  const chatStore = createChatStore()
  const notificationsStore = createNotificationsStore()
  const apiRequest = createApiClient(authStore)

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
    notifications.show(
      {
        id: key,
        message: i18n.t(key),
        color: 'red',
        autoClose: 5000,
      },
      notificationsStore,
    )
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

  const services = {
    authStore,
    chatStore,
    apiRequest,
    notificationsStore,
  }

  return (
    <ServicesContext.Provider value={services}>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={queryClient}>
          <MantineProvider>
            <Notifications
              store={notificationsStore}
              position="top-right"
              limit={3}
            />

            <SocketSubscriptions socket={socket} />

            <App />
          </MantineProvider>
        </QueryClientProvider>
      </I18nextProvider>
    </ServicesContext.Provider>
  )
}

export default init