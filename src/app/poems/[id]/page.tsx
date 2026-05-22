import Link from "next/link";
import { notFound } from "next/navigation";
import { poems, getPoemById } from "@/data/poems";
import { PoemViewer } from "@/components/PoemViewer";

export function generateStaticParams() {
  return poems.map((poem) => ({ id: poem.id }));
}

export default async function PoemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const poem = getPoemById(id);

  if (!poem) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/poems"
        className="mb-12 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-gold"
      >
        ← Back to gallery · संग्रह
      </Link>

      <PoemViewer poem={poem} />
    </div>
  );
}
