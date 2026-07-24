"use client";

import { useEffect, useRef } from "react";
import { proofItems } from "@/data/proof-items";
import { videoPoster } from "@/lib/cloudinary";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { cn } from "@/lib/utils";
import type { ProofItem } from "@/types";

/** Short-form (reels/shorts) is vertical 9:16 and compact; everything else landscape 16:9. Images keep 4:3. */
const isShortform = (item: ProofItem) => item.category === "Short-form";

/**
 * Autoplaying video: starts playback once it enters the viewport
 * (IntersectionObserver, for performance), then loops forever —
 * no hover logic, no pausing.
 */
function AutoplayVideo({ item }: { item: ProofItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            // Autoplay can be interrupted/blocked; muted retry is safe to ignore.
          });
          observer.disconnect();
        }
      },
      { rootMargin: "100px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={item.src}
      poster={videoPoster(item.src!)}
      autoPlay={false}
      loop
      muted
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
    />
  );
}

function ProofCard({ item }: { item: ProofItem }) {
  if (item.type === "placeholder") {
    return (
      <figure className="flex flex-col">
        <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-border">
          <span className="px-4 text-center text-sm text-muted">
            Case Study Coming Soon
          </span>
        </div>
        <figcaption className="mt-3">
          <span className="text-xs tracking-widest uppercase text-muted">
            {item.category}
          </span>
        </figcaption>
      </figure>
    );
  }

  const shortform = item.type === "video" && isShortform(item);

  return (
    <figure
      className={cn(
        "group flex flex-col",
        // Compact reel-thumbnail footprint, not a full phone mockup
        shortform && "w-full max-w-[240px]"
      )}
    >
      {shortform ? (
        <PhoneFrame>
          <AutoplayVideo item={item} />
        </PhoneFrame>
      ) : (
        <div
          className={cn(
            "overflow-hidden border border-border bg-border/40",
            item.type === "image" ? "aspect-[4/3]" : "aspect-video"
          )}
        >
          {item.type === "video" ? (
            <AutoplayVideo item={item} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.src}
              alt={item.caption}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          )}
        </div>
      )}
      <figcaption className="mt-3">
        <p className="text-sm">{item.caption}</p>
        <span className="text-xs tracking-widest uppercase text-muted">
          {item.category}
        </span>
      </figcaption>
    </figure>
  );
}

export function Proof() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-muted">Proof</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            We don&apos;t just talk. We build.
          </h2>
        </Reveal>
        <RevealStagger className="mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {proofItems.map((item) => (
            <RevealItem key={item.id}>
              <ProofCard item={item} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
