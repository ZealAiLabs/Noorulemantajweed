import React from 'react';

/**
 * Architectural pointed Islamic arch doorway framing each scene,
 * directly echoing the silhouette of the Noor ul Iman logo.
 */
export function ArchFrame({
  variant = 'night', // 'night' | 'twilight' | 'dawn'
  className = '',
  children
}) {
  return (
    <div className={`noor-arch-frame noor-arch-frame--${variant} ${className}`.trim()}>
      <svg
        className="noor-arch-frame__svg"
        viewBox="0 0 400 540"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 200,12
             C 116,44 26,112 20,196
             L 20,524
             L 380,524
             L 380,196
             C 374,112 284,44 200,12 Z"
          className="noor-arch-frame__outer"
        />
        <path
          d="M 200,28
             C 126,58 40,122 34,200
             L 34,512
             L 366,512
             L 366,200
             C 360,122 274,58 200,28 Z"
          className="noor-arch-frame__inner"
        />
      </svg>
      <div className="noor-arch-frame__content">{children}</div>
    </div>
  );
}
