import React from 'react';
import './flashlight-overlay.css';

/**
 * Milestone 2 Flashlight Reveal (Scene 1 Night only):
 * Soft radial lantern beam illuminating faint arch filigree & edge Arabic letters
 * when the visitor drags a finger across the night sky.
 * Essential text & controls always remain legible even without interaction.
 */
export function FlashlightOverlay({ active }) {
  return (
    <div
      className={`noor-flashlight ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    />
  );
}
