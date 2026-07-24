import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-sm font-semibold tracking-widest uppercase">
            The Tech &amp; Creative Hybrid
          </p>
          <p className="mt-2 text-sm text-muted">
            Software engineering and creative production, together.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-muted">
          <Link href="/work" className="transition-colors hover:text-foreground">
            Work
          </Link>
          <Link href="/about" className="transition-colors hover:text-foreground">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
