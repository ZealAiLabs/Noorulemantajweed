/**
 * Zero-PII analytics stub (Section 10).
 * Remains completely inert unless content.json -> analytics.measurementId is set.
 * Never logs names, phone numbers, or audio recordings.
 */
const ALLOWED_KEYS = new Set([
  'learner',
  'clipId',
  'courseId',
  'source',
  'scene',
  'method'
]);

export function trackEvent(measurementId, eventName, metadata = {}) {
  if (!measurementId || typeof window === 'undefined') return;

  const safePayload = {};
  for (const [key, value] of Object.entries(metadata)) {
    if (ALLOWED_KEYS.has(key) && value !== undefined && value !== null && value !== '') {
      safePayload[key] = String(value).slice(0, 64);
    }
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safePayload);
  }
}
