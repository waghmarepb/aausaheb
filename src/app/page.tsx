import Link from "next/link";
import { getFeaturedPoems } from "@/data/poems";
import { PoemCard } from "@/components/PoemCard";

export default function HomePage() {
  const featured = getFeaturedPoems();

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
        <p className="animate-fade-up text-xs uppercase tracking-[0.4em] text-accent-gold/80">
          Personal Poetry · व्यक्तिगत काव्य
        </p>

        <h1 className="animate-fade-up-delay-1 font-display mt-6 text-4xl font-medium leading-tight md:text-6xl">
          Words that breathe
          <br />
          <span className="font-devanagari text-accent-rose/90">
            जे शब्द श्वास घेतात
          </span>
        </h1>

        <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-xl text-lg text-muted leading-relaxed">
          A quiet corner for poems — where every line holds a
          feeling, in Devanagari and beyond.
        </p>

        <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/poems" className="btn-primary">
            Explore Gallery
            <span className="font-devanagari text-sm opacity-80">· संग्रह</span>
          </Link>
        </div>

        <div className="divider-ornament mx-auto mt-16 max-w-sm text-sm">✦</div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium md:text-3xl">
              Featured
            </h2>
            <p className="font-devanagari mt-1 text-muted">निवडकलेल्या रचना</p>
          </div>
          <Link
            href="/poems"
            className="text-sm text-accent-gold transition-colors hover:text-accent-gold/80"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((poem) => (
            <PoemCard key={poem.id} poem={poem} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <blockquote className="glass-card rounded-2xl p-10 md:p-14">
          <p className="font-devanagari text-xl leading-relaxed text-foreground md:text-2xl">
            &ldquo;कविता ही ती जागा आहे
            <br />
            जिथे मनातील भावना
            <br />
            शब्द बनून बाहेर येते.&rdquo;
          </p>
          <footer className="mt-6 text-sm text-muted italic">
            — on why we write
          </footer>
        </blockquote>
      </section>
    </>
  );
}
