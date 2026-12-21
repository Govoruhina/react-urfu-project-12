import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useServices } from '../stores/services.js'

const SocketSubscriptions = ({ socket }) => {
  const queryClient = useQueryClient()
  const { chatStore } = useServices()

  useEffect(() => {
    const updateChannels = () => {
      queryClient.invalidateQueries({
        queryKey: ['channels'],
      })
    }

    const updateMessages = () => {
      queryClient.invalidateQueries({
        queryKey: ['messages'],
      })
    }

    const handleRemoveChannel = ({ id }) => {
      const store = chatStore.getState()

      if (store.currentChannelId === id) {
        store.setCurrentChannelId(null)
      }

      updateChannels()
      updateMessages()
    }

    const handleConnect = () => {
      updateChannels()
      updateMessages()
    }

    socket.on('newMessage', updateMessages)
    socket.on('newChannel', updateChannels)
    socket.on('renameChannel', updateChannels)
    socket.on('removeChannel', handleRemoveChannel)
    socket.on('connect', handleConnect)

    return () => {
      socket.off('newMessage', updateMessages)
      socket.off('newChannel', updateChannels)
      socket.off('renameChannel', updateChannels)
      socket.off('removeChannel', handleRemoveChannel)
      socket.off('connect', handleConnect)
    }
  }, [socket, queryClient, chatStore])

  return null
}

export default SocketSubscriptions