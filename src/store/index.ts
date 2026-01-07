import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role } from "../types";

interface AuthState {
  uid: string | null;
  role: Role | null;
  name: string | null;
  setAuth: (uid: string | null, role: Role | null, name: string | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      uid: null,
      role: null,
      name: null,
      setAuth: (uid, role, name) => set({ uid, role, name }),
      clearAuth: () => set({ uid: null, role: null, name: null }),
    }),
    {
      name: "auth-storage",
    },
  ),
);

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: window.matchMedia("(prefers-color-scheme: dark)").matches,
      toggleTheme: () =>
        set((state) => {
          const newIsDark = !state.isDark;
          if (newIsDark) {
            document.documentElement.classList.add("dark");
          } else {
            document.documentElement.classList.remove("dark");
          }
          return { isDark: newIsDark };
        }),
      setTheme: (isDark) => {
        if (isDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        set({ isDark });
      },
    }),
    {
      name: "theme-storage",
    },
  ),
);
