## 2024-05-23 - Dead Scroll Listeners
**Learning:** React components (like `Navbar`) sometimes contain leftover `useEffect` hooks with global event listeners (e.g., `scroll`) that set unused state. This causes unnecessary main thread work on every event and potentially unnecessary re-renders.
**Action:** Always verify if state set by event listeners is actually used in the render output. If not, remove the listener and the state entirely.

## 2026-02-17 - SVG Filter Duplication
**Learning:** Defining complex SVG filters inside reusable UI components (like buttons) leads to DOM duplication for every instance. This increases DOM size and potential processing overhead.
**Action:** Extract static SVG filters to a global component rendered once in the root layout.

## 2026-03-03 - Unstable Handlers in useOnClickOutside
**Learning:** Passing an inline arrow function to `useOnClickOutside` causes unnecessary removal and re-attachment of event listeners on every render, which can degrade performance in interactive components.
**Action:** Always wrap handlers passed to `useOnClickOutside` in `React.useCallback`.

## 2026-03-06 - Inline Component Definitions in React
**Learning:** Defining a functional component (like `Separator`) inside the render function of another component (like `ExpandableTabsComponent`) causes the inner component to be recreated entirely on every parent render. This defeats React's reconciliation optimization and can lead to unnecessary DOM operations.
**Action:** Always extract static or stateless sub-components outside the main component's body and memoize them with `React.memo()` to ensure referential stability and optimize rendering performance.
