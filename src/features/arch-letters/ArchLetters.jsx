import React, { useEffect, useMemo, useState } from 'react';
import './arch-letters.css';

/**
 * Milestone 2 Arch Walls:
 * Single isolated Arabic letters slowly drifting along the left and right arch walls.
 * When a human voice plays (or ?preview=1 simulation), letters illuminate in warm gold
 * in harmonic waves proportional to audio loudness.
 * Automatically pauses drift when tab is hidden, on reduced motion, or Save-Data.
 */
export function ArchLetters({ letters = [], loudness = 0, isVoiceActive = false }) {
  const [isHidden, setIsHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const saveData = Boolean(navigator.connection?.saveData);
    setReducedMotion(Boolean(mq?.matches || saveData));

    const onVisibility = () => setIsHidden(document.hidden);
    const onMqChange = () => setReducedMotion(Boolean(mq?.matches || saveData));

    document.addEventListener('visibilitychange', onVisibility);
    mq?.addEventListener?.('change', onMqChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      mq?.removeEventListener?.('change', onMqChange);
    };
  }, []);

  const columns = useMemo(() => {
    const safeLetters = letters.length ? letters : ['ا', 'ب', 'ت', 'ح', 'س', 'ص', 'ع', 'م', 'ن', 'و', 'ي'];
    const left = [];
    const right = [];
    for (let i = 0; i < 12; i += 1) {
      const charL = safeLetters[i % safeLetters.length];
      const charR = safeLetters[(i + 7) % safeLetters.length];
      left.push({
        id: `l-${i}`,
        char: charL,
        topPct: 6 + i * 7.8,
        offsetX: (i % 3) * 14,
        delaySec: -(i * 2.1),
        phase: (i % 4) * 0.25
      });
      right.push({
        id: `r-${i}`,
        char: charR,
        topPct: 8 + i * 7.6,
        offsetX: ((i + 1) % 3) * 14,
        delaySec: -(i * 2.4 + 1.1),
        phase: ((i + 2) % 4) * 0.25
      });
    }
    return { left, right };
  }, [letters]);

  const clampedLoudness = Math.max(0, Math.min(1, loudness));

  const renderGlyph = (item, side) => {
    const harmonic = isVoiceActive
      ? Math.max(0, Math.min(1, clampedLoudness * 1.15 - item.phase * 0.25))
      : 0;
    const opacity = 0.22 + harmonic * 0.72;

    return (
      <span
        key={item.id}
        className={`noor-arch-letters__glyph ${isVoiceActive && harmonic > 0.25 ? 'is-lit' : ''}`}
        style={{
          top: `${item.topPct}%`,
          [side]: `${10 + item.offsetX}px`,
          animationDelay: `${item.delaySec}s`,
          opacity: opacity.toFixed(2),
          transform: `scale(${(1 + harmonic * 0.16).toFixed(3)})`
        }}
      >
        {item.char}
      </span>
    );
  };

  return (
    <div
      className={`noor-arch-letters ${isHidden || reducedMotion ? 'is-paused' : ''}`}
      aria-hidden="true"
    >
      <div className="noor-arch-letters__wall noor-arch-letters__wall--left">
        {columns.left.map((item) => renderGlyph(item, 'left'))}
      </div>
      <div className="noor-arch-letters__wall noor-arch-letters__wall--right">
        {columns.right.map((item) => renderGlyph(item, 'right'))}
      </div>
    </div>
  );
}
