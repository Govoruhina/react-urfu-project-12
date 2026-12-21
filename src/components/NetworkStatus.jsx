import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { notifications } from '@mantine/notifications'
import { useServices } from '../stores/services.js'

const NetworkStatus = () => {
  const { t } = useTranslation()
  const { notificationsStore } = useServices()

  useEffect(() => {
    const handleOffline = () => {
      notifications.show(
        {
          id: 'network-offline',
          message: t('notifications.offline'),
          color: 'red',
          autoClose: false,
        },
        notificationsStore,
      )
    }

    const handleOnline = () => {
      notifications.hide(
        'network-offline',
        notificationsStore,
      )
    }

    window.addEventListener('offline', handleOffline)
    window.addEventListener('online', handleOnline)

    if (!navigator.onLine) {
      handleOffline()
    }

    return () => {
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('online', handleOnline)

      notifications.hide(
        'network-offline',
        notificationsStore,
      )
    }
  }, [t, notificationsStore])

  return null
}

export default NetworkStatus