import { useState } from "react";
import Button from "@/shared/components/buttons/button";
import { initialExtensions } from "../extensions";
import ExtensionCard from "./extension-card";

const filters = ["All", "Active", "Inactive"] as const;

export default function ExtensionsList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [extensions, setExtensions] = useState(initialExtensions);
  const visible = extensions.filter(
    (item) => filter === "All" || item.active === (filter === "Active"),
  );
  return (
    <>
      <div className="mb-500 flex flex-col items-center justify-between gap-300 md:mb-400 md:flex-row">
        <h1 className="text-preset-1">Extensions List</h1>
        <nav
          aria-label="Filter extensions"
          className="flex gap-150 min-[361px]:w-[295px] min-[361px]:[&>button]:grow"
        >
          {filters.map((label) => (
            <Button
              key={label}
              active={filter === label}
              onClick={() => setFilter(label)}
            >
              {label}
            </Button>
          ))}
        </nav>
      </div>
      <ul className="grid gap-150 md:grid-cols-2 min-[70rem]:grid-cols-3">
        {visible.map((item) => (
          <ExtensionCard
            key={item.name}
            extension={item}
            onToggle={() =>
              setExtensions((current) =>
                current.map((entry) =>
                  entry === item ? { ...entry, active: !entry.active } : entry,
                ),
              )
            }
            onRemove={() =>
              setExtensions((current) =>
                current.filter((entry) => entry !== item),
              )
            }
          />
        ))}
      </ul>
      {!visible.length && <p role="status">No extensions to show.</p>}
    </>
  );
}
