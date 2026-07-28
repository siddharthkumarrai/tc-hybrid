import type { Variants, Transition } from "motion/react";

/*
 * Centralized Motion variants — import these, never redefine per component.
 * Subtle scroll-reveal / fade-up only. Components using them must render
 * inside a client component; motion respects prefers-reduced-motion via
 * the reducedMotion config on MotionConfig or useReducedMotion.
 */

const easeOut: Transition = { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: easeOut },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/** Standard whileInView props for scroll-reveal sections */
export const viewportOnce = { once: true, margin: "-80px" } as const;


/*
 * Proof lightbox — backdrop fades in, card scales up from slightly-smaller
 * to full size (reads as "coming toward you" on the Z-axis) and reverses
 * on close. Kept snappier than scroll-reveal since it's a direct response
 * to a click, not something drifting into view.
 */
export const lightboxBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

export const lightboxCard: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};
