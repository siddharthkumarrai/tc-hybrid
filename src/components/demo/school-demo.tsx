"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Play,
  Quote,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/*
 * Interactive "Live School Preview" demo. Pure client-side state — nothing
 * is uploaded, persisted, or sent anywhere. Every piece of sample content
 * is explicitly labeled as placeholder/template material (honesty guardrail:
 * this demonstrates template capability, never fabricated results).
 */

// Clearly fictional sample quotes — labeled as such in the UI, never real.
const sampleTestimonials = [
  {
    quote:
      "This is where a real parent testimonial would appear — collected from your community after launch.",
    author: "Parent Name",
    role: "Sample Testimonial",
  },
  {
    quote:
      "A second rotating quote slot. Real schools typically feature 3–5 short quotes from parents and alumni.",
    author: "Alumni Name",
    role: "Sample Testimonial",
  },
  {
    quote:
      "Testimonials are gathered during onboarding — we help you collect and film them. This text is illustrative only.",
    author: "Faculty Name",
    role: "Sample Testimonial",
  },
];

function initialsOf(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 3)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "YS"
  );
}

export function SchoolDemo() {
  const [schoolName, setSchoolName] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [slide, setSlide] = useState(0);
  const [formNotice, setFormNotice] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  const name = schoolName.trim() || "Your School";

  // Client-side only preview — revoke the object URL when replaced/unmounted
  useEffect(() => {
    return () => {
      if (logoUrl) URL.revokeObjectURL(logoUrl);
    };
  }, [logoUrl]);

  const onLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    if (logoUrl) URL.revokeObjectURL(logoUrl);
    setLogoUrl(URL.createObjectURL(file));
  };

  const clearLogo = () => {
    if (logoUrl) URL.revokeObjectURL(logoUrl);
    setLogoUrl(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const testimonial = sampleTestimonials[slide];

  return (
    <div>
      {/* Honesty guardrail — persistent, always visible */}
      <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)] border border-border bg-background/90 px-3 py-2 text-xs text-muted backdrop-blur-sm">
        Live Template Preview — not {name === "Your School" ? "any school" : `${name}`}&rsquo;s
        actual website
      </div>

      {/* Controls */}
      <Reveal>
        <p className="text-sm tracking-widest uppercase text-accent">
          Interactive Demo
        </p>
        <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          See your school on a modern website — right now.
        </h1>
        <p className="mt-6 max-w-2xl text-muted">
          Type your school&rsquo;s name below and watch the template rebrand
          itself instantly. Everything stays in your browser — nothing is
          uploaded, stored, or sent anywhere.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end">
          <label className="flex-1">
            <span className="text-sm text-muted">
              Enter your school&rsquo;s name
            </span>
            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="e.g. Greenfield Academy"
              maxLength={60}
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </label>
          <div className="flex items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 border border-border px-4 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground">
              <Upload className="h-4 w-4" strokeWidth={1.5} />
              {logoUrl ? "Replace logo" : "Upload logo (optional)"}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={onLogoChange}
                className="sr-only"
              />
            </label>
            {logoUrl && (
              <button
                type="button"
                onClick={clearLogo}
                aria-label="Remove logo"
                className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          Logo preview is client-side only (never uploaded).
        </p>
      </Reveal>

      {/* ——— The live preview, framed as a mock browser window ——— */}
      <Reveal className="mt-16">
        <div className="border border-frame">
          {/* Mock browser chrome */}
          <div className="flex items-center gap-2 border-b border-frame px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full border border-border" />
            <span className="h-2.5 w-2.5 rounded-full border border-border" />
            <span className="h-2.5 w-2.5 rounded-full border border-border" />
            <span className="ml-4 hidden truncate text-xs text-muted sm:block">
              www.{name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.edu — template
              preview
            </span>
          </div>

          {/* Mock site navbar — logo area updates live */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <div className="flex items-center gap-3">
              {logoUrl ? (
                // Blob preview URL — next/image can't optimize object URLs
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoUrl}
                  alt={`${name} logo preview`}
                  className="h-9 w-9 object-contain"
                />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center border border-accent font-heading text-sm font-semibold text-accent">
                  {initialsOf(name)}
                </span>
              )}
              <span className="font-heading text-sm font-semibold tracking-wide">
                {name}
              </span>
            </div>
            <div className="hidden gap-6 text-xs text-muted sm:flex">
              <span>Admissions</span>
              <span>Academics</span>
              <span>Campus</span>
              <span>Contact</span>
            </div>
          </div>

          {/* 1. Hero */}
          <div className="border-b border-border px-6 py-20 text-center sm:py-28">
            <p className="text-xs tracking-widest uppercase text-muted">
              Admissions Open
            </p>
            <h2 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              {name} — Built for the Parents of Tomorrow
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-muted">
              Modern admissions start online. A website that answers
              parents&rsquo; questions at 11pm, shows the classroom instead of
              describing it, and makes the first impression your teaching
              deserves.
            </p>
            <span className="mt-10 inline-block bg-accent px-8 py-3.5 text-sm font-medium text-accent-foreground">
              Book a Campus Visit
            </span>
          </div>

          {/* 2. Admissions Counter — mock 24/7 inquiry form */}
          <div className="grid grid-cols-1 border-b border-border md:grid-cols-2">
            <div className="border-b border-border p-8 sm:p-12 md:border-r md:border-b-0">
              <Clock className="h-6 w-6 text-accent" strokeWidth={1.5} />
              <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight">
                24/7 Admissions Inquiry
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Parents research schools after work hours. An always-on inquiry
                form — optionally backed by an AI assistant — means no
                interested family ever meets a closed office.
              </p>
              <p className="mt-6 border border-dashed border-border px-4 py-3 text-xs text-muted">
                Template demo — this form doesn&rsquo;t send real inquiries.
              </p>
            </div>
            <form
              className="p-8 sm:p-12"
              onSubmit={(e) => {
                e.preventDefault();
                setFormNotice(true);
              }}
            >
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Parent name"
                  className="w-full border border-border bg-background px-4 py-3 text-sm placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Phone or email"
                  className="w-full border border-border bg-background px-4 py-3 text-sm placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Grade applying for"
                  className="w-full border border-border bg-background px-4 py-3 text-sm placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full border border-accent px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Request Information
                </button>
              </div>
              {formNotice && (
                <p className="mt-4 text-xs text-muted" role="status">
                  This is a template preview — nothing was submitted or sent.
                  On a real deployment this would reach your admissions inbox.
                </p>
              )}
            </form>
          </div>

          {/* 3. Virtual Campus Tour — placeholder slot */}
          <div className="border-b border-border p-8 sm:p-12">
            <p className="text-xs tracking-widest uppercase text-muted">
              Virtual Campus Tour
            </p>
            <h3 className="mt-4 font-heading text-2xl font-semibold tracking-tight">
              Show the campus before the visit
            </h3>
            <div className="mt-8 flex aspect-video w-full flex-col items-center justify-center gap-4 border border-dashed border-border">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border">
                <Play className="ml-0.5 h-6 w-6 text-muted" strokeWidth={1.5} />
              </span>
              <p className="px-6 text-center text-sm text-muted">
                Placeholder slot — your professionally filmed campus tour goes
                here. We shoot, edit, and embed it as part of the engagement.
              </p>
            </div>
          </div>

          {/* 4. Testimonial slider — clearly sample content */}
          <div className="p-8 sm:p-12">
            <p className="text-xs tracking-widest uppercase text-muted">
              What Families Say
            </p>
            <div className="mt-8 flex items-start justify-between gap-6">
              <Quote
                className="h-6 w-6 shrink-0 text-accent"
                strokeWidth={1.5}
                aria-hidden
              />
              <div className="min-h-32 flex-1">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={slide}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <p className="text-lg leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <footer className="mt-4 text-sm text-muted">
                      {testimonial.author} ·{" "}
                      <span className="border border-dashed border-border px-2 py-0.5 text-xs">
                        {testimonial.role} — illustrative, not a real quote
                      </span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setSlide(
                      (s) =>
                        (s - 1 + sampleTestimonials.length) %
                        sampleTestimonials.length
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center border border-border text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setSlide((s) => (s + 1) % sampleTestimonials.length)
                  }
                  className="flex h-9 w-9 items-center justify-center border border-border text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Closing note — capability, not claims */}
      <RevealStagger className="mt-16 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
        {[
          {
            title: "This took zero setup",
            body: "The rebrand you just watched is the point: one flexible platform, your identity applied in minutes, not months.",
          },
          {
            title: "Everything here is a template",
            body: "No real quotes, no invented numbers. Real content — your films, your families, your story — is what an engagement fills in.",
          },
          {
            title: "Tech and creative, one team",
            body: "The same team that builds the platform films the campus tour and runs the content — nothing gets lost between vendors.",
          },
        ].map((card) => (
          <RevealItem key={card.title} className="bg-background p-8">
            <h3 className="font-heading text-lg font-semibold">{card.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {card.body}
            </p>
          </RevealItem>
        ))}
      </RevealStagger>
    </div>
  );
}
