import bundledContent from '../../content.json';

/**
 * Resolves a relative public asset path so it works identically under both
 * GitHub Pages subpath (/Noorulemantajweed/) and a custom domain root (/).
 */
export function resolveAssetPath(relativePath) {
  if (!relativePath) return '';
  if (/^(https?:|data:|blob:)/i.test(relativePath)) return relativePath;
  const clean = String(relativePath).replace(/^(\.\/|\/)+/, '');
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}

/**
 * Returns the initial synchronously bundled content.json so first paint
 * has zero fetch waterfall and meets < 2s LCP on 4G.
 */
export function getInitialContent() {
  return bundledContent;
}

/**
 * Optionally refreshes content.json from runtime relative path so live edits
 * to static content.json on GitHub Pages are reflected without code changes.
 */
export async function fetchLatestContent() {
  try {
    const response = await fetch(resolveAssetPath('content.json'), {
      cache: 'no-cache'
    });
    if (!response.ok) return bundledContent;
    const parsed = await response.json();
    return parsed && parsed.scenes ? parsed : bundledContent;
  } catch {
    return bundledContent;
  }
}

/**
 * Only returns reviews that have signed consent and a valid audio source.
 */
export function getPublishedReviews(content) {
  const list = Array.isArray(content?.reviews) ? content.reviews : [];
  return list.filter((review) => review && review.consent === true && Boolean(review.audioSrc));
}

/**
 * Resolves the active hero voice clip for Scene 1 (Night).
 * Priority: matching published review -> founderWelcome (if audioSrc exists) -> null.
 */
export function resolveHeroVoice(content, learnerId) {
  const reviews = getPublishedReviews(content);
  if (reviews.length > 0) {
    const matched = reviews.find((r) => !learnerId || r.learner === learnerId) || reviews[0];
    return {
      kind: 'review',
      ...matched,
      buttonLabel: `${content.scenes.night.hearReviewPrefix} ${matched.shortLabel || matched.name || 'a voice'}`.trim()
    };
  }

  const welcome = content?.audioClips?.founderWelcome;
  if (welcome && welcome.audioSrc) {
    return {
      kind: 'founder',
      ...welcome,
      buttonLabel: content.scenes.night.hearWelcomeCta
    };
  }

  return null;
}
