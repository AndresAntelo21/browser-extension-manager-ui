import { useLayoutEffect, useRef, useState } from "react";
import Button from "@/shared/components/buttons/Button";
import { initialExtensions } from "../extensions";
import ExtensionCard from "./ExtensionCard";

const filters = ["All", "Active", "Inactive"] as const;

export default function ExtensionsList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [extensions, setExtensions] = useState(initialExtensions);
  const [action, setAction] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const pendingFocus = useRef<{ index: number; selector: string } | null>(null);
  const visible = extensions.filter(
    (item) => filter === "All" || item.active === (filter === "Active"),
  );

  useLayoutEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    const index = Math.min(target.index, visible.length - 1);
    const control = list.current?.children[
      index
    ]?.querySelector<HTMLButtonElement>(target.selector);
    const selected = navigation.current?.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]',
    );
    (control ?? selected)?.focus();
  }, [visible.length]);

  return (
    <>
      <div className="mb-500 flex flex-col items-center justify-between gap-300 md:mb-400 md:flex-row">
        <h1 className="text-preset-1">Extensions List</h1>
        <nav
          ref={navigation}
          aria-label="Filter extensions"
          className="flex gap-150 min-[361px]:w-[295px] min-[361px]:[&>button]:grow"
        >
          {filters.map((label) => (
            <Button
              key={label}
              active={filter === label}
              onClick={() => {
                setAction("");
                setFilter(label);
              }}
            >
              {label}
            </Button>
          ))}
        </nav>
      </div>
      <p role="status" aria-atomic="true" className="sr-only">
        {action} Filter: {filter}. {visible.length}{" "}
        {visible.length === 1 ? "extension" : "extensions"} shown.
      </p>
      <ul
        ref={list}
        className="grid gap-150 md:grid-cols-2 min-[70rem]:grid-cols-3"
      >
        {visible.map((item, index) => (
          <ExtensionCard
            key={item.name}
            extension={item}
            onToggle={() => {
              if (filter !== "All") {
                pendingFocus.current = { index, selector: '[role="switch"]' };
              }
              setAction(
                `${item.name} ${item.active ? "disabled" : "enabled"}.`,
              );
              setExtensions((current) =>
                current.map((entry) =>
                  entry === item ? { ...entry, active: !entry.active } : entry,
                ),
              );
            }}
            onRemove={() => {
              pendingFocus.current = { index, selector: "button:not([role])" };
              setAction(`${item.name} removed.`);
              setExtensions((current) =>
                current.filter((entry) => entry !== item),
              );
            }}
          />
        ))}
      </ul>
      {!visible.length && <p>No extensions to show.</p>}
    </>
  );
}
