import { create } from 'zustand';
import { authService } from '../services/authService';

const useStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  language: 'en',
  loading: true,

  checkAuth: async () => {
    set({ loading: true });
    try {
      const user = await authService.getCurrentUser();
      if (user) {
        set({ user, isAuthenticated: true });
      }
    } catch (e) {
      // Token might be invalid
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ loading: false });
    }
  },
  
  login: async (username, password) => {
    set({ loading: true });
    try {
      const loggedIn = await authService.login(username, password);
      if (loggedIn) {
        const user = await authService.getCurrentUser();
        set({ user, isAuthenticated: true });
      }
    } catch (e) {
      set({ user: null, isAuthenticated: false });
      throw e; // Re-throw to be caught in the component
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    await authService.logout();
    set({ user: null, isAuthenticated: false });
  },
  
  setLanguage: (lang) => {
    set({ language: lang });
  },

  setCurrentUser: (userData) => {
    set({ user: userData });
  },

}));

// Initialize auth state on app start
useStore.getState().checkAuth();

export default useStore;

