import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";

export const metadata = { title: "Work — The Tech & Creative Hybrid" };

export default function WorkPage() {
  return (
    <>
      <Reveal>
        <p className="text-sm tracking-widest uppercase text-muted">Work</p>
        <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Our Recent projects & Digital Products.
        </h1>
        <p className="mt-6 max-w-2xl text-muted">
          Real work, honestly labeled — industry deep-dives, shipped products,
          and placeholders where premium assets are still in production.
        </p>
      </Reveal>

      <RevealStagger className="mt-16 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
        {caseStudies.map((study) => (
          <RevealItem key={study.slug} className="bg-background">
            <Link
              href={`/work/${study.slug}`}
              className="group flex h-full flex-col justify-between p-8 transition-colors hover:bg-border/40 sm:p-10"
            >
              <div>
                <p className="text-xs tracking-widest uppercase text-accent">
                  {study.tag ?? "Case Study"}
                </p>
                <h2 className="mt-4 font-heading text-xl font-semibold tracking-tight">
                  {study.niche}
                </h2>
                <p className="mt-3 line-clamp-2 text-sm text-muted">
                  {study.heroHeadline}
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-foreground">
                View
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealStagger>
    </>
  );
}
