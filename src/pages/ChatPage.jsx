import { useState } from 'react'
import { useTranslation } from 'react-i18next'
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
import cleanText from '../utils/profanity.js'

import ChannelList from '../components/ChannelList.jsx'
import ChannelModal from '../components/ChannelModal.jsx'

const ChatPage = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const username = useAuthStore((state) => state.username)

  const currentChannelId = useChatStore(
    (state) => state.currentChannelId,
  )

  const modal = useChatStore((state) => state.modal)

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

    if (
      !message.trim() ||
      !currentChannel ||
      sendMessage.isPending
    ) {
      return
    }

    sendMessage.mutate({
      body: cleanText(message.trim()),
      channelId: currentChannel.id,
      username,
    })
  }

  if (channelsQuery.isPending || messagesQuery.isPending) {
    return (
      <Center flex={1}>
        <Loader />
      </Center>
    )
  }

  if (channelsQuery.isError || messagesQuery.isError) {
    return (
      <Center flex={1}>
        <Alert color="red" title={t('chat.loadError')}>
          <Stack>
            <Text>
              {t('chat.loadErrorDescription')}
            </Text>

            <Button
              onClick={() => {
                channelsQuery.refetch()
                messagesQuery.refetch()
              }}
            >
              {t('common.retry')}
            </Button>
          </Stack>
        </Alert>
      </Center>
    )
  }

  return (
    <Flex direction="column" flex={1} mih={0}>
      <Flex flex={1} mih={0}>
        <Box
          w={240}
          bg="gray.1"
          p="md"
          flex="0 0 240px"
        >
          <ChannelList
            channels={channels}
            currentChannel={currentChannel}
          />
        </Box>

        <Flex direction="column" flex={1} miw={0}>
          <Paper withBorder p="md" radius={0} bg="gray.0">
            <Title order={4}>
              {t('channels.channelName', {
                name: currentChannel?.name ?? '',
              })}
            </Title>

            <Text size="sm" c="dimmed">
              {t('chat.messagesCount', {
                count: currentMessages.length,
              })}
            </Text>
          </Paper>

          <ScrollArea flex={1} mih={0} p="md">
            <Stack gap="xs">
              {currentMessages.map((item) => (
                <Text
                  key={item.id}
                  style={{ overflowWrap: 'anywhere' }}
                >
                  <Text span fw={700}>
                    {item.username}:
                  </Text>{' '}
                  {cleanText(item.body)}
                </Text>
              ))}
            </Stack>
          </ScrollArea>

          <Box p="md">
            {sendMessage.isError && (
              <Alert color="red" mb="sm" role="alert">
                {t('chat.sendError')}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Group gap="xs" align="center">
                <TextInput
                  flex={1}
                  miw={0}
                  aria-label={t('chat.message')}
                  placeholder={t('chat.placeholder')}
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
                  {t('common.submit')}
                </Button>
              </Group>
            </form>
          </Box>
        </Flex>
      </Flex>

      {modal && (
        <ChannelModal
          key={`${modal.type}-${modal.channel?.id ?? 'new'}`}
          channels={channels}
          modal={modal}
        />
      )}
    </Flex>
  )
}

export default ChatPage