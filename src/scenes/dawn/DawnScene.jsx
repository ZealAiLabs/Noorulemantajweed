import React from 'react';
import { ArchFrame } from '../../components/ArchFrame.jsx';
import { NoorLogo } from '../../components/NoorLogo.jsx';
import { getLearnerOption } from '../../lib/learner.js';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';
import './dawn.css';

/**
 * Scene 7 — Dawn
 * Completes the Night -> Dawn progression.
 * One ray waits to be lit; entering an optional local-only first name lights it in gold.
 */
export function DawnScene({
  content,
  bookingState,
  onChangeFirstName,
  onOpenWhatsApp
}) {
  const dawnCopy = content.scenes.dawn;
  const learnerOption = getLearnerOption(content, bookingState.learnerId);
  const trimmedName = (bookingState.firstName || '').trim();
  const isLit = trimmedName.length > 0;

  let headingText = dawnCopy.waitingChild;
  if (isLit) {
    headingText = `${dawnCopy.waitingNamedPrefix} ${trimmedName}`;
  } else if (learnerOption && !learnerOption.isChild) {
    headingText = dawnCopy.waitingAdult;
  }

  const fallbackWaHref = buildWhatsAppUrl(content, bookingState);

  return (
    <section
      id="scene-dawn"
      className="noor-scene noor-scene--dawn noor-scene-dawn"
      aria-labelledby="dawn-heading"
    >
      <ArchFrame variant="dawn" className="noor-scene-dawn__arch">
        <div className="noor-scene-dawn__emblem">
          <NoorLogo
            className="noor-scene-dawn__svg"
            mode="dawn"
            assemblyProgress={1}
            bookOpenProgress={1}
            raysScale={1}
            loudness={isLit ? 0.35 : 0.05}
            activeRayIndex={isLit ? 10 : -1}
            unlitRayIndex={isLit ? -1 : 10}
            title={content.site.name}
          />
        </div>

        <h2 id="dawn-heading" className="noor-scene-dawn__heading">
          {headingText}
        </h2>

        <div className="noor-scene-dawn__controls">
          <input
            type="text"
            className="noor-scene-dawn__name-input noor-tap-target"
            placeholder={dawnCopy.namePlaceholder}
            aria-label={dawnCopy.nameInputAria}
            value={bookingState.firstName}
            maxLength={40}
            onChange={(e) => onChangeFirstName(e.target.value)}
          />

          <a
            href={fallbackWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="noor-btn noor-btn--navy noor-scene-dawn__cta"
            onClick={(e) => {
              e.preventDefault();
              onOpenWhatsApp();
            }}
          >
            {dawnCopy.ctaButton}
          </a>
        </div>
      </ArchFrame>
    </section>
  );
}
