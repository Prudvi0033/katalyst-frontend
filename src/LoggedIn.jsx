import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  isLoggedIn: false,
  setIsLoggedIn: () => set({ isLoggedIn: true }),
  setIsLoggedOut: () => set({ isLoggedIn: false }),
}));
