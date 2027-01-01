import React, { useEffect, useRef } from 'react';
import './read-mode.css';

/**
 * Accessible "Aa" Read Mode sheet:
 * Presents all verified Section 0 & 7 facts, all 9 courses, fees/FAQ answers,
 * and audio transcripts as clean semantic HTML.
 */
export function ReadModeModal({
  isOpen,
  content,
  publishedReviews,
  onClose,
  onOpenWhatsApp
}) {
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

  const { readMode, courses, audioClips, whatsapp } = content;

  return (
    <div
      className="noor-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="read-mode-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="noor-read-sheet">
        <header className="noor-read-sheet__header">
          <div>
            <h2 id="read-mode-title" className="noor-read-sheet__title">
              {readMode.title}
            </h2>
            <p className="noor-read-sheet__subtitle">{readMode.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="noor-read-sheet__close noor-tap-target"
            onClick={onClose}
            aria-label={readMode.closeLabel}
          >
            ✕
          </button>
        </header>

        <div className="noor-read-sheet__body">
          <section aria-labelledby="facts-heading">
            <h3 id="facts-heading">{readMode.sections.factsTitle}</h3>
            <ul className="noor-read-list">
              {readMode.facts.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="courses-heading">
            <h3 id="courses-heading">{readMode.sections.coursesTitle}</h3>
            <ul className="noor-read-courses">
              {courses.map((course) => (
                <li key={course.id}>
                  <strong>{course.name}</strong>
                  <span> — {course.note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq-heading">
            <h3 id="faq-heading">{readMode.sections.faqTitle}</h3>
            <dl className="noor-read-faq">
              {readMode.faqs.map((item, idx) => (
                <div key={idx} className="noor-read-faq__item">
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="transcripts-heading">
            <h3 id="transcripts-heading">{readMode.sections.transcriptsTitle}</h3>
            {audioClips?.founderWelcome?.audioSrc && audioClips?.founderWelcome?.transcript ? (
              <blockquote className="noor-read-quote">
                <strong>{audioClips.founderWelcome.speaker} ({audioClips.founderWelcome.role}):</strong>{' '}
                {audioClips.founderWelcome.transcript}
              </blockquote>
            ) : null}

            {publishedReviews.length > 0 ? (
              <ul className="noor-read-list">
                {publishedReviews.map((rev) => (
                  <li key={rev.id}>
                    <strong>{rev.name} ({rev.country}):</strong> {rev.transcript}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="noor-read-muted">{readMode.noReviewsText}</p>
            )}
          </section>
        </div>

        <footer className="noor-read-sheet__footer">
          <button
            type="button"
            className="noor-btn noor-btn--gold"
            onClick={() => {
              onClose();
              onOpenWhatsApp();
            }}
          >
            {content.scenes.dawn.ctaButton}
          </button>
          <span className="noor-read-sheet__phone">{whatsapp.numberDisplay}</span>
        </footer>
      </article>
    </div>
  );
}
