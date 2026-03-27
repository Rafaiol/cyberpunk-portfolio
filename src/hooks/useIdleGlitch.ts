import { useEffect, useRef } from 'react';

/**
 * useIdleGlitch
 * Periodically adds a CSS class to trigger a glitch animation on the target element.
 * Timing is randomized between minDelay and maxDelay (in ms) for organic feel.
 */
export function useIdleGlitch(minDelay = 5000, maxDelay = 15000, animDuration = 600) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const triggerGlitch = () => {
      const el = ref.current;
      if (!el) return;

      el.classList.add('idle-glitching');

      setTimeout(() => {
        el.classList.remove('idle-glitching');
        const nextDelay = Math.random() * (maxDelay - minDelay) + minDelay;
        timeoutId = setTimeout(triggerGlitch, nextDelay);
      }, animDuration);
    };

    // Stagger initial delay so all elements don't fire simultaneously
    const initialDelay = Math.random() * (maxDelay - minDelay) + minDelay;
    timeoutId = setTimeout(triggerGlitch, initialDelay);

    return () => clearTimeout(timeoutId);
  }, [minDelay, maxDelay, animDuration]);

  return ref;
}
