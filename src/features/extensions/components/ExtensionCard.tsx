import Button from "@/shared/components/buttons/Button";
import type { Extension } from "../extensions";

type Props = {
  extension: Extension;
  onToggle: () => void;
  onRemove: () => void;
};

export default function ExtensionCard({
  extension,
  onToggle,
  onRemove,
}: Props) {
  const { name, description, logo, active } = extension;
  return (
    <li className="rounded-20 bg-primary flex min-h-[200px] flex-col justify-between gap-150 p-250 shadow-[0_2px_2px_#c2cee133,0_1px_5px_1px_#c2cee138] inset-ring inset-ring-neutral-200 dark:shadow-none dark:inset-ring-neutral-600">
      <div className="flex items-start gap-200">
        <img className="size-[60px] shrink-0" src={logo} alt="" />
        <div>
          <h2 className="text-preset-2 mb-100">{name}</h2>
          <p className="text-preset-5 text-neutral-600 dark:text-neutral-300">
            {description}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Button aria-label={"Remove " + name} onClick={onRemove}>
          Remove
        </Button>
        <button
          type="button"
          role="switch"
          aria-label={name}
          aria-checked={active}
          onClick={onToggle}
          className="group p-025 relative w-9 rounded-full bg-neutral-300 after:absolute after:inset-x-0 after:-inset-y-2 aria-checked:bg-red-700 aria-checked:[--focus-gap:white] aria-checked:not-focus-visible:hover:bg-red-500 dark:bg-neutral-600 dark:aria-checked:bg-red-400 dark:aria-checked:[--focus-gap:var(--color-neutral-800)] dark:aria-checked:not-focus-visible:hover:bg-red-500"
        >
          <span className="bg-neutral-0 block size-4 rounded-full shadow-[0_1px_3px_#0a0d124d,0_1px_2px_-1px_#0a0d124d] group-aria-checked:translate-x-4 motion-safe:transition-transform" />
        </button>
      </div>
    </li>
  );
}
