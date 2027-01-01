import { resolveAssetPath } from './content.js';

/**
 * Manages real human audio playback (no TTS, no music, no auto-play) and emits
 * real-time loudness [0..1] via Web Audio AnalyserNode or precomputed waveform fallback.
 */
export function createAudioController({ onStateChange, onLoudness }) {
  let audio = null;
  let audioCtx = null;
  let analyser = null;
  let sourceNode = null;
  let freqBins = null;
  let rafId = null;
  let previewTimer = null;
  let currentClip = null;
  let isPlaying = false;
  let isPreviewSimulation = false;

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (previewTimer !== null) {
      clearInterval(previewTimer);
      previewTimer = null;
    }
  };

  const emitState = () => {
    onStateChange?.({
      isPlaying,
      isPreviewSimulation,
      clipId: currentClip?.id || null,
      clip: currentClip
    });
  };

  const sampleWaveform = (clip, progress) => {
    const wf = clip?.waveform;
    if (!Array.isArray(wf) || wf.length === 0) return 0.35;
    const idx = Math.min(wf.length - 1, Math.max(0, Math.floor(progress * wf.length)));
    return wf[idx] || 0.25;
  };

  const startMeterLoop = () => {
    stopLoop();
    const tick = () => {
      if (!isPlaying) return;
      let level = 0;

      if (analyser && freqBins) {
        analyser.getByteTimeDomainData(freqBins);
        let sumSq = 0;
        for (let i = 0; i < freqBins.length; i += 1) {
          const norm = (freqBins[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / freqBins.length);
        level = Math.min(1, rms * 3.4);
      }

      if (level < 0.02 && audio && audio.duration > 0) {
        level = sampleWaveform(currentClip, audio.currentTime / audio.duration);
      }

      onLoudness?.(level);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  };

  const ensureAudioAnalyser = (el) => {
    if (audioCtx || typeof window === 'undefined') return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      audioCtx = new AudioContextClass();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      freqBins = new Uint8Array(analyser.frequencyBinCount);
      sourceNode = audioCtx.createMediaElementSource(el);
      sourceNode.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch {
      // Fallback safely to precomputed waveform if Web Audio graph is restricted
      analyser = null;
    }
  };

  const stop = () => {
    stopLoop();
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    isPlaying = false;
    isPreviewSimulation = false;
    onLoudness?.(0);
    emitState();
  };

  const playClip = async (clip) => {
    if (!clip || !clip.audioSrc) return false;

    if (isPlaying && currentClip?.id === clip.id && !isPreviewSimulation) {
      stop();
      return false;
    }

    stop();
    currentClip = clip;

    if (!audio) {
      audio = new Audio();
      audio.preload = 'none';
      audio.crossOrigin = 'anonymous';
      audio.addEventListener('ended', () => {
        stop();
      });
      audio.addEventListener('error', () => {
        stop();
      });
    }

    audio.src = resolveAssetPath(clip.audioSrc);
    ensureAudioAnalyser(audio);

    try {
      if (audioCtx && audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      await audio.play();
      isPlaying = true;
      isPreviewSimulation = false;
      emitState();
      startMeterLoop();
      return true;
    } catch {
      stop();
      return false;
    }
  };

  /**
   * Owner-only (?preview=1) silent visual simulation using precomputed waveform envelope
   * to inspect ray lighting, flame breathing, and letter illumination without synthetic voice.
   */
  const togglePreviewEnvelope = (clip) => {
    if (isPlaying && isPreviewSimulation) {
      stop();
      return;
    }
    stop();
    currentClip = clip;
    isPlaying = true;
    isPreviewSimulation = true;
    emitState();

    let step = 0;
    const wf = Array.isArray(clip?.waveform) && clip.waveform.length
      ? clip.waveform
      : [0.25, 0.55, 0.82, 0.48, 0.71, 0.35, 0.64, 0.9, 0.42];

    previewTimer = setInterval(() => {
      if (!isPlaying || !isPreviewSimulation) return;
      const val = wf[step % wf.length];
      onLoudness?.(val);
      step += 1;
    }, 180);
  };

  const destroy = () => {
    stop();
    if (audioCtx && audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => {});
    }
    audio = null;
  };

  return {
    playClip,
    togglePreviewEnvelope,
    stop,
    destroy
  };
}
