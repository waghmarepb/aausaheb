import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-6 py-32 text-center">
      <p className="font-devanagari text-6xl text-accent-gold/40">४०४</p>
      <h1 className="font-display mt-4 text-2xl">Poem not found</h1>
      <p className="font-devanagari mt-2 text-muted">ही रचना सापडली नाही</p>
      <Link href="/poems" className="btn-primary mt-8 inline-flex">
        Back to gallery
      </Link>
    </div>
  );
}
