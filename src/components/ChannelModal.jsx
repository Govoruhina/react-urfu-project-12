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
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import useChatStore from '../stores/chatStore.js'
import apiRequest from '../api/client.js'

const ChannelModal = ({ channels, modal }) => {
  const queryClient = useQueryClient()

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
    add: 'Добавить канал',
    rename: 'Переименовать канал',
    remove: 'Удалить канал',
  }

  const form = useForm({
    initialValues: {
      name: channel?.name ?? '',
    },

    validate: {
      name: (value) => {
        const name = value.trim()

        const lengthError = hasLength(
          { min: 3, max: 20 },
          'От 3 до 20 символов',
        )(name)

        if (lengthError) {
          return lengthError
        }

        const exists = channels.some(
          (item) =>
            item.name === name &&
            item.id !== channel?.id,
        )

        return exists ? 'Должно быть уникальным' : null
      },
    },
  })

  const mutation = useMutation({
    mutationFn: (values) => {
      if (isAdd) {
        return apiRequest('/channels', {
          method: 'POST',
          body: JSON.stringify({
            name: values.name.trim(),
          }),
        })
      }

      if (isRename) {
        return apiRequest(`/channels/${channel.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            name: values.name.trim(),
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
        const store = useChatStore.getState()

        if (store.currentChannelId === channel.id) {
          setCurrentChannelId(null)
        }

        queryClient.invalidateQueries({
          queryKey: ['messages'],
        })
      }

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
      title={titles[modal.type]}
      centered
      closeOnEscape={!mutation.isPending}
      closeOnClickOutside={!mutation.isPending}
      withCloseButton={!mutation.isPending}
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
            <Text>Уверены?</Text>
          ) : (
            <TextInput
              label="Имя канала"
              data-autofocus
              disabled={mutation.isPending}
              {...form.getInputProps('name')}
            />
          )}

          {mutation.isError && (
            <Alert color="red" role="alert">
              Не удалось выполнить операцию.
              Попробуйте ещё раз.
            </Alert>
          )}

          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={mutation.isPending}
            >
              Отменить
            </Button>

            <Button
              type="submit"
              color={isRemove ? 'red' : 'blue'}
              loading={mutation.isPending}
              data-autofocus={isRemove || undefined}
            >
              {isRemove ? 'Удалить' : 'Отправить'}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default ChannelModal