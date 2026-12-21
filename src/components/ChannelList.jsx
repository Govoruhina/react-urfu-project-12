import {
  ActionIcon,
  Button,
  Group,
  Menu,
  ScrollArea,
  Stack,
  Text,
  Title,
} from '@mantine/core'

import useChatStore from '../stores/chatStore.js'

const ChannelList = ({ channels, currentChannel }) => {
  const setCurrentChannelId = useChatStore(
    (state) => state.setCurrentChannelId,
  )

  const openModal = useChatStore(
    (state) => state.openModal,
  )

  return (
    <Stack h="100%" gap="md">
      <Group justify="space-between">
        <Title order={4}>Каналы</Title>

        <ActionIcon
          variant="subtle"
          aria-label="Добавить канал"
          onClick={() => openModal({ type: 'add' })}
        >
          +
        </ActionIcon>
      </Group>

      <ScrollArea flex={1} mih={0}>
        <Stack gap="xs">
          {channels.map((channel) => (
            <Group
              key={channel.id}
              gap={4}
              wrap="nowrap"
            >
              <Button
                variant={
                  channel.id === currentChannel?.id
                    ? 'filled'
                    : 'subtle'
                }
                color="gray"
                justify="flex-start"
                flex={1}
                miw={0}
                onClick={() =>
                  setCurrentChannelId(channel.id)
                }
              >
                <Text truncate size="sm">
                  # {channel.name}
                </Text>
              </Button>

              {channel.removable && (
                <Menu position="bottom-end">
                  <Menu.Target>
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      aria-label="Управление каналом"
                    >
                      ⋮
                    </ActionIcon>
                  </Menu.Target>

                  <Menu.Dropdown>
                    <Menu.Item
                      color="red"
                      onClick={() =>
                        openModal({
                          type: 'remove',
                          channel,
                        })
                      }
                    >
                      Удалить
                    </Menu.Item>

                    <Menu.Item
                      onClick={() =>
                        openModal({
                          type: 'rename',
                          channel,
                        })
                      }
                    >
                      Переименовать
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              )}
            </Group>
          ))}
        </Stack>
      </ScrollArea>
    </Stack>
  )
}

export default ChannelList