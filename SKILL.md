---
name: design-system-sharmasthfilms-in
description: >
  Apply the sharmasthfilms.in design system when building or updating UI.
  Use when creating components, choosing colors or typography,
  or reviewing designs for e-commerce interfaces.
---

# sharmasthfilms.in — Design System Skill

## When to Use

- Building new UI components for sharmasthfilms.in.
- Reviewing or updating existing component styles.
- Choosing colors, typography, or spacing for e-commerce pages.
- Checking designs against the extracted token set.

## Context

- **Product:** sharmasthfilms.in — https://sharmasthfilms.in/
- **Surface:** e-commerce
- **Audience:** Consumers and shoppers
- **Character:** Product-focused shopping experience with a rich, diverse color palette and 3 typefaces.

## Tokens

### Colors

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

### Typography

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

### Spacing

**Base unit:** 4px

`space-1: 5px` · `space-2: 10px` · `space-3: 13px` · `space-4: 17px` · `space-5: 20px` · `space-6: 30px` · `space-7: 34px` · `space-8: 50px` · `space-9: 80px` · `space-10: 100px` · `space-11: 120px` · `space-12: 158px`

### Shapes

**Border radius:** `radius-full: 50%`

### Elevation

_None detected._

### Motion

- **duration-fast:** `all`
- **duration-fast:** `none`
- **duration-base:** `0.2s linear`
- **duration-base:** `0.3s`
- **duration-base:** `transform 0.3s`
- **duration-base:** `background 0.3s, border 0.3s, box-shadow 0.3s, transform 0.4s`
- **duration-base:** `background 0.3s, border 0.3s, border-radius 0.3s, box-shadow 0.3s, transform 0.4s`
- **duration-slow:** `0.4s`
- **duration-slow:** `opacity 1s`

## Component Inventory

- **Buttons:** 1 detected
- **Links:** 32 detected
- **Navigation:** 4 elements
- **Lists:** 10 detected
- **Images:** 45 detected

## Constraints

### Always

- Use tokens from the tables above — do not introduce new values.
- Include hover, focus-visible, and disabled states for interactive elements.
- Follow the 4px spacing grid.
- Meet WCAG 2.2 AA contrast minimums.

### Never

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (50%).
- Do not stack more than one primary CTA per viewport.
- Do not use red for non-error UI — reserve it for destructive actions and warnings.
- Do not ship components without defining hover, focus-visible, and disabled states.

## Tone

Persuasive, benefit-driven, trustworthy. Active voice, urgency without pressure.

## Authoring Workflow

When creating or documenting a component for this system:

1. State intent — one sentence on purpose.
2. Map tokens — list every token the component uses.
3. Define anatomy — named parts with token assignments.
4. Specify states — default, hover, focus-visible, active, disabled, loading, error, empty.
5. Describe interactions — keyboard, pointer, touch, edge cases.
6. Add a11y criteria — testable pass/fail checks.
7. List anti-patterns — concrete misuse examples.
8. Close with the Definition of Done checklist.

## Output Structure

Component guidelines must contain, in order:

1. Overview (purpose, when to use, when not to use)
2. Tokens and foundations
3. Anatomy, variants, responsive behavior
4. States and interactions
5. Accessibility (ARIA, contrast, focus, screen reader)
6. Content guidelines (copy rules, tone)
7. Anti-patterns with reasoning

## Component Requirements

- Reference only tokens from the tables above.
- Define all states: default, hover, focus-visible, active, disabled, loading, error.
- Handle edge cases: empty, overflow, truncation, max content.
- Include keyboard navigation behavior.
- Document ARIA roles and labels.

## Definition of Done

- Default state renders (smoke test).
- All states visually verified.
- Zero hardcoded visual values — tokens only.
- Keyboard navigation works without pointer.
- No critical a11y violations.
- Tested at min and max breakpoint.
- At least one anti-pattern documented.
- Purpose, usage, and limitations documented.
