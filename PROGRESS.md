# TC Hybrid — Progress

Last updated: 2026-07-17

## Completed
- Project architecture scaffolded: `src/app` (route groups), `components/{ui,sections,layout}`, `lib`, `data`, `types` — `@/*` alias points to `./src/*`
- Design tokens in `src/app/globals.css` (Tailwind v4 `@theme`): bg #0A0A0A, text #EDEDED, muted #8A8A8A, accent #D4A574, border #1F1F1F
- Fonts: Space Grotesk (headings) + Inter (body) via next/font
- Shared Motion variants in `lib/animations.ts` + `Reveal` wrappers (prefers-reduced-motion respected)
- Homepage complete: Hero, Problem, Solution, What We Do (4 cluster cards, Lucide icons), Trust Line, Proof grid (real Cloudinary assets + honest "Coming Soon" placeholders), Final CTA
- Data files: `data/services.ts` (4 clusters), `data/proof-items.ts` (13 real assets + 3 placeholders)
- Layout: Navbar + Footer
- Stub pages: /work, /about, /contact + /api/contact POST handler
- Fixed hover-driven proof video playback so interrupted `play()` promises no longer surface `AbortError`
- Proof videos now autoplay continuously (IntersectionObserver start, loop/muted/playsInline, no hover pause); short-form cards are 9:16 compact tiles (max-w 240px), landscape videos 16:9, images 4:3
- Short-form videos render inside a phone-frame mockup (`ui/phone-frame.tsx` — rounded shell, bezel, dynamic island)
- Responsive navbar: desktop links, hamburger + slide-down mobile menu below md (Lucide Menu/X, Motion animated, reduced-motion aware)
- Dark/light theme via next-themes (class strategy, dark default, system fallback, persisted); light palette added to globals.css + CLAUDE.md; theme toggle in navbar (desktop + mobile)
- `next build` passes clean
- Case-study system: `types/case-study.ts` (CaseStudy + ColorMood — mood via typography/density/accent intensity, never new colors), `data/caseStudies.ts` (3 niche pages: real-estate, edtech-schools, cafe-restaurant + 2 live products: edtech-lms, real-estate-listings), shared template at `app/(marketing)/work/[slug]/page.tsx` with generateStaticParams
- Live-product proof screenshots captured (our own shipped work) → `public/images/case-studies/` — tagged "Live Product", copy kept honest/functional, no fabricated metrics. Real-estate listings screenshot re-shot with the deployed site's Airbnb-styled header hidden (DOM display:none + crop) — proof image shows only the property-card grid (1440×715); full in-app rebrand deferred to that project's own repo
- /work rebuilt as card grid linking all case studies
- Navbar Services dropdown: desktop hover/click panel + mobile accordion, ChevronDown 180° rotation, Motion height/opacity, reduced-motion aware; links to 4 cluster anchors (`/#creative-production` etc. — service cards now have scroll-mt anchor ids)
- Interactive "Live School Preview" demo at `/demo/school` (`components/demo/school-demo.tsx`): school-name input + optional logo upload (client-side only, URL.createObjectURL, revoked on replace) live-rebrands a mock site preview — monogram fallback, dynamic hero, mock 24/7 inquiry form (explicitly non-sending), dashed campus-tour placeholder slot, testimonial slider labeled "Sample Testimonial — illustrative". Persistent "Live Template Preview — not X's actual website" badge; zero fabricated stats. Linked from edtech-schools case study via new `demoUrl` field. Verified visually at 1440 + 375px, both dark theme sections render

## In Progress
- Case-study proof placeholders for remaining verticals (dashed "Coming Soon" stays until real assets exist — never web-sourced)

## Not Started
- Contact form UI (POST to /api/contact) + email/CRM wiring
- Full /work portfolio gallery
- /about content
- Re-upload assets to Cloudinary `tc-hybrid/` folder structure + switch to next-cloudinary public IDs
- Industry landing pages (/for-restaurants etc.) for SEO
- Manual responsive check in browser at 375/768/1024/1440 (code is mobile-first responsive; visual pass pending)
