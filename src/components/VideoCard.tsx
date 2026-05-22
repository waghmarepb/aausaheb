import Image from "next/image";
import type { YouTubeVideo } from "@/lib/youtube";

export function VideoCard({ video }: { video: YouTubeVideo }) {
  const published = new Date(video.publishedAt).toLocaleDateString("hi-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <a
      href={video.watchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card group block overflow-hidden rounded-2xl hover:-translate-y-1"
    >
      <div className="relative aspect-video overflow-hidden bg-surface">
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="rounded-full bg-accent-gold/90 px-4 py-2 text-sm font-medium text-background">
            ▶ Watch
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-devanagari line-clamp-2 text-lg leading-snug text-foreground transition-colors group-hover:text-accent-gold">
          {video.title}
        </h3>
        <p className="mt-3 text-xs text-muted">{published}</p>
      </div>
    </a>
  );
}

export function FeaturedVideo({ video }: { video: YouTubeVideo }) {
  return (
    <div className="glass-card overflow-hidden rounded-2xl">
      <div className="aspect-video w-full">
        <iframe
          src={`https://www.youtube.com/embed/${video.id}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
      <div className="p-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-gold/80">
          Latest Episode
        </p>
        <h2 className="font-devanagari mt-2 text-xl font-medium md:text-2xl">
          {video.title}
        </h2>
      </div>
    </div>
  );
}
