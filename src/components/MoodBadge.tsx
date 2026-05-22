import type { PoemMood } from "@/types/poem";
import { MOOD_LABELS } from "@/types/poem";

const moodColors: Record<PoemMood, string> = {
  love: "text-accent-rose border-accent-rose/30 bg-accent-rose/10",
  longing: "text-accent-violet border-accent-violet/30 bg-accent-violet/10",
  hope: "text-accent-gold border-accent-gold/30 bg-accent-gold/10",
  sorrow: "text-blue-300 border-blue-300/30 bg-blue-300/10",
  joy: "text-amber-300 border-amber-300/30 bg-amber-300/10",
  nature: "text-emerald-300 border-emerald-300/30 bg-emerald-300/10",
  philosophy: "text-purple-300 border-purple-300/30 bg-purple-300/10",
};

export function MoodBadge({ mood }: { mood: PoemMood }) {
  const label = MOOD_LABELS[mood];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${moodColors[mood]}`}
    >
      <span>{label.en}</span>
      <span className="font-devanagari opacity-80">· {label.mr}</span>
    </span>
  );
}
