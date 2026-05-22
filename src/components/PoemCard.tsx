import Link from "next/link";
import type { Poem } from "@/types/poem";
import { MoodBadge } from "./MoodBadge";

function previewText(poem: Poem): string {
  const text = poem.contentHi || poem.content;
  const firstLine = text.split("\n").find((line) => line.trim()) ?? "";
  return firstLine.length > 80 ? `${firstLine.slice(0, 80)}…` : firstLine;
}

export function PoemCard({ poem }: { poem: Poem }) {
  return (
    <Link
      href={`/poems/${poem.id}`}
      className="glass-card group block rounded-2xl p-6 hover:-translate-y-1"
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <MoodBadge mood={poem.mood} />
      </div>

      <h3 className="font-display text-xl font-medium text-foreground transition-colors group-hover:text-accent-gold">
        {poem.titleHi || poem.title}
      </h3>
      {poem.titleHi && poem.title && (
        <p className="mt-1 text-sm text-muted italic">{poem.title}</p>
      )}

      <p className="font-devanagari mt-4 line-clamp-3 text-muted leading-relaxed">
        {previewText(poem)}
      </p>

      <div className="mt-6 flex items-center justify-between text-xs text-muted/60">
        <span>{poem.author}</span>
        <span>
          {new Date(poem.createdAt).toLocaleDateString("mr-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
    </Link>
  );
}
