---
name: Academic Project Manager
description: Swiss Academic Monograph design system for structured university capstone and project management
colors:
  primary: "#2563eb"
  primary-hover: "#1d4ed8"
  primary-subtle: "#eff6ff"
  neutral-bg: "#f8fafc"
  neutral-surface: "#ffffff"
  neutral-subtle: "#f1f5f9"
  hairline: "#e2e8f0"
  hairline-strong: "#cbd5e1"
  text-primary: "#0f172a"
  text-secondary: "#475569"
  text-muted: "#64748b"
  status-high-bg: "#fef2f2"
  status-high-text: "#b91c1c"
  status-high-border: "#fecaca"
  status-medium-bg: "#fffbeb"
  status-medium-text: "#b45309"
  status-medium-border: "#fde68a"
  status-low-bg: "#f0fdf4"
  status-low-text: "#15803d"
  status-low-border: "#bbf7d0"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  card-task:
    backgroundColor: "{colors.neutral-surface}"
    rounded: "{rounded.md}"
    padding: "12px"
  input-text:
    backgroundColor: "{colors.neutral-surface}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
---

# Design System: Academic Project Manager

## Overview

**Creative North Star: "The Swiss Academic Atelier"**

Academic Project Manager's visual language is rooted in the Swiss typographic tradition: rigorous baseline alignment, disciplined negative space, high-contrast information density, and unambiguous functional utility. Designed specifically for university students executing graduation capstones (PFE/PFA) and supervising faculty, it replaces commercial clutter with academic clarity.

The aesthetic treats the interface as a physical research workshop. The ground is warm paper slate, the content is set in deep ink black, and primary interactions are unified through an authoritative cobalt blue accent. The design system explicitly rejects the generic tropes of modern "AI dashboards": there are no decorative background blur blobs, no gradient text fills, no one-sided card accent bars, and no non-standard offset shadows.

**Key Characteristics:**
- High-density information architecture with strict vertical rhythm and clear visual hierarchies.
- Single authoritative cobalt accent (`#2563eb`) reserved strictly for interactive actions and active state indicators.
- Full 1px perimeter hairline boundaries (`#e2e8f0`), refusing arbitrary border asymmetries.
- Tabular numeral lining (`tabular-nums`) for all academic estimates, duration metrics, and sprint percentages.
- Zero generic AI slop: no gradient text, no blurred background blobs, and no decorative eyebrow kickers.

## Colors

The palette balances warm paper-like neutrals with deep ink typography and a surgical cobalt interactive signal.

### Primary
- **Cobalt Primary** (`#2563eb`): Used exclusively for primary call-to-actions, active drag outlines, active tabs, and AI generation triggers.
- **Deep Cobalt** (`#1d4ed8`): Active and hover state for primary action buttons.
- **Subtle Cobalt Tint** (`#eff6ff`): Subtle background tint for active dropwells, AI badges, and focused table rows.

### Neutral
- **Paper Background** (`#f8fafc`): Warm, neutral ground for views, pages, and overall workspace foundation.
- **Pure Surface White** (`#ffffff`): High-contrast surface for tactile cards, modals, and input fields.
- **Dropwell Slate** (`#f1f5f9`): Soft background tint for Kanban column wells and secondary panels.
- **Hairline Border** (`#e2e8f0`): 1px structural boundary for all standard containers and dividers.
- **Hairline Strong** (`#cbd5e1`): Subtle emphasis border for drag placeholders and hovered inputs.
- **Ink Primary** (`#0f172a`): Dominant text color for headings, card titles, and high-contrast labels.
- **Ink Secondary** (`#475569`): Standard body text and secondary metadata.
- **Ink Muted** (`#64748b`): Tertiary labels, timestamps, and placeholder copy.

### Named Rules
**The 10% Cobalt Rule.** The primary accent is used on ≤10% of any given screen. Its rarity is what gives it authority.
**The Double-Encoded Status Rule.** Semantic status indicators must never rely on color alone; every state is double-encoded with clear text labels and 1px perimeter borders.

## Typography

**Display Font:** Inter (fallback: system-ui, sans-serif)
**Body Font:** Inter (fallback: system-ui, sans-serif)
**Label/Mono Font:** ui-monospace (fallback: SFMono-Regular, Menlo, Monaco, Consolas, monospace)

**Character:** A workhorse neutral grotesque paired with high-precision tabular monospaced lining figures, delivering exceptional legibility across dense data tables and Kanban backlogs.

