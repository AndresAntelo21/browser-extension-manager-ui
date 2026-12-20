import { useTheme } from "@/shared/hooks/use-theme";
import Moon from "@/shared/ui/themes-icons/Moon";
import Sun from "@/shared/ui/themes-icons/Sun";

export default function ThemeSwitcher() {
  const { changeTheme, theme } = useTheme();
  return (
    <button
      aria-label={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
      className="rounded-12 bg-secondary flex size-12.5 items-center justify-center not-focus-visible:hover:bg-neutral-300 dark:not-focus-visible:hover:bg-neutral-600 dark:focus-visible:bg-neutral-600"
      onClick={() => changeTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? <Moon /> : <Sun />}
    </button>
  );
}
