# PROGRESS.md — Noor ul Iman (`v5-world`)

## Done (Milestones 1 & 2)

### Milestone 1 — Live site: sunburst player, who is learning, WhatsApp
- **Layered Logo SVG Trace (`src/components/NoorLogo.jsx`)**: Exact vector trace of the official Noor ul Iman crest in `#002850` navy and `#C07C24` gold with named semantic layers (`#layer-arch`, `#layer-wordmark`, `#layer-stars`, `#layer-rays`, `#layer-flame`, `#layer-book`, `#layer-pen`). Supports hiding `#layer-wordmark` cleanly for the Logo Test.
- **Sunburst Player (`src/features/sunburst-player/`)**: Interactive 11-ray sunburst voice dial supporting touch swipe, pointer drag, and keyboard arrow keys; logo assembles, book opens, rays grow, and active ray + flame breathe with real audio loudness (`src/lib/audioEngine.js` using Web Audio `AnalyserNode` + `waveform` envelope fallback). Enforces Section 8: hides missing audio orbs cleanly for visitors while providing `?preview=1` owner preview simulation and local audio clip testing.
- **Persistent Noor Flame Control (`src/features/flame-control/`)**: Floating companion control carrying scroll progress ring, playback toggle (when audio is present or `?preview=1`), and WhatsApp demo booking CTA.
- **Who Is Learning? (`src/scenes/who-is-learning/`)**: Four pointed-arch doorways (`Daughter`, `Son`, `Me (sister)`, `Me (brother)`) adapting teacher guidance, Dawn copy, and WhatsApp prefill; supports `?for=` and `?course=` deep links (`src/lib/learner.js`).
- **WhatsApp Booking Sheet (`src/features/whatsapp-booking/`) & No-JS Fallback (`index.html`)**: Time-zone detection + editing, transparent message preview, `https://wa.me/923184400920?text=` URL encoding (`src/lib/whatsapp.js`), saved local draft resume/clear, Copy Message & Copy Number buttons, plus plain zero-JS fallback link on first paint.
- **Read Mode (`src/features/read-mode/`)**: Accessible `"Aa"` dialog displaying all verified Section 0 (`YES`) & Section 7 facts, all 9 courses (noting Surah Al-Kahf & Surah Al-Mulk under Surah Memorisation), fee/FAQ answers, and transcripts.

### Milestone 2 — The world: arches, letters, night to dawn
- **Continuous Sunset Scroll (`src/features/sunset-scroll/`, `src/styles/world.css`)**: CSS custom-property progression (`--world-progress: 0 -> 1`) transitioning the world from deep night (`#020813`) through twilight indigo arches to warm dawn (`#FBF7EF`) without WebGL overhead.
- **Pointed Islamic Arch Doorways (`src/components/ArchFrame.jsx`, `src/scenes/twilight-arches/`)**: Architectural framing modeled after the crest across Night, Who Is Learning, Twilight Arches (`3000+ students taught` · `Since 2021`), and Dawn (`src/scenes/dawn/`).
- **Drifting Arabic Arch Letters (`src/features/arch-letters/`)**: Left & right arch-wall columns of isolated single Arabic letters (`ا`–`ي`) that softly drift and illuminate in gold synchronously with voice loudness; auto-pauses when tab hidden, reduced motion, or Save-Data.
- **Scene 1 Flashlight Reveal (`src/features/flashlight-overlay/`)**: Pointer/touch-drag radial lantern glow over faint arch filigree and edge letters in Scene 1 without hiding essential text or buttons.
- **Dawn Horizon & Ray Lighting (`src/scenes/dawn/`)**: Dawn scene with one unlit ray waiting for the chosen learner (`This ray waits for your child` / `This ray waits for you`) and optional local-only first-name input lighting the ray.

### Documentation, SEO & Verification Baseline
- `content.json` as single source of truth; zero hardcoded UI copy in components.
- `index.html` static pre-hydration shell + `EducationalOrganization` & `FAQPage` JSON-LD + `1200x630` `public/og-banner.png` + `robots.txt` + `sitemap.xml` + `llms.txt`.
- Relative `./` Vite build supporting `/Noorulemantajweed/` subpath and custom domain root; `scripts/verify-site.mjs` (passing, `82.50 KB` initial JS gzipped vs `150 KB` budget) and `scripts/capture-screenshots.mjs` headless Edge CDP browser checks across `390px` mobile and `1440px` desktop with zero 404s, zero JS exceptions, zero horizontal overflow, and all tap targets >= 48px.
- Handover docs: `BRIEF.md`, `AGENTS.md`, `CLAUDE.md`, `CONTINUE.md`, `README.md` (Roman Urdu), and `docs/whatsapp-followup-scripts.md`.

## Next (Milestones 3–6)
1. **Milestone 3 (`Your turn`)**: Implement `src/scenes/your-turn/` between `who-is-learning` and `twilight-arches` (ح / ه and س / ص listening discrimination, local mic recording ribbons, Web Share API to WhatsApp + fallback when mic/share is blocked; hidden until teacher letter recordings exist).
2. **Milestone 4 (`The book`, `The class`, Voice-note sales guide, Ask AI)**: Add interactive course book pages (`src/scenes/the-book/`), pen-nib class preview (`src/scenes/the-class/`), upgrade `whatsapp-booking` into the full recorded voice-note sales guide with English/Urdu/Roman-Urdu keyword matching, and add the 4-button `Ask AI about us` row (ChatGPT, Claude, Perplexity, Gemini).
3. **Milestone 5 (`Wall`, `/studio`, `/speak`)**: Add `src/scenes/voice-wall/` for consented reviews, unlisted `/studio` clip recorder, `/speak` family review recorder with parent/adult consent, and GitHub Action `.opus`/`.ogg` -> web audio + waveform pipeline.
4. **Milestone 6 (`Speed, SEO and testing`)**: Run mobile/desktop Lighthouse 95+ audit, test in TikTok/Instagram/Facebook in-app browsers, and verify `"Share this light"` dawn image export.

## Known Issues / Placeholders
- **Real owner & student audio recordings not yet uploaded**: `content.json -> audioClips.founderWelcome.audioSrc` is `null` and `reviews` is `[]` (by design so no fake audio/reviews appear). Visitor mode hides missing audio orbs; test the assembled sunburst & loudness reaction via `?preview=1` -> `Test sunburst` or by loading a local audio clip.
- **Milestones 3–6 intentionally unbuilt**: Per prompt instruction, only Milestones 1 and 2 are implemented in this deliverable.
- **Lighthouse & real TikTok/IG/FB WebView testing not run**: Local headless Edge CDP + Node verification passed; full Lighthouse audit and real phone in-app browser testing remain for Milestone 6.
- **GitHub push not executed locally**: `git` CLI is not installed on this machine; complete source + build output are packaged as a ZIP per Section 12 for Muse or manual upload to branch `v5-world`.
