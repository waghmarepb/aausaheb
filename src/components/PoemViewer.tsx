import type { Poem } from "@/types/poem";
import { MOOD_LABELS } from "@/types/poem";
import { MoodBadge } from "./MoodBadge";

export function PoemViewer({ poem }: { poem: Poem }) {
  const moodLabel = MOOD_LABELS[poem.mood];

  return (
    <article className="mx-auto max-w-2xl">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent-gold/70">
          Poem · कविता
        </p>

        <h1 className="font-display mt-4 text-3xl font-medium md:text-4xl">
          {poem.titleHi || poem.title}
        </h1>
        {poem.titleHi && poem.title && (
          <p className="mt-2 text-lg text-muted italic">{poem.title}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <MoodBadge mood={poem.mood} />
          <span className="text-sm text-muted">
            {moodLabel.mr} · {moodLabel.en}
          </span>
        </div>

        <div className="divider-ornament mx-auto mt-8 max-w-xs text-sm">
          ✦
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {poem.contentHi && (
          <div className="text-center">
            <p className="poem-text-hi text-foreground">{poem.contentHi}</p>
          </div>
        )}

        {poem.content && poem.contentHi && (
          <div className="divider-ornament mx-auto max-w-xs text-sm">✦</div>
        )}

        {poem.content && (
          <div className="text-center">
            <p className="poem-text text-lg text-muted italic md:text-xl">
              {poem.content}
            </p>
          </div>
        )}
      </div>

      <footer className="mt-16 text-center">
        <div className="divider-ornament mx-auto max-w-xs text-sm">—</div>
        <p className="mt-6 font-devanagari text-muted">— {poem.author}</p>
        <p className="mt-2 text-sm text-muted/60">
          {new Date(poem.createdAt).toLocaleDateString("mr-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </footer>
    </article>
  );
}
