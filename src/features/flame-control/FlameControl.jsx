import React from 'react';
import './flame-control.css';

/**
 * Persistent Noor Flame companion control:
 * Holds scroll progress ring, playback toggle (when audio exists), and WhatsApp action.
 */
export function FlameControl({
  content,
  ringProgressRef,
  hasPlayableAudio,
  isPlaying,
  loudness,
  onTogglePlay,
  onOpenWhatsApp
}) {
  const flameScale = 1 + loudness * 0.2;

  return (
    <aside
      className="noor-flame-dock"
      aria-label={content.controls.flameAria}
    >
      {/* Flame emblem + Night->Dawn scroll progress ring */}
      <div className="noor-flame-dock__emblem" aria-hidden="true">
        <svg className="noor-flame-dock__ring" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="rgba(192, 124, 36, 0.22)"
            strokeWidth="2.5"
          />
          <circle
            ref={ringProgressRef}
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#E6A94E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="113.1"
            strokeDashoffset="113.1"
            transform="rotate(-90 22 22)"
          />
        </svg>
        <svg
          className="noor-flame-dock__flame"
          viewBox="0 0 40 40"
          style={{ transform: `scale(${flameScale})` }}
        >
          <path
            d="M19.5,33 C14,29.5 12,23 15.5,16.5 C18,12 20,9 19,5 C22,7.5 24,11.5 22,16 C20.5,19.5 18.5,21.5 19.2,25 C19.5,27 21,28 20.5,30 Z"
            fill="#C07C24"
          />
          <path
            d="M21.2,32.6 C25.8,29.2 27.6,23 24.4,16.8 C23.6,15 22.7,13.6 23,12.2 C25.2,14.5 27.8,19 26.8,24.6 C26.2,28.5 23.8,31.2 21.2,32.6 Z"
            fill="#E6A94E"
          />
        </svg>
      </div>

      {/* Play/Pause control (visible only when a real or preview clip is ready) */}
      {hasPlayableAudio && (
        <button
          type="button"
          className="noor-flame-dock__btn noor-tap-target"
          onClick={onTogglePlay}
          aria-label={isPlaying ? content.controls.flamePauseLabel : content.controls.flamePlayLabel}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <rect x="3.5" y="3" width="3.8" height="12" rx="1" />
              <rect x="10.7" y="3" width="3.8" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d="M5 3.2 L14.8 9 L5 14.8 Z" />
            </svg>
          )}
        </button>
      )}

      {/* WhatsApp Demo Chat Trigger */}
      <button
        type="button"
        className="noor-flame-dock__cta noor-tap-target"
        onClick={onOpenWhatsApp}
        aria-label={content.controls.flameChatLabel}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>{content.controls.flameChatLabel}</span>
      </button>
    </aside>
  );
}
