# Accessible Components Playground — Notes

## Overview

This project contains an accessible React + TypeScript component playground
built as part of the FlyRank Front-End AI Internship Foundations phase.

The playground demonstrates three interactive components based on W3C ARIA
Authoring Practices patterns:

1. Disclosure
2. Modal Dialog
3. Tabs

The project also includes equivalent Dialog and Tabs components generated
through shadcn/ui for comparison with the custom implementations.

The goal is to understand both how accessible components can be implemented
manually and how an established component library handles accessibility
behavior.

---

# 1. Disclosure

## Custom Implementation

File:

`src/playground/Disclosure.tsx`

The custom Disclosure component uses React state to control whether the
content is expanded or collapsed.

The trigger is a native HTML `<button>` element.

The button uses:

- `aria-expanded`
- `aria-controls`

Example:

```tsx
<button
  type="button"
  aria-expanded={isOpen}
  aria-controls="disclosure-content"
  onClick={() => setIsOpen((previousState) => !previousState)}
>
  {isOpen ? "Hide details" : "Show details"}
</button>