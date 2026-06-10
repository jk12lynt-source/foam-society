# Foam Society — Premium Mobile-First Car Wash Booking Experience

## Theme & Aesthetic
Dark-mode luxury automotive with neon-electric accents. Glassmorphism surfaces, premium blacks/whites, electric-blue (#00D9FF) neon highlights. Apple-quality micro-interactions and smooth motion throughout.

## Color Palette

| Token | OKLCH | Usage |
|-------|-------|-------|
| **Neon Electric** | `#00D9FF` | CTAs, highlights, hover states, accents |
| **Deep Black** | `oklch(0.145 0 0)` | Primary backgrounds, depth |
| **White** | `oklch(0.95 0 0)` | Text, foreground |
| **Glass Surface** | `rgba(255,255,255,0.05)` | Cards, overlays with backdrop-filter blur |
| **Border Subtle** | `rgba(255,255,255,0.1)` | Glass card borders |
| **Secondary Black** | `oklch(0.22 0 0)` | Secondary surfaces, muted elements |

## Typography
**Display Font:** Space Grotesk — bold headlines, hero text.  
**Body Font:** General Sans — clean body copy, UI labels.  
**Mono:** System monospace for codes, technical info.

## Elevation & Depth
**Glass-shadow:** `0 8px 32px rgba(0, 0, 0, 0.1)` — subtle depth on cards.  
**Neon-glow:** `0 0 20px rgba(0, 217, 255, 0.5)` — accent glow on CTA buttons.  
**Glassmorphism:** `backdrop-filter: blur(16px); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);`

## Structural Zones
1. **Hero Header** — Cinematic car wash visuals, headline "India's First Interactive Foam Wash Experience", CTA "Book Now" with neon-glow.
2. **Service Grid** — Three premium tiers (Foam Fun Basic/Premium/Pro) in glass-card containers, neon accent borders on hover.
3. **Before/After Gallery** — Image slider with glass overlay captions, neon text highlights.
4. **Testimonials Carousel** — Premium quotes in glass cards, subtle fade-scale animation on scroll.
5. **Membership Plans** — Comparison table in glass, neon highlights on recommended tier.
6. **Booking Flow** — Step-by-step form in modal/overlay, glass surface with smooth transitions.
7. **Location Service Map** — Static map image with glass info overlay.

## Motion & Animation
**fadeScale:** Fade-in + subtle scale-up (0.4s ease-out) — cards, testimonials.  
**slideUp:** Slide up + fade-in (0.5s ease-out) — section reveals, content load.  
**glowPulse:** Pulsing neon glow (2s ease-in-out infinite) — active CTAs, highlights.  
**transition-smooth:** 0.3s cubic-bezier(0.4, 0, 0.2, 1) — all interactive states.  
**Hover Effects:** Glass cards brighten opacity slightly, neon borders glow on tap.  

## Component Patterns
**.glass-card** — Glassmorphic container: `backdrop-filter: blur(16px); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);`  
**.neon-text** — Glowing electric blue: `color: #00D9FF; text-shadow: 0 0 20px rgba(0,217,255,0.8);`  
**.neon-border** — Glowing accent edge: `border-color: #00D9FF; box-shadow: 0 0 10px rgba(0,217,255,0.3);`  
**CTA Buttons** — Neon-glow shadow, dark background, white text, hover glow intensifies.  
**Form Inputs** — Glass surface, neon focus ring, smooth transitions.  

## Spacing & Rhythm
**Base rhythm:** 0.25rem (4px grid). Padding: 1rem cards, 2rem sections, 0.5rem inline. Gaps: 1rem grids, 1.5rem sections. Mobile-first: 1rem margins; desktop 2rem+.

## Responsive Strategy
**Mobile-first:** Base layout for 320px+. Glass cards full-width with 1rem padding. Hero text responsive: 24px-32px display on small screens, 40px+ on desktop. Grid collapses to single column below 768px.

## Constraints & Do-Not-Build
Out of scope: Live payment gateway integration, staff assignment workflow, GPS tracking, Instagram feed integration, PWA offline support, advanced analytics, user-generated content uploads, admin approval workflow, franchise lead page.

## Signature Detail
**Neon Electric Accent (#00D9FF)** — Used sparingly on CTAs, hover states, and premium highlights. Paired with glass overlays and blur effects to create premium, luxury automotive aesthetic. Smooth pulsing glow on key actions draws focus without overwhelming the dark interface.
