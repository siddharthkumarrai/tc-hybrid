# Project: tc-hybrid
Brand name: The Tech & Creative Hybrid

## Business Model
We solve fragmented vendor problem — businesses hiring separate teams for web, video, AI, design that don't integrate. We're one team building all of it together.

## Stack
Next.js 14 (App Router), TypeScript, Tailwind CSS, Motion (Framer Motion), Cloudinary, next-cloudinary

## Design Tokens (LOCKED — do not regenerate via ui-ux-pro-max, override only)
Theming: next-themes (class strategy), dark is default, system preference respected. Tokens are light/dark CSS variable pairs in globals.css.

Dark (default):
- Background: #0A0A0A
- Text: #EDEDED
- Muted text: #8A8A8A
- Accent (CTA only, sparingly): #D4A574
- Accent foreground: #0A0A0A
- Border: #1F1F1F
- Frame (phone bezel): #2A2A2A

Light:
- Background: #FAF9F7
- Text: #171717
- Muted text: #6F6F6F
- Accent: #B07D3F (darker accent for contrast on light bg)
- Accent foreground: #FAF9F7
- Border: #E6E3DE
- Frame: #D6D3CE

- No gradients. Typography: Space Grotesk (headings) + Inter (body)
- Icons: Lucide SVG only, never emojis
- Animation: Motion — subtle scroll-reveal/fade-up only, no marquee/bounce, respect prefers-reduced-motion

## Assets
Cloudinary folder: `tc-hybrid/{3d|graphics|videos/corporate|videos/motion-graphics|videos/shortform}/`
Naming: tc-hybrid_category_project-name_type
Real demo assets currently loaded (see data/proof-items.ts) — placeholders used for categories without real work yet, always labeled "Case Study Coming Soon", never fabricated.

## Services (4 clusters — see data/services.ts)
1. Creative Production — Video, 3D, Graphics, Content/Script Writing
2. Digital Presence — Web Dev, App Dev, UI/UX, E-commerce Optimization
3. Intelligence & Automation — Agentic AI, Chatbots, IoT Home Automation
4. Growth — Social Media Management

## Target Clients (for future /industries pages, NOT homepage list)
Ecommerce sellers, Real estate, Schools, Luxury shops, Cafes/Restaurants, Clinics, Fitness/Personal brands, Coaches/Edtech, Funded startups, Boutique hotels, Franchise brands

## Folder Structure
src/app (App Router, route groups), src/components/ui, src/components/sections, src/components/layout, src/lib (cloudinary.ts, utils.ts, animations.ts), src/data (services.ts, proof-items.ts — content lives here, NOT hardcoded in components), src/types
`@/*` alias maps to `./src/*` (tsconfig).

## Conventions
- Design tokens live ONLY in globals.css (Tailwind v4 `@theme`) — never hardcode hex colors in components; use bg-background, text-foreground, text-muted, text-accent, border-border
- Homepage sections are separate components in components/sections/, composed in app/page.tsx — no giant single-file homepage
- Content (captions, services, links) lives in data/ as typed arrays, never inline in JSX
- Motion variants centralized in lib/animations.ts; scroll-reveal via ui/reveal.tsx wrappers (Reveal/RevealStagger/RevealItem), imported not redefined
- Design system reference: design-system/tc-hybrid/MASTER.md — but tokens above override it (dark theme, single accent #D4A574, no pink/cyan)
- Check responsive at 375px, 768px, 1024px, 1440px before marking done

## Progress Tracking
See PROGRESS.md — update it after every completed task, don't let it go stale.

## Session Protocol
Always read PROGRESS.md at the start of a session. Always update it at the end of completing any task — move items between Completed/In Progress/Not Started sections. Keep entries short.