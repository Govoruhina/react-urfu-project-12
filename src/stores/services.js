import { createContext, useContext } from 'react'
import { useStore } from 'zustand'

export const ServicesContext = createContext(null)

export const useServices = () => {
  const services = useContext(ServicesContext)

  if (!services) {
    throw new Error('ServicesContext is not provided')
  }

  return services
}

export const useAuthStore = (selector) => {
  const { authStore } = useServices()

  return useStore(authStore, selector)
}

export const useChatStore = (selector) => {
  const { chatStore } = useServices()

  return useStore(chatStore, selector)
}