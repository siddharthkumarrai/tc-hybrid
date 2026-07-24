import { Reveal } from "@/components/ui/reveal";

export function Problem() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-muted">
            The Problem
          </p>
          <p className="mt-6 max-w-3xl text-2xl leading-relaxed sm:text-3xl">
            Most businesses hire separate teams for their website, their AI
            tools, and their videos. Nothing matches. Nothing talks to each
            other. It costs more and takes longer.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
