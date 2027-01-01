import React from 'react';
import { ArchFrame } from '../../components/ArchFrame.jsx';
import './twilight-arches.css';

/**
 * Milestone 2 World Bridge — Twilight Arches:
 * Nested pointed Islamic arches linking Night & Learner selection toward Dawn.
 * Displays strictly verified Section 0+7 facts ("3000+ students taught" · "Since 2021").
 */
export function TwilightArchesScene({ content }) {
  const copy = content.scenes.twilightArches;

  return (
    <section
      id="scene-twilight"
      className="noor-scene noor-scene-twilight"
      aria-label={copy.ariaDescription}
    >
      <div className="noor-twilight-portal">
        <svg
          className="noor-twilight-portal__rings"
          viewBox="0 0 420 460"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 210,10 C 110,48 16,128 10,224 L 10,450 L 410,450 L 410,224 C 404,128 310,48 210,10 Z"
            className="noor-twilight-portal__arch noor-twilight-portal__arch--outer"
          />
          <path
            d="M 210,44 C 126,78 46,144 40,228 L 40,450 L 380,450 L 380,228 C 374,144 294,78 210,44 Z"
            className="noor-twilight-portal__arch noor-twilight-portal__arch--mid"
          />
        </svg>

        <ArchFrame variant="twilight" className="noor-scene-twilight__inner">
          <div className="noor-twilight-horizon" aria-hidden="true">
            <span className="noor-twilight-horizon__sun" />
          </div>
          <h2 className="noor-scene-twilight__heading">{copy.heading}</h2>
          <p className="noor-scene-twilight__subline">{copy.subline}</p>
        </ArchFrame>
      </div>
    </section>
  );
}
