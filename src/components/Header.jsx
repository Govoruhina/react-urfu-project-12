import { Link, useNavigate } from 'react-router-dom'
import { Anchor, Button, Group, Paper } from '@mantine/core'
import { useQueryClient } from '@tanstack/react-query'

import useAuthStore from '../stores/authStore.js'
import useChatStore from '../stores/chatStore.js'

const Header = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = async () => {
    logout()

    useChatStore.getState().setCurrentChannelId(null)
    useChatStore.getState().closeModal()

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
          Hexlet Chat
        </Anchor>

        {token && (
          <Button onClick={handleLogout}>
            Выйти
          </Button>
        )}
      </Group>
    </Paper>
  )
}

export default Header