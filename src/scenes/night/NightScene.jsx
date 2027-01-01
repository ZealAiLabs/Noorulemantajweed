import React, { useRef, useState } from 'react';
import { ArchFrame } from '../../components/ArchFrame.jsx';
import { BlurText } from '../../components/BlurText.jsx';
import { SunburstPlayer } from '../../features/sunburst-player/SunburstPlayer.jsx';
import { FlashlightOverlay } from '../../features/flashlight-overlay/FlashlightOverlay.jsx';
import { buildWhatsAppUrl } from '../../lib/whatsapp.js';
import './night.css';

/**
 * Scene 1 — Night
 * Deep night sky, breathing Noor flame, faint arch, H1 ("Live 1-to-1 Quran classes"),
 * interactive sunburst player, and Scene-1-only touch flashlight reveal.
 */
export function NightScene({
  content,
  bookingState,
  heroVoice,
  publishedReviews,
  isPlaying,
  isPreviewSimulation,
  loudness,
  isPreviewMode,
  onToggleHeroVoice,
  onSelectReview,
  onTogglePreviewSim,
  onLoadLocalClip,
  onOpenWhatsApp
}) {
  const sceneRef = useRef(null);
  const [lanternActive, setLanternActive] = useState(false);

  const updateLantern = (clientX, clientY) => {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = `${Math.max(0, Math.min(rect.width, clientX - rect.left)).toFixed(1)}px`;
    const y = `${Math.max(0, Math.min(rect.height, clientY - rect.top)).toFixed(1)}px`;
    el.style.setProperty('--lantern-x', x);
    el.style.setProperty('--lantern-y', y);
    if (!lanternActive) setLanternActive(true);
  };

  const nightCopy = content.scenes.night;
  const fallbackWaHref = buildWhatsAppUrl(content, bookingState);

  return (
    <section
      ref={sceneRef}
      id="scene-night"
      className="noor-scene noor-scene-night"
      aria-labelledby="night-h1"
      onPointerDown={(e) => updateLantern(e.clientX, e.clientY)}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || e.buttons > 0) {
          updateLantern(e.clientX, e.clientY);
        }
      }}
      onTouchMove={(e) => {
        const touch = e.touches?.[0];
        if (touch) updateLantern(touch.clientX, touch.clientY);
      }}
    >
      <FlashlightOverlay active={lanternActive} />

      <ArchFrame variant="night" className="noor-scene-night__arch">
        <SunburstPlayer
          content={content}
          heroVoice={heroVoice}
          publishedReviews={publishedReviews}
          isPlaying={isPlaying}
          isPreviewSimulation={isPreviewSimulation}
          loudness={loudness}
          isPreviewMode={isPreviewMode}
          onToggleHeroVoice={onToggleHeroVoice}
          onSelectReview={onSelectReview}
          onTogglePreviewSim={onTogglePreviewSim}
          onLoadLocalClip={onLoadLocalClip}
        />

        <h1 id="night-h1" className="noor-scene-night__h1">
          <BlurText text={nightCopy.h1} />
        </h1>

        <div className="noor-btn-row">
          <a href="#who-is-learning" className="noor-btn noor-btn--navy">
            {nightCopy.beginCta}
          </a>
          <a
            href={fallbackWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="noor-btn noor-btn--gold"
            onClick={(e) => {
              e.preventDefault();
              onOpenWhatsApp();
            }}
          >
            {nightCopy.demoCta}
          </a>
        </div>
      </ArchFrame>
    </section>
  );
}
