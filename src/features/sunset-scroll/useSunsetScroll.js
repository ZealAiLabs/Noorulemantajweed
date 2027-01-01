import { useEffect } from 'react';

/**
 * Drives --world-progress [0..1] directly on the root container via passive scroll
 * + requestAnimationFrame, avoiding React re-renders during scroll.
 */
export function useSunsetScroll(worldRef, ringProgressRef) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const raw = window.scrollY / maxScroll;
      const clamped = Math.max(0, Math.min(1, raw));

      if (worldRef.current) {
        worldRef.current.style.setProperty('--world-progress', clamped.toFixed(4));
      }
      if (ringProgressRef?.current) {
        // Circle circumference ~113.1 for r=18
        const circumference = 113.1;
        const offset = circumference - clamped * circumference;
        ringProgressRef.current.style.strokeDashoffset = offset.toFixed(2);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [worldRef, ringProgressRef]);
}
