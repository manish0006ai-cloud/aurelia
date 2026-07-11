# ZenX Design System

This document outlines the core tokens and rules for the ZenX Salon digital experience.

## Colors
- **Matte Black (Background):** `#050505`
- **Champagne Gold (Primary):** `#D4AF37`
- **Ivory White (Foreground):** `#FFFFF0`
- **Rose Gold (Secondary):** `#B76E79`
- **Warm Luxury Glow:** `rgba(212, 175, 55, 0.4)`
- **Surface:** `#0a0a0a`
- **Surface Elevated:** `#141414`
- **Border:** `#262626`
- **Border Hover:** `#404040`

## Typography
- **Heading:** Cormorant Garamond (`var(--font-heading)`) - Weights: 300, 400, 500
- **Body:** Inter (`var(--font-body)`)
- **Buttons:** Manrope (`var(--font-buttons)`)
- **Numbers:** Space Grotesk (`var(--font-numbers)`)

## Glass & Shadows
- **Glass Background:** `rgba(10, 10, 10, 0.6)`
- **Glass Blur:** `16px`
- **Glass Border:** `rgba(255, 255, 255, 0.05)`
- **Radius XL:** `1.5rem` (Used for major structural cards and image masks)

## Motion
See `lib/motion.ts` for programmatic GSAP/Framer variables.
- **Fast:** 0.25s
- **Medium:** 0.45s
- **Slow:** 0.8s
- **Hero:** 1.5s
- **Easing:** Luxury ease curve (`cubic-bezier(0.76, 0, 0.24, 1)`)

## Grid & Spacing
- Maintain a 12-column grid.
- Ensure extremely generous padding between sections (min `py-24` or `py-32`).
- Heavy use of negative space around typography.
