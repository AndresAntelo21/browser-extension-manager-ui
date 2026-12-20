import { getItem, setItem } from "@/shared/lib/local-storage";
import { useEffect, useState } from "react";

export type SupportedThemes = "light" | "dark";

const themeKey = "theme" as const;

export function useTheme() {
  const [theme, setTheme] = useState<SupportedThemes>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    setItem(themeKey, theme);
  }, [theme]);

  function changeTheme(newTheme: SupportedThemes) {
    setTheme(newTheme);
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getInitialTheme() {
    const saved = getItem<unknown>(themeKey);
    return saved === "light" || saved === "dark" ? saved : getSystemTheme();
  }

  return { theme, changeTheme, getSystemTheme };
}
