import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="flex min-h-[90vh] items-center px-6 pt-16">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            We build the tech and the story behind your brand.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            One team. Software engineering and creative production, working
            together — not stitched together.
          </p>
          <div className="mt-12">
            <Button href="/work">See Our Work</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
