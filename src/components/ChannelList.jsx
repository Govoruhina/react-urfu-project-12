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
import { useTranslation } from 'react-i18next'

import { useChatStore } from '../stores/services.js'

const ChannelList = ({ channels, currentChannel }) => {
  const { t } = useTranslation()

  const setCurrentChannelId = useChatStore(
    (state) => state.setCurrentChannelId,
  )

  const openModal = useChatStore(
    (state) => state.openModal,
  )

  return (
    <Stack h="100%" gap="md">
      <Group justify="space-between">
        <Title order={4}>
          {t('channels.title')}
        </Title>

        <ActionIcon
          variant="subtle"
          aria-label="+"
          title={t('channels.add')}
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
                aria-label={t('channels.channelName', {
                    name: channel.name,
                })}
                onClick={() =>
                    setCurrentChannelId(channel.id)
                }
              >
                <Text truncate size="sm">
                    <span aria-hidden="true"># </span>
                    {channel.name}
                </Text>
              </Button>

              {channel.removable && (
                <Menu position="bottom-end">
                  <Menu.Target>
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      aria-label={t('channels.manage')}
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
                      {t('common.delete')}
                    </Menu.Item>

                    <Menu.Item
                      onClick={() =>
                        openModal({
                          type: 'rename',
                          channel,
                        })
                      }
                    >
                      {t('common.rename')}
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