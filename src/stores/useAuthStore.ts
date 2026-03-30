import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isPremium: boolean;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  updateProfile: (updates: Partial<User>) => void;
}

// Mock user for demo
const MOCK_USER: User = {
  id: '1',
  email: 'john@example.com',
  name: 'John Doe',
  isPremium: false,
};

export const useAuthStore = create<AuthState>()((set) => ({
  user: MOCK_USER, // Start with mock user for demo
  isLoading: false,
  isAuthenticated: true, // Start authenticated for demo
  
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({
      user: MOCK_USER,
      isAuthenticated: true,
      isLoading: false,
    });
  },
  
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  
  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },
  
  updateProfile: (updates) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },
}));
