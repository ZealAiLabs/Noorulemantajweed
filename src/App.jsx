import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  fetchLatestContent,
  getInitialContent,
  getPublishedReviews,
  resolveHeroVoice
} from './lib/content.js';
import {
  clearSavedLearnerState,
  detectTimeZone,
  loadSavedLearnerState,
  parseInitialUrlContext,
  saveLearnerState
} from './lib/learner.js';
import { createAudioController } from './lib/audioEngine.js';
import { useSunsetScroll } from './features/sunset-scroll/useSunsetScroll.js';
import { ArchLetters } from './features/arch-letters/ArchLetters.jsx';
import { FlameControl } from './features/flame-control/FlameControl.jsx';
import { ReadModeModal } from './features/read-mode/ReadModeModal.jsx';
import { WhatsAppSheet } from './features/whatsapp-booking/WhatsAppSheet.jsx';
import { trackEvent } from './features/analytics/tracker.js';
import { NightScene } from './scenes/night/NightScene.jsx';
import { WhoIsLearningScene } from './scenes/who-is-learning/WhoIsLearningScene.jsx';
import { TwilightArchesScene } from './scenes/twilight-arches/TwilightArchesScene.jsx';
import { DawnScene } from './scenes/dawn/DawnScene.jsx';

export function App() {
  const [content, setContent] = useState(() => getInitialContent());
  const urlContext = useMemo(() => parseInitialUrlContext(content), [content]);

  const initialDraft = useMemo(() => loadSavedLearnerState(), []);
  const [hasSavedDraft, setHasSavedDraft] = useState(() => Boolean(initialDraft?.learnerId || initialDraft?.preferredTime || initialDraft?.question));

  const [bookingState, setBookingState] = useState(() => ({
    learnerId: urlContext.learnerId || initialDraft?.learnerId || null,
    firstName: urlContext.forName || initialDraft?.firstName || '',
    level: initialDraft?.level || '',
    courseId: urlContext.courseId || initialDraft?.courseId || '',
    timeZone: initialDraft?.timeZone || detectTimeZone(),
    preferredTime: initialDraft?.preferredTime || '',
    question: initialDraft?.question || ''
  }));

  const [readModeOpen, setReadModeOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  const [audioState, setAudioState] = useState({
    isPlaying: false,
    isPreviewSimulation: false,
    clipId: null,
    clip: null
  });
  const [loudness, setLoudness] = useState(0);

  const worldRef = useRef(null);
  const ringProgressRef = useRef(null);
  const audioControllerRef = useRef(null);

  useSunsetScroll(worldRef, ringProgressRef);

  // Sync latest content.json if edited directly in static deployment
  useEffect(() => {
    let active = true;
    fetchLatestContent().then((latest) => {
      if (active && latest) {
        setContent(latest);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Track non-PII traffic source once if analytics measurementId is configured
  useEffect(() => {
    if (urlContext.utmSource) {
      trackEvent(content.analytics?.measurementId, 'traffic_source', {
        source: urlContext.utmSource
      });
    }
  }, [content.analytics?.measurementId, urlContext.utmSource]);

  // Persist booking draft locally (never transmitted anywhere automatically)
  useEffect(() => {
    saveLearnerState(bookingState);
  }, [bookingState]);

  // Create audio engine once
  useEffect(() => {
    const ctrl = createAudioController({
      onStateChange: (next) => setAudioState(next),
      onLoudness: (val) => {
        setLoudness(val);
        if (worldRef.current) {
          worldRef.current.style.setProperty('--voice-energy', val.toFixed(3));
        }
      }
    });
    audioControllerRef.current = ctrl;
    return () => {
      ctrl.destroy();
    };
  }, []);

  const publishedReviews = useMemo(() => getPublishedReviews(content), [content]);
  const heroVoice = useMemo(
    () => resolveHeroVoice(content, bookingState.learnerId),
    [content, bookingState.learnerId]
  );

  const updateBooking = (patch) => {
    setBookingState((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectLearner = (learnerId) => {
    updateBooking({ learnerId });
    trackEvent(content.analytics?.measurementId, 'learner_selected', {
      learner: learnerId
    });
  };

  const handlePlayClip = async (clip) => {
    if (!clip || !audioControllerRef.current) return;
    const started = await audioControllerRef.current.playClip(clip);
    if (started) {
      trackEvent(content.analytics?.measurementId, 'voice_play', {
        clipId: clip.id
      });
    }
  };

  const handleTogglePreviewSim = (clip) => {
    audioControllerRef.current?.togglePreviewEnvelope(clip);
  };

  const handleToggleDockPlay = () => {
    if (audioState.isPlaying) {
      audioControllerRef.current?.stop();
      return;
    }
    if (heroVoice?.audioSrc) {
      handlePlayClip(heroVoice);
    } else if (urlContext.isPreview) {
      handleTogglePreviewSim(content.audioClips.founderWelcome);
    }
  };

  const handleClearDraft = () => {
    clearSavedLearnerState();
    setHasSavedDraft(false);
    setBookingState({
      learnerId: null,
      firstName: '',
      level: '',
      courseId: '',
      timeZone: detectTimeZone(),
      preferredTime: '',
      question: ''
    });
  };

  const measurementId = content.analytics?.measurementId;

  return (
    <div ref={worldRef} className="noor-world">
      <div className="noor-world__sky-stars" aria-hidden="true" />
      <div className="noor-world__dawn-glow" aria-hidden="true" />

      {/* Milestone 2: Drifting single Arabic letters along arch walls lit by voice */}
      <ArchLetters
        letters={content.archLetters?.letters}
        loudness={loudness}
        isVoiceActive={audioState.isPlaying}
      />

      {/* Persistent Top Corner Controls ("Aa" Read Mode + ?preview=1 badge) */}
      <div className="noor-top-bar">
        {urlContext.isPreview ? (
          <span className="noor-preview-pill">{content.controls.previewBadge}</span>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="noor-aa-btn noor-tap-target"
          aria-label={content.controls.readModeAria}
          onClick={() => {
            setReadModeOpen(true);
            trackEvent(measurementId, 'read_mode_open', { scene: 'global' });
          }}
        >
          {content.controls.readModeLabel}
        </button>
      </div>

      {/* Continuous World Journey (Milestones 1 & 2) */}
      <main id="noor-world-main">
        <NightScene
          content={content}
          bookingState={bookingState}
          heroVoice={heroVoice}
          publishedReviews={publishedReviews}
          isPlaying={audioState.isPlaying}
          isPreviewSimulation={audioState.isPreviewSimulation}
          loudness={loudness}
          isPreviewMode={urlContext.isPreview}
          onToggleHeroVoice={handlePlayClip}
          onSelectReview={handlePlayClip}
          onTogglePreviewSim={handleTogglePreviewSim}
          onLoadLocalClip={handlePlayClip}
          onOpenWhatsApp={() => {
            setWhatsAppOpen(true);
            trackEvent(measurementId, 'chat_open', { scene: 'night' });
          }}
        />

        <WhoIsLearningScene
          content={content}
          selectedLearnerId={bookingState.learnerId}
          onSelectLearner={handleSelectLearner}
        />

        <TwilightArchesScene content={content} />

        <DawnScene
          content={content}
          bookingState={bookingState}
          onChangeFirstName={(name) => updateBooking({ firstName: name })}
          onOpenWhatsApp={() => {
            setWhatsAppOpen(true);
            trackEvent(measurementId, 'chat_open', { scene: 'dawn' });
          }}
        />
      </main>

      {/* Milestone 1: Persistent Noor Flame Companion Control */}
      <FlameControl
        content={content}
        ringProgressRef={ringProgressRef}
        hasPlayableAudio={Boolean(heroVoice?.audioSrc || urlContext.isPreview)}
        isPlaying={audioState.isPlaying}
        loudness={loudness}
        onTogglePlay={handleToggleDockPlay}
        onOpenWhatsApp={() => {
          setWhatsAppOpen(true);
          trackEvent(measurementId, 'chat_open', { scene: 'flame_dock' });
        }}
      />

      {/* Read Mode Modal ("Aa") */}
      <ReadModeModal
        isOpen={readModeOpen}
        content={content}
        publishedReviews={publishedReviews}
        onClose={() => setReadModeOpen(false)}
        onOpenWhatsApp={() => setWhatsAppOpen(true)}
      />

      {/* WhatsApp Booking Sheet */}
      <WhatsAppSheet
        isOpen={whatsAppOpen}
        content={content}
        bookingState={bookingState}
        hasSavedDraft={hasSavedDraft}
        onUpdateBooking={updateBooking}
        onClearDraft={handleClearDraft}
        onTrackWhatsAppClick={() => {
          trackEvent(measurementId, 'whatsapp_click', {
            learner: bookingState.learnerId || 'unspecified',
            courseId: bookingState.courseId || 'unspecified'
          });
        }}
        onClose={() => setWhatsAppOpen(false)}
      />
    </div>
  );
}
