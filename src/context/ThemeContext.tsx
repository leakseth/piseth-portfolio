"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type ResolvedTheme = "light" | "dark";
type StoredTheme = "light" | "dark" | null;

interface ThemeContextValue {
  resolvedTheme: ResolvedTheme;
  toggleTheme: () => ResolvedTheme;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "color-scheme";
const THEME_EVENT = "piseth-theme-change";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function readStoredTheme(): StoredTheme {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyThemeToDocument(stored: StoredTheme, system: ResolvedTheme): ResolvedTheme {
  const resolved: ResolvedTheme = stored ?? system;
  if (typeof document !== "undefined") {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = stored ?? "light dark";
    }
    document.documentElement.classList.toggle("dark", resolved === "dark");
    document.documentElement.classList.toggle("light", resolved === "light");
  }
  return resolved;
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    applyThemeToDocument(readStoredTheme(), getSystemTheme());
    callback();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      onChange();
    }
  };
  media.addEventListener("change", onChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

function getThemeSnapshot(): ResolvedTheme {
  return readStoredTheme() ?? getSystemTheme();
}

function getThemeServerSnapshot(): ResolvedTheme {
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const resolvedTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    applyThemeToDocument(readStoredTheme(), getSystemTheme());
  }, [resolvedTheme]);

  const toggleTheme = useCallback((): ResolvedTheme => {
    const system = getSystemTheme();
    const stored = readStoredTheme();
    const current: ResolvedTheme = stored ?? system;
    const target: ResolvedTheme = current === "dark" ? "light" : "dark";
    const nextStored: StoredTheme = target === system ? null : target;

    try {
      if (nextStored === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextStored);
      }
    } catch {
      // Still apply visually even if storage is unavailable
    }

    const nextResolved = applyThemeToDocument(nextStored, system);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(THEME_EVENT));
    }
    return nextResolved;
  }, []);

  return (
    <ThemeContext.Provider value={{ resolvedTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
