import type { Metadata } from "next";
import Link from "next/link";
import { samvaadChannel } from "@/data/samvaad";
import { getSamvaadVideos } from "@/lib/youtube";
import { FeaturedVideo, VideoCard } from "@/components/VideoCard";

export const metadata: Metadata = {
  title: "संवाद (Samvaad)",
  description:
    "Watch संवाद (Samvaad) — videos on communication, positivity, and mental wellness.",
};

export const revalidate = 3600;

export default async function SamvaadPage() {
  let videos: Awaited<ReturnType<typeof getSamvaadVideos>> = [];
  let fetchError = false;

  try {
    videos = await getSamvaadVideos(samvaadChannel.id);
  } catch {
    fetchError = true;
  }

  const [latest, ...rest] = videos;

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent-gold/80">
          Videos · व्हिडिओ
        </p>
        <h1 className="font-devanagari mt-4 text-4xl font-medium md:text-5xl">
          {samvaadChannel.nameHi}
        </h1>
        <p className="font-display mt-2 text-lg text-muted italic">
          {samvaadChannel.nameEn}
        </p>
        <p className="font-devanagari mx-auto mt-4 max-w-2xl text-muted leading-relaxed">
          {samvaadChannel.description.mr}
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted/80">
          {samvaadChannel.description.en}
        </p>
        <div className="divider-ornament mx-auto mt-8 max-w-xs text-sm">✦</div>
      </header>

      {fetchError && (
        <div className="glass-card mt-12 rounded-2xl p-10 text-center">
          <p className="font-devanagari text-lg text-muted">
            व्हिडिओ लोड होऊ शकले नाहीत
          </p>
          <p className="mt-2 text-sm text-muted/70">
            Could not load videos right now.
          </p>
          <a
            href={samvaadChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 inline-flex"
          >
            Watch on YouTube
          </a>
        </div>
      )}

      {!fetchError && videos.length === 0 && (
        <div className="glass-card mt-12 rounded-2xl p-10 text-center">
          <p className="font-devanagari text-lg text-muted">
            अद्याप व्हिडिओ उपलब्ध नाहीत
          </p>
          <a
            href={samvaadChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 inline-flex"
          >
            Visit YouTube Channel
          </a>
        </div>
      )}

      {!fetchError && latest && (
        <section className="mt-12">
          <FeaturedVideo video={latest} />
        </section>
      )}

      {!fetchError && rest.length > 0 && (
        <section className="mt-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-medium">All Episodes</h2>
              <p className="font-devanagari mt-1 text-muted">सर्व भाग</p>
            </div>
            <a
              href={samvaadChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent-gold transition-colors hover:text-accent-gold/80"
            >
              YouTube →
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      )}

      {!fetchError && videos.length > 0 && (
        <div className="mt-14 text-center">
          <Link href="/poems" className="btn-secondary">
            Read Poetry
            <span className="font-devanagari text-sm opacity-80">· कविता वाचा</span>
          </Link>
        </div>
      )}
    </div>
  );
}
