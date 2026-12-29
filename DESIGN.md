---
name: PortalMe Marketing Site
description: A sleek, minimal light site: white ground, black ink, one indigo accent, one black pill button.
colors:
  ground: "#ffffff"
  wash: "#f6f4ff"
  ink: "#0b0b10"
  muted: "#5a5a66"
  line: "#e8e8ee"
  soft: "#f6f6f9"
  accent: "#4f46e5"
  accent-soft: "#eeedff"
typography:
  h-hero:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.4vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  h-section:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  h-card:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  card: "24px"
  panel: "32px"
  full: "9999px"
spacing:
  page-x-mobile: "20px"
  page-x: "32px"
  section-y: "80px"
  section-y-lg: "112px"
  container: "1152px"
---

# Design System: PortalMe Marketing Site

## Overview

**North Star: "The Quiet Workspace"**

Restrained, light, and generous with whitespace. Black and white do almost everything; one indigo accent (`#4f46e5`, the app's own) appears sparingly as a solid color. Structure and feel are borrowed in spirit from sleek creator-tool sites, not their assets. This replaces the earlier "festival lineup poster" world.

Pinned direction (user confirmed): sleek, minimal, light near-white ground with a faint tinted hero wash, black ink, floating pill nav, one black pill button, tabbed product mocks, one dark band, black footer.

## Colors

- **Ground / Ink:** white page, near-black text and buttons.
- **Wash:** faint pink and lilac radial wash behind page heroes only.
- **Soft / Line:** `#f6f6f9` fills and `#e8e8ee` hairlines for cards and dividers.
- **Muted:** `#5a5a66` for supporting copy (AA on white).
- **Accent / Accent-soft:** indigo for one hero phrase, feature taglines, status chips in mocks.

### Rules
- **One Accent Rule.** Indigo is solid, never a gradient, and never on more than a phrase or chip per view.
- **Dark Band Rule.** One dark section on the home page for contrast; the footer is solid ink.

## Typography

Onest 700 for display with tight tracking (-3%) and line-height about 1.04. Hanken Grotesk for body and buttons. Both self-hosted (`app/fonts`). Hero tops out at 72px.

## Components

- **Pill button (`CtaLink`):** solid ink pill, white text, 600 weight, one style everywhere. White pill variant exists only for dark grounds.
- **Portal logo (`PortalLogo`):** home-hero logo as an inline SVG of four separate parts (lavender disc `#CBC1F7`, indigo ring and ribbon `#4738EC`, dark door `#0B102C`) so each can animate on its own. Source asset: `public/portalme-logo.svg` (provenance metadata stripped). Header, footer and OG image keep the static PNG.
- **Navigation:** floating white pill bar, hairline border, soft shadow, backdrop blur. Hero sections tuck under it.
- **Claim form (`ClaimForm`):** workspace-name field plus pill inside one soft rounded bar; routes to `${NEXT_PUBLIC_APP_URL}/sign-up?workspace=...`. Frontend only.
- **Feature tabs (`FeatureTabs`):** accessible tablist (arrow keys, Home/End) swapping copy and a labeled sample mock.
- **Mock frame:** rounded 24px white window with hairline border, soft float shadow, "Sample data" chip.
- **Feature list / plan cards / steps:** soft rounded containers, hairline dividers, no side-bar accents.
- **FAQ:** native `details` with hairline rules and a rotating plus.
- **CTA band:** wash-tinted rounded panel with one pill button.

## Elevation

Soft, offset, blurred only: `shadow-soft` (nav, claim field) and `shadow-float` (mocks). Nothing glows.

## Motion

One authored moment: **"the portal opens."** On the home hero the logo (`PortalLogo`, inline SVG) builds in about 1.8s: ring settles, lavender disc widens, the ribbon sweeps in, and the dark door swings open from its left edge. Hero copy starts rising in (short blur-to-sharp stagger) at about 0.9s, as the door opens. It plays once per session (`sessionStorage` key `portalme-open-seen`; a head script sets `data-portal-seen` before paint on repeat visits). Tab content swaps with a brief fade-rise. All motion is disabled under `prefers-reduced-motion`, and the default styles are the finished logo, so no-JS and reduced-motion visitors see it already open. Header, footer and OG logos stay static.

## Do's and Don'ts

- Do keep every mock labeled "Sample data" and sign-up links behind `NEXT_PUBLIC_APP_URL`.
- Do use whitespace over decoration; sections get 80-112px vertical padding.
- Don't use gradient text, kickers above headings, side-bar accents, or equal icon-card feature grids.
- Don't copy any third-party logo, copy, imagery or exact palette.
- Don't invent customers, counts, testimonials or prices; they remain placeholders.
