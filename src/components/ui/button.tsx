import Link from "next/link";
import { cn } from "@/lib/utils";

/*
 * Single button primitive. Accent is used sparingly — primary variant only.
 */
export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium tracking-wide transition-colors duration-200",
        variant === "primary" &&
          "bg-accent text-accent-foreground hover:bg-foreground hover:text-background",
        variant === "outline" &&
          "border border-border text-foreground hover:border-accent hover:text-accent",
        className
      )}
    >
      {children}
    </Link>
  );
}
