---
name: High-Efficiency Operations
colors:
  surface: '#faf8ff'
  surface-dim: '#d9d9e4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fd'
  surface-container: '#ededf8'
  surface-container-high: '#e7e7f2'
  surface-container-highest: '#e1e2ec'
  on-surface: '#191b23'
  on-surface-variant: '#434654'
  inverse-surface: '#2e3038'
  inverse-on-surface: '#f0f0fb'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#535f73'
  on-secondary: '#ffffff'
  secondary-container: '#d4e0f8'
  on-secondary-container: '#576377'
  tertiary: '#7b2600'
  on-tertiary: '#ffffff'
  tertiary-container: '#a33500'
  on-tertiary-container: '#ffc6b2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#d7e3fb'
  secondary-fixed-dim: '#bbc7de'
  on-secondary-fixed: '#101c2d'
  on-secondary-fixed-variant: '#3b475b'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59b'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#812800'
  background: '#faf8ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ec'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  gutter: 12px
  margin: 16px
---

## Brand & Style
This design system is engineered for high-performance productivity, targeting power users who manage complex workflows and large datasets. The brand personality is professional, precise, and utilitarian, prioritizing function over decorative flair. 

The aesthetic is **Corporate Modern** with a focus on high density. It employs a flat UI approach with subtle depth cues only where necessary to indicate interactivity or hierarchy. The goal is to reduce cognitive load by using a disciplined layout, allowing users to scan large amounts of information rapidly without visual fatigue.

## Colors
The palette is anchored by "Product Blue" (#0052CC), used purposefully for primary actions and active states. 

- **Primary:** Used for the main call-to-action buttons, active navigation states, and focus indicators.
- **Neutrals:** A range of cool greys is used for borders, subtle backgrounds, and secondary text to maintain a clean, organized look.
- **Semantic/Status:** High-contrast colors provide immediate visual feedback. Green denotes completion, Orange indicates active/in-progress tasks, and Purple is reserved for archived or long-term reference items.
- **Surface Strategy:** Use white for primary content areas (cards, table rows) and light grey (#F4F5F7) for application backgrounds to create a subtle distinction between the workspace and the container.

## Typography
The system utilizes **Inter** for its exceptional legibility at small sizes and high x-height. The type hierarchy is designed for density; font sizes are generally smaller than standard consumer apps to maximize "information above the fold."

- **Headlines:** Reserved for page titles and major section headers, using semi-bold weights and slight negative letter spacing.
- **Body:** The workhorse of the UI. `body-sm` (13px) is the default for most data entries and list items.
- **Labels:** Used for task chips, table headers, and metadata. `label-md` uses uppercase styling to differentiate it from data.
- **Monospace:** `mono-sm` is used for IDs, timestamps, or technical data points to ensure alignment and readability.

## Layout & Spacing
This design system employs a **Fixed Grid** layout for main content containers (max-width 1440px) to maintain predictability, while using a **4px base unit** for internal component spacing.

- **Density:** Components use tight internal padding (e.g., 4px or 8px) to allow for more rows in data tables.
- **Grid:** A 12-column grid is used for dashboard layouts, with 12px gutters. 
- **Sidebars:** Persistent left-hand navigation is fixed at 240px, collapsible to 64px to prioritize workspace.
- **Mobile:** On small screens, the layout reflows to a single column with 16px side margins. Horizontal scrolling is permitted for dense data tables to preserve data integrity.

## Elevation & Depth
To maintain a professional and "flat" aesthetic, the system uses **Tonal Layers** and **Low-contrast outlines** rather than heavy shadows.

- **Level 0 (Base):** App background (#F4F5F7).
- **Level 1 (Surface):** Primary workspace, cards, and list items. Uses a 1px border (#DFE1E6) to define boundaries.
- **Level 2 (Hover/Interaction):** Subtle 2px blur shadows or a slight background color shift (e.g., to #EBECF0) to indicate interactivity.
- **Level 3 (Overlays):** Modals and dropdowns use a crisp 1px border and a medium-diffused shadow (10% opacity) to separate them from the primary interface.

## Shapes
The shape language is **Soft** (4px default radius), providing a modern feel while remaining structured and space-efficient.

- **Small Components:** Buttons, inputs, and chips use a 4px radius.
- **Large Containers:** Cards and modals use an 8px radius (rounded-lg).
- **Task Chips:** These are the exception and can use a 12px radius (rounded-xl) to distinguish them as discrete, draggable entities within a square-grid environment.

## Components

### Task Chips
Compact containers for individual work items.
- **Styling:** 1px border, 4px internal padding, 12px font.
- **Indicators:** A vertical 4px color bar on the left edge indicates status (Green/Orange/Purple).

### Dense Data Tables
The primary view for power users.
- **Row Height:** 32px or 36px to maximize data visibility.
- **Styling:** Alternating row stripes (Zebra striping) using #FAFBFC for better horizontal tracking.
- **Headers:** Sticky headers with #label-md typography and a distinct bottom border.

### Search & Filters
- **Persistent Search:** Always visible in the top navigation or header, 32px height, with a search icon and a keyboard shortcut hint (e.g., "Cmd + K").
- **Filter Bar:** Located directly above data tables, using "Filter Chips" that show the active parameter.

### Buttons
- **Primary:** Solid #0052CC with white text.
- **Secondary:** Transparent background with #0052CC border and text.
- **Ghost:** Text-only for low-priority actions to reduce visual noise.

### Form Fields
- **Compact Inputs:** 32px height, 1px border. Focus state uses a 2px "Product Blue" glow.
- **Validation:** Errors appear immediately below the input in 11px red text, shifting the layout minimally.