import React, { useEffect, useRef, useState } from 'react';
import { buildWhatsAppMessage, buildWhatsAppUrl, copyTextSafely } from '../../lib/whatsapp.js';
import './whatsapp-booking.css';

/**
 * Milestone 1 WhatsApp Demo Funnel Sheet (and clean extension base for Milestone 4's
 * Voice-Note Sales Guide).
 * - Transparently shows the exact pre-filled message.
 * - Opens https://wa.me/923184400920?text= with encodeURIComponent.
 * - Supports Copy Message & Copy Number for restricted WebViews.
 */
export function WhatsAppSheet({
  isOpen,
  content,
  bookingState,
  hasSavedDraft,
  onUpdateBooking,
  onClearDraft,
  onTrackWhatsAppClick,
  onClose
}) {
  const [copiedKey, setCopiedKey] = useState('');
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyConfig = content.whatsappBooking;
  const learnerOptions = content.scenes.whoIsLearning.options;
  const previewMessage = buildWhatsAppMessage(content, bookingState);
  const waHref = buildWhatsAppUrl(content, bookingState);

  const handleCopy = async (key, text) => {
    const ok = await copyTextSafely(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    }
  };

  return (
    <div
      className="noor-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="noor-wa-sheet">
        <header className="noor-wa-sheet__header">
          <div>
            <h2 id="wa-sheet-title" className="noor-wa-sheet__title">
              {copyConfig.title}
            </h2>
            <p className="noor-wa-sheet__subtitle">{copyConfig.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="noor-wa-sheet__close noor-tap-target"
            onClick={onClose}
            aria-label={copyConfig.actions.close}
          >
            ✕
          </button>
        </header>

        <div className="noor-wa-sheet__body">
          {hasSavedDraft && (
            <div className="noor-wa-sheet__draft-bar">
              <span>{copyConfig.savedPrompt}</span>
              <button
                type="button"
                className="noor-wa-sheet__clear"
                onClick={onClearDraft}
              >
                {copyConfig.clearButton}
              </button>
            </div>
          )}

          {/* Learner selector */}
          <div className="noor-wa-field">
            <span className="noor-wa-field__label">{copyConfig.fields.learnerLabel}</span>
            <div className="noor-wa-chips" role="group" aria-label={copyConfig.fields.learnerLabel}>
              {learnerOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`noor-wa-chip noor-tap-target ${
                    bookingState.learnerId === opt.id ? 'is-selected' : ''
                  }`}
                  onClick={() => onUpdateBooking({ learnerId: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="noor-wa-grid">
            <label className="noor-wa-field">
              <span className="noor-wa-field__label">{copyConfig.fields.levelLabel}</span>
              <select
                className="noor-wa-input"
                value={bookingState.level}
                onChange={(e) => onUpdateBooking({ level: e.target.value })}
              >
                <option value="">—</option>
                {copyConfig.fields.levelOptions.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </label>

            <label className="noor-wa-field">
              <span className="noor-wa-field__label">{copyConfig.fields.courseLabel}</span>
              <select
                className="noor-wa-input"
                value={bookingState.courseId}
                onChange={(e) => onUpdateBooking({ courseId: e.target.value })}
              >
                <option value="">—</option>
                {content.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="noor-wa-grid">
            <label className="noor-wa-field">
              <span className="noor-wa-field__label">{copyConfig.fields.timeZoneLabel}</span>
              <input
                type="text"
                className="noor-wa-input"
                value={bookingState.timeZone}
                onChange={(e) => onUpdateBooking({ timeZone: e.target.value })}
              />
            </label>

            <label className="noor-wa-field">
              <span className="noor-wa-field__label">{copyConfig.fields.preferredTimeLabel}</span>
              <input
                type="text"
                className="noor-wa-input"
                placeholder={copyConfig.fields.preferredTimePlaceholder}
                value={bookingState.preferredTime}
                onChange={(e) => onUpdateBooking({ preferredTime: e.target.value })}
              />
            </label>
          </div>

          <label className="noor-wa-field">
            <span className="noor-wa-field__label">{copyConfig.fields.nameLabel}</span>
            <input
              type="text"
              className="noor-wa-input"
              placeholder={copyConfig.fields.namePlaceholder}
              value={bookingState.firstName}
              onChange={(e) => onUpdateBooking({ firstName: e.target.value })}
            />
          </label>

          <label className="noor-wa-field">
            <span className="noor-wa-field__label">{copyConfig.fields.questionLabel}</span>
            <textarea
              rows={2}
              className="noor-wa-input"
              placeholder={copyConfig.fields.questionPlaceholder}
              value={bookingState.question}
              onChange={(e) => onUpdateBooking({ question: e.target.value })}
            />
          </label>

          <div className="noor-wa-preview">
            <span className="noor-wa-preview__label">{copyConfig.messagePreviewLabel}</span>
            <pre className="noor-wa-preview__text">{previewMessage}</pre>
          </div>
        </div>

        <footer className="noor-wa-sheet__footer">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="noor-btn noor-btn--gold noor-wa-sheet__send"
            onClick={onTrackWhatsAppClick}
          >
            {copyConfig.actions.openWhatsApp}
          </a>
          <p className="noor-wa-sheet__instruction">{content.whatsapp.sendInstruction}</p>
          <div className="noor-wa-sheet__copy-row">
            <button
              type="button"
              className="noor-btn noor-btn--ghost"
              onClick={() => handleCopy('msg', previewMessage)}
            >
              {copiedKey === 'msg' ? copyConfig.actions.copiedFeedback : copyConfig.actions.copyMessage}
            </button>
            <button
              type="button"
              className="noor-btn noor-btn--ghost"
              onClick={() => handleCopy('num', content.whatsapp.numberDisplay)}
            >
              {copiedKey === 'num' ? copyConfig.actions.copiedFeedback : copyConfig.actions.copyNumber}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
