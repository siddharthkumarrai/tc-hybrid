import { ArrowUpRight } from "lucide-react";
import { editors } from "@/data/editors";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";

export function Editors() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-muted">
            The Editors
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            The hands behind the edit.
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {editors.map((editor) => (
            <RevealItem key={editor.id} className="group">
              <a
                href={editor.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="aspect-[4/3] overflow-hidden border border-border bg-border/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={editor.photo}
                    alt={editor.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                  />
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{editor.name}</h3>
                    <p className="mt-1 text-sm text-muted">{editor.role}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-muted transition-colors duration-200 group-hover:text-accent"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </div>
              </a>

              <div className="mt-3 flex items-center gap-4">
                {editor.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-widest uppercase text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}