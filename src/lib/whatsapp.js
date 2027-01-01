import { getLearnerOption } from './learner.js';

/**
 * Builds the transparent WhatsApp message from visitor state without any hidden fields
 * or fabricated promises.
 */
export function buildWhatsAppMessage(content, bookingState) {
  const option = getLearnerOption(content, bookingState.learnerId);
  const courseObj = (content?.courses || []).find((c) => c.id === bookingState.courseId);

  const lines = [content?.whatsapp?.greetingTemplate || 'Assalam o Alaikum, I want a free demo lesson.'];

  if (option) {
    lines.push(`Learner: ${option.label} (${option.teacherFact})`);
  }
  if (bookingState.firstName && bookingState.firstName.trim()) {
    lines.push(`Name: ${bookingState.firstName.trim()}`);
  }
  if (bookingState.level && bookingState.level.trim()) {
    lines.push(`Level: ${bookingState.level.trim()}`);
  }
  if (courseObj) {
    lines.push(`Course: ${courseObj.name}`);
  }
  if (bookingState.timeZone && bookingState.timeZone.trim()) {
    lines.push(`Time zone: ${bookingState.timeZone.trim()}`);
  }
  if (bookingState.preferredTime && bookingState.preferredTime.trim()) {
    lines.push(`Preferred time: ${bookingState.preferredTime.trim()}`);
  }
  if (bookingState.question && bookingState.question.trim()) {
    lines.push(`Question: ${bookingState.question.trim()}`);
  }

  return lines.join('\n');
}

/**
 * Encodes the built message onto https://wa.me/923184400920?text=
 */
export function buildWhatsAppUrl(content, bookingState) {
  const baseUrl = content?.whatsapp?.baseUrl || 'https://wa.me/923184400920?text=';
  const message = buildWhatsAppMessage(content, bookingState);
  return `${baseUrl}${encodeURIComponent(message)}`;
}

/**
 * Clipboard helper with safe fallback for restricted mobile WebViews.
 */
export async function copyTextSafely(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
