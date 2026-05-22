import type { Metadata } from "next";
import Link from "next/link";
import { writer } from "@/data/writer";
import { poems } from "@/data/poems";

export const metadata: Metadata = {
  title: "About",
  description: "About the writer रमाई — poet and author of this collection.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent-gold/80">
          About · परिचय
        </p>
        <h1 className="font-devanagari mt-4 text-4xl font-medium text-foreground md:text-5xl">
          {writer.name}
        </h1>
        <p className="font-display mt-2 text-lg text-muted italic">
          {writer.nameEn}
        </p>
        <p className="font-devanagari mt-3 text-muted">{writer.tagline.mr}</p>
        <div className="divider-ornament mx-auto mt-8 max-w-xs text-sm">✦</div>
      </header>

      <section className="mt-12 space-y-8">
        <div className="glass-card rounded-2xl p-8 md:p-10">
          <p className="font-devanagari poem-text-hi text-center text-foreground">
            {writer.intro.mr}
          </p>
          <p className="mt-6 text-center text-muted leading-relaxed italic">
            {writer.intro.en}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 md:p-10">
          <h2 className="font-display text-center text-xl font-medium">
            The Collection
          </h2>
          <p className="font-devanagari mt-1 text-center text-sm text-muted">
            संग्रह
          </p>
          <p className="font-devanagari mt-6 poem-text-hi text-center text-foreground/90">
            {writer.about.mr}
          </p>
          <p className="mt-6 text-center text-muted leading-relaxed">
            {writer.about.en}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            value={String(writer.stats.poems)}
            labelMr="कविता"
            labelEn="Poems"
          />
          <StatCard
            value={String(writer.themes.length)}
            labelMr="विषय"
            labelEn="Themes"
          />
          <StatCard
            value={writer.stats.languages.length.toString()}
            labelMr="भाषा"
            labelEn="Languages"
          />
        </div>

        <div>
          <h2 className="font-display text-center text-xl font-medium">
            Themes
          </h2>
          <p className="font-devanagari mt-1 text-center text-sm text-muted">
            विषय
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {writer.themes.map((theme) => (
              <span
                key={theme.mr}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm"
              >
                <span className="font-devanagari">{theme.mr}</span>
                <span className="text-muted"> · {theme.en}</span>
              </span>
            ))}
          </div>
        </div>

        <blockquote className="glass-card rounded-2xl p-8 text-center md:p-10">
          <p className="font-devanagari text-xl leading-relaxed text-foreground md:text-2xl">
            &ldquo;{writer.quote.mr}&rdquo;
          </p>
          <footer className="mt-4 text-sm text-muted italic">
            — {writer.quote.en}
          </footer>
        </blockquote>
      </section>

      <div className="mt-14 text-center">
        <Link href="/poems" className="btn-primary">
          Read the Gallery
          <span className="font-devanagari text-sm opacity-80">· संग्रह वाचा</span>
        </Link>
        <p className="mt-4 text-sm text-muted">
          {poems.length} poems waiting to be read
        </p>
      </div>
    </div>
  );
}

function StatCard({
  value,
  labelMr,
  labelEn,
}: {
  value: string;
  labelMr: string;
  labelEn: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-6 text-center">
      <p className="font-display text-3xl font-medium text-accent-gold">
        {value}
      </p>
      <p className="font-devanagari mt-1 text-sm text-foreground">{labelMr}</p>
      <p className="text-xs text-muted">{labelEn}</p>
    </div>
  );
}
