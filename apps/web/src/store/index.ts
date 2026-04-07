import { create } from "zustand"

interface AppState {
  // Add global client state here
  // Server state (API data) belongs in TanStack Query, not here
}

export const useAppStore = create<AppState>(() => ({}))
