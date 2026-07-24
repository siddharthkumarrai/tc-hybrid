import type { CaseStudy } from "@/types/case-study";

/*
 * Niche case study / industry pages — content lives here, the shared
 * template in app/work/[slug]/page.tsx renders it. Mood shifts via
 * colorMood (typography weight, density, accent intensity), never via
 * new colors. psychologicalHook is an internal strategy note, not rendered.
 *
 * Proof rules: only real assets — proofItemIds from proof-items.ts,
 * proofImages screenshots of OUR OWN live products, or the honest
 * dashed "Coming Soon" placeholder. Never fabricated or web-sourced.
 */

export const caseStudies: CaseStudy[] = [
  // ——— 1. Real Estate / Architects / Interior Designers ———
  {
    slug: "real-estate",
    niche: "Real Estate, Architects & Interior Designers",
    tag: "Industry Focus",
    heroHeadline: "Your spaces are stunning. Your website should be too.",
    heroSubheadline:
      "You sell ₹2 crore properties through a site that looks like a listing portal. We build digital presence that matches the craft of what you actually create — cinematic walkthroughs, 3D visualization, and websites that feel like the lobby of your best project.",
    psychologicalHook:
      "Never say their site is bad. Praise the physical product (spaces, craft) and frame the gap as a mismatch: 'the digital front door doesn't do justice to what's behind it.' They already feel this privately — validating it builds trust without insult. Trust lever: show 3D/product-viz mastery (Arcelor Mittal, Hindware, Kohler) — brands adjacent to architecture/interiors.",
    colorMood: {
      accentIntensity: "minimal",
      headingWeight: "font-medium",
      density: "airy",
      layout: "cinematic",
    },
    sections: {
      problem: {
        title: "The gap between what you build and how it looks online",
        body: "A buyer's first walkthrough now happens on a screen. When a ₹2 crore property is presented through compressed photos on a template website, the perceived value drops before you ever meet the client. Great architecture photographed badly and hosted generically reads as ordinary — and ordinary doesn't command premium pricing.",
      },
      solution: {
        title: "One team for the film, the 3D, and the website",
        body: "Most firms stitch this together: a videographer here, a 3D artist there, a web agency that's never seen the renders. We produce the cinematic walkthrough, build the photoreal 3D visualization, and design the website they live on — as one integrated system. The result feels like walking into your best project, not scrolling past it.",
      },
      proof: {
        title: "Product visualization we've shipped",
        proofItemIds: [
          "arcelor-mittal",
          "hindware-element-plus",
          "kohler-showering",
          "hindware-fabio",
        ],
        note: "3D visualization and brand work for building-materials and interiors brands — the same craft applied to spaces.",
      },
    },
  },

  // ——— 2. Next-Gen School / EdTech ———
  {
    slug: "edtech-schools",
    niche: "Schools & EdTech",
    tag: "Industry Focus",
    demoUrl: "/demo/school",
    heroHeadline: "Parents are choosing schools that look like the future.",
    heroSubheadline:
      "Admissions decisions start online now. We give schools and edtech brands the digital infrastructure parents expect — AI-assisted communication, modern web platforms, and content that shows the classroom, not just describes it.",
    psychologicalHook:
      "Don't call them outdated — frame the pressure as external and new: parents' expectations changed, AI moved fast, nobody's fault. Position them as the kind of institution that adapts (flatter their identity as educators/forward-thinkers). Trust lever: we've BUILT edtech (link the live LMS) — we're practitioners, not just marketers.",
    colorMood: {
      accentIntensity: "medium",
      headingWeight: "font-semibold",
      density: "balanced",
      layout: "bold",
    },
    sections: {
      problem: {
        title: "The admissions journey moved online — quietly",
        body: "Parents now shortlist schools the way they shop for anything: a website visit, a social scroll, a search for reviews. An outdated site or a silent Instagram doesn't read as 'focused on academics' — it reads as behind. And in an era where parents ask what your AI and digital literacy story is, having none is an answer too.",
      },
      solution: {
        title: "Digital infrastructure plus the story to match",
        body: "We build the platform — modern website, learning management systems, AI chat that answers parent queries at 11pm — and produce the content that fills it: campus films, teacher spotlights, short-form that shows real classrooms. Tech that works and creative that convinces, from one team that understands both.",
      },
      proof: {
        title: "We build education products ourselves",
        proofItemIds: ["shortform-1", "grow-udyog"],
        note: "See our live LMS platform below — a working education product we designed and built.",
      },
    },
  },

  // ——— 3. Premium Cafe / Restaurant ———
  {
    slug: "cafe-restaurant",
    niche: "Premium Cafes & Restaurants",
    tag: "Industry Focus",
    heroHeadline: "Great food gets tried once. Great brands get lines out the door.",
    heroSubheadline:
      "Your plates deserve better than phone snapshots and a menu PDF. We produce the food films, the social presence, and the ordering experience that make people choose you before they've tasted anything.",
    psychologicalHook:
      "Their pride is the food/space — never question that. Frame the loss as invisible: the customers who never walked in because the Instagram grid didn't match the interiors. 'You're being judged by your weakest photo.' Trust lever: short-form content reel mastery — show we speak the language of the feed they're losing on.",
    colorMood: {
      accentIntensity: "warm",
      headingWeight: "font-semibold",
      density: "compact",
      layout: "minimalist",
    },
    sections: {
      problem: {
        title: "The customers you never see are the ones scrolling past",
        body: "Before anyone tastes your food, they taste your feed. A premium interior with a dated grid, inconsistent reels, and a Google listing with three photos from 2022 quietly sends footfall to the cafe next door — the one with worse coffee and better content. You never see those customers, so the loss never shows up in a report.",
      },
      solution: {
        title: "A content engine, not a one-time shoot",
        body: "One shoot day per month becomes a full pipeline: food films and short-form reels cut for the feed, a menu and ordering experience that works on a phone, and social management that keeps the grid as consistent as your kitchen. Creative production and digital presence, run by the same team, so nothing is ever off-brand.",
      },
      proof: {
        title: "Short-form and brand work",
        proofItemIds: ["shortform-1", "shortform-2", "shortform-3", "adarsh-atta"],
        note: "Short-form content produced for the feed — food & beverage case studies coming as we onboard partners.",
      },
    },
  },

  // ——— 4. EdTech LMS — our own live product ———
  {
    slug: "edtech-lms",
    niche: "EdTech / LMS Platform",
    tag: "Live Product",
    liveUrl: "https://skillslms.vercel.app/",
    heroHeadline: "A learning management system, built end to end.",
    heroSubheadline:
      "A working LMS we designed and shipped — course management, structured learning flows, and a clean student experience. Live today; premium creative treatment (brand film, 3D) is the next layer.",
    psychologicalHook:
      "Honesty is the strategy: this is real, live, early-stage. No inflated metrics. It proves we ship working products, which is the trust gap most agencies can't close.",
    colorMood: {
      accentIntensity: "medium",
      headingWeight: "font-semibold",
      density: "balanced",
      layout: "minimalist",
    },
    sections: {
      problem: {
        title: "Education platforms are usually outsourced in pieces",
        body: "Most learning products are built by a dev shop with no design sense or a design agency that can't ship software. The result: courseware that works but feels like a spreadsheet, or looks nice and breaks under real use.",
      },
      solution: {
        title: "Designed and engineered by the same team",
        body: "We built this LMS as a single integrated product: course creation and management, structured lesson flows, and a student-facing experience designed for focus. The stack is modern, the interface is clean, and every screen was designed and coded by the same people.",
      },
      proof: {
        title: "Live and in use",
        proofImages: [
          {
            src: "/images/case-studies/edtech-lms.png",
            alt: "Skills LMS — live learning management system homepage",
            caption: "Skills LMS — live at skillslms.vercel.app",
            width: 1440,
            height: 900,
          },
        ],
        note: "This is our own shipped product — shown as-is, without the premium video/3D treatment client work receives.",
      },
    },
  },

  // ——— 5. Real Estate Listings Platform — our own live product ———
  {
    slug: "real-estate-listings",
    niche: "Real Estate Listings Platform",
    tag: "Live Product",
    liveUrl: "https://siddharthkumarrai-project.onrender.com/listings",
    heroHeadline: "A property listings platform, live and searchable.",
    heroSubheadline:
      "A working real-estate web app we built — property listings, detail pages, and search. Live today as a functional product; the cinematic layer (walkthrough films, 3D staging) is what client engagements add on top.",
    psychologicalHook:
      "Same honesty play as the LMS: real functionality, no invented clients or metrics. Pairs with the real-estate industry page as proof we can build the tech side of that pitch.",
    colorMood: {
      accentIntensity: "minimal",
      headingWeight: "font-medium",
      density: "balanced",
      layout: "minimalist",
    },
    sections: {
      problem: {
        title: "Listings sites are where property brands go generic",
        body: "Most realtors rent a portal presence they don't control — same template, same cards, same experience as every competitor. Owning the platform means owning the brand, the data, and the client relationship.",
      },
      solution: {
        title: "A full listings product, built from scratch",
        body: "We engineered the complete flow: browsable property listings, individual property pages, and search — a real web application, not a theme. It's the foundation a premium property brand builds on: add the cinematic walkthroughs and 3D visualization, and the digital presence finally matches the properties.",
      },
      proof: {
        title: "Live and browsable",
        proofImages: [
          {
            src: "/images/case-studies/real-estate-listings.png",
            alt: "Real estate listings platform — live property listings grid",
            caption: "Listings platform — live product (property grid)",
            width: 1440,
            height: 715,
          },
        ],
        note: "Our own shipped product, shown honestly — functionality first, premium creative polish to follow.",
      },
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
