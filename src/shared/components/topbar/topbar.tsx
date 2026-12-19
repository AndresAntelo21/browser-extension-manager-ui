import ThemeSwitcher from "@/shared/components/theme-switcher/theme-switcher";
import Logo from "@/shared/ui/logo/logo";

export default function Topbar() {
  return (
    <header className="rounded-10 bg-primary md:rounded-20 flex items-center justify-between px-150 py-100 shadow-[0_2px_3px_#d9e5f4] inset-ring inset-ring-neutral-200 md:px-200 md:py-150 dark:shadow-none dark:inset-ring-0">
      <Logo />
      <ThemeSwitcher />
    </header>
  );
}