### Hierarchy
- **Display** (800 weight, 3rem / 48px, 1.1 line-height, -0.02em tracking): Hero manifesto on persuasion surfaces.
- **Headline** (700 weight, 1.5rem / 24px, 1.25 line-height, -0.01em tracking): Page titles and major section headers.
- **Title** (600 weight, 1.125rem / 18px, 1.35 line-height, -0.01em tracking): Column headers, modal titles, and card groups.
- **Body** (400 weight, 0.875rem / 14px, 1.5 line-height, 0em tracking): Descriptions, specifications, and comments (65–75ch measure).
- **Label** (600 weight, 0.6875rem / 11px, 0.05em tracking, uppercase mono): Semantic chips, priority tags, and tabular counters.

### Named Rules
**The Tabular Numerals Rule.** Every number, duration estimate, percentage, and date format must render with `tabular-nums` lining figures to preserve vertical alignment.
**The Solid Text Rule.** Gradient text (`bg-clip-text`) is strictly prohibited. Every character renders in solid, accessible ink.

## Layout

The spatial model relies on a responsive 12-column grid for overview pages and an evenly proportioned 3-column operational layout for Kanban workspaces. Spacing follows an 8px base rhythm (`4px`, `8px`, `16px`, `24px`, `32px`). Margins are structured to maintain clear reading boundaries, with body prose constrained to 65–75 characters per line while operational tables and boards expand to fill the viewport comfortably.

## Elevation & Depth

Surfaces rely on tonal layering and 1px hairline boundary rules rather than heavy drop shadows. Surfaces remain resting on the paper plane until interaction elevates them.

### Shadow Vocabulary
- **Ambient Card** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): Default resting elevation for tactile task cards.
- **Flight Preview** (`box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.08)`): Elevated state during drag-and-drop flight.
- **Modal Depth** (`box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25)`): High-focus dialog elevation.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest with 1px hairline perimeter boundaries. Elevation appears only as a response to drag, hover, or modal focus.

## Shapes

Corner radii are standardized across three discrete tiers:
- **Small (4px):** Semantic status badges, priority tags, and tabular count pills.
- **Medium (8px):** Task cards, button controls, input fields, and drop-down menus.
- **Large (12px):** Major layout panels, column dropwells, and modal dialogs.

Clipping and silhouettes are strictly rectangular with rounded corners. Decorative pill-shaped containers (`rounded-full`) are reserved for avatar initials and count badges.

## Components

### Buttons
- **Shape:** Medium radius (8px).
- **Primary:** Cobalt background (`#2563eb`), white text, 8px 16px internal padding, font-size 12px, font-weight 600, uppercase letter-spacing 0.05em.
- **Hover / Focus:** Deep cobalt hover (`#1d4ed8`), visible 2px cobalt outline with 1px offset on keyboard focus.
- **Secondary:** White background, hairline border (`#e2e8f0`), text slate-700 (`#334155`), hover slate-50.

### Chips & Tags
- **Style:** Small radius (4px), 1px solid border matching the status tint, uppercase monospaced text (10px).
- **Priority Variants:** High (`#fef2f2` bg, `#b91c1c` text, `#fecaca` border), Medium (`#fffbeb` bg, `#b45309` text, `#fde68a` border), Low (`#f0fdf4` bg, `#15803d` text, `#bbf7d0` border).

### Cards / Containers
- **Corner Style:** Medium radius (8px).
- **Background:** Pure white (`#ffffff`).
- **Border:** 1px full perimeter hairline border (`#e2e8f0`), transitioning to `#94a3b8` on hover.
- **Internal Padding:** 12px to 16px.

### Inputs / Fields
- **Style:** Pure white background, hairline border (`#e2e8f0`), medium radius (8px), 8px 12px padding.
- **Focus:** 2px ring in primary cobalt (`#2563eb`) with transparent border.

### Navigation
- **Style:** Clean slate top bar (`#ffffff`), 1px bottom border (`#e2e8f0`), mono mark avatar (`AP`), tabular project route links.

## Do's and Don'ts

### Do:
- **Do** use tabular numbers (`tabular-nums`) for all estimates, dates, percentages, and metrics.
- **Do** use full 1px perimeter borders (`border border-slate-200`) to separate content areas.
- **Do** keep text contrast high (at least 4.5:1 for body and 3:1 for large text).
- **Do** restrict the cobalt blue accent (`#2563eb`) to interactive or active elements.
- **Do** double-encode all status and priority states with both color and clear text labels.

### Don't:
- **Don't** use decorative colored blur blobs or glassmorphic blur effects.
- **Don't** use gradient text (`bg-clip-text`) or multi-stop gradient card backgrounds.
- **Don't** use one-sided border bars (`border-l-4`).
- **Don't** use kicker/eyebrow pills above page headings.
- **Don't** use universal CSS transitions (`* { transition: ... }`) that cause layout stutter during drag-and-drop.
