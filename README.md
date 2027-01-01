# Noor ul Iman Islamic Institute — Every Ray Is a Voice (`v5-world`)

Yeh package **Milestone 1 aur Milestone 2** ki mukammal build aur clean modular source files par mushtamil hai. Is mein koi farzi review, koi nakli voice ya synthetic speech shamil nahi hai.

---

## 1. Is build mein kya bana hai (Milestones 1 & 2)

- **Milestone 1 (Sunburst Player, Who Is Learning, WhatsApp):**
  - Noor ul Iman ke logo ka layered SVG trace (`arch`, `wordmark`, `stars`, `rays`, `flame`, `book`, `pen`) — asal `#002850` navy aur `#C07C24` gold rangon ke sath.
  - **Sunburst Player:** Swipe/drag ya arrow keys se 11 rays ghumane ki sahulat; jab asal voice clips upload hon to audio loudness ke sath flame aur active ray move karti hain. Jab tak asal audio upload nahi hoti, visitor ko koi tooti hui placeholder cheez nahi dikhti — sirf `?preview=1` URL laga kar owner khud sunburst test kar sakte hain.
  - **Persistent Noor Flame Control:** Har scene mein sath chalti hai (scroll progress ring, play button jab audio mojood ho, aur seedha WhatsApp button).
  - **Who Is Learning? (4 Arch Doorways):** `Daughter`, `Son`, `Me (sister)`, `Me (brother)` — select karte hi teacher line, Dawn ka paigham aur WhatsApp message khud adapt ho jata hai.
  - **WhatsApp Booking Sheet + Zero-JS Fallback:** Time zone khud detect hota hai aur edit ho sakta hai, transparent message preview banta hai aur `https://wa.me/923184400920?text=` par open hota hai. Copy Message aur Copy Number buttons bhi mojood hain.
  - **Read Mode (`Aa` button):** Tamam verified facts, 9 courses (Surah Memorisation mein Surah Al-Kahf aur Surah Al-Mulk ke sath), fees/FAQ aur transcripts clean HTML mein khulte hain.

- **Milestone 2 (The World: Arches, Letters, Night to Dawn):**
  - **Night to Dawn Sunset Scroll:** Scroll karte hi aasmaan gehri raat (`#020813`) se twilight arches ke zariye roshan subah (`#FBF7EF`) mein dhalta hai.
  - **Pointed Islamic Arches:** Har scene logo ke pointed arch ki tarah darwaze mein saja hai.
  - **Arch Walls ke Drifting Arabic Letters:** Dono taraf akele Arabic letters ahista tairte hain aur jab voice chalti hai (ya `?preview=1` test mein) gold roshni se chamakte hain.
  - **Flashlight Mode (Scene 1):** Night scene mein ungli pherne se halki roshni arch aur letters par parti hai.

---

## 2. GitHub par `v5-world` branch mein upload karne ka asaan click-by-click tareeqa

> **Zaroori:** `main` branch ko bilkul touch na karein taake live site chalati rahe. Sirf `v5-world` branch par upload karein. Agar `CNAME` file mojood ho to usay delete na karein.

### Tareeqa A: GitHub Website se (bina terminal ke)
1. Apne browser mein **`https://github.com/ZealAiLabs/Noorulemantajweed`** kholein.
2. Upar left side par jahan **`main`** likha hai, us dropdown par click karein.
3. Box mein **`v5-world`** likhein aur **"Create branch: v5-world from main"** par click karein (agar `v5-world` pehle se bani hai to bas usay select kar lein).
4. Isi branch (`v5-world`) ke andar rehte hue **"Add file" -> "Upload files"** par click karein.
5. Is ZIP ko pehle apne computer mein extract karein, phir **tamam files aur folders** (jaise `index.html`, `content.json`, `package.json`, `vite.config.js`, `src/`, `public/`, `scripts/`, `docs/`, `AGENTS.md`, `BRIEF.md`, `PROGRESS.md`, `CONTINUE.md`, `README.md`) drag-and-drop kar dein (`node_modules` ya `dist` upload karne ki zaroorat nahi agar GitHub Actions se build hogi; warna static preview ke liye built `dist/` files bhi alag `gh-pages` preview folder mein rakhi ja sakti hain).
6. Neeche **"Commit changes"** par click karein (yaad rahe commit `v5-world` branch mein hi ho).

### Tareeqa B: Integrator AI (`Muse`) ke liye
- Seedha yeh complete ZIP **`Muse`** ko dein — woh `v5-world` branch par files merge karke push kar degi.

### GitHub Pages Preview Check (Subpath `/Noorulemantajweed/`)
- Tamam paths relative (`./`) hain, is liye site `https://zealailabs.github.io/Noorulemantajweed/` aur baad mein kisi bhi custom domain dono par bina tabdeeli ke chalegi.
- Owner preview mode dekhne ke liye URL ke aakhir mein **`?preview=1`** lagayein (maslan `http://localhost:4173/?preview=1`).

---

## 3. Apne computer par chalane aur test karne ka tareeqa

1. Node.js (v20+ ya v24) install hona chahiye.
2. Project folder mein terminal kholein aur chalayein:
   - Windows PowerShell mein: `npm.cmd install`
   - Dev server chalane ke liye: `npm.cmd run dev`
   - Production static build (`dist/`) banane ke liye: `npm.cmd run build`
   - Automated checks chalane ke liye: `npm.cmd test`
   - Built site dekhne ke liye: `npm.cmd run preview`

---

## 4. Aage ke Milestones (Muse / Agli AI ke liye)
Is build ke baad **Milestone 3 (Your turn)**, **Milestone 4 (The book, The class, Voice-note sales guide, Ask AI)**, **Milestone 5 (Voice Wall, `/studio`, `/speak`)**, aur **Milestone 6 (Speed & SEO audit)** baaqi hain. Mukammal tafseel `PROGRESS.md` mein darj hai.
