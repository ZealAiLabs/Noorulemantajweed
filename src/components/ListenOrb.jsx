import React from 'react';

/**
 * Golden Listen orb with pond-ripple pulse when playing.
 * Enforces Section 8: hides completely if clip lacks audioSrc (unless forcePreview is true).
 */
export function ListenOrb({
  label,
  isPlaying = false,
  loudness = 0,
  hasAudio = false,
  forcePreview = false,
  onClick,
  ariaLabel
}) {
  if (!hasAudio && !forcePreview) {
    return null;
  }

  const rippleScale = 1 + loudness * 0.4;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      aria-pressed={isPlaying}
      className={`noor-btn noor-btn--gold noor-listen-orb ${isPlaying ? 'is-playing' : ''}`}
      style={{ '--orb-loudness': loudness.toFixed(3) }}
    >
      <span className="noor-listen-orb__icon" aria-hidden="true">
        {isPlaying ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <rect x="3" y="2.5" width="3.5" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 2.8 L13.2 8 L4 13.2 Z" />
          </svg>
        )}
      </span>
      <span>{label}</span>
      {isPlaying && (
        <span
          className="noor-listen-orb__ripple"
          style={{ transform: `translate(-50%, -50%) scale(${rippleScale})` }}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
