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
