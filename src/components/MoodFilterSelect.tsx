"use client";

import { useEffect, useRef, useState } from "react";
import type { PoemMood } from "@/types/poem";
import { MOOD_LABELS } from "@/types/poem";

const options: { value: PoemMood | "all"; label: string }[] = [
  { value: "all", label: "All moods · सर्व भाव" },
  ...(Object.keys(MOOD_LABELS) as PoemMood[]).map((mood) => ({
    value: mood,
    label: `${MOOD_LABELS[mood].en} · ${MOOD_LABELS[mood].mr}`,
  })),
];

export function MoodFilterSelect({
  value,
  onChange,
}: {
  value: PoemMood | "all";
  onChange: (value: PoemMood | "all") => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected =
    options.find((option) => option.value === value)?.label ?? options[0].label;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full sm:w-auto sm:min-w-[220px]"
    >
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="input-field flex w-full items-center justify-between gap-3 text-left text-sm"
      >
        <span>{selected}</span>
        <span
          className={`text-xs text-muted transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Filter by mood"
          className="absolute right-0 z-50 mt-2 max-h-72 w-full overflow-auto rounded-lg border border-border bg-[#1a1025] shadow-xl"
        >
          {options.map((option) => {
            const isSelected = option.value === value;

            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-accent-gold/20 text-accent-gold"
                      : "text-foreground hover:bg-surface-hover"
                  }`}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
