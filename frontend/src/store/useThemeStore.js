import { create } from "zustand";

const getInitialTheme = () =>
  localStorage.getItem("preferred-theme") ?? "forest";

export const useThemeStore = create((set) => ({
  setTheme: (theme) => {
    localStorage.setItem("preferred-theme", theme);
    set({ theme });
  },
  theme: getInitialTheme(),
}));
