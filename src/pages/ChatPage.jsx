import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Center,
  Flex,
  Group,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import useAuthStore from '../stores/authStore.js'
import useChatStore from '../stores/chatStore.js'
import apiRequest from '../api/client.js'

const ChatPage = () => {
  const queryClient = useQueryClient()

  const username = useAuthStore((state) => state.username)

  const currentChannelId = useChatStore(
    (state) => state.currentChannelId,
  )

  const setCurrentChannelId = useChatStore(
    (state) => state.setCurrentChannelId,
  )

  const [message, setMessage] = useState('')

  const channelsQuery = useQuery({
    queryKey: ['channels'],
    queryFn: () => apiRequest('/channels'),
  })

  const messagesQuery = useQuery({
    queryKey: ['messages'],
    queryFn: () => apiRequest('/messages'),
  })

  const channels = channelsQuery.data ?? []
  const messages = messagesQuery.data ?? []

  const currentChannel =
    channels.find((channel) => channel.id === currentChannelId)
    ?? channels.find((channel) => channel.name === 'general')
    ?? channels[0]

  const currentMessages = messages.filter(
    (item) => item.channelId === currentChannel?.id,
  )

  const sendMessage = useMutation({
    mutationFn: (data) =>
      apiRequest('/messages', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    onSuccess: () => {
      setMessage('')

      queryClient.invalidateQueries({
        queryKey: ['messages'],
      })
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!message.trim() || !currentChannel || sendMessage.isPending) {
      return
    }

    sendMessage.mutate({
      body: message.trim(),
      channelId: currentChannel.id,
      username,
    })
  }

  if (channelsQuery.isPending || messagesQuery.isPending) {
    return (
      <Center mih="100vh">
        <Loader />
      </Center>
    )
  }

  if (channelsQuery.isError || messagesQuery.isError) {
    return (
      <Center mih="100vh">
        <Alert color="red" title="Ошибка загрузки">
          <Stack>
            <Text>Не удалось загрузить данные чата</Text>

            <Button
              onClick={() => {
                channelsQuery.refetch()
                messagesQuery.refetch()
              }}
            >
              Повторить
            </Button>
          </Stack>
        </Alert>
      </Center>
    )
  }

  return (
    <Flex direction="column" h="100vh">
      <Paper withBorder p="md" radius={0}>
        <Title order={2}>Hexlet Chat</Title>
      </Paper>

      <Flex flex={1} mih={0}>
        <Box
          w={240}
          bg="gray.1"
          p="md"
          flex="0 0 240px"
        >
          <Title order={4} mb="md">
            Каналы
          </Title>

          <Stack gap="xs">
            {channels.map((channel) => (
              <Button
                key={channel.id}
                variant={
                  channel.id === currentChannel?.id
                    ? 'filled'
                    : 'subtle'
                }
                color="gray"
                justify="flex-start"
                fullWidth
                onClick={() => setCurrentChannelId(channel.id)}
              >
                # {channel.name}
              </Button>
            ))}
          </Stack>
        </Box>

        <Flex direction="column" flex={1} miw={0}>
          <Paper withBorder p="md" radius={0} bg="gray.0">
            <Title order={4}>
              # {currentChannel?.name}
            </Title>

            <Text size="sm" c="dimmed">
              Сообщений: {currentMessages.length}
            </Text>
          </Paper>

          <ScrollArea flex={1} mih={0} p="md">
            <Stack gap="xs">
              {currentMessages.map((item) => (
                <Text key={item.id}>
                  <Text span fw={700}>
                    {item.username}:
                  </Text>{' '}
                  {item.body}
                </Text>
              ))}
            </Stack>
          </ScrollArea>

          <Box p="md">
            {sendMessage.isError && (
              <Alert color="red" mb="sm" role="alert">
                Не удалось отправить сообщение.
                Попробуйте ещё раз.
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Group gap="xs" align="center">
                <TextInput
                  flex={1}
                  aria-label="Новое сообщение"
                  placeholder="Введите сообщение..."
                  value={message}
                  onChange={(event) =>
                    setMessage(event.currentTarget.value)
                  }
                  disabled={sendMessage.isPending}
                />

                <Button
                  type="submit"
                  loading={sendMessage.isPending}
                  disabled={!message.trim() || !currentChannel}
                >
                  Отправить
                </Button>
              </Group>
            </form>
          </Box>
        </Flex>
      </Flex>
    </Flex>
  )
}

export default ChatPage