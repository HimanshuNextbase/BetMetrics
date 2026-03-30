import { create } from 'zustand';

interface AppState {
  // Onboarding
  onboardingComplete: boolean;
  
  // Settings
  notifications: boolean;
  darkMode: boolean;
  language: string;
  
  // Actions
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  setNotifications: (enabled: boolean) => void;
  setDarkMode: (enabled: boolean) => void;
  setLanguage: (lang: string) => void;
}

export const useAppStore = create<AppState>()((set) => ({
  // Initial state - onboarding starts false (not completed)
  onboardingComplete: false,
  notifications: true,
  darkMode: true,
  language: 'en',
  
  completeOnboarding: () => {
    set({ onboardingComplete: true });
  },
  
  resetOnboarding: () => {
    set({ onboardingComplete: false });
  },
  
  setNotifications: (enabled) => {
    set({ notifications: enabled });
  },
  
  setDarkMode: (enabled) => {
    set({ darkMode: enabled });
  },
  
  setLanguage: (lang) => {
    set({ language: lang });
  },
}));
