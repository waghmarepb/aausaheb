"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home", labelMr: "मुख्य" },
  { href: "/poems", label: "Gallery", labelMr: "संग्रह" },
  { href: "/samvaad", label: "Samvaad", labelMr: "संवाद" },
  { href: "/about", label: "About", labelMr: "परिचय" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-md bg-background/70">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex flex-col">
          <span className="font-devanagari text-2xl font-semibold tracking-wide text-foreground transition-colors group-hover:text-accent-gold">
            रमाई
          </span>
          <span className="font-devanagari text-xs text-muted">
            कविता
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm transition-colors sm:px-4 ${
                  isActive
                    ? "bg-surface text-accent-gold"
                    : "text-muted hover:text-foreground hover:bg-surface/50"
                }`}
              >
                <span className="hidden sm:inline">{link.label}</span>
                <span className="font-devanagari sm:hidden">{link.labelMr}</span>
                <span className="hidden sm:inline">
                  {" "}
                  <span className="font-devanagari text-muted">· {link.labelMr}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
