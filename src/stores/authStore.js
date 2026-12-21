import { createStore } from 'zustand/vanilla'
import { persist } from 'zustand/middleware'

const createAuthStore = () =>
  createStore(
    persist(
      (set) => ({
        token: null,
        username: null,

        login: (token, username) => {
          set({ token, username })
        },

        logout: () => {
          set({ token: null, username: null })
        },
      }),
      {
        name: 'auth-storage',
      },
    ),
  )

export default createAuthStore