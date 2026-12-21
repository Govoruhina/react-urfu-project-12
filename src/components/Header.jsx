import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Anchor, Button, Group, Paper } from '@mantine/core'
import { useQueryClient } from '@tanstack/react-query'

import {
  useAuthStore,
  useServices,
} from '../stores/services.js'

const Header = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { chatStore } = useServices()

  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = async () => {
    logout()

    chatStore.getState().setCurrentChannelId(null)
    chatStore.getState().closeModal()

    await queryClient.cancelQueries()
    queryClient.clear()

    navigate('/login', { replace: true })
  }

  return (
    <Paper withBorder p="md" radius={0}>
      <Group justify="space-between">
        <Anchor
          component={Link}
          to="/"
          fw={700}
          size="xl"
          c="dark"
          underline="never"
        >
          {t('common.appName')}
        </Anchor>

        {token && (
          <Button onClick={handleLogout}>
            {t('common.logout')}
          </Button>
        )}
      </Group>
    </Paper>
  )
}

export default Header