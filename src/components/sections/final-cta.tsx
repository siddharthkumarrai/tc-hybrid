import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function FinalCta() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Tell us what you&apos;re building.
          </h2>
          <div className="mt-10">
            <Button href="/contact">Get in Touch</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
