import { Reveal } from "@/components/ui/reveal";

export function Solution() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-accent">
            The Solution
          </p>
          <p className="mt-6 max-w-3xl text-2xl leading-relaxed sm:text-3xl">
            We do all three under one roof. Your site, your automation, your
            visuals — built together, so they actually fit.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
