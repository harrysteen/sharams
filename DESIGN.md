# sharmasthfilms.in

## Overview

**Product:** sharmasthfilms.in
**URL:** https://sharmasthfilms.in/
**Surface type:** e-commerce
**Audience:** Consumers and shoppers
**Brand character:** Product-focused shopping experience with a rich, diverse color palette and 3 typefaces.

> **Note:** Surface detection confidence is low. Verify the inferred audience and brand context before relying on this file.

### Design Principles

- Trust signals first — credibility reduces friction more than clever copy.
- Clear path to action — one primary CTA per view, never stacked.
- Speed over polish — perceived performance is part of the design system.

## Colors

| Token | Value | Role |
|-------|-------|------|
| --border-color | `#E23125` | Border |
| color-1 | `#000000` | Text Primary |
| color-2 | `#970505` | Text Primary |
| color-3 | `#B51A1A` | Accent |
| color-4 | `#046BD2` | Accent |
| color-5 | `#E50914` | Accent |
| color-7 | `#D0D0D0` | Text Light |
| color-8 | `#FFFFFF` | Text Light |

## Typography

**Font stack:** Anton, Inter, Times New Roman

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 0px | Captions, metadata |
| text-sm | 16px | Labels, secondary text |
| text-base | 18px | Body text (default) |
| text-lg | 20px | Subheadings, emphasis |
| text-xl | 60px | Section headings |
| text-2xl | 80px | Section headings |

**Weight scale:** 400 · 600
**Line heights:** 66px · 104px · 16px · 28.8px · 0px · 20px · 18px

## Spacing

**Base unit:** 4px

`space-1: 5px` · `space-2: 10px` · `space-3: 13px` · `space-4: 17px` · `space-5: 20px` · `space-6: 30px` · `space-7: 34px` · `space-8: 50px` · `space-9: 80px` · `space-10: 100px` · `space-11: 120px` · `space-12: 158px`

## Shapes

**Border radius:** `radius-full: 50%`

## Elevation

_None detected._

## Motion

- **duration-fast:** `all`
- **duration-fast:** `none`
- **duration-base:** `0.2s linear`
- **duration-base:** `0.3s`
- **duration-base:** `transform 0.3s`
- **duration-base:** `background 0.3s, border 0.3s, box-shadow 0.3s, transform 0.4s`
- **duration-base:** `background 0.3s, border 0.3s, border-radius 0.3s, box-shadow 0.3s, transform 0.4s`
- **duration-slow:** `0.4s`
- **duration-slow:** `opacity 1s`

## Components

- **Buttons:** 1 detected
- **Links:** 32 detected
- **Navigation:** 4 elements
- **Lists:** 10 detected
- **Images:** 45 detected

## Do's and Don'ts

### Do

- Reference tokens by name, not raw values — agents and developers should use `color.text.primary`, not `#171717`.
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only.
- Test every component at the smallest and largest breakpoint before shipping.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (50%).
- Do not stack more than one primary CTA per viewport.
- Do not use red for non-error UI — reserve it for destructive actions and warnings.
- Do not ship components without defining hover, focus-visible, and disabled states.

## Writing Tone

Persuasive, benefit-driven, trustworthy. Active voice, urgency without pressure.

## Authoring Workflow

When creating or updating a component guideline for this system, follow this sequence:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every color, spacing, typography, and radius token the component uses. No raw values.
3. **Define anatomy** — break the component into named parts (container, label, icon, etc.) with their token assignments.
4. **Specify states** — document every state: default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, and touch behavior, including edge cases (long content, overflow, truncation).
6. **Add accessibility criteria** — write testable pass/fail checks (e.g. "focus ring must be visible at 3:1 contrast").
7. **List anti-patterns** — concrete examples of misuse with a brief explanation of why each is wrong.
8. **Close with a QA checklist** — a mechanical list of verifiable items (see Definition of Done below).

## Required Output Structure

Every component guideline produced from this system must contain these sections, in order:

1. Overview — purpose, when to use, when not to use.
2. Tokens and foundations — all referenced tokens from the tables above.
3. Anatomy and variants — named parts, variant matrix, responsive behavior.
4. States and interactions — full state table, keyboard/pointer/touch behavior.
5. Accessibility — ARIA attributes, contrast requirements, focus management, screen reader behavior.
6. Content guidelines — copy length, tone, capitalisation, placeholder text rules.
7. Anti-patterns — explicit examples of what not to build, with reasoning.

## Component Requirements

Every component built against this system must:

- Reference only tokens defined in the tables above — no hardcoded hex, px, or font values.
- Define all interactive states: default, hover, focus-visible, active, disabled, loading, error.
- Specify responsive behavior at the smallest and largest supported breakpoint.
- Handle edge cases: empty state, overflow / truncation, maximum content length.
- Include keyboard navigation (Tab, Enter, Escape, Arrow keys where applicable).
- Document ARIA roles, labels, and live-region behavior where relevant.
- Include known page component density: - **Buttons:** 1 detected
- **Links:** 32 detected
- **Navigation:** 4 elements
- **Lists:** 10 detected
- **Images:** 45 detected

## Definition of Done

A component is not complete until every item below is checked:

- Renders correctly in its default state (smoke test).
- All states documented and visually verified (hover, focus, disabled, loading, error, empty).
- All visual values use design tokens — zero hardcoded values.
- Keyboard navigation works without a pointer.
- No critical accessibility violations (contrast, ARIA, focus order).
- Tested at smallest and largest breakpoint.
- Anti-patterns section lists at least one concrete misuse example.
- Documentation covers purpose, usage, props/API, and limitations.
