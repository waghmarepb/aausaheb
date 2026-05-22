export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-16">
      <div className="mx-auto max-w-5xl px-6 py-10 text-center">
        <p className="font-devanagari text-lg text-muted">
          ज्या शब्दांत भावना थांबू शकत नाही
        </p>
        <p className="mt-2 text-sm text-muted/70">
          Where words hold what the heart cannot
        </p>
        <p className="mt-6 text-xs text-muted/50">
          © {new Date().getFullYear()} रमाई
        </p>
      </div>
    </footer>
  );
}
