import React from 'react';
import { ArchFrame } from '../../components/ArchFrame.jsx';
import { getLearnerOption } from '../../lib/learner.js';
import './who-is-learning.css';

/**
 * Scene 2 — Who is learning?
 * Four pointed-arch doorways: Daughter, Son, Me (sister), Me (brother).
 * Choice immediately adapts the teacher badge, Dawn wording, and WhatsApp message.
 */
export function WhoIsLearningScene({
  content,
  selectedLearnerId,
  onSelectLearner
}) {
  const copy = content.scenes.whoIsLearning;
  const activeOption = getLearnerOption(content, selectedLearnerId);

  return (
    <section
      id="who-is-learning"
      className="noor-scene noor-scene-learner"
      aria-labelledby="learner-heading"
    >
      <ArchFrame variant="night" className="noor-scene-learner__arch">
        <h2 id="learner-heading" className="noor-scene-learner__heading">
          {copy.heading}
        </h2>

        <div className="noor-doorways" role="group" aria-labelledby="learner-heading">
          {copy.options.map((opt) => {
            const isSelected = opt.id === selectedLearnerId;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                className={`noor-doorway noor-tap-target ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectLearner(opt.id)}
              >
                <svg
                  className="noor-doorway__arch-bg"
                  viewBox="0 0 140 160"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 70,6 C 36,24 10,56 8,92 L 8,154 L 132,154 L 132,92 C 130,56 104,24 70,6 Z"
                  />
                </svg>
                <span className="noor-doorway__label">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {activeOption && (
          <p className="noor-scene-learner__tag" role="status">
            {activeOption.teacherTag}
          </p>
        )}

        <a href="#scene-twilight" className="noor-btn noor-btn--ghost">
          {copy.continueCta}
        </a>
      </ArchFrame>
    </section>
  );
}
