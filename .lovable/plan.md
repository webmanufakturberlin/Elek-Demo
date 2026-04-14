

# Mario Proplesch Elektrotechnik GmbH — Website Build Plan

## Adaptation Notes

The spec targets Next.js, but this is a **Vite + React** project. Key adaptations:
- React Router instead of Next.js App Router (already configured)
- Custom animation components built in-house (more reliable than installing 15+ Magic UI packages that may have compatibility issues)
- Framer Motion for scroll-triggered animations
- All visual effects (particles, meteors, retro grid, spotlight, border beam, etc.) built as lightweight custom React components using CSS animations and canvas

## Architecture

```text
src/
├── components/
│   ├── ui/           (existing shadcn)
│   ├── effects/      (Particles, Meteors, RetroGrid, BorderBeam, Spotlight, etc.)
│   ├── sections/     (Hero, TrustBar, Services, WhyUs, Process, Testimonials, ServiceArea, Contact, Footer)
│   └── layout/       (Navbar, MobileMenu)
├── pages/
│   ├── Index.tsx     (all sections composed)
│   ├── Impressum.tsx
│   └── Datenschutz.tsx
└── hooks/
    └── useScrollAnimation.ts (Intersection Observer hook)
```

## Implementation Steps (8 phases)

### Phase 1: Foundation
- Install `framer-motion`
- Update `index.css` with the "Electric Nightfall" color palette (CSS variables), gradient utilities, and glow effects
- Update `tailwind.config.ts` with custom colors, animations (fade-in, blur-in, scale-in, slide-in, bounce, pulse-glow)
- Remove `App.css` boilerplate; update `index.html` meta tags for German SEO

### Phase 2: Custom Effect Components (~8 components)
Build lightweight, performant versions of the spec's animation effects:
- **Particles** — Canvas-based floating electric sparks (blue/amber/cyan)
- **RetroGrid** — CSS perspective grid with pulsing lines
- **Meteors** — CSS-animated diagonal light streaks
- **BorderBeam** — Animated gradient traveling along element borders
- **SparklesText** — Text wrapper with floating sparkle particles
- **NumberTicker** — Count-up animation triggered on scroll visibility
- **Spotlight** — Cursor-following radial gradient overlay
- **ShimmerButton** — Button with traveling shimmer highlight

### Phase 3: Layout (Navbar + Footer)
- **Navbar**: Sticky glass-morphism nav, transparent→frosted on scroll, logo with lightning bolt SVG + glow, nav links with glowing underline hover, "24/7 Notdienst" ShimmerButton CTA, mobile hamburger with full-screen overlay
- **Footer**: 4-column layout, brand/services/legal/contact, gradient top border, dark background (#050508)

### Phase 4: Hero Section
- Full viewport height, layered background (RetroGrid → aurora blobs → Particles → circuit SVG lines → Meteors)
- Spotlight cursor effect
- Content: kicker text, massive headline with SparklesText on "Licht", subheadline, two CTA buttons (ShimmerButton primary + ghost secondary), stats bar with NumberTicker (4.9 rating, 24/7, 100%)
- Scroll indicator with bounce animation
- Staggered load sequence (0ms–1500ms)

### Phase 5: Trust Bar + Services + Why Us
- **Trust Bar**: Marquee of glass-morphism badges (Google rating, 24/7, Meisterbetrieb, etc.)
- **Services**: 6 cards in responsive grid, each with glowing Lucide icon, title, description, tag. Cards have spotlight-follow hover effect + lift. Notdienst card gets special amber BorderBeam
- **Why Choose Us**: 3 alternating left-right feature blocks with animated visuals (OrbitingCircles SVG, animated process nodes, ripple from 4.9 badge)

### Phase 6: Process + Testimonials
- **Process**: 3 steps connected by animated SVG bezier paths with traveling light pulse. Each step has glowing circle icon, NumberTicker for step number, description
- **Testimonials**: Large 4.9 NumberTicker header with sequential star fill animation. Two-row Marquee (opposite directions) of glass-morphism review cards with 6 reviews

### Phase 7: Service Area + Contact
- **Service Area**: Text left (address, phone, CTA button) + embedded Google Maps iframe right with dark styling, BorderBeam container
- **Contact**: Rich animated background (Particles + Meteors + aurora). Two columns: contact info card (glass-morphism + BorderBeam) and contact form (glass-morphism, glowing focus states, select dropdown for subject, ShimmerButton submit)

### Phase 8: Legal Pages + Polish
- **Impressum** and **Datenschutz** pages with placeholder content, consistent dark styling
- Add routes in App.tsx
- Cookie banner (glass-morphism, bottom-fixed, Accept/Decline)
- Global scroll-behavior smooth, scroll animation hook applied to all sections
- Mobile optimizations: reduced particle density, disabled spotlight, simplified animations
- Final responsive polish across all breakpoints

## Technical Details

**Color system** — All colors defined as CSS custom properties in HSL, mapped through Tailwind. Gradients defined as utility classes.

**Scroll animations** — Single `useScrollAnimation` hook using Intersection Observer (`threshold: 0.2`, `triggerOnce: true`) combined with Framer Motion's `useInView` and `motion` components for stagger/spring effects.

**Performance** — Canvas-based particles (not DOM nodes), CSS animations preferred over JS, lazy sections below fold via React.lazy + Suspense, `will-change` used sparingly, reduced motion media query respected.

**Responsive** — Mobile-first Tailwind classes. Hero headline scales from `text-4xl` to `text-8xl`. Card grids: 1→2→3 columns. Animations simplified on mobile.

