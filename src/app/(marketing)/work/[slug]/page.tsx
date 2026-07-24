import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { proofItems } from "@/data/proof-items";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/*
 * Shared case-study template — one layout for every niche. Per-niche mood
 * comes from colorMood (heading weight, density, accent intensity); the
 * structure never changes. Proof pulls real assets from proof-items.ts,
 * our own live-product screenshots, or the honest "Coming Soon" placeholder.
 */

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return { title: `${study.niche} — The Tech & Creative Hybrid` };
}

const densityGap = {
  airy: "space-y-32",
  balanced: "space-y-24",
  compact: "space-y-16",
} as const;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const { colorMood: mood, sections } = study;
  const proofAssets = (sections.proof.proofItemIds ?? [])
    .map((id) => proofItems.find((p) => p.id === id))
    .filter((p) => p !== undefined);
  const labelAccent = mood.accentIntensity !== "minimal";

  return (
    <article className={densityGap[mood.density]}>
      {/* Hero */}
      <header>
        <Reveal>
          <p
            className={cn(
              "text-sm tracking-widest uppercase",
              labelAccent ? "text-accent" : "text-muted"
            )}
          >
            {study.tag ?? study.niche}
          </p>
          <h1
            className={cn(
              "mt-6 max-w-4xl font-heading tracking-tight",
              mood.headingWeight,
              mood.layout === "cinematic"
                ? "text-4xl sm:text-6xl"
                : "text-4xl sm:text-5xl"
            )}
          >
            {study.heroHeadline}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            {study.heroSubheadline}
          </p>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-foreground"
            >
              View live product
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          )}
          {study.demoUrl && (
            <Link
              href={study.demoUrl}
              className="mt-8 inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-foreground"
            >
              Try the interactive template demo
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          )}
        </Reveal>
      </header>

      {/* Problem */}
      <Reveal as="section">
        <p className="text-sm tracking-widest uppercase text-muted">
          The Problem
        </p>
        <h2
          className={cn(
            "mt-4 max-w-3xl font-heading text-2xl tracking-tight sm:text-3xl",
            mood.headingWeight
          )}
        >
          {sections.problem.title}
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted">
          {sections.problem.body}
        </p>
      </Reveal>

      {/* Solution */}
      <Reveal as="section">
        <p
          className={cn(
            "text-sm tracking-widest uppercase",
            labelAccent ? "text-accent" : "text-muted"
          )}
        >
          The Hybrid Solution
        </p>
        <h2
          className={cn(
            "mt-4 max-w-3xl font-heading text-2xl tracking-tight sm:text-3xl",
            mood.headingWeight
          )}
        >
          {sections.solution.title}
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted">
          {sections.solution.body}
        </p>
      </Reveal>

      {/* Proof */}
      <section>
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-muted">Proof</p>
          <h2
            className={cn(
              "mt-4 font-heading text-2xl tracking-tight sm:text-3xl",
              mood.headingWeight
            )}
          >
            {sections.proof.title}
          </h2>
        </Reveal>

        <RevealStagger
          className={cn(
            "mt-10 grid grid-cols-1 gap-6",
            mood.layout === "cinematic" ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {/* Our own live-product screenshots */}
          {sections.proof.proofImages?.map((img) => (
            <RevealItem key={img.src} className="sm:col-span-2">
              <figure className="border border-border">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full"
                />
                <figcaption className="border-t border-border px-4 py-3 text-sm text-muted">
                  {img.caption}
                </figcaption>
              </figure>
            </RevealItem>
          ))}

          {/* Real Cloudinary assets referenced from proof-items.ts */}
          {proofAssets.map((item) => (
            <RevealItem key={item.id}>
              <figure className="border border-border">
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    className="aspect-video w-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  // Cloudinary asset — plain img keeps remote config untouched
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                )}
                <figcaption className="border-t border-border px-4 py-3 text-sm text-muted">
                  {item.caption}
                </figcaption>
              </figure>
            </RevealItem>
          ))}

          {/* Honest placeholder when no real asset exists yet */}
          {sections.proof.placeholder && (
            <RevealItem>
              <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-border">
                <p className="text-sm text-muted">Case Study Coming Soon</p>
              </div>
            </RevealItem>
          )}
        </RevealStagger>

        {sections.proof.note && (
          <Reveal as="p" className="mt-6 max-w-2xl text-sm text-muted">
            {sections.proof.note}
          </Reveal>
        )}
      </section>

      {/* CTA — placeholder button only; contact wiring comes later */}
      <Reveal as="section" className="border-t border-border pt-16 text-center">
        <h2
          className={cn(
            "font-heading text-2xl tracking-tight sm:text-3xl",
            mood.headingWeight
          )}
        >
          One team. Everything integrated.
        </h2>
        <Link
          href="/contact"
          className="mt-8 inline-block bg-accent px-8 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Start a Conversation
        </Link>
      </Reveal>
    </article>
  );
}
