import { create } from "zustand";

const THEME_STORAGE_KEY = "abay_theme";

// Always default to bright "light" mode on every fresh page load/refresh
const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("vims_theme");
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }
  return "light";
};

// Apply class to <html> element
const applyThemeToDocument = (theme) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
  }
};

// Apply immediately on initial script evaluation
if (typeof window !== "undefined") {
  applyThemeToDocument(getInitialTheme());
}

export const useThemeStore = create((set, get) => ({
  theme: "light",

  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    applyThemeToDocument(next);
    set({ theme: next });
  },

  setTheme: (newTheme) => {
    if (newTheme !== "light" && newTheme !== "dark") return;
    applyThemeToDocument(newTheme);
    set({ theme: newTheme });
  },
}));

export default useThemeStore;
