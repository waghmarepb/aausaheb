import { poems } from "@/data/poems";
import { PoemGallery } from "@/components/PoemGallery";

export default function PoemsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-12 text-center">
        <h1 className="font-display text-3xl font-medium md:text-4xl">
          Gallery
        </h1>
        <p className="font-devanagari mt-2 text-lg text-muted">कवितांचा संग्रह</p>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          Browse poems by mood.
        </p>
      </header>

      <PoemGallery poems={poems} />
    </div>
  );
}
