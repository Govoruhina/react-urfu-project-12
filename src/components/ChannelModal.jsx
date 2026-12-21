import {
  Alert,
  Button,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
} from '@mantine/core'
import { useForm, hasLength } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { notifications } from '@mantine/notifications'
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import {useChatStore, useServices} from '../stores/services.js'
import cleanText from '../utils/profanity.js'

const ChannelModal = ({ channels, modal }) => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { apiRequest, chatStore, notificationsStore } = useServices()

  const closeModal = useChatStore(
    (state) => state.closeModal,
  )

  const setCurrentChannelId = useChatStore(
    (state) => state.setCurrentChannelId,
  )

  const channel = modal.channel
  const isAdd = modal.type === 'add'
  const isRename = modal.type === 'rename'
  const isRemove = modal.type === 'remove'

  const titles = {
    add: 'channels.add',
    rename: 'channels.rename',
    remove: 'channels.remove',
  }

  const successMessages = {
    add: 'notifications.channelCreated',
    rename: 'notifications.channelRenamed',
    remove: 'notifications.channelRemoved',
  }

  const form = useForm({
    initialValues: {
      name: channel?.name ?? '',
    },

    validate: {
      name: (value) => {
        const name = cleanText(value.trim())

        const lengthError = hasLength(
          { min: 3, max: 20 },
          t('validation.length'),
        )(name)

        if (lengthError) {
          return lengthError
        }

        const exists = channels.some(
          (item) =>
            item.name === name &&
            item.id !== channel?.id,
        )

        return exists
          ? t('validation.unique')
          : null
      },
    },
  })

  const mutation = useMutation({
    mutationFn: (values) => {
      if (isAdd) {
        return apiRequest('/channels', {
          method: 'POST',
          body: JSON.stringify({
            name: cleanText(values.name.trim()),
          }),
        })
      }

      if (isRename) {
        return apiRequest(`/channels/${channel.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            name: cleanText(values.name.trim()),
          }),
        })
      }

      return apiRequest(`/channels/${channel.id}`, {
        method: 'DELETE',
      })
    },

    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: ['channels'],
      })

      if (isAdd) {
        setCurrentChannelId(data.id)
      }

      if (isRemove) {
        const store = chatStore.getState()

        if (store.currentChannelId === channel.id) {
          setCurrentChannelId(null)
        }

        queryClient.invalidateQueries({
          queryKey: ['messages'],
        })
      }

      notifications.show(
        {
            message: t(successMessages[modal.type]),
            color: 'green',
            autoClose: 3000,
        },
        notificationsStore,
        )

      closeModal()
    },
  })

  const handleClose = () => {
    if (!mutation.isPending) {
      closeModal()
    }
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title={t(titles[modal.type])}
      centered
      closeOnEscape={!mutation.isPending}
      closeOnClickOutside={!mutation.isPending}
      withCloseButton={!mutation.isPending}
      closeButtonProps={{
        'aria-label': t('common.cancel'),
      }}
    >
      <form
        onSubmit={
          isRemove
            ? (event) => {
                event.preventDefault()

                if (!mutation.isPending) {
                  mutation.mutate({})
                }
              }
            : form.onSubmit((values) => {
                if (!mutation.isPending) {
                  mutation.mutate(values)
                }
              })
        }
      >
        <Stack>
          {isRemove ? (
            <Text>
              {t('channels.confirmRemove')}
            </Text>
          ) : (
            <TextInput
              label={t('channels.name')}
              data-autofocus
              disabled={mutation.isPending}
              {...form.getInputProps('name')}
            />
          )}

          {mutation.isError && (
            <Alert color="red" role="alert">
              {t('channels.error')}
            </Alert>
          )}

          <Group justify="flex-end">
            <Button
              type="button"
              variant="default"
              onClick={handleClose}
              disabled={mutation.isPending}
            >
              {t('common.cancel')}
            </Button>

            <Button
              type="submit"
              color={isRemove ? 'red' : 'blue'}
              loading={mutation.isPending}
              data-autofocus={isRemove || undefined}
            >
              {t(isRemove ? 'common.delete' : 'common.submit')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default ChannelModal