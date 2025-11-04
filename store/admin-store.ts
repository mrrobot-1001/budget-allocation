import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AdminStore {
  isAuthenticated: boolean
  username: string | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      username: null,
      
      login: (username: string, password: string) => {
        // Mock authentication - in production, this would call an API
        if (username === 'admin' && password === 'bennett2025') {
          set({ isAuthenticated: true, username })
          return true
        }
        return false
      },
      
      logout: () => {
        set({ isAuthenticated: false, username: null })
      },
    }),
    {
      name: 'admin-storage',
    }
  )
)
