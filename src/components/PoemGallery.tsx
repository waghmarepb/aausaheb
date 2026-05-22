"use client";

import { useMemo, useState } from "react";
import type { Poem, PoemMood } from "@/types/poem";
import { PoemCard } from "./PoemCard";
import { MoodFilterSelect } from "./MoodFilterSelect";

interface PoemGalleryProps {
  poems: Poem[];
}

export function PoemGallery({ poems }: PoemGalleryProps) {
  const [moodFilter, setMoodFilter] = useState<PoemMood | "all">("all");

  const filtered = useMemo(() => {
    return poems.filter((poem) => {
      if (moodFilter !== "all" && poem.mood !== moodFilter) return false;
      return true;
    });
  }, [poems, moodFilter]);

  return (
    <div>
      <div className="mb-10 flex justify-end">
        <MoodFilterSelect value={moodFilter} onChange={setMoodFilter} />
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <p className="font-devanagari text-lg text-muted">
            या भावात अद्याप कोणतीही रचना नाही
          </p>
          <p className="mt-2 text-sm text-muted/70">
            No poems match this filter yet
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {filtered.map((poem) => (
            <PoemCard key={poem.id} poem={poem} />
          ))}
        </div>
      )}
    </div>
  );
}
