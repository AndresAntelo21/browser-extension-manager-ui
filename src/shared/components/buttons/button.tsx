import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export default function Button({ active, ...props }: ButtonProps) {
  const styles =
    active === undefined
      ? "text-preset-6 px-200 py-100 inset-ring inset-ring-neutral-300 not-focus-visible:hover:bg-red-700 not-focus-visible:hover:text-neutral-0 not-focus-visible:hover:inset-ring-0 focus-visible:bg-neutral-100 focus-visible:outline-red-700 [--focus-gap:white] dark:focus-visible:outline-red-400 dark:inset-ring-neutral-600 dark:not-focus-visible:hover:bg-red-400 dark:not-focus-visible:hover:text-neutral-900 dark:focus-visible:bg-neutral-600"
      : "px-250 pt-100 pb-125 max-[360px]:px-150 " +
        (active
          ? "text-preset-4 bg-red-700 text-neutral-0 not-focus-visible:hover:bg-red-500 dark:bg-red-400 dark:text-neutral-900 dark:not-focus-visible:hover:bg-red-500"
          : "text-preset-3 bg-neutral-0 [--focus-gap:var(--color-neutral-200)] inset-ring inset-ring-neutral-200 shadow-[0_1px_2px_#b8c4d766] not-focus-visible:hover:opacity-70 not-focus-visible:hover:shadow-none dark:bg-neutral-700 dark:inset-ring-neutral-600 dark:shadow-none dark:not-focus-visible:hover:bg-neutral-600 dark:not-focus-visible:hover:opacity-100");
  return (
    <button
      type="button"
      aria-pressed={active}
      className={
        "rounded-full dark:[--focus-gap:var(--color-neutral-900)] " + styles
      }
      {...props}
    />
  );
}
