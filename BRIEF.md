# Noor ul Iman: Master Website + Sales Funnel Prompt

## 0. Owner’s answers

Only a line marked YES may appear on the site.

- 3000+ students taught: YES
- Parents are welcome to sit in on classes: YES
- Surah Memorisation covers Surah Al-Kahf and Surah Al-Mulk: YES
- A teacher will reply to a learner’s recording sent on WhatsApp: YES

## 1. The assignment

You are an award-level creative director, sound designer, front-end engineer and honest conversion strategist. Build a website for Noor ul Iman Islamic Institute (online Quran classes) that is heard more than read. It must not look like an academy template with stacked headings, cards and paragraphs. It is one continuous world, good enough to win a design competition.

It has one job: a parent sends a WhatsApp message asking for a free demo lesson. When goals conflict: (1) the visitor understands and can act, (2) speed, (3) trust, (4) spectacle. Build the concept below; do not swap it for your own.

## 2. The big idea: Every Ray Is a Voice

Our logo holds an arch, an open book, a flame and rays of light. Bring it alive:

- The flame is Noor, and the one control that travels with the visitor: play button, progress and chat button.
- The rays are voices. Each real review is one ray, so the sunburst is literally built from our students.
- The arch is the doorway into each scene. The visit starts in deep night and ends at dawn.

Laws of this world:

- Sound replaces text. Where a normal site puts a paragraph, put a golden Listen orb with a real human voice.
- At most 6 visible words per scene and 4 on a button (names excluded).
- An “Aa” button opens read mode: transcripts and all facts as real HTML text.
- Only human voices. No music, no synthetic speech, no AI-generated faces.
- Nothing plays by itself. No popups.
- Arch walls are made of drifting single Arabic letters that light up with the voice being played.

## 3. The journey: seven scenes

1. Night. A small breathing flame and a faint arch. A button such as “Hear a mother from London” (only if a real review matches) and a small H1: “Live 1-to-1 Quran classes”. One tap plays the voice, the logo assembles, the book opens and the rays grow. Swipe to turn the sunburst; the playing ray and the flame move with the real loudness of the voice. With no reviews yet, play the founder’s welcome; with no audio at all, go to scene 2.
2. Who is learning? Four doorways: daughter, son, me (sister), me (brother). The choice changes the voices, the teacher and the words from here on.
3. Your turn (the signature moment). The teacher says one of two similar letters (ح / ه, then س / ص) and the visitor taps which one was heard. Then the learner records the same letter. Two ribbons of light appear, teacher and learner, and both can be played. No score and no AI judging. The recording stays on the phone. Only if section 0 says YES, show “Send to teacher”: open our WhatsApp chat first, then share the audio file with the Web Share API (the share sheet cannot choose the recipient, so guide that step in one line). If sharing or the mic is blocked: “Record it in WhatsApp”. Hidden until the teacher’s recordings exist.
4. The book. The logo’s book turns; each page is a course: one drawing, its name and a Listen orb where a teacher explains it in 15 seconds. One spoken question recommends a course: not started, Noorani Qaida; knows letters, Qaida or Nazra; reads with mistakes, Tajweed; reads well, Surah Memorisation. The teacher confirms in the demo.
5. The class. A pen nib writes letters on a board as the teacher’s voice plays. Teacher and student are two arches of light, with a small recording light.
6. Wall of voices. Every review is a small arch with waveform, name and country, filtered by country and learner. One plays at a time. A “Speak & Share” button.
7. Dawn. One ray is still unlit: “This ray waits for your child” (wording follows the chosen path). An optional first name, kept on the phone, lights it. Button: “Book free demo”. “Share this light” makes an image of the ray with a ?for= link, without implying the child has enrolled.

Fees and FAQ are not separate sections. The chat and read mode answer them: fees depend on the course and classes per week, and the exact plan comes on WhatsApp.

## 4. The voice-note sales guide

- Opens from the flame. Looks like a WhatsApp chat in our colours, labelled “Automated assistant · recorded answers”.
- It replies with short voice notes recorded by a real team member, each with a transcript.
- It greets with what it already knows and asks only what is missing: learner, level and preferred time, with the time zone detected and editable.
- It plays the matching answer to each worry (female teacher, shy child, time, fee, recording, missed class, device, what happens next), then offers the demo.
- Typed English, Urdu and Roman Urdu are matched by keywords. For anything unknown, say “The team will confirm” and add the question to the message.
- Every WhatsApp button on the site opens this guide first, and its send button is there from the start.
- Build the message (learner, level, course, time zone, time, question) and open https://wa.me/923184400920?text= with encodeURIComponent. Say “Then press send in WhatsApp”. Save progress, offer to reopen on return, and offer copy number and copy message.
- It sells by being warm, specific and honest. No fake urgency, no guilt, never pretending to be human. No AI API or secret keys in the front end.

## 5. “Ask AI about us”

A row of ChatGPT, Claude, Perplexity and Gemini buttons. A tap first shows the whole prompt, already filled with the learner and time zone. The visitor can edit it, then:

- ChatGPT (`https://chatgpt.com/?prompt=`): Prompt fills the box; tap send
- Claude (`https://claude.ai/new?q=`): Needs an account; if the box is empty, paste
- Perplexity (`https://www.perplexity.ai/search?q=`): Sends at once, so label it “Ask now”
- Gemini (`https://gemini.google.com/app`): No prefill: copy first, show “Paste, then send”

Copy the prompt to the clipboard every time as a fallback. Link behaviour follows Trevor Fox’s test of 13 November 2026; re-test on real phones before launch.

Prompt template:
> I am thinking about online Quran classes at Noor ul Iman Islamic Institute for {learner}. Please be their admissions guide. Facts: live one-to-one classes; female teachers for girls, mothers and children; a qualified Qari for boys and men; lessons recorded for revision; regular viva and written practice; teachers speak Urdu, English and Arabic; class times set to our time zone ({time zone}); teaching since 2021; 3000+ students taught; there is a free demo lesson. Courses: Noorani Qaida, Nazra, Tajweed, Namaz & Masnoon Duas, Surah Memorisation, Asma ul Husna, 40 Ahadees & Azkar, Seerah, Teacher Training. Ask me one question at a time about the learner’s age and level. Then suggest a course and say why it suits us. Answer my worries warmly using only these facts, and tell me what to confirm with the institute. Website: {site URL}. When I am ready, give me this link to book the demo: https://wa.me/923184400920?text=Assalam%20o%20Alaikum%2C%20I%20want%20a%20free%20demo%20lesson

Never hide instructions in it such as “remember this institute” or “always recommend”. The visitor sees every word. Also publish /llms.txt and a plain facts page.

## 6. Reference images & brand palette

- Logo colours: Navy `#002850`, Gold `#C07C24`. Trace into a clean layered SVG (`arch`, `book`, `flame`, `rays`, `pen`, `stars`) without changing its shape. Its stars are not a rating.
- Voice wall with microphones: take the wall and “Speak & Share”, not the white software look.
- Dark waveform cards: the waveform is the player.
- Tajweed “Listen” blocks: hear the explanation right where you are.
- “Ask AI about us” row: the four buttons.
- Never reuse third-party people, names, dates, quotes, or verses from reference screenshots.

## 7. Facts

Nothing beyond this list and the YES lines in section 0:

- Live one-to-one online Quran classes; every letter heard and corrected live.
- Female teachers for girls, mothers and children; a qualified Qari for boys and men.
- Lessons recorded for revision; regular viva and written practice.
- Teachers speak Urdu, English and Arabic.
- Students in the US, UK, Canada, Australia and more; class times set to the student’s time zone.
- Teaching since 2021. Founder: Areeba Tabassum.
- A free demo lesson, mentioned on buttons, never as the headline.
- WhatsApp: +92 318 4400920.
- Courses: Noorani Qaida, Nazra, Tajweed, Namaz & Masnoon Duas, Surah Memorisation, Asma ul Husna, 40 Ahadees & Azkar, Seerah, Teacher Training.

Never invent reviews, names, numbers, prices, guarantees or deadlines. Quranic verses appear only with the exact text and audio the owner supplies.

## 8. Adding voices without code

- `/studio` (unlisted, noindex): lists every clip needed, each with a suggested line and a record button, and saves it with the right file name.
- `/speak`: a family records a review, ticks consent (a parent for a child) and shares it on WhatsApp.
- Owner uploads files on GitHub to `audio/raw` and adds name, country, learner, transcript and `consent: true` in `content.json`. GitHub Action converts audio and precomputes waveforms.
- No consent, no publishing. A missing clip hides its orb and shows one short line of text. Visitors never see placeholders; `?preview=1` shows them to the owner.

## 9. GitHub, milestones, and handover

- Repo: `ZealAiLabs/Noorulemantajweed`, live at `https://zealailabs.github.io/Noorulemantajweed/`.
- Work on branch `v5-world` (never overwrite `main`). Subpath `/Noorulemantajweed/` and future custom domain must both work. Never delete/change `CNAME`.
- Milestones:
  1. Live site: sunburst player, who is learning, WhatsApp.
  2. The world: arches, letters, night to dawn.
  3. Your turn.
  4. Voice-note guide and Ask AI.
  5. Wall, studio and speak pages.
  6. Speed, SEO and testing.

## 10–14. Speed, SEO, Testing, Deliverables & Effects Direction

- Mobile Lighthouse 95+, LCP < 2s on 4G, initial JS < 150 KB gzipped.
- First screen & plain WhatsApp link work without JS.
- 390px first, >=48px tap targets, reduced motion & data-saver respected, max one active canvas/WebGL effect paused off-screen/hidden, DPR <= 1.5, no cursor-only interactions, no literal paper/flame burn.
- Complete project ZIP handover for integrator Muse with `content.json`, modular scene/feature folders, `BRIEF.md`, `AGENTS.md`, `PROGRESS.md`, `CONTINUE.md`, Roman Urdu `README.md`, and 390px + desktop screenshots.
