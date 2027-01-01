# AGENTS.md — Noor ul Iman (`v5-world`)

This repository holds the **Noor ul Iman Islamic Institute** website ("Every Ray Is a Voice"). Read `BRIEF.md` and `PROGRESS.md` before making changes.

## Hard Rules (Never Violate)
1. **Only verified facts**: Only display facts listed in `BRIEF.md` Section 7 and items marked `YES` in Section 0 (which are mirrored in `content.json`). Never invent reviews, student names, numbers, prices, guarantees, or deadlines.
2. **No fabricated audio or faces**: Only real human voices. No synthetic TTS, no background music, no AI-generated faces. Never auto-play audio. No popups.
3. **Missing audio rule**: A missing clip hides its golden Listen orb and shows at most one short honest line of text. Visitors never see broken placeholders; `?preview=1` reveals owner preview controls.
4. **Quranic text rule**: Never display Quranic verses unless supplied verbatim with audio by the owner. Arch walls use only single isolated Arabic letters (`content.json -> archLetters.letters`).
5. **Word & tap-target discipline**: Max 6 visible words per scene and max 4 words on a button (names excluded). All tap targets >= 48px. Design for 390px mobile first; avoid hover-dependent interactions.
6. **Subpath & no-JS safety**: GitHub Pages serves this project under `/Noorulemantajweed/`, and a custom domain may later serve `/`. Keep Vite `base: "./"` and use `src/lib/content.js -> resolveAssetPath()` for all runtime assets. Keep the first screen + plain WhatsApp link working inside `index.html` when JavaScript is off. Never delete or modify `CNAME` if present.
7. **All copy in `content.json`**: Never hardcode UI strings or institute facts in components. Update `content.json` and run `npm run build` / `npm test`.
8. **Effects & performance limits**: Mobile Lighthouse 95+, LCP < 2s on 4G, initial JS < 150 KB gzipped. Max one active canvas/WebGL effect at a time, pause off-screen/hidden, cap `devicePixelRatio` at 1.5, respect `prefers-reduced-motion` and `saveData`. Never use literal paper/flame burn effects.
9. **Analytics & privacy**: Analytics (`src/features/analytics/tracker.js`) stays disabled unless `content.json -> analytics.measurementId` is populated. Never log names, phone numbers, or audio recordings.

## Architecture & File Map

```text
content.json                         # Single source of truth for all copy, facts, audio slots, courses
index.html                           # Static semantic shell (no-JS first screen + WhatsApp fallback + JSON-LD + OG)
vite.config.js                       # Relative base './', copies content.json cleanly
scripts/
  sync-content.mjs                   # Validates content.json & syncs to public/data/content.json if needed
  generate-banner.mjs                # Regenerates public/og-banner.png (1200x630)
  verify-site.mjs                    # Runs schema, word-count, WhatsApp path, and dist bundle checks
src/
  main.jsx                           # React hydration/mount
  App.jsx                            # Scroll-driven world shell + learner/audio/modal state
  styles/
    tokens.css                       # Brand Navy (#002850), Gold (#C07C24), night->dawn palette tokens
    world.css                        # Sunset scroll CSS variable interpolation & reduced-motion guards
    layout.css                       # Mobile-first 390px layout & 48px target rules
  lib/
    content.js                       # Content loader & subpath-safe path helper
    learner.js                       # ?for=, ?course=, ?preview=1 parsing & localStorage state
    audioEngine.js                   # Human audio playback + Web Audio loudness AnalyserNode + waveform fallback
    whatsapp.js                      # Message builder & https://wa.me/923184400920?text= encoder
  components/
    NoorLogo.jsx                     # Layered SVG trace (#layer-arch, #layer-wordmark, #layer-stars, #layer-rays, #layer-flame, #layer-book, #layer-pen)
    ArchFrame.jsx                    # Pointed Islamic arch doorway framing each scene
    ListenOrb.jsx                    # Golden Listen button with pond ripple (auto-hides when audioSrc missing)
    BlurText.jsx                     # Lightweight reduced-motion-safe reveal text
  features/
    sunburst-player/                 # M1: Interactive 11-ray sunburst voice dial + swipe/keyboard rotation
    flame-control/                   # M1: Persistent Noor flame companion (play, scroll progress, WhatsApp)
    arch-letters/                    # M2: Drifting isolated Arabic letters on arch walls synced to voice loudness
    flashlight-overlay/              # M2: Scene 1 touch-drag radial lantern reveal
    sunset-scroll/                   # M2: Scroll progress hook driving --world-progress (0 -> 1)
    read-mode/                       # "Aa" modal with verified Section 0+7 facts, courses, FAQs, transcripts
    whatsapp-booking/                # M1 WhatsApp demo sheet (extends smoothly into M4 voice-note sales guide)
    analytics/                       # Zero-PII event stub
  scenes/
    night/                           # Scene 1: Deep night, breathing flame, H1, sunburst, flashlight
    who-is-learning/                 # Scene 2: Four doorways (Daughter, Son, Me (sister), Me (brother))
    twilight-arches/                 # M2 bridge: Nested pointed arches + 3000+ students taught (since 2021)
    dawn/                            # Scene 7: Dawn horizon, unlit ray, local name input, Book free demo CTA
```

## Extension Slots for Milestones 3-6
- **Milestone 3 (`Your turn`)**: Add `src/scenes/your-turn/` between `who-is-learning` and `twilight-arches`. Reuse `src/lib/audioEngine.js` and `content.json -> audioClips.letterPairs`.
- **Milestone 4 (`The book`, `The class`, `Voice-note guide`, `Ask AI`)**: Add `src/scenes/the-book/`, `src/scenes/the-class/`, extend `src/features/whatsapp-booking/` into `src/features/whatsapp-guide/` with `content.json -> audioClips.chatAnswers`, and add `src/features/ask-ai/`.
- **Milestone 5 (`Wall`, `/studio`, `/speak`)**: Add `src/scenes/voice-wall/` reading `content.json -> reviews` (only `consent: true`) and multi-page Vite entry points (`studio.html`, `speak.html`) preserving `base: "./"`.
- **Milestone 6 (`Speed, SEO, testing`)**: Run mobile/desktop Lighthouse audits, test in TikTok/Instagram/Facebook in-app browsers, verify all links & waveforms.

## Commands
- Install: `npm install` (Windows PowerShell: `npm.cmd install`)
- Dev server: `npm run dev`
- Build static output (`dist/`): `npm run build`
- Preview built `dist/`: `npm run preview`
- Run verification tests: `npm test`
