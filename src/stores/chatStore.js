import { create } from 'zustand'

const useChatStore = create((set) => ({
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

export default useChatStore