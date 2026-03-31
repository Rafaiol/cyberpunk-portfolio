# Projects Scroll-Hijack Carousel

Transforms the Projects section from a static grid into an immersive, **scroll-hijacked carousel**. When the viewport reaches the Projects section, the page scroll is intercepted and each project slides in from the right, one by one, with cyberpunk-styled transitions. After all 3 projects have been revealed, the scroll lock is released and the user continues down the page normally.

---

## Proposed Changes

### Projects Component

#### [MODIFY] [Projects.tsx](file:///c:/Users/Anis/Documents/Web%20Pages/cyberpunk-portfolio/src/components/Projects.tsx)

Convert from a static grid to a **full-height scroll-hijacked section** using a `useEffect`-driven wheel/touch listener and Framer Motion for transitions.

**Key logic:**
- The `<section>` becomes `position: sticky; top: 0; height: 100vh` (or a sentinel-based approach) so it pins while the user scrolls.
- A **scroll sentinel** wrapper (`overflow: hidden; height: N * 100vh` where N = number of projects) controls how much "virtual scroll" is available.
- An `IntersectionObserver` detects when the Projects section is in view and activates the hijack.
- `wheel` and `touchmove` events on the window are intercepted while hijacked; each scroll tick advances `activeIndex`.
- Projects animate in/out with Framer Motion variants (`x: 100vw → 0 → -100vw`, opacity, blur filter — matching the existing [SciFiReveal](file:///c:/Users/Anis/Documents/Web%20Pages/cyberpunk-portfolio/src/components/SciFiReveal.tsx#12-90) cyberpunk aesthetic).
- When `activeIndex === projects.length - 1` **and** the user scrolls down further, the hijack releases.
- When `activeIndex === 0` **and** the user scrolls up, the hijack also releases upward.

**Animation spec (matching site theme):**
```
enter (from right):
  x: 120px → 0, opacity: 0 → 1, filter: blur(12px) → blur(0), duration: 0.7s, ease-out-expo

exit (to left):
  x: 0 → -120px, opacity: 1 → 0, filter: blur(0) → blur(8px), duration: 0.5s, ease-in-expo

accent: cyan scan-line sweep (#8ff5ff) on enter, matching SciFiReveal
```

**Navigation indicators:**
- Vertical dot indicators (right side, cyberpunk styled) show current project.
- Optional: subtle `> scroll` hint text fades in at the bottom.

#### [NEW] [ProjectsCarousel.css](file:///c:/Users/Anis/Documents/Web%20Pages/cyberpunk-portfolio/src/components/ProjectsCarousel.css)

Contains:
- `.projects-sentinel` — tall wrapper div that provides "scroll room" for the hijack.
- `.projects-sticky` — sticky full-screen container.
- `.project-card-wrap` — position/size of each card in the carousel view.
- `.carousel-dot` — neon dot indicator styles.
- `.scroll-hint` — animated `↓ scroll` hint.
- Scrollbar suppression while hijacked (via `overflow: hidden` on `body` during active hijack).

---

## Verification Plan

### Browser Testing (via browser subagent)

1. Run `npm run dev` (already running on port 5173).
2. Open `http://localhost:5173` in the browser.
3. Scroll down to the **Projects** section.
4. **Verify**: First project card slides in from the right with blur + opacity transition on section enter.
5. **Verify**: Scrolling down while in the section advances to project 2, then project 3.
6. **Verify**: Scrolling up goes back to previous project.
7. **Verify**: After project 3 is shown, scrolling down continues the page (scroll released).
8. **Verify**: Dot indicators update correctly.
9. **Verify**: Transitions use the cyberpunk colour palette (cyan scan-line, blur, neon glow).

### Manual Verification (user)

1. Open [http://localhost:5173](http://localhost:5173) in your browser.
2. Scroll down until the **Featured Projects** heading appears.
3. Keep scrolling — the page should **stop moving** and project cards should slide in one by one from the right.
4. After the 3rd project, scroll again — the page should **start moving** again into the Contact section.
5. Scroll back up — the carousel should reverse.
