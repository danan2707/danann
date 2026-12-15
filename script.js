document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. PASSWORD GATE + INTIP SANDI + PETUNJUK BERTAHAP
  ========================================================= */
  const gate = document.getElementById("gate");
  const gateCard = document.getElementById("gate-card");
  const gateWaxSeal = document.getElementById("gate-wax-seal");
  const site = document.getElementById("site");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");
  const toggleEyeBtn = document.getElementById("toggle-eye-btn");
  const shutterFlash = document.getElementById("shutter-flash");

  let wrongAttempts = 0;

  toggleEyeBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleEyeBtn.style.opacity = isHidden ? "1" : "0.7";
  });

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (passwordInput.value.trim() === "112826") {
      passwordError.textContent = "";
      gateWaxSeal.classList.add("cracked");
      gateCard.classList.add("unlocking");

      setTimeout(() => {
        gate.classList.add("gate-exit");
        site.classList.remove("site-hidden");
        if (shutterFlash) shutterFlash.classList.add("fire");

        const heroPolaroid = document.querySelector(".developing-photo");
        if (heroPolaroid) {
          heroPolaroid.classList.add("is-developing");
          setTimeout(() => heroPolaroid.classList.remove("is-developing"), 180);
        }

        runFlowerPageTransition(() => {}, () => {});
        startWebsiteEffects();

        setTimeout(() => {
          gate.style.display = "none";
        }, 550);
      }, 360);
    } else {
      wrongAttempts += 1;
      if (wrongAttempts === 1) {
        passwordError.textContent = "Hmm masih salah nih, coba ingat tanggal spesial di bulan November ♡";
      } else if (wrongAttempts === 2) {
        passwordError.textContent = "Petunjuk: 6 angka format Bulan-Tanggal-Tahun (BBTTYY) hari jadian kita ♡";
      } else {
        passwordError.textContent = "Sedikit lagi! Tanggal 28 November 2026 dalam 6 digit angka ya ayang ♡";
      }
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  /* =========================================================
     2. DAFTAR 26 FOTO ASLI SESUAI URUTAN
  ========================================================= */
  const photos = [
    { src: "memory-1.webp", caption: "golden hour ♡" },
    { src: "memory-2.webp", caption: "little adventure" },
    { src: "memory-3.webp", caption: "one lovely day" },
    { src: "memory-4.webp", caption: "sweet memories" },
    { src: "memory-5.webp", caption: "tiny moments" },
    { src: "memory-6.webp", caption: "always a favorite" },
    { src: "memory-7.jpg", caption: "a day to remember" },
    { src: "memory-8.jpg", caption: "little happiness" },
    { src: "memory-9.jpg", caption: "my favorite view" },
    { src: "memory-10.jpg", caption: "one more memory" },
    { src: "memory-11.jpg", caption: "just us" },
    { src: "memory-12.jpg", caption: "beautiful day" },
    { src: "memory-13.jpg", caption: "a lovely moment" },
    { src: "memory-14.jpg", caption: "precious memories" },
    { src: "memory-15.jpg", caption: "you and me" },
    { src: "memory-16.jpg", caption: "happiness looks like this" },
    { src: "memory-17.jpg", caption: "little story" },
    { src: "memory-18.jpg", caption: "another favorite" },
    { src: "memory-19.jpg", caption: "the little things" },
    { src: "memory-20.jpg", caption: "a sweet memory" },
    { src: "memory-21.jpg", caption: "moments like these" },
    { src: "memory-22.jpg", caption: "my happy place" },
    { src: "memory-23.jpg", caption: "a piece of us" },
    { src: "memory-24.jpg", caption: "forever remembered" },
    { src: "memory-25.jpg", caption: "one for the album" },
    { src: "memory-26.jpg", caption: "and many more ♡" }
  ];

  /* =========================================================
     2B. LATAR BELAKANG 5 BARIS ROL FILM 35MM VINTAGE BERJALAN
  ========================================================= */
  function buildVintageBackground() {
    const bgGallery = document.getElementById("vintage-bg-gallery");
    if (!bgGallery) return;

    const rows = [
      { items: photos.slice(0, 6), dir: "dir-left" },
      { items: photos.slice(5, 11), dir: "dir-right" },
      { items: photos.slice(10, 16), dir: "dir-left-slow" },
      { items: photos.slice(15, 21), dir: "dir-right" },
      { items: photos.slice(20, 26), dir: "dir-left" }
    ];

    bgGallery.innerHTML = "";
    rows.forEach((rowConfig) => {
      const row = document.createElement("div");
      row.className = "vintage-bg-row";

      const track = document.createElement("div");
      track.className = `vintage-bg-track ${rowConfig.dir}`;

      const loopItems = [...rowConfig.items, ...rowConfig.items, ...rowConfig.items];
      loopItems.forEach((photo) => {
        const frame = document.createElement("div");
        frame.className = "vintage-bg-photo";

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = "";
        img.decoding = "async";
        img.addEventListener("error", () => frame.remove(), { once: true });

        frame.appendChild(img);
        track.appendChild(frame);
      });

      row.appendChild(track);
      bgGallery.appendChild(row);
    });
  }
  buildVintageBackground();

  /* =========================================================
     3. BANGUN MEMORIES 1..5 (SETELAH HOME)
  ========================================================= */
  const pageContainer = document.getElementById("page-container");
  const momentsPage = document.getElementById("page-moments");
  const timePage = document.getElementById("page-time");

  const memoryChunks = [
    { start: 0, count: 6, subtitle: "Babak awal kenangan kita yang selalu hangat diingat." },
    { start: 6, count: 6, subtitle: "Potongan hari-hari kecil yang selalu bikin senyum." },
    { start: 12, count: 5, subtitle: "Cerita sederhana yang selalu punya tempat istimewa." },
    { start: 17, count: 5, subtitle: "Momen-momen manis yang tidak ingin kulupakan." },
    { start: 22, count: 4, subtitle: "Lembaran terakhir album ini, sebelum banyak cerita baru lagi." }
  ];

  const frameVariants = ["frame-polaroid", "frame-classic", "frame-floral", "frame-lace", "frame-stamp", "frame-ribbon"];
  const tilts = [-3.2, 2.4, -1.8, 3.1, -2.5, 1.9];

  function applyImageAspectRatio(figure, img) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (!w || !h) return;

    const inner = figure.querySelector(".photo-frame-inner");
    if (inner) inner.style.setProperty("--img-ratio", `${w} / ${h}`);

    figure.classList.remove("is-portrait", "is-landscape", "is-square");
    const ratio = w / h;
    if (ratio > 1.08) figure.classList.add("is-landscape");
    else if (ratio < 0.92) figure.classList.add("is-portrait");
    else figure.classList.add("is-square");
  }

  function createScrapPhotoCard(photo, index) {
    const variant = frameVariants[index % frameVariants.length];
    const tilt = tilts[index % tilts.length];

    const figure = document.createElement("figure");
    figure.className = `scrap-frame ${variant} photo-clickable`;
    figure.style.setProperty("--tilt", `${tilt}deg`);
    figure.dataset.photoIndex = String(index);

    if (variant === "frame-polaroid" || variant === "frame-ribbon") {
      const tape = document.createElement("span");
      tape.className = "frame-tape";
      tape.setAttribute("aria-hidden", "true");
      figure.appendChild(tape);
    }
    if (variant === "frame-classic") {
      const tl = document.createElement("span");
      tl.className = "frame-corner tl";
      const br = document.createElement("span");
      br.className = "frame-corner br";
      figure.append(tl, br);
    }
    if (variant === "frame-floral" || variant === "frame-lace") {
      const flower = document.createElement("span");
      flower.className = "frame-flower-badge";
      flower.textContent = index % 2 === 0 ? "✿" : "❀";
      flower.setAttribute("aria-hidden", "true");
      figure.appendChild(flower);
    }
    if (variant === "frame-stamp") {
      const stamp = document.createElement("span");
      stamp.className = "frame-stamp-badge";
      stamp.textContent = `#${String(index + 1).padStart(2, "0")}`;
      stamp.setAttribute("aria-hidden", "true");
      figure.appendChild(stamp);
    }

    const inner = document.createElement("div");
    inner.className = "photo-frame-inner";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = `Kenangan ${index + 1} - ${photo.caption}`;
    img.loading = "eager";

    img.addEventListener("load", () => applyImageAspectRatio(figure, img));
    img.addEventListener("error", () => {
      inner.innerHTML = `<div class="missing-photo"><span>♡<br>${photo.src}</span></div>`;
    }, { once: true });

    inner.appendChild(img);
    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;
    figure.append(inner, caption);

    if (img.complete && img.naturalWidth) applyImageAspectRatio(figure, img);
    return figure;
  }

  memoryChunks.forEach((chunk, chunkIdx) => {
    const pageNum = chunkIdx + 1;
    const section = document.createElement("section");
    section.className = "page";
    section.id = `page-memories-${pageNum}`;
    section.dataset.page = `memories-${pageNum}`;
    section.dataset.chapter = `Memories ${pageNum}`;

    section.innerHTML = `
      <div class="page-ornament ornament-tl" aria-hidden="true">${pageNum % 2 ? "✿" : "❀"}</div>
      <div class="page-ornament ornament-br" aria-hidden="true">${pageNum % 2 ? "❀" : "✿"}</div>
      <div class="page-body">
        <div class="page-heading reveal">
          <p class="eyebrow">OUR LITTLE ALBUM · BAGIAN ${pageNum}</p>
          <h2>Memories <em>${pageNum}</em></h2>
          <p>${chunk.subtitle}</p>
        </div>
        <div class="memories-gallery reveal"></div>
      </div>
      <div class="page-bottom">
        <button class="page-button previous" type="button">← Sebelumnya</button>
        <span class="page-bookmark"><em class="bookmark-name">Memories ${pageNum}</em> · <span class="page-number"></span></span>
        <button class="page-button next" type="button">Selanjutnya <span>→</span></button>
      </div>
    `;

    const gallery = section.querySelector(".memories-gallery");
    photos.slice(chunk.start, chunk.start + chunk.count).forEach((photo, localIdx) => {
      gallery.appendChild(createScrapPhotoCard(photo, chunk.start + localIdx));
    });

    pageContainer.insertBefore(section, momentsPage);
  });

  const homeImg = document.querySelector("#page-home .hero-photo img");
  const homeFig = document.querySelector("#page-home .hero-photo");
  if (homeImg && homeFig) {
    if (homeImg.complete && homeImg.naturalWidth) applyImageAspectRatio(homeFig, homeImg);
    else homeImg.addEventListener("load", () => applyImageAspectRatio(homeFig, homeImg));
  }

  /* =========================================================
     4. BANGUN HALAMAN TAMBAHAN (HAL 10–18)
  ========================================================= */
  function makePageShell(id, chapter, eyebrow, titleHtml, subtitle) {
    const sec = document.createElement("section");
    sec.className = "page";
    sec.id = id;
    sec.dataset.page = id;
    sec.dataset.chapter = chapter;
    sec.innerHTML = `
      <div class="page-ornament ornament-tl" aria-hidden="true">✿</div>
      <div class="page-ornament ornament-br" aria-hidden="true">❀</div>
      <div class="page-body">
        <div class="page-heading reveal">
          <p class="eyebrow">${eyebrow}</p>
          <h2>${titleHtml}</h2>
          <p>${subtitle}</p>
        </div>
        <div class="extra-stage reveal" style="width:100%;display:flex;flex-direction:column;align-items:center;"></div>
      </div>
      <div class="page-bottom">
        <button class="page-button previous" type="button">← Sebelumnya</button>
        <span class="page-bookmark"><em class="bookmark-name">${chapter}</em> · <span class="page-number"></span></span>
        <button class="page-button next" type="button">Selanjutnya <span>→</span></button>
      </div>
    `;
    return sec;
  }

  // --- HAL 10: GARDEN OF WISHES ---
  const gardenQuotes = [
    "1. Semangat terus sayanggg, jangan gampang nyerah yaa.",
    "2. Jangan terlalu dipaksain kalau memang lagi capek, istirahat dulu.",
    "3. Pelan-pelan saja, nggak semua hal harus selesai hari ini.",
    "4. Jangan terlalu banyak mikir yang belum tentu terjadi yaa.",
    "5. Tetap semangat buat semua hal yang lagi diperjuangin.",
    "6. Kalau hari ini belum sesuai harapan, besok masih ada kesempatan.",
    "7. Jangan lupa senyum, jangan kerjaannya serius terus.",
    "8. Capek boleh, ngeluh juga boleh, tapi jangan nyerah yaa.",
    "9. Semoga semua urusan hari ini dimudahkan.",
    "10. Jangan lupa makan, jangan sampai sibuk terus lupa diri sendiri.",
    "11. Aku tahu nggak semua hari berjalan sesuai keinginan, tapi tetap semangat yaa.",
    "12. Nggak perlu ngebandingin diri sama orang lain, setiap orang punya waktunya sendiri.",
    "13. Semoga hal-hal baik selalu datang setelah hari-hari yang melelahkan.",
    "14. Jangan terlalu keras sama diri sendiri, udah berusaha sejauh ini juga hebat.",
    "15. Tetap jadi orang yang kuat meskipun banyak hal yang bikin capek.",
    "16. Kalau ada yang bikin pusing, jangan dipendem sendiri yaa.",
    "17. Semoga apa yang lagi diusahain sekarang bisa membuahkan hasil yang bagus.",
    "18. Jangan lupa bahagia di tengah banyaknya kesibukan.",
    "19. Aku selalu bangga sama setiap usaha kecil yang dilakuin.",
    "20. Semangat terus yaa, semoga hari-hari ke depannya jauh lebih baik dari hari ini."
  ];
  const pGarden = makePageShell("page-garden", "Garden of Wishes", "LITTLE GARDEN", "Garden of <em>Wishes</em>", "Sentuh tamannya untuk menumbuhkan bunga & membaca 20 pesan semangat untukmu 🌸");
  pGarden.querySelector(".extra-stage").innerHTML = `
    <div class="garden-box" id="garden-box"><div class="garden-ground"></div></div>
    <div class="garden-message-banner" id="garden-msg-banner">Klik area taman di atas untuk menumbuhkan bunga pertama (0 / 20) ♡</div>
  `;
  pageContainer.insertBefore(pGarden, timePage);

  // --- HAL 11: OPEN WHEN... (FIX: BEBAS UNDEFINED) ---
  const openWhenData = [
    {
      label: "Saat Kangen",
      sub: "Buka amplop ini kalau lagi kangen",
      title: "Open When You Miss Me ♡",
      body: "Heyyy, Dempul!\n\nMissing me already? WKWKWK. I know, it's hard not having someone annoying around all the time. I wish I could be there right now, talking about random things and laughing at silly jokes with you. For now, just remember that someone is always thinking about you. Don't miss me too much, okay? Save all those stories for when we finally meet again. Miss youuu!"
    },
    {
      label: "Saat Capek",
      sub: "Buka amplop ini kalau harimu berat",
      title: "Open When You're Tired ♡",
      body: "Hellooo, Dempul!\n\nTired today? Take a little break, okay? Don't push yourself too hard. You don't have to get everything right all the time. Just take things slowly and do your best. Don't forget to eat, drink water and get enough sleep. I'm always proud of you, even for the little things. Keep going, Dempul! And don't forget to smile, because being grumpy all day doesn't suit you WKWKWK."
    },
    {
      label: "Anniversary Berikutnya",
      sub: "Buka untuk merayakan hari kita lagi",
      title: "Happy Next Anniversary, Dempul! ♡",
      body: "HAPPY ANNIVERSARY, DEMPUL!\n\nAnother little chapter of our story! WKWKWK. Thank you for all the laughs, silly moments, random conversations and memories we've made together. We may not always have perfect days, but that's what makes our story special. I hope we get to experience more adventures, make more memories and celebrate many more anniversaries together. Please keep being your silly self, because that's one of the things that makes you special. Here's to more laughter, more love and more us. Love you, Dempul!"
    }
  ];
  const pOpenWhen = makePageShell("page-open-when", "Open When...", "SPECIAL ENVELOPES", "Open <em>When...</em>", "Pilih salah satu amplop di bawah sesuai keadaanmu saat ini ♡");
  const owGrid = document.createElement("div");
  owGrid.className = "envelopes-trio-grid";
  openWhenData.forEach((item, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mini-env-card";
    card.dataset.openWhenIdx = String(idx);

    const seal = document.createElement("span");
    seal.className = "mini-env-seal";
    seal.textContent = "✉";

    const bodyWrap = document.createElement("div");
    bodyWrap.className = "mini-env-body";
    const strong = document.createElement("strong");
    strong.textContent = item.label || "";
    const span = document.createElement("span");
    span.textContent = item.sub || "";
    bodyWrap.append(strong, span);

    const em = document.createElement("em");
    em.textContent = "Klik untuk buka ♡";

    card.append(seal, bodyWrap, em);
    owGrid.appendChild(card);
  });
  pOpenWhen.querySelector(".extra-stage").appendChild(owGrid);
  pageContainer.insertBefore(pOpenWhen, timePage);

  // --- HAL 12: TATA SURYA CINTA (Kue, Kado, Buket, Bunga, Love & Foto Asli Tanpa Crop) ---
  const skyMessages = [
    "1. The Stars Behind Our Little Story",
    "2. A Message Written in the Stars",
    "3. Where Our Hearts Meet the Stars",
    "4. Little Messages, Endless Feelings",
    "5. Beneath the Stars, Within My Heart",
    "6. A Constellation of Memories",
    "7. Every Star Holds a Story",
    "8. The Universe Knows About Us",
    "9. Written Between the Stars",
    "10. A Little Piece of My Heart in Every Star"
  ];
  const solarPlanets = [
    { type: "icon", icon: "🎂", x: 50, y: 20 },
    { type: "photo", src: "memory-1.webp", x: 35, y: 31 },
    { type: "icon", icon: "🎁", x: 66, y: 30 },
    { type: "photo", src: "memory-7.jpg", x: 22, y: 52 },
    { type: "icon", icon: "💐", x: 78, y: 50 },
    { type: "photo", src: "memory-4.webp", x: 37, y: 72 },
    { type: "icon", icon: "🌸", x: 64, y: 72 },
    { type: "photo", src: "memory-11.jpg", x: 15, y: 28 },
    { type: "icon", icon: "💖", x: 85, y: 27 },
    { type: "photo", src: "memory-16.jpg", x: 50, y: 85 }
  ];
  const pSky = makePageShell("page-sky", "Our Little Universe", "SOLAR SYSTEM OF US", "Tata Surya <em>Cinta Kita</em>", "Klik planet kue, kado, buket, bunga, love, dan foto kita untuk ledakan bintang & hati ✨");
  const skyBox = document.createElement("div");
  skyBox.className = "solar-sky-card";
  skyBox.innerHTML = `
    <div class="solar-orbit" style="width:140px;height:140px;"></div>
    <div class="solar-orbit" style="width:230px;height:230px;"></div>
    <div class="solar-orbit" style="width:330px;height:330px;"></div>
    <div class="solar-orbit" style="width:450px;height:450px;"></div>
    <div class="solar-sun">EKY<br>♡<br>DEMPUL</div>
  `;
  solarPlanets.forEach((planet, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "solar-planet";
    btn.style.left = `${planet.x}%`;
    btn.style.top = `${planet.y}%`;
    btn.dataset.starIdx = String(i);
    if (planet.type === "photo") {
      const frame = document.createElement("span");
      frame.className = "planet-photo-badge";
      const img = document.createElement("img");
      img.src = planet.src;
      img.alt = "Planet Kenangan";
      frame.appendChild(img);
      btn.appendChild(frame);
    } else {
      const badge = document.createElement("span");
      badge.className = "planet-icon-badge";
      badge.textContent = planet.icon;
      btn.appendChild(badge);
    }
    skyBox.appendChild(btn);
  });
  const skyBanner = document.createElement("div");
  skyBanner.className = "sky-msg-banner";
  skyBanner.id = "sky-msg-banner";
  skyBanner.textContent = "Sentuh planet mana saja di tata surya kecil kita ✨";
  pSky.querySelector(".extra-stage").append(skyBox, skyBanner);
  pageContainer.insertBefore(pSky, timePage);

  // --- HAL 13: OUR LITTLE QUIZ ---
  const quizQuestions = [
    "1. Kalau ada 5 apel terus diambil 2, sisa berapa?",
    "2. Kalau ayam berkokok di atas genteng, telurnya jatuh ke mana?",
    "3. Kalau Dempul punya 10 ribu terus dikasih 5 ribu, jadi berapa?",
    "4. Kalau aku tanya, siapa orang paling lucu, paling cantik dan paling menggemaskan?"
  ];
  const pQuiz = makePageShell("page-quiz", "Our Little Quiz", "MINI TEBAK-TEBAKAN", "Our Little <em>Quiz</em>", "Coba tebak jawaban dari 4 pertanyaan serius ini 😝");
  pQuiz.querySelector(".extra-stage").innerHTML = `
    <div class="quiz-card">
      <small class="eyebrow" id="quiz-progress">PERTANYAAN 1 / 4</small>
      <h3 class="quiz-q" id="quiz-q">${quizQuestions[0]}</h3>
      <div class="quiz-answer-box" id="quiz-answer-box" hidden>BUTET DEMPULLL WLEEE!</div>
      <div class="quiz-controls">
        <button type="button" class="primary-button" id="quiz-reveal-btn" style="width:auto;">Lihat Jawaban 😝</button>
        <button type="button" class="small-button" id="quiz-next-btn">Pertanyaan Berikutnya →</button>
      </div>
    </div>
  `;
  pageContainer.insertBefore(pQuiz, timePage);

  // --- HAL 14: OUR PROMISES ---
  const pPromise = makePageShell("page-promises", "Our Promises", "MY PROMISE TO NUNUNG", "Our <em>Promises</em>", "Janji kecil yang ingin terus kujaga selama kita berjalan bersama ♡");
  pPromise.querySelector(".extra-stage").innerHTML = `
    <div class="promises-card">
      <p>I promise I won't leave Nunung just because things get difficult, because of disagreements or because we face problems. I'll keep trying to understand, appreciate and protect what we have. I know things won't always be perfect, but I want us to keep learning and growing together.</p>
      <p>I'll accept your flaws and stay as long as there's honesty, loyalty and trust between us. But remember, I won't walk away unless you break your promises and destroy the trust we've built together. I want us to stay together not just because we love each other, but because we're both willing to protect what we have.</p>
      <div class="promise-seal-row">
        <span class="promise-seal-status" id="promise-seal-status">Tekan segel untuk mengunci janji kita ♡</span>
        <button type="button" class="primary-button" id="promise-seal-btn" style="width:auto;">Segel Janji Kita ♡</button>
      </div>
    </div>
  `;
  pageContainer.insertBefore(pPromise, timePage);

  // --- HAL 15: REASONS I ADORE YOU ---
  const reasonsItems = [
    "1. Because your smile can make my whole day better.",
    "2. Because your presence makes everything feel a little more beautiful.",
    "3. Because your silly jokes always make me laugh.",
    "4. Because you make ordinary moments feel special.",
    "5. Because I can be myself whenever I'm with you.",
    "6. Because even your smallest actions mean a lot to me.",
    "7. Because you have a way of making me smile without even trying.",
    "8. Because your voice is one of my favorite things to hear.",
    "9. Because you make me feel lucky every single day.",
    "10. Because your happiness matters to me.",
    "11. Because you have your own way of making everything better.",
    "12. Because I love listening to all your random stories.",
    "13. Because you make me feel appreciated.",
    "14. Because even when you're annoying, I still find you adorable. WKWKWK.",
    "15. Because you make me excited about little things.",
    "16. Because I can share my thoughts without being afraid of being judged.",
    "17. Because you inspire me to become a better person.",
    "18. Because every moment with you becomes a memory worth keeping.",
    "19. Because I don't need someone perfect, I just want someone like you.",
    "20. Because you're Nunung, and nobody else could ever be you.",
    "21. masihhhhh banyak lagi capek ngetikk soalny ehehhe"
  ];
  const pReasons = makePageShell("page-reasons", "Reasons I Adore You", "21 REASONS WHY", "Why I <em>Adore You</em>", "Baca perlahan satu per satu ya ayang ♡");
  pReasons.querySelector(".extra-stage").innerHTML = `
    <div class="reasons-notebook">
      <p class="reasons-intro">“butetttt pakbalki sebenarnya anjyy apa lagi pas plin plankii tpiii itu juga yang buat sayangki sama kita karena...”</p>
      <div class="reasons-tabs">
        <button type="button" class="reason-tab is-active" data-rtab="0">Poin 1–7</button>
        <button type="button" class="reason-tab" data-rtab="1">Poin 8–14</button>
        <button type="button" class="reason-tab" data-rtab="2">Poin 15–21</button>
      </div>
      <ul class="reasons-list" id="reasons-list"></ul>
    </div>
  `;
  pageContainer.insertBefore(pReasons, timePage);

  // --- HAL 16: KELILING DUNIA (PESAWAT TERBANG MEMBAWA FOTO BERDUA) ---
  const pWorld = makePageShell("page-world", "Keliling Dunia", "OUR DREAM TRIP", "Keliling Dunia <em>Dengan Butet Dempul</em>", "Klik tombol di bawah atau petanya untuk menerbangkan foto kita keliling dunia ✈♡");
  pWorld.querySelector(".extra-stage").innerHTML = `
    <div class="world-map-card">
      <div class="world-map-svg-wrap" id="world-map-wrap">
        <svg class="world-map-svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid meet">
          <g stroke="rgba(185,154,103,0.45)" stroke-width="1">
            <line x1="0" y1="90" x2="800" y2="90"/><line x1="0" y1="180" x2="800" y2="180"/><line x1="0" y1="270" x2="800" y2="270"/>
            <line x1="200" y1="0" x2="200" y2="360"/><line x1="400" y1="0" x2="400" y2="360"/><line x1="600" y1="0" x2="600" y2="360"/>
          </g>
          <g fill="#d9be9c" stroke="#9e7f5a" stroke-width="1.5">
            <path d="M75,65 Q140,45 200,85 Q215,130 165,160 Q115,155 85,120 Z"/>
            <path d="M175,180 Q225,175 245,235 Q230,305 185,320 Q160,260 175,180 Z"/>
            <path d="M350,60 Q435,45 480,95 Q440,125 370,115 Z"/>
            <path d="M365,140 Q450,135 475,215 Q440,290 390,275 Q355,210 365,140 Z"/>
            <path d="M475,65 Q640,40 715,115 Q685,185 565,180 Q495,145 475,65 Z"/>
            <path d="M585,205 Q640,210 660,235 Q615,245 585,205 Z"/>
            <path d="M625,255 Q700,245 715,295 Q665,320 620,295 Z"/>
          </g>
          <!-- Kompas Vintage -->
          <g transform="translate(70,295)" opacity="0.72" stroke="#803b48" fill="none">
            <circle cx="0" cy="0" r="22" stroke-dasharray="3,3"/>
            <path d="M0,-26 L4,-4 L26,0 L4,4 L0,26 L-4,4 L-26,0 L-4,-4 Z" fill="rgba(182,110,112,0.28)"/>
          </g>
          <!-- Rute & Pin Kota -->
          <path d="M150,110 Q280,55 415,85 T630,135 T670,265" fill="none" stroke="#803b48" stroke-width="2.2" stroke-dasharray="6,6"/>
          <circle cx="150" cy="110" r="6" fill="#803b48"/><circle cx="415" cy="85" r="6" fill="#803b48"/>
          <circle cx="630" cy="135" r="6" fill="#803b48"/><circle cx="670" cy="265" r="6" fill="#803b48"/>
        </svg>
        <div class="plane-photo-rig" id="plane-photo-rig">
          <div class="plane-trailing-polaroid">
            <img src="memory-1.webp" id="plane-photo-img" alt="Terbang bareng">
          </div>
          <span class="plane-flyer">✈️</span>
        </div>
      </div>
      <div class="map-caption-row">
        <strong id="world-status-text">Keliling Dunia Dengan Butet Dempul ♡</strong>
        <button type="button" class="primary-button" id="fly-world-btn" style="width:auto;">Terbang ke Daerah Lain ✈♡</button>
      </div>
    </div>
  `;
  pageContainer.insertBefore(pWorld, timePage);

  // --- HAL 17: 3 SURAT PERTAMA KALI ---
  const firstLettersData = [
    {
      label: "Surat ke-1",
      sub: "Pertama Kali Kenal",
      title: "Pertama Kali Kenal ♡",
      body: "masih mu ingatji pas pertama kaliki ketemu?anjyyy jujurnaa ndk ku tauko setelahmu dekat sama temku baruk tauko bilang adako di dekatku plee jujur ini ndkk tau awalnya ku liatko kek cwek bisa terus kau juga cwek yang harus ku hindari maaff ya klo nyinggung tpi jngn dluu itu awal awal krna kuliat over terbukakii bagiiiikuu naa yang ku liat, tpi karna something mu buatk tertarik sama kmuu butetttt"
    },
    {
      label: "Surat ke-2",
      sub: "Pertama Kali Jalan",
      title: "Pertama Kali Jalan ♡",
      body: "jujur pertama kaliki jalan itu gugupk ehh ndkjii kek biasajaaa sii cmn agak senang ndk tau kenapa padahl saya orangnya paling malas keluar apa lgi spend money for another women ehehhe, tpiii kagett anjrrr ada itu pas kakakmu nelpon bilngk aihh ndk jdi dehhh tpi selaluk pastikan perasaanku jdi ku utarankan pas di pantai ehhehhehhe."
    },
    {
      label: "Surat ke-3",
      sub: "Hari Jadian",
      title: "Hari Jadian Kita ♡",
      body: "jujur nungg awal awal ndk pedulik dgn hal hal yang mu lakukan pas awal pacaranki tapi dengn berjalannya waktu eeaaakk waktuji ndk relak hal yang kupunya di punya orang lain sayanggg maaff ya klo merepotkank jujur bisa lost fealing untuk itu takutk juga ovtk juga kadang numpuk jdi meledak kek bom nuklir trusss ndk mauk pisah sama kau butettttttttttttttttttttttttttttttttttt pakbal anjr iya iya oke oke fine fine itu yang nu mau pantekk pret ngokkk."
    }
  ];
  const pFirsts = makePageShell("page-firsts", "3 Surat Pertama Kali", "OUR FIRST CHAPTERS", "3 Surat <em>Pertama Kali</em>", "Buka satu per satu untuk membaca cerita jujur dari Eky ♡");
  const firstGrid = document.createElement("div");
  firstGrid.className = "envelopes-trio-grid";
  firstLettersData.forEach((item, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mini-env-card";
    card.dataset.firstIdx = String(idx);

    const seal = document.createElement("span");
    seal.className = "mini-env-seal";
    seal.textContent = "♡";
    const bodyWrap = document.createElement("div");
    bodyWrap.className = "mini-env-body";
    const strong = document.createElement("strong");
    strong.textContent = item.label || "";
    const span = document.createElement("span");
    span.textContent = item.sub || "";
    bodyWrap.append(strong, span);
    const em = document.createElement("em");
    em.textContent = "Buka surat & kejutan ✿";

    card.append(seal, bodyWrap, em);
    firstGrid.appendChild(card);
  });
  pFirsts.querySelector(".extra-stage").appendChild(firstGrid);
  pageContainer.insertBefore(pFirsts, timePage);

  // --- HAL 18: 20 SURAT BERLAPIS-LAPIS + PANAH MENUJU HATI + LATAR FOTO ---
  const nestedMessages = [
    "I love uuu sayang",
    "I love uuu so much sayang",
    "I love uuu more and more",
    "I love uuu forever sayang",
    "I love uuu endlessly",
    "I love uuu my favorite person",
    "I love uuu every single day",
    "I love uuu more than words can say",
    "I love uuu with all my heart",
    "I love uuu my happiness",
    "I love uuu today and always",
    "I love uuu beyond everything",
    "I love uuu my sweetest person",
    "I love uuu more than yesterday",
    "I love uuu without any reason",
    "I love uuu my sunshine",
    "I love uuu in every little way",
    "I love uuu endlessly sayang",
    "I love uuu and only wish u happiness",
    "I LOVE UUUUU SAYANGGGG"
  ];
  const pNested = makePageShell("page-nested", "20 Surat Berlapis", "SURAT RAHASIA 20 LAPIS", "20 Surat <em>Berlapis-Lapis</em>", "Klik amplopnya 20 kali untuk membuka semua pesan cintaku + panah hati 💘");
  pNested.querySelector(".extra-stage").innerHTML = `
    <div class="nested-letters-stage">
      <div class="nested-envelope-box" id="nested-envelope-box" role="button" tabindex="0">
        <div class="nested-bg-photo-wrap">
          <img src="memory-1.webp" id="nested-bg-img" alt="Kenangan kita">
        </div>
        <div class="nested-bg-soft-layer"></div>
        <div class="nested-foreground">
          <span class="nested-layer-badge" id="nested-layer-badge">Lapisan 0 / 20</span>
          <div class="arrow-heart-track">
            <span class="shooting-arrow" id="shooting-arrow">➳</span>
            <span class="target-heart" id="target-heart">♥</span>
          </div>
          <p class="nested-msg" id="nested-msg">Klik untuk membuka surat ke-1 ♡</p>
          <small id="nested-hint" style="color:var(--brown);">Sentuh amplop ini 20x ya sayang ♡</small>
        </div>
      </div>
      <button type="button" class="small-button" id="nested-reset-btn" hidden>↺ Ulang dari Klik ke-1</button>
    </div>
  `;
  pageContainer.insertBefore(pNested, timePage);

  /* =========================================================
     5. LOGIKA INTERAKSI HALAMAN TAMBAHAN (HAL 10–18)
  ========================================================= */
  // Hal 10: Garden
  let gardenIdx = 0;
  const gardenBox = document.getElementById("garden-box");
  const gardenMsgBanner = document.getElementById("garden-msg-banner");
  if (gardenBox) {
    gardenBox.addEventListener("click", (e) => {
      const rect = gardenBox.getBoundingClientRect();
      const x = Math.min(Math.max(((e.clientX - rect.left) / rect.width) * 100, 8), 92);
      const height = 55 + Math.random() * 80;
      const flowerColors = ["#f3d5d1", "#d9a5a0", "#b66e70", "#803b48", "#fff3e4"];
      const c = flowerColors[gardenIdx % flowerColors.length];

      const stem = document.createElement("div");
      stem.className = "garden-flower-stem";
      stem.style.left = `${x}%`;
      stem.innerHTML = `
        <svg width="46" height="${height + 34}" viewBox="0 0 46 ${height + 34}">
          <path d="M23,${height + 34} Q${20 + (Math.random() * 8 - 4)},${height / 2 + 20} 23,22" stroke="#6b8563" stroke-width="2.8" fill="none"/>
          <ellipse cx="15" cy="${height * 0.65}" rx="8" ry="4" transform="rotate(-28 15 ${height * 0.65})" fill="#7d9674"/>
          <ellipse cx="31" cy="${height * 0.55}" rx="8" ry="4" transform="rotate(28 31 ${height * 0.55})" fill="#7d9674"/>
          <g transform="translate(23,18)">
            <circle cx="0" cy="-9" r="7" fill="${c}"/><circle cx="8.5" cy="-3" r="7" fill="${c}"/>
            <circle cx="5.5" cy="7" r="7" fill="${c}"/><circle cx="-5.5" cy="7" r="7" fill="${c}"/>
            <circle cx="-8.5" cy="-3" r="7" fill="${c}"/><circle cx="0" cy="0" r="4" fill="#b99a67"/>
          </g>
        </svg>
      `;
      gardenBox.appendChild(stem);
      if (gardenBox.querySelectorAll(".garden-flower-stem").length > 26) {
        gardenBox.querySelector(".garden-flower-stem").remove();
      }
      gardenMsgBanner.textContent = gardenQuotes[gardenIdx % gardenQuotes.length];
      gardenIdx += 1;
      spawnFlyingParticles(e.clientX, e.clientY, "flowers", 16);
    });
  }

  // Hal 12: Tata Surya Cinta
  const skyBannerEl = document.getElementById("sky-msg-banner");
  document.querySelectorAll(".solar-planet").forEach((planet) => {
    planet.addEventListener("click", (e) => {
      planet.classList.add("is-lit");
      const idx = Number(planet.dataset.starIdx);
      if (skyBannerEl) skyBannerEl.textContent = skyMessages[idx];
      spawnFlyingParticles(e.clientX, e.clientY, "starBurst", 32);
    });
  });

  // Hal 13: Quiz
  let quizIdx = 0;
  const quizProg = document.getElementById("quiz-progress");
  const quizQ = document.getElementById("quiz-q");
  const quizAns = document.getElementById("quiz-answer-box");
  const quizRevBtn = document.getElementById("quiz-reveal-btn");
  const quizNextBtn = document.getElementById("quiz-next-btn");
  if (quizRevBtn && quizNextBtn) {
    quizRevBtn.addEventListener("click", (e) => {
      quizAns.hidden = false;
      spawnFlyingParticles(e.clientX, e.clientY, "loveBurst", 30);
    });
    quizNextBtn.addEventListener("click", () => {
      quizIdx = (quizIdx + 1) % quizQuestions.length;
      quizProg.textContent = `PERTANYAAN ${quizIdx + 1} / 4`;
      quizQ.textContent = quizQuestions[quizIdx];
      quizAns.hidden = true;
    });
  }

  // Hal 14: Promises Seal
  const sealBtn = document.getElementById("promise-seal-btn");
  const sealStatus = document.getElementById("promise-seal-status");
  if (sealBtn) {
    sealBtn.addEventListener("click", (e) => {
      sealStatus.textContent = "✓ Janji sudah disegel resmi dengan cinta ♡";
      sealBtn.textContent = "Tersegel ♡";
      runFlowerPageTransition(() => {}, () => {});
      spawnFlyingParticles(e.clientX, e.clientY, "loveBurst", 36);
    });
  }

  // Hal 15: Reasons Tabs
  const reasonsListEl = document.getElementById("reasons-list");
  function renderReasonsTab(tabIdx) {
    if (!reasonsListEl) return;
    const slice = reasonsItems.slice(tabIdx * 7, tabIdx * 7 + 7);
    reasonsListEl.innerHTML = "";
    slice.forEach((text) => {
      const li = document.createElement("li");
