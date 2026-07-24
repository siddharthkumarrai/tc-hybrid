/*
 * Case study / niche landing page data shape for app/work/[slug].
 * One shared template — per-niche mood comes from `colorMood`
 * (accent intensity, heading weight, layout density), never new hex colors.
 */

/** How the locked accent + typography flex per niche — no new colors ever. */
export interface ColorMood {
  /** How much #D4A574 shows up: "minimal" = CTA only, "medium" = CTA + key stats, "warm" = CTA + section labels + hover states */
  accentIntensity: "minimal" | "medium" | "warm";
  /** Space Grotesk heading weight for hero + section titles */
  headingWeight: "font-medium" | "font-semibold" | "font-bold";
  /** Vertical rhythm — cinematic pages breathe, dense pages inform */
  density: "airy" | "balanced" | "compact";
  /** Overall layout archetype (drives imagery sizing in the template) */
  layout: "cinematic" | "minimalist" | "bold";
}

export interface CaseStudySection {
  /** The niche's pain, mirrored back without insult */
  problem: { title: string; body: string };
  /** How the hybrid team (tech + creative together) solves it */
  solution: { title: string; body: string };
  /**
   * Proof strategy: proofItemIds reference data/proof-items.ts (real assets),
   * proofImages are our own screenshots (live products), placeholder renders
   * the honest dashed "Coming Soon" tile when neither exists.
   */
  proof: {
    title: string;
    proofItemIds?: string[];
    /** Local screenshot paths (public/) of our own live products */
    proofImages?: {
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }[];
    /** Render dashed "Case Study Coming Soon" placeholders when true */
    placeholder?: boolean;
    note?: string;
  };
}

export interface CaseStudy {
  slug: string;
  niche: string;
  /** Short tag shown on cards: "Live Product", "Industry Focus", etc. */
  tag?: string;
  heroHeadline: string;
  heroSubheadline: string;
  /** Internal strategy note for us — NEVER rendered on the page */
  psychologicalHook: string;
  colorMood: ColorMood;
  sections: CaseStudySection;
  /** Live product URL, when the case study is our own shipped work */
  liveUrl?: string;
  /** Internal route to an interactive demo (e.g. /demo/school) */
  demoUrl?: string;
}
