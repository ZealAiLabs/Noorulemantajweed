import React, { useRef, useState } from 'react';
import { NoorLogo } from '../../components/NoorLogo.jsx';
import { ListenOrb } from '../../components/ListenOrb.jsx';
import './sunburst-player.css';

const TOTAL_RAYS = 11;

/**
 * Milestone 1 Sunburst Player:
 * - Renders the breathing Noor emblem in Night mode, assembling the logo, opening
 *   the book, and growing the rays when voice plays (or in ?preview=1 simulation).
 * - Supports touch swipe / pointer drag / arrow keys to turn the sunburst across rays.
 * - Strictly obeys Section 8: no fake audio/reviews; missing clips hide their orb
 *   in visitor mode and show preview slots only when ?preview=1 is set.
 */
export function SunburstPlayer({
  content,
  heroVoice,
  publishedReviews,
  isPlaying,
  isPreviewSimulation,
  loudness,
  isPreviewMode,
  onToggleHeroVoice,
  onSelectReview,
  onTogglePreviewSim,
  onLoadLocalClip
}) {
  const [rotationDeg, setRotationDeg] = useState(0);
  const [selectedRayIdx, setSelectedRayIdx] = useState(5); // Center ray (index 5 of 0..10)
  const [localClip, setLocalClip] = useState(null);
  const dragStartRef = useRef(null);

  const nightCopy = content.scenes.night;
  const activeClip = localClip || heroVoice;
  const hasRealAudio = Boolean(activeClip && activeClip.audioSrc);
  const isAssembled = isPlaying || isPreviewSimulation || Math.abs(rotationDeg) > 4;

  const assemblyProgress = isAssembled ? 1 : 0.24;
  const bookOpenProgress = isPlaying || isPreviewSimulation ? 1 : 0.12;
  const raysScale = isPlaying || isPreviewSimulation ? 1 : 0.34;

  const rotateByStep = (deltaStep) => {
    const nextIdx = (selectedRayIdx + deltaStep + TOTAL_RAYS) % TOTAL_RAYS;
    setSelectedRayIdx(nextIdx);
    const nextAngle = (nextIdx - 5) * 14;
    setRotationDeg(nextAngle);

    if (publishedReviews.length > 0) {
      const review = publishedReviews[nextIdx % publishedReviews.length];
      if (review) {
        onSelectReview(review);
      }
    }
  };

  const handlePointerDown = (e) => {
    dragStartRef.current = { x: e.clientX, baseRot: rotationDeg };
  };

  const handlePointerMove = (e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const nextRot = Math.max(-72, Math.min(72, dragStartRef.current.baseRot + dx * 0.35));
    setRotationDeg(nextRot);
    const nearest = Math.round(nextRot / 14) + 5;
    setSelectedRayIdx(Math.max(0, Math.min(TOTAL_RAYS - 1, nearest)));
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rotateByStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      rotateByStep(1);
    }
  };

  const handleLocalFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    const customClip = {
      id: `local-${Date.now()}`,
      label: file.name.replace(/\.[^.]+$/, ''),
      audioSrc: blobUrl,
      waveform: content.audioClips.founderWelcome.waveform
    };
    setLocalClip(customClip);
    onLoadLocalClip?.(customClip);
  };

  return (
    <div className="noor-sunburst">
      <div
        className={`noor-sunburst__dial ${!isAssembled ? 'is-breathing' : ''}`}
        tabIndex={0}
        role="slider"
        aria-label={nightCopy.sunburstAria}
        aria-valuemin={1}
        aria-valuemax={TOTAL_RAYS}
        aria-valuenow={selectedRayIdx + 1}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <NoorLogo
          className="noor-sunburst__svg"
          mode="night"
          assemblyProgress={assemblyProgress}
          bookOpenProgress={bookOpenProgress}
          raysScale={raysScale}
          loudness={loudness}
          activeRayIndex={isPlaying || isPreviewSimulation ? selectedRayIdx : -1}
          rotationDeg={rotationDeg}
          onRaySelect={(idx) => {
            setSelectedRayIdx(idx);
            setRotationDeg((idx - 5) * 14);
            if (publishedReviews[idx]) {
              onSelectReview(publishedReviews[idx]);
            }
          }}
          title={content.site.name}
        />
      </div>

      {/* Real voice orb (only shown when real audio exists, never fake placeholders) */}
      {hasRealAudio && (
        <ListenOrb
          label={activeClip.buttonLabel || nightCopy.hearWelcomeCta}
          isPlaying={isPlaying && !isPreviewSimulation}
          loudness={loudness}
          hasAudio={true}
          onClick={() => onToggleHeroVoice(activeClip)}
        />
      )}

      {/* Owner-only preview controls (?preview=1) */}
      {isPreviewMode && (
        <div className="noor-sunburst__preview-bar">
          <button
            type="button"
            className="noor-btn noor-btn--gold"
            onClick={() => onTogglePreviewSim(content.audioClips.founderWelcome)}
          >
            {isPreviewSimulation ? nightCopy.previewStopCta : nightCopy.previewSimulateCta}
          </button>
          <label className="noor-btn noor-btn--ghost noor-sunburst__file-btn">
            <span>{nightCopy.previewFileLabel}</span>
            <input
              type="file"
              accept="audio/*"
              onChange={handleLocalFileChange}
              className="sr-only"
            />
          </label>
        </div>
      )}
    </div>
  );
}
