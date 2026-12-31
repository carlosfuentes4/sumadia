# Sumadia design system

Reference for the landing page and, later, the application. The source of truth is `src/styles/global.css`.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `forest` | `#174C39` | Headings, primary buttons, dark sections |
| `green` | `#27805E` | Icons, links, progress, focus ring, hover |
| `lime` | `#D5EFA9` | Buttons on dark, available dates, verified badge |
| `cream` | `#F7F8F4` | Page background |
| `white` | `#FFFFFF` | Cards and alternate sections |
| `ink` | `#203D32` | Body text |
| `muted` | `#728078` | Large or decorative elements only |
| `muted-ink` | `#56655D` | Secondary text |
| `line` | `#E0E6DD` | Borders and dividers |
| `surface` | `#E8EEE7` | Supporting surface, labels, tracks |

`muted-ink` is an addition to the approved palette. `#728078` on cream does not reach the 4.5:1 contrast that WCAG AA asks for at body sizes, so secondary text uses this darker step.

## Typography

Inter variable with optical sizing, self-hosted. Fallback: system sans-serif.

| Role | Size | Weight | Tracking |
| --- | --- | --- | --- |
| Display (`text-display`) | 40 to 72 px, fluid | 700 | -0.035em |
| Section title (`text-title`) | 30 to 48 px, fluid | 700 | -0.035em |
| Card title | 20 px | 600 | -0.015em |
| Lead | 18 to 20 px | 400 | 0 |
| Body | 16 px | 400 | 0 |
| Small | 14 px | 400 | 0 |
| Mockup detail | 12 px | 400 to 600 | 0 |

The wordmark is `sumadia.`, lowercase, weight 800, tracking -0.055em, always with the period. It is provisional.

## Shape

- Radius: 10 px controls, 16 px cards, 24 px large photos.
- Borders do most of the separation. The single shadow, `shadow-card`, is for product surfaces.
- Content width 1200 px. Section spacing 72 px on mobile, 112 px from tablet.
- Touch targets are at least 40 px, main buttons 48 px.

## Components

| Component | Notes |
| --- | --- |
| `.btn` + `.btn-primary`, `.btn-quiet`, `.btn-lime` | Lime is only for dark backgrounds |
| `LanguageSwitcher` | Plain links, `dark` variant for the footer |
| `MockFigure` | Wraps every mockup and always prints the illustrative label |
| `MockCatalog`, `MockEvent`, `MockVenue`, `MockOrganizer`, `MockImpact` | Starting point for the real screens |
| Digital ticket (in `Hero`) | White body, dashed tear line, lime stub with the code |

## Principles

1. Show the business, the food and the people. Never use hardship as the image.
2. One idea per section, with generous space around it.
3. Lime marks something available, active or verified. Do not use it as decoration.
4. Say what stage things are in. Planned features are written in the future tense and examples are labelled.
5. Motion is limited to color changes and smooth scrolling, and is off with `prefers-reduced-motion`.
6. No gradients, glass effects or 3D.
