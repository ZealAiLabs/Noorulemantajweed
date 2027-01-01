import React from 'react';

/**
 * Lightweight animated text reveal adapted from React Bits BlurText principles:
 * keeps authentic semantic HTML text intact for SEO & screen readers and respects
 * prefers-reduced-motion automatically via CSS.
 */
export function BlurText({ as: Tag = 'span', text, className = '' }) {
  return (
    <Tag className={`noor-blur-text ${className}`.trim()}>
      {text}
    </Tag>
  );
}
