import { createStore } from 'zustand/vanilla'

const createChatStore = () =>
  createStore((set) => ({
    currentChannelId: null,
    modal: null,

    setCurrentChannelId: (id) => {
      set({ currentChannelId: id })
    },

    openModal: (modal) => {
      set({ modal })
    },

    closeModal: () => {
      set({ modal: null })
    },
  }))

export default createChatStore