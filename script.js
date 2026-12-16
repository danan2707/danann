document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. PASSWORD GATE (ANTI RELOAD + INTIP SANDI + PETUNJUK)
  ========================================================= */
  const gate = document.getElementById("gate");
  const gateCard = document.getElementById("gate-card");
  const gateWaxSeal = document.getElementById("gate-wax-seal");
  const site = document.getElementById("site");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordSubmitBtn = document.getElementById("password-submit-btn");
  const passwordError = document.getElementById("password-error");
  const toggleEyeBtn = document.getElementById("toggle-eye-btn");
  const shutterFlash = document.getElementById("shutter-flash");

  let wrongAttempts = 0;

  if (toggleEyeBtn && passwordInput) {
    toggleEyeBtn.addEventListener("click", () => {
      const isHidden = passwordInput.type === "password";
      passwordInput.type = isHidden ? "text" : "password";
      toggleEyeBtn.style.opacity = isHidden ? "1" : "0.7";
    });
  }

  function handleUnlockAttempt() {
    if (!passwordInput || !gate || !site) return;
    if (passwordInput.value.trim() === "112826") {
      if (passwordError) passwordError.textContent = "";
      if (gateWaxSeal) gateWaxSeal.classList.add("cracked");
      if (gateCard) gateCard.classList.add("unlocking");

      setTimeout(() => {
        gate.classList.add("gate-exit");
        site.classList.remove("site-hidden");
        if (shutterFlash) shutterFlash.classList.add("fire");

        const heroPolaroid = document.querySelector(".developing-photo");
        if (heroPolaroid) {
          heroPolaroid.classList.add("is-developing");
          setTimeout(() => heroPolaroid.classList.remove("is-developing"), 180);
        }

        try { runFlowerPageTransition(() => {}, () => {}); } catch (_) {}
        try { startWebsiteEffects(); } catch (_) {}

        setTimeout(() => { gate.style.display = "none"; }, 550);
      }, 360);
    } else {
      wrongAttempts += 1;
      if (passwordError) {
        if (wrongAttempts === 1) {
          passwordError.textContent = "Hmm masih salah nih, coba ingat tanggal spesial di bulan November ♡";
        } else if (wrongAttempts === 2) {
          passwordError.textContent = "Petunjuk: 6 angka format Bulan-Tanggal-Tahun (BBTTYY) hari jadian kita ♡";
        } else {
          passwordError.textContent = "Sedikit lagi! Tanggal 28 November 2026 dalam 6 digit angka ya ayang ♡";
        }
      }
      passwordInput.value = "";
      passwordInput.focus();
    }
  }

  if (passwordForm) passwordForm.addEventListener("submit", (e) => { e.preventDefault(); handleUnlockAttempt(); });
  if (passwordSubmitBtn) passwordSubmitBtn.addEventListener("click", handleUnlockAttempt);
  if (passwordInput) passwordInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); handleUnlockAttempt(); } });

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

      [...rowConfig.items, ...rowConfig.items, ...rowConfig.items].forEach((photo) => {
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
  try { buildVintageBackground(); } catch (err) { console.warn(err); }

  /* =========================================================
     3. BANGUN MEMORIES 1..5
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
    figure.className = `scrap-frame ${variant} photo-clickable tilt-surface`;
    figure.style.setProperty("--tilt", `${tilt}deg`);
    figure.dataset.photoIndex = String(index);

    if (variant === "frame-polaroid" || variant === "frame-ribbon") {
      const tape = document.createElement("span");
      tape.className = "frame-tape";
      tape.setAttribute("aria-hidden", "true");
      figure.appendChild(tape);
    }
    if (variant === "frame-classic") {
      const tl = document.createElement("span"); tl.className = "frame-corner tl";
      const br = document.createElement("span"); br.className = "frame-corner br";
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

  if (pageContainer && momentsPage) {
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
  }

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

  // SEMUA 10 planet tata surya memakai foto asli Anda (tanpa crop!)
  const solarPlanetsConfig = [
    { src: "memory-1.webp", rx: 85, ry: 34, speed: 0.42, angle: 0.2 },
    { src: "memory-3.webp", rx: 85, ry: 34, speed: 0.42, angle: 3.3 },
    { src: "memory-7.jpg", rx: 135, ry: 54, speed: 0.30, angle: 1.0 },
    { src: "memory-8.jpg", rx: 135, ry: 54, speed: 0.30, angle: 4.1 },
    { src: "memory-11.jpg", rx: 190, ry: 76, speed: 0.22, angle: 0.5 },
    { src: "memory-12.jpg", rx: 190, ry: 76, speed: 0.22, angle: 2.6 },
    { src: "memory-14.jpg", rx: 190, ry: 76, speed: 0.22, angle: 4.7 },
    { src: "memory-16.jpg", rx: 255, ry: 102, speed: 0.16, angle: 1.2 },
    { src: "memory-19.jpg", rx: 255, ry: 102, speed: 0.16, angle: 3.4 },
    { src: "memory-22.jpg", rx: 255, ry: 102, speed: 0.16, angle: 5.5 }
  ];

  const quizQuestions = [
    "1. Kalau ada 5 apel terus diambil 2, sisa berapa?",
    "2. Kalau ayam berkokok di atas genteng, telurnya jatuh ke mana?",
    "3. Kalau Dempul punya 10 ribu terus dikasih 5 ribu, jadi berapa?",
    "4. Kalau aku tanya, siapa orang paling lucu, paling cantik dan paling menggemaskan?"
  ];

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

  if (pageContainer && timePage) {
    // Hal 10: Garden + Kupu-Kupu
    const pGarden = makePageShell("page-garden", "Garden of Wishes", "LITTLE GARDEN", "Garden of <em>Wishes</em>", "Sentuh tamannya untuk menumbuhkan bunga, membaca 20 pesan semangat, dan memanggil kupu-kupu 🦋");
    pGarden.querySelector(".extra-stage").innerHTML = `
      <div class="garden-box" id="garden-box"><div class="garden-ground"></div></div>
      <div class="garden-message-banner" id="garden-msg-banner">Klik area taman di atas untuk menumbuhkan bunga pertama (0 / 20) ♡</div>
    `;
    pageContainer.insertBefore(pGarden, timePage);

    // Hal 11: Open When
    const pOpenWhen = makePageShell("page-open-when", "Open When...", "SPECIAL ENVELOPES", "Open <em>When...</em>", "Pilih salah satu amplop di bawah sesuai keadaanmu saat ini ♡");
    const owGrid = document.createElement("div");
    owGrid.className = "envelopes-trio-grid";
    openWhenData.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mini-env-card";
      card.dataset.openWhenIdx = String(idx);
      const seal = document.createElement("span"); seal.className = "mini-env-seal"; seal.textContent = "✉";
      const bodyWrap = document.createElement("div"); bodyWrap.className = "mini-env-body";
      const strong = document.createElement("strong"); strong.textContent = item.label || "";
      const span = document.createElement("span"); span.textContent = item.sub || "";
      bodyWrap.append(strong, span);
      const em = document.createElement("em"); em.textContent = "Klik untuk buka ♡";
      card.append(seal, bodyWrap, em);
      owGrid.appendChild(card);
    });
    pOpenWhen.querySelector(".extra-stage").appendChild(owGrid);
    pageContainer.insertBefore(pOpenWhen, timePage);

    // Hal 12: Tata Surya 3D Berputar + Banyak Bintang + Semua 10 Planet Foto Asli
    const pSky = makePageShell("page-sky", "Our Little Universe", "3D SOLAR SYSTEM OF US", "Tata Surya <em>Cinta Kita</em>", "Foto-foto kita mengorbit Matahari 3D di tengah taburan bintang — klik tiap planetnya ✨");
    const skyBox = document.createElement("div");
    skyBox.className = "solar-sky-card";
    skyBox.id = "solar-sky-card";
    skyBox.innerHTML = `
      <div class="solar-3d-plane" aria-hidden="true">
        <div class="solar-orbit" style="width:170px;height:170px;"></div>
        <div class="solar-orbit" style="width:270px;height:270px;"></div>
        <div class="solar-orbit" style="width:380px;height:380px;"></div>
        <div class="solar-orbit" style="width:510px;height:510px;"></div>
      </div>
      <div class="solar-sun">EKY<br>♡<br>DEMPUL</div>
    `;

    // Tambahkan 75 bintang berkelap-kelip di langit
    for (let s = 0; s < 75; s++) {
      const starDot = document.createElement("span");
      starDot.className = "bg-twinkle-star";
      const sz = 1.5 + Math.random() * 2.8;
      starDot.style.width = `${sz}px`;
      starDot.style.height = `${sz}px`;
      starDot.style.left = `${Math.random() * 100}%`;
      starDot.style.top = `${Math.random() * 100}%`;
      starDot.style.animationDelay = `${Math.random() * 2.5}s`;
      skyBox.appendChild(starDot);
    }

    const planetNodes = [];
    solarPlanetsConfig.forEach((planet, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "solar-planet";
      btn.dataset.starIdx = String(i);
      const frame = document.createElement("span");
      frame.className = "planet-photo-badge";
      const img = document.createElement("img");
      img.src = planet.src;
      img.alt = `Planet Kenangan ${i + 1}`;
      frame.appendChild(img);
      btn.appendChild(frame);
      skyBox.appendChild(btn);
      planetNodes.push({ el: btn, cfg: planet });
    });

    const skyBanner = document.createElement("div");
    skyBanner.className = "sky-msg-banner";
    skyBanner.id = "sky-msg-banner";
    skyBanner.textContent = "Klik salah satu foto yang mengorbit untuk melihat pesan bintang ✨";
    pSky.querySelector(".extra-stage").append(skyBox, skyBanner);
    pageContainer.insertBefore(pSky, timePage);

    // Jalankan orbit 3D berputar + bintang jatuh
    let solarPaused = false;
    skyBox.addEventListener("pointerenter", () => { solarPaused = true; });
    skyBox.addEventListener("pointerleave", () => { solarPaused = false; });

    let lastOrbitTs = performance.now();
    function animateSolarOrbit(now) {
      const dt = Math.min((now - lastOrbitTs) / 1000, 0.05);
      lastOrbitTs = now;
      const scaleFactor = window.innerWidth < 650 ? 0.56 : 1;

      if (!solarPaused && !site.classList.contains("site-hidden")) {
        planetNodes.forEach((item) => {
          item.cfg.angle += item.cfg.speed * dt;
        });
      }

      planetNodes.forEach((item) => {
        const a = item.cfg.angle;
        const x = Math.cos(a) * item.cfg.rx * scaleFactor;
        const y = Math.sin(a) * item.cfg.ry * scaleFactor;
        const depth = Math.sin(a); // -1 belakang, +1 depan
        const sc = 0.72 + ((depth + 1) / 2) * 0.44;
        item.el.style.zIndex = depth >= 0 ? "8" : "2";
        item.el.style.opacity = String(0.68 + ((depth + 1) / 2) * 0.32);
        item.el.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${sc.toFixed(3)})`;
      });

      requestAnimationFrame(animateSolarOrbit);
    }
    requestAnimationFrame(animateSolarOrbit);

    setInterval(() => {
      if (site.classList.contains("site-hidden")) return;
      const streak = document.createElement("span");
      streak.className = "shooting-star";
      streak.style.left = `${Math.random() * 55}%`;
      streak.style.top = `${10 + Math.random() * 45}%`;
      skyBox.appendChild(streak);
      setTimeout(() => streak.remove(), 1400);
    }, 3200);

    // Hal 13: Quiz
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

    // Hal 14: Promises + Segel 3D
    const pPromise = makePageShell("page-promises", "Our Promises", "MY PROMISE TO NUNUNG", "Our <em>Promises</em>", "Janji kecil yang ingin terus kujaga selama kita berjalan bersama ♡");
    pPromise.querySelector(".extra-stage").innerHTML = `
      <div class="promises-card" id="promises-card">
        <p>I promise I won't leave Nunung just because things get difficult, because of disagreements or because we face problems. I'll keep trying to understand, appreciate and protect what we have. I know things won't always be perfect, but I want us to keep learning and growing together.</p>
        <p>I'll accept your flaws and stay as long as there's honesty, loyalty and trust between us. But remember, I won't walk away unless you break your promises and destroy the trust we've built together. I want us to stay together not just because we love each other, but because we're both willing to protect what we have.</p>
        <div class="promise-seal-row">
          <span class="promise-seal-status" id="promise-seal-status">Tekan segel untuk mengunci janji kita secara 3D ♡</span>
          <button type="button" class="primary-button" id="promise-seal-btn" style="width:auto;">Segel Janji Kita ♡</button>
        </div>
      </div>
    `;
    pageContainer.insertBefore(pPromise, timePage);

    // Hal 15: Reasons (21 poin + hujan mawar 3D tiap 1 detik selama 2 detik)
    const pReasons = makePageShell("page-reasons", "Reasons I Adore You", "21 REASONS WHY", "Why I <em>Adore You</em>", "Baca perlahan satu per satu di tengah hujan mawar 3D 🌹");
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

    // Hal 16: Keliling Dunia 3D
    const pWorld = makePageShell("page-world", "Keliling Dunia", "OUR DREAM TRIP 3D", "Keliling Dunia <em>Dengan Butet Dempul</em>", "Klik peta atau tombol pesawat untuk aksi terbang 3D bersama foto kita ✈♡");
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
            <g transform="translate(70,295)" opacity="0.72" stroke="#803b48" fill="none">
              <circle cx="0" cy="0" r="22" stroke-dasharray="3,3"/>
              <path d="M0,-26 L4,-4 L26,0 L4,4 L0,26 L-4,4 L-26,0 L-4,-4 Z" fill="rgba(182,110,112,0.28)"/>
            </g>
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

    // Hal 17: 3 Surat Pertama Kali
    const pFirsts = makePageShell("page-firsts", "3 Surat Pertama Kali", "OUR FIRST CHAPTERS", "3 Surat <em>Pertama Kali</em>", "Buka satu per satu dengan animasi amplop 3D romantis ♡");
    const firstGrid = document.createElement("div");
    firstGrid.className = "envelopes-trio-grid";
    firstLettersData.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mini-env-card";
      card.dataset.firstIdx = String(idx);
      const seal = document.createElement("span"); seal.className = "mini-env-seal"; seal.textContent = "♡";
      const bodyWrap = document.createElement("div"); bodyWrap.className = "mini-env-body";
      const strong = document.createElement("strong"); strong.textContent = item.label || "";
      const span = document.createElement("span"); span.textContent = item.sub || "";
      bodyWrap.append(strong, span);
      const em = document.createElement("em"); em.textContent = "Buka surat & kejutan ✿";
      card.append(seal, bodyWrap, em);
      firstGrid.appendChild(card);
    });
    pFirsts.querySelector(".extra-stage").appendChild(firstGrid);
    pageContainer.insertBefore(pFirsts, timePage);

    // Hal 18: 20 Surat Berlapis-lapis
    const pNested = makePageShell("page-nested", "20 Surat Berlapis", "SURAT RAHASIA 20 LAPIS", "20 Surat <em>Berlapis-Lapis</em>", "Klik 20 kali dengan foto kenangan pas di bingkai + panah menuju hati 💘");
    pNested.querySelector(".extra-stage").innerHTML = `
      <div class="nested-letters-stage">
        <div class="nested-envelope-box" id="nested-envelope-box" role="button" tabindex="0">
          <div class="nested-bg-photo-wrap">
            <img src="memory-1.webp" id="nested-bg-img" alt="Kenangan kita">
          </div>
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
  }

  /* =========================================================
     5. INTERAKSI HALAMAN TAMBAHAN + KUPU-KUPU + MAWAR 3D + SEGEL 3D
  ========================================================= */
  let gardenIdx = 0;
  let butterflyEl = null;
  const gardenBox = document.getElementById("garden-box");
  const gardenMsgBanner = document.getElementById("garden-msg-banner");
  if (gardenBox && gardenMsgBanner) {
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

      if (gardenIdx >= 3 && !butterflyEl) {
        butterflyEl = document.createElement("span");
        butterflyEl.className = "garden-butterfly";
        butterflyEl.textContent = "🦋";
        butterflyEl.style.left = "50%";
        butterflyEl.style.top = "38%";
        gardenBox.appendChild(butterflyEl);
        setInterval(() => {
          if (!butterflyEl) return;
          butterflyEl.style.left = `${15 + Math.random() * 70}%`;
          butterflyEl.style.top = `${18 + Math.random() * 52}%`;
        }, 2400);
      } else if (butterflyEl) {
        butterflyEl.style.left = `${x}%`;
        butterflyEl.style.top = `${Math.max(15, 72 - height * 0.45)}%`;
      }

      spawnFlyingParticles(e.clientX, e.clientY, "flowers", 16);
    });
  }

  const skyBannerEl = document.getElementById("sky-msg-banner");
  document.querySelectorAll(".solar-planet").forEach((planet) => {
    planet.addEventListener("click", (e) => {
      planet.classList.add("is-lit");
      const idx = Number(planet.dataset.starIdx);
      if (skyBannerEl) skyBannerEl.textContent = skyMessages[idx];
      spawnFlyingParticles(e.clientX, e.clientY, "starBurst", 34);
    });
  });

  let quizIdx = 0;
  const quizProg = document.getElementById("quiz-progress");
  const quizQ = document.getElementById("quiz-q");
  const quizAns = document.getElementById("quiz-answer-box");
  const quizRevBtn = document.getElementById("quiz-reveal-btn");
  const quizNextBtn = document.getElementById("quiz-next-btn");
  if (quizRevBtn && quizNextBtn && quizProg && quizQ && quizAns) {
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

  // Hal 14: Segel Janji dengan Animasi Segel Lilin 3D
  const sealBtn = document.getElementById("promise-seal-btn");
  const sealStatus = document.getElementById("promise-seal-status");
  const promisesCard = document.getElementById("promises-card");
  const wax3DStage = document.getElementById("wax-3d-stage");
  if (sealBtn && sealStatus && promisesCard) {
    sealBtn.addEventListener("click", (e) => {
      if (wax3DStage) {
        wax3DStage.hidden = false;
        setTimeout(() => { wax3DStage.hidden = true; }, 1500);
      }
      setTimeout(() => {
        if (!promisesCard.querySelector(".promise-embossed-seal")) {
          const badge = document.createElement("span");
          badge.className = "promise-embossed-seal";
          badge.textContent = "♡";
          promisesCard.appendChild(badge);
        }
        sealStatus.textContent = "✓ Janji sudah disegel resmi dalam 3D dengan cinta ♡";
        sealBtn.textContent = "Tersegel ♡";
      }, 520);
      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 42);
    });
  }

  // Hal 15: Reasons Tabs + Hujan Emote Mawar 3D Setiap 1 Detik Selama 2 Detik
  const reasonsListEl = document.getElementById("reasons-list");
  function renderReasonsTab(tabIdx) {
    if (!reasonsListEl) return;
    const slice = reasonsItems.slice(tabIdx * 7, tabIdx * 7 + 7);
    reasonsListEl.innerHTML = "";
    slice.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      reasonsListEl.appendChild(li);
    });
  }
  renderReasonsTab(0);
  document.querySelectorAll(".reason-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".reason-tab").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderReasonsTab(Number(btn.dataset.rtab));
    });
  });

  const roseRain3DLayer = document.getElementById("rose-rain-3d-layer");
  function spawn3DRoseBatch() {
    if (!roseRain3DLayer) return;
    const count = 8;
    for (let i = 0; i < count; i++) {
      const rose = document.createElement("span");
      rose.className = "rose-3d-drop";
      rose.textContent = "🌹";
      const startX = Math.random() * window.innerWidth;
      const driftX = (Math.random() - 0.5) * 140;
      const zDepth = (Math.random() - 0.3) * 280; // Kedalaman 3D
      const size = 18 + Math.random() * 20;
      rose.style.left = `${startX}px`;
      rose.style.fontSize = `${size}px`;
      roseRain3DLayer.appendChild(rose);

      rose.animate(
        [
          { opacity: 0, transform: `translate3d(0px, -40px, ${zDepth}px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(0.75)` },
          { opacity: 1, offset: 0.15, transform: `translate3d(${driftX * 0.2}px, 18vh, ${zDepth}px) rotateX(90deg) rotateY(70deg) rotateZ(40deg) scale(1.05)` },
          { opacity: 0.9, offset: 0.85, transform: `translate3d(${driftX * 0.85}px, 85vh, ${zDepth}px) rotateX(270deg) rotateY(220deg) rotateZ(160deg) scale(1)` },
          { opacity: 0, transform: `translate3d(${driftX}px, 108vh, ${zDepth}px) rotateX(360deg) rotateY(300deg) rotateZ(220deg) scale(0.85)` }
        ],
        { duration: 2000, easing: "linear", fill: "forwards" }
      );
      setTimeout(() => rose.remove(), 2060);
    }
  }

  // Hal 16: Keliling Dunia 3D — Foto Terbang Naik Pesawat Melengkung dalam Ruang 3D
  const flyWorldBtn = document.getElementById("fly-world-btn");
  const planeRig = document.getElementById("plane-photo-rig");
  const planePhotoImg = document.getElementById("plane-photo-img");
  const worldStatus = document.getElementById("world-status-text");
  const worldWrap = document.getElementById("world-map-wrap");
  if (flyWorldBtn && planeRig && worldWrap) {
    const stops = [
      { left: "22%", top: "28%", photo: "memory-2.webp", label: "Terbang ke Amerika · Keliling Dunia Dengan Butet Dempul ♡" },
      { left: "52%", top: "22%", photo: "memory-7.jpg", label: "Terbang ke Eropa · Menikmati Sore Berdua ✈" },
      { left: "76%", top: "36%", photo: "memory-11.jpg", label: "Terbang ke Asia · Terus Mengumpulkan Kenangan 🌸" },
      { left: "81%", top: "72%", photo: "memory-16.jpg", label: "Terbang ke Australia · Selamanya Dengan Butet Dempul ♡" },
      { left: "16%", top: "52%", photo: "memory-1.webp", label: "Pulang ke Pelukanmu · Keliling Dunia Dengan Butet Dempul ♡" }
    ];
    let stopIdx = 0;
    const triggerFly = (e) => {
      const s = stops[stopIdx % stops.length];
      planeRig.classList.add("is-soaring");
      planeRig.style.left = s.left;
      planeRig.style.top = s.top;
      if (planePhotoImg) planePhotoImg.src = s.photo;
      if (worldStatus) worldStatus.textContent = s.label;
      stopIdx += 1;

      setTimeout(() => planeRig.classList.remove("is-soaring"), 950);
      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 32);
    };
    flyWorldBtn.addEventListener("click", triggerFly);
    worldWrap.addEventListener("click", triggerFly);
  }

  // Hal 18: 20 Surat Berlapis + Latar Foto Pas + Panah Menuju Hati
  const nestedBox = document.getElementById("nested-envelope-box");
  const nestedBadge = document.getElementById("nested-layer-badge");
  const nestedMsg = document.getElementById("nested-msg");
  const nestedHint = document.getElementById("nested-hint");
  const nestedResetBtn = document.getElementById("nested-reset-btn");
  const nestedBgImg = document.getElementById("nested-bg-img");
  const shootingArrow = document.getElementById("shooting-arrow");
  const targetHeart = document.getElementById("target-heart");

  let nestedClickCount = 0;
  if (nestedBox && nestedBadge && nestedMsg && nestedHint && nestedResetBtn) {
    const advanceNested = (e) => {
      if (nestedClickCount >= nestedMessages.length) return;
      const msg = nestedMessages[nestedClickCount];
      nestedClickCount += 1;
      nestedBadge.textContent = `Lapisan ${nestedClickCount} / 20`;
      nestedMsg.textContent = `“${msg}”`;

      if (nestedBgImg) nestedBgImg.src = photos[(nestedClickCount - 1) % photos.length].src;

      if (shootingArrow && targetHeart) {
        shootingArrow.classList.remove("is-flying");
        targetHeart.classList.remove("is-hit");
        void shootingArrow.offsetWidth;
        shootingArrow.classList.add("is-flying");
        setTimeout(() => targetHeart.classList.add("is-hit"), 480);
      }

      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 24);

      if (nestedClickCount < 20) {
        nestedHint.textContent = `Masih ada ${20 - nestedClickCount} lapisan lagi, klik terus ♡`;
      } else {
        nestedHint.textContent = "Semua 20 lapisan surat sudah terbuka! I LOVE UUUUU SAYANGGGG ♡";
        nestedResetBtn.hidden = false;
        runFlowerPageTransition(() => {}, () => {});
      }
    };

    nestedBox.addEventListener("click", advanceNested);
    nestedResetBtn.addEventListener("click", () => {
      nestedClickCount = 0;
      nestedBadge.textContent = "Lapisan 0 / 20";
      nestedMsg.textContent = "Klik untuk membuka surat ke-1 ♡";
      nestedHint.textContent = "Sentuh amplop ini 20x ya sayang ♡";
      nestedResetBtn.hidden = true;
      if (nestedBgImg) nestedBgImg.src = "memory-1.webp";
    });
  }

  /* =========================================================
     6. ANIMASI FOTO 3D + GOLDEN HALO + BUNGA DARI BELAKANG
  ========================================================= */
  const stage3D = document.getElementById("photo-3d-stage");
  const backdrop3D = document.getElementById("photo-3d-backdrop");
  const backFlowersLayer = document.getElementById("photo-3d-back-flowers");
  const frontFlowersLayer = document.getElementById("photo-3d-front-flowers");
  const cardSlot3D = document.getElementById("photo-3d-card-slot");
  const photoFlipBtn = document.getElementById("photo-flip-btn");
  const photoCloseBtn = document.getElementById("photo-close-btn");

  let active3DTimeout = null;
  let isPhotoAnimating = false;
  let current3DCloseFn = null;

  function createSvgFlower(size, paletteIdx) {
    const palettes = [
      ["#f3d5d1", "#d9a5a0", "#b99a67"],
      ["#e7b4b0", "#b66e70", "#d4b079"],
      ["#b66e70", "#803b48", "#e8d2a6"],
      ["#fff3e4", "#e6c6bc", "#b99a67"]
    ];
    const [outer, inner, core] = palettes[paletteIdx % palettes.length];
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "-24 -24 48 48");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));

    for (let i = 0; i < 5; i++) {
      const petal = document.createElementNS(ns, "ellipse");
      petal.setAttribute("cx", "0"); petal.setAttribute("cy", "-11");
      petal.setAttribute("rx", "7.5"); petal.setAttribute("ry", "10.5");
      petal.setAttribute("fill", i % 2 === 0 ? outer : inner);
      petal.setAttribute("opacity", "0.94");
      petal.setAttribute("transform", `rotate(${i * 72})`);
      svg.appendChild(petal);
    }
    const center = document.createElementNS(ns, "circle");
    center.setAttribute("cx", "0"); center.setAttribute("cy", "0");
    center.setAttribute("r", "4.8"); center.setAttribute("fill", core);
    svg.appendChild(center);
    return svg;
  }

  function spawn3DFlowersAroundPhoto() {
    if (!backFlowersLayer || !frontFlowersLayer) return;
    backFlowersLayer.innerHTML = "";
    frontFlowersLayer.innerHTML = "";

    const totalFlowers = 48;
    for (let i = 0; i < totalFlowers; i++) {
      const isForegroundPass = i % 3 === 0;
      const isFar = i % 4 === 1;
      const wrap = document.createElement("div");
      wrap.className = `flower-3d-item ${isFar ? "is-far" : isForegroundPass ? "is-near" : ""}`;
      const baseSize = isFar ? 22 + Math.random() * 18 : isForegroundPass ? 42 + Math.random() * 34 : 28 + Math.random() * 24;
      wrap.appendChild(createSvgFlower(baseSize, i));

      const angle = (Math.PI * 2 * i) / totalFlowers + (Math.random() - 0.5) * 0.35;
      const startRadius = 10 + Math.random() * 45;
      const endRadius = isFar ? 180 + Math.random() * 150 : isForegroundPass ? 240 + Math.random() * 260 : 200 + Math.random() * 200;
      const startX = Math.cos(angle) * startRadius;
      const startY = Math.sin(angle) * startRadius;
      const endX = Math.cos(angle) * endRadius;
      const endY = Math.sin(angle) * endRadius;
      const startZ = -120 - Math.random() * 80;
      const endZ = isForegroundPass ? 220 + Math.random() * 140 : isFar ? -40 : 80;
      const endScale = isFar ? 0.9 : isForegroundPass ? 1.55 : 1.18;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 220);
      const delay = Math.random() * 360;
      const duration = isFar ? 2400 + Math.random() * 600 : 1850 + Math.random() * 650;

      (isForegroundPass ? frontFlowersLayer : backFlowersLayer).appendChild(wrap);
      wrap.animate(
        [
          { opacity: 0, transform: `translate(-50%, -50%) translate3d(${startX}px, ${startY}px, ${startZ}px) scale(0.25) rotate(0deg)` },
          { opacity: 0.98, offset: 0.25, transform: `translate(-50%, -50%) translate3d(${(startX + endX) * 0.48}px, ${(startY + endY) * 0.48}px, ${(startZ + endZ) * 0.42}px) scale(${(0.25 + endScale) * 0.58}) rotate(${spin * 0.45}deg)` },
          { opacity: 0.92, offset: 0.65, transform: `translate(-50%, -50%) translate3d(${endX * 0.85}px, ${endY * 0.85}px, ${endZ * 0.8}px) scale(${endScale * 0.92}) rotate(${spin * 0.8}deg)` },
          { opacity: 0, transform: `translate(-50%, -50%) translate3d(${endX}px, ${endY}px, ${endZ}px) scale(${endScale}) rotate(${spin}deg)` }
        ],
        { duration, delay, easing: "cubic-bezier(0.22, 0.72, 0.24, 1)", fill: "forwards" }
      );
    }
  }

  function open3DPhoto(sourceFigure) {
    if (isPhotoAnimating || !stage3D || !cardSlot3D) return;
    isPhotoAnimating = true;

    const sourceImg = sourceFigure.querySelector("img");
    const sourceCap = sourceFigure.querySelector("figcaption");
    if (!sourceImg) { isPhotoAnimating = false; return; }

    const photoIdx = Number(sourceFigure.dataset.photoIndex || 0);
    const rect = sourceFigure.getBoundingClientRect();
    const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    const origTilt = sourceFigure.style.getPropertyValue("--tilt") || "-2deg";

    const flipWrap = document.createElement("div");
    flipWrap.className = "photo-3d-flip-wrap";

    const clone = document.createElement("figure");
    clone.className = "photo-3d-clone photo-3d-face";
    const inner = document.createElement("div");
    inner.className = "photo-frame-inner";
    inner.style.setProperty("--img-ratio", `${sourceImg.naturalWidth || 3} / ${sourceImg.naturalHeight || 4}`);
    const img = document.createElement("img");
    img.src = sourceImg.src; img.alt = sourceImg.alt;
    inner.appendChild(img);
    const cap = document.createElement("figcaption");
    cap.textContent = sourceCap ? sourceCap.textContent : "";
    clone.append(inner, cap);

    const backNote = document.createElement("div");
    backNote.className = "photo-3d-back-note photo-3d-face";
    backNote.innerHTML = `<small>MEMORI #${String(photoIdx + 1).padStart(2, "0")} · FOR DEMPUL</small><p>“i love u more than u love me”</p><span>— with lots of love, from Eky ♡</span>`;

    flipWrap.append(clone, backNote);
    cardSlot3D.innerHTML = "";
    cardSlot3D.appendChild(flipWrap);

    if (photoFlipBtn) photoFlipBtn.textContent = "✎ Balik lihat catatan";
    sourceFigure.style.visibility = "hidden";
    stage3D.hidden = false;

    requestAnimationFrame(() => {
      stage3D.classList.add("is-open");
      spawn3DFlowersAroundPhoto();
      cardSlot3D.animate(
        [
          { transform: `translate3d(${dx}px, ${dy}px, -40px) scale(0.55) rotateZ(${origTilt})`, opacity: 0.75 },
          { transform: "translate3d(0px, 0px, 140px) scale(1.06) rotateY(-4deg) rotateX(2deg) rotateZ(-2deg)", opacity: 1 }
        ],
        { duration: 620, easing: "cubic-bezier(0.2, 0.85, 0.25, 1)", fill: "forwards" }
      );
    });

    const closeFn = () => {
      if (!isPhotoAnimating) return;
      clearTimeout(active3DTimeout);
      const currentRect = sourceFigure.getBoundingClientRect();
      const rDx = currentRect.left + currentRect.width / 2 - window.innerWidth / 2;
      const rDy = currentRect.top + currentRect.height / 2 - window.innerHeight / 2;

      stage3D.classList.remove("is-open");
      const retAnim = cardSlot3D.animate(
        [
          { transform: "translate3d(0px, 0px, 140px) scale(1.06) rotateY(-4deg) rotateX(2deg) rotateZ(-2deg)", opacity: 1 },
          { transform: `translate3d(${rDx}px, ${rDy}px, 0px) scale(0.55) rotateY(0deg) rotateX(0deg) rotateZ(${origTilt})`, opacity: 0 }
        ],
        { duration: 500, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
      );

      retAnim.onfinish = () => {
        sourceFigure.style.visibility = "";
        cardSlot3D.innerHTML = "";
        if (backFlowersLayer) backFlowersLayer.innerHTML = "";
        if (frontFlowersLayer) frontFlowersLayer.innerHTML = "";
        stage3D.hidden = true;
        isPhotoAnimating = false;
        current3DCloseFn = null;
      };
    };

    current3DCloseFn = closeFn;
    const toggleFlip = (e) => {
      e.stopPropagation();
      clearTimeout(active3DTimeout);
      const flipped = flipWrap.classList.toggle("is-flipped");
      if (photoFlipBtn) photoFlipBtn.textContent = flipped ? "↺ Lihat foto depan" : "✎ Balik lihat catatan";
    };

    if (photoFlipBtn) photoFlipBtn.onclick = toggleFlip;
    clone.onclick = toggleFlip;
    backNote.onclick = toggleFlip;
    if (photoCloseBtn) photoCloseBtn.onclick = (e) => { e.stopPropagation(); closeFn(); };
    if (backdrop3D) backdrop3D.onclick = closeFn;
    active3DTimeout = setTimeout(() => { if (current3DCloseFn) current3DCloseFn(); }, 3200);
  }

  document.addEventListener("click", (event) => {
    const figure = event.target.closest(".photo-clickable");
    if (figure) open3DPhoto(figure);
  });

  // Efek 3D miring halus pada kartu/foto di desktop
  document.addEventListener("pointermove", (e) => {
    const surface = e.target.closest(".tilt-surface");
    if (!surface || window.innerWidth < 700) return;
    const rect = surface.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    surface.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.02)`;
  });
  document.addEventListener("pointerout", (e) => {
    const surface = e.target.closest(".tilt-surface");
    if (surface) surface.style.transform = "";
  });

  /* =========================================================
     7. SENTUH SEKALI → BUNGA BETERBANGAN | TAHAN LAYAR → PANCURAN CINTA
  ========================================================= */
  const touchFlowerLayer = document.getElementById("touch-flower-layer");

  function spawnFlyingParticles(x, y, mode = "flowers", amount = 14) {
    if (!touchFlowerLayer || !site || site.classList.contains("site-hidden")) return;

    const flowerPool = ["✿", "❀", "🌸", "🌺", "✧"];
    const loveExplosionPool = ["🌸", "🌺", "✿", "❀", "💘", "💘", "♡", "♥", "❤", "💖", "💘"];
    const starExplosionPool = ["★", "✦", "✧", "⭐", "♡", "♥", "💖", "✨"];
    const colors = ["#b66e70", "#d9a5a0", "#803b48", "#c87a82", "#b99a67"];

    for (let i = 0; i < amount; i++) {
      const piece = document.createElement("span");
      piece.className = "touch-fly-piece";
      const useSvg = mode === "flowers" ? i % 2 === 0 : mode === "loveBurst" && i % 4 === 0;
      const size = mode === "flowers" ? 15 + Math.random() * 17 : 18 + Math.random() * 20;

      if (useSvg) piece.appendChild(createSvgFlower(size + 6, i));
      else {
        const list = mode === "starBurst" ? starExplosionPool : mode === "loveBurst" ? loveExplosionPool : flowerPool;
        piece.textContent = list[Math.floor(Math.random() * list.length)];
        piece.style.fontSize = `${size}px`;
        piece.style.color = mode === "starBurst" && i % 2 === 0 ? "#f8dfa2" : colors[i % colors.length];
      }

      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.6;
      const distance = mode === "flowers" ? 45 + Math.random() * 125 : 90 + Math.random() * 260;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - (mode === "flowers" ? 25 : 40);
      const rot = (Math.random() - 0.5) * 280;
      const duration = mode === "flowers" ? 800 + Math.random() * 500 : 1100 + Math.random() * 700;

      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      touchFlowerLayer.appendChild(piece);

      piece.animate(
        [
          { opacity: 0, transform: "translate(-50%, -50%) scale(0.3) rotate(0deg)" },
          { opacity: 1, offset: 0.2, transform: `translate(calc(-50% + ${dx * 0.3}px), calc(-50% + ${dy * 0.3}px)) scale(1.1) rotate(${rot * 0.3}deg)` },
          { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.85) rotate(${rot}deg)` }
        ],
        { duration, easing: "cubic-bezier(0.2, 0.75, 0.3, 1)", fill: "forwards" }
      );
      setTimeout(() => piece.remove(), duration + 80);
    }
  }

  let holdTimer = null;
  let holdInterval = null;
  let holdX = 0;
  let holdY = 0;

  document.addEventListener("pointerdown", (e) => {
    if (!site || site.classList.contains("site-hidden")) return;
    holdX = e.clientX;
    holdY = e.clientY;
    spawnFlyingParticles(holdX, holdY, "flowers", 12);

    holdTimer = setTimeout(() => {
      holdInterval = setInterval(() => {
        spawnFlyingParticles(holdX, holdY, "loveBurst", 10);
      }, 150);
    }, 650);
  });

  document.addEventListener("pointermove", (e) => { holdX = e.clientX; holdY = e.clientY; });
  const stopHold = () => { clearTimeout(holdTimer); clearInterval(holdInterval); };
  document.addEventListener("pointerup", stopHold);
  document.addEventListener("pointercancel", stopHold);

  /* =========================================================
     8. CANVAS 60FPS: TRANSISI HALAMAN + HUJAN RIBUAN BUNGA 5 DETIK
  ========================================================= */
  const transitionCanvas = document.getElementById("flower-transition-canvas");
  const ctx = transitionCanvas ? transitionCanvas.getContext("2d") : null;

  function resizeTransitionCanvas() {
    if (!transitionCanvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    transitionCanvas.width = window.innerWidth * dpr;
    transitionCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeTransitionCanvas();
  window.addEventListener("resize", resizeTransitionCanvas);

  const flowerPalettes = [
    { c1: "#f5d6d0", c2: "#e8b6b1", core: "#c59f67", petals: 5 },
    { c1: "#e5ada8", c2: "#c77d80", core: "#e6cfa4", petals: 5 },
    { c1: "#fff6ea", c2: "#efd5ca", core: "#b99a67", petals: 6 },
    { c1: "#b66e70", c2: "#803b48", core: "#ebd4a2", petals: 5 },
    { c1: "#f2c4c0", c2: "#d99294", core: "#b99a67", petals: 6 }
  ];

  function drawPaintedFlower(x, y, size, rotation, alpha, palette) {
    if (!ctx) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    for (let i = 0; i < palette.petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / palette.petals);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.48, size * 0.34, size * 0.52, 0, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? palette.c1 : palette.c2;
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = palette.core;
    ctx.fill();
    ctx.restore();
  }

  function runFlowerPageTransition(onMidpoint, onComplete) {
    if (!ctx) { onMidpoint(); onComplete(); return; }
    const w = window.innerWidth;
    const h = window.innerHeight;
    const total = w < 650 ? 195 : 290;

    const particles = [];
    for (let i = 0; i < total; i++) {
      const fromCenter = i < total * 0.65;
      const angle = Math.random() * Math.PI * 2;
      const startX = fromCenter ? w * (0.35 + Math.random() * 0.3) : Math.random() * w;
      const startY = fromCenter ? h * (0.35 + Math.random() * 0.3) : Math.random() * h;
      const speed = (fromCenter ? 140 : 90) + Math.random() * 340;
      const depth = Math.random();
      particles.push({ x: startX, y: startY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 20, size: 12 + depth * 42, rot: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 4.2, delay: Math.random() * 0.22, palette: flowerPalettes[i % flowerPalettes.length] });
    }

    const totalDuration = 1150;
    const startTime = performance.now();
    let switched = false;

    function frame(now) {
      const progress = Math.min((now - startTime) / totalDuration, 1);
      ctx.clearRect(0, 0, w, h);
      if (!switched && progress >= 0.36) { switched = true; onMidpoint(); }

      for (const p of particles) {
        const localT = Math.max(0, (progress - p.delay) / (1 - p.delay));
        if (localT <= 0) continue;
        const scale = localT < 0.35 ? 0.3 + (localT / 0.35) * 0.9 : 1.2 + (localT - 0.35) * 0.25;
        const alpha = localT < 0.22 ? localT / 0.22 : localT > 0.62 ? Math.max(0, 1 - (localT - 0.62) / 0.38) : 0.94;
        drawPaintedFlower(p.x + p.vx * localT, p.y + p.vy * localT, p.size * scale, p.rot + p.vRot * localT, alpha, p.palette);
      }

      if (progress < 1) requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, w, h); onComplete(); }
    }
    requestAnimationFrame(frame);
  }

  // Hujan ribuan bunga jatuh dari atas selama 5 detik (setelah tiup lilin)
  function runTopFlowerRain(durationMs = 5000) {
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const drops = [];
    const startTime = performance.now();
    let lastTime = startTime;

    function spawnBatch(count) {
      for (let i = 0; i < count; i++) {
        drops.push({
          x: Math.random() * w,
          y: -30 - Math.random() * 80,
          vx: (Math.random() - 0.5) * 70,
          vy: 150 + Math.random() * 240,
          size: 11 + Math.random() * 22,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 4,
          palette: flowerPalettes[Math.floor(Math.random() * flowerPalettes.length)]
        });
      }
    }
    spawnBatch(120);

    function frame(now) {
      const elapsed = now - startTime;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      ctx.clearRect(0, 0, w, h);

      if (elapsed < durationMs - 600 && drops.length < 360) {
        spawnBatch(6);
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.rot += d.vRot * dt;
        const alpha = elapsed > durationMs - 800 ? Math.max(0, (durationMs - elapsed) / 800) : 0.94;
        drawPaintedFlower(d.x, d.y, d.size, d.rot, alpha, d.palette);
        if (d.y > h + 50) drops.splice(i, 1);
      }

      if (elapsed < durationMs) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }
    requestAnimationFrame(frame);
  }

  /* =========================================================
     9. NAVIGASI 19 HALAMAN + INTERVAL HUJAN MAWAR 3D HAL 15
  ========================================================= */
  const pages = Array.from(document.querySelectorAll("#page-container > .page"));
  let currentIndex = 0;
  let navigationLocked = false;
  let roseRainInterval = null;

  function syncPageEffects(activePage) {
    clearInterval(roseRainInterval);
    if (activePage && activePage.id === "page-reasons") {
      spawn3DRoseBatch();
      roseRainInterval = setInterval(spawn3DRoseBatch, 1000);
    }
  }

  pages.forEach((page, idx) => {
    const numberEl = page.querySelector(".page-number");
    if (numberEl) numberEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;

    const prevBtn = page.querySelector(".page-button.previous");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (idx > 0) goToPage(idx - 1); });

    const nextBtn = page.querySelector(".page-button.next");
    if (nextBtn) nextBtn.addEventListener("click", () => { goToPage(idx < pages.length - 1 ? idx + 1 : 0); });
  });

  function goToPage(targetIndex) {
    if (navigationLocked || targetIndex === currentIndex || targetIndex < 0 || targetIndex >= pages.length) return;
    navigationLocked = true;
    const oldPage = pages[currentIndex];
    const newPage = pages[targetIndex];
    oldPage.classList.add("leaving");

    runFlowerPageTransition(
      () => {
        oldPage.classList.remove("active", "leaving", "entering");
        newPage.classList.add("active", "entering");
        currentIndex = targetIndex;
        syncPageEffects(newPage);
      },
      () => {
        newPage.classList.remove("entering");
        navigationLocked = false;
      }
    );
  }

  /* =========================================================
     10. MODAL & AKSI 3D (AMPLOP 3D, TOPLES, KUPON, KUE 5 DETIK, BUKET 3D, BALASAN)
  ========================================================= */
  const modal = document.getElementById("interactive-modal");
  const modalBody = document.getElementById("modal-body");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseX = document.getElementById("modal-close-x");
  const env3DStage = document.getElementById("env-3d-stage");

  function openModal(htmlContent) {
    if (!modal || !modalBody) return;
    modalBody.innerHTML = htmlContent;
    modal.hidden = false;
  }
  function closeModal() {
    if (!modal || !modalBody) return;
    modal.hidden = true;
    modalBody.innerHTML = "";
  }
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (modalCloseX) modalCloseX.addEventListener("click", closeModal);

  function play3DEnvelopeThenOpen(callback) {
    if (!env3DStage) { callback(); return; }
    env3DStage.hidden = false;
    setTimeout(() => {
      env3DStage.hidden = true;
      callback();
    }, 820);
  }

  // Toples
  const jarBtn = document.getElementById("jar-btn");
  const jarDisplay = document.getElementById("jar-note-display");
  if (jarBtn) {
    jarBtn.addEventListener("click", (e) => {
      if (jarDisplay) jarDisplay.textContent = "“haii sayang i lovee uu” ♡";
      openModal(`
        <p class="modal-kicker">SURAT KECIL DARI TOPLES</p>
        <h3 class="modal-title">Untuk Dempul ♡</h3>
        <div class="modal-big-msg">“haii sayang i lovee uu”</div>
        <p class="modal-sub">Disimpan hangat dari Eky, khusus buat kamu baca hari ini ♡</p>
      `);
      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 36);
    });
  }

  // 3 Kupon
  const couponData = {
    liburan: { title: "Kupon Liburan ♡", message: "carimi di mana nanti kita gas", sub: "Siapkan tujuanmu ya ayang, tinggal bilang kita berangkat! 🚗✨" },
    peluk: { title: "Kupon Peluk ♡", message: "selamat anda kena prank", sub: "Hahaha kena prank! Tapi peluk aslinya tetap ada kok nanti pas ketemu 😝♡" },
    cerita: { title: "Kupon Cerita ♡", message: "kodongg ayangku cupcupcupcupp sinii ceritaa", sub: "Sini cerita apa saja, Eky selalu siap dengerin kamu kapan pun ♡" }
  };

  document.querySelectorAll(".coupon-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      const data = couponData[card.dataset.coupon];
      if (!data) return;
      card.classList.add("is-claimed");
      const statusEl = card.querySelector(".coupon-status");
      if (statusEl) statusEl.textContent = "Terbuka ✓ ♡";

      openModal(`
        <p class="modal-kicker">VINTAGE LOVE COUPON</p>
        <h3 class="modal-title">${data.title}</h3>
        <div class="modal-big-msg">“${data.message}”</div>
        <p class="modal-sub">${data.sub}</p>
      `);
      const cx = e.clientX || window.innerWidth / 2;
      const cy = e.clientY || window.innerHeight / 2;
      spawnFlyingParticles(cx, cy, "loveBurst", 48);
      setTimeout(() => spawnFlyingParticles(window.innerWidth * 0.25, window.innerHeight * 0.4, "loveBurst", 28), 160);
      setTimeout(() => spawnFlyingParticles(window.innerWidth * 0.75, window.innerHeight * 0.4, "loveBurst", 28), 280);
    });
  });

  // Hal 11: Open When (Amplop 3D)
  document.querySelectorAll("[data-open-when-idx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const item = openWhenData[Number(btn.dataset.openWhenIdx)];
      if (!item) return;
      const cx = e.clientX || window.innerWidth / 2;
      const cy = e.clientY || window.innerHeight / 2;
      spawnFlyingParticles(cx, cy, "loveBurst", 36);
      play3DEnvelopeThenOpen(() => {
        openModal(`
          <p class="modal-kicker">OPEN WHEN ENVELOPE</p>
          <h3 class="modal-title">${item.title}</h3>
          <div class="modal-letter-scroll" id="ow-letter-scroll"></div>
        `);
        const el = document.getElementById("ow-letter-scroll");
        if (el) el.textContent = item.body;
      });
    });
  });

  // Hal 17: 3 Surat Pertama Kali (Aksi Amplop 3D Romantis + Hujan Bunga)
  document.querySelectorAll("[data-first-idx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const item = firstLettersData[Number(btn.dataset.firstIdx)];
      if (!item) return;
      const cx = e.clientX || window.innerWidth / 2;
      const cy = e.clientY || window.innerHeight / 2;
      spawnFlyingParticles(cx, cy, "loveBurst", 44);
      play3DEnvelopeThenOpen(() => {
        openModal(`
          <p class="modal-kicker">${item.label.toUpperCase()}</p>
          <h3 class="modal-title">${item.title}</h3>
          <div class="modal-letter-scroll" id="first-letter-scroll"></div>
        `);
        const el = document.getElementById("first-letter-scroll");
        if (el) el.textContent = item.body;
        runFlowerPageTransition(() => {}, () => {});
      });
    });
  });

  // Hal 19: Tiup Lilin → Ribuan Bunga Jatuh 5 Detik + "SELAMAT ULANG TAHUN SAYANGGKUUUUUUUU"
  const cakeWishBtn = document.getElementById("cake-wish-btn");
  const bdayBanner = document.getElementById("bday-celebration-banner");
  if (cakeWishBtn) {
    cakeWishBtn.addEventListener("click", () => {
      openModal(`
        <p class="modal-kicker">HAPPY BIRTHDAY, DEMPUL!</p>
        <h3 class="modal-title">Kue Ulang Tahun Untukmu 🎂</h3>
        <div class="cake-stage">
          <svg class="cake-svg" viewBox="0 0 220 200" aria-label="Kue ulang tahun" style="cursor:pointer;">
            <ellipse cx="110" cy="175" rx="88" ry="14" fill="#e6d2b9" stroke="#b99a67" stroke-width="2"/>
            <rect x="38" y="120" width="144" height="50" rx="10" fill="#d9a5a0" stroke="#803b48" stroke-width="2"/>
            <path d="M38,132 Q56,146 74,132 T110,132 T146,132 T182,132 L182,120 L38,120 Z" fill="#fff9ed"/>
            <rect x="58" y="80" width="104" height="42" rx="8" fill="#f3d5d1" stroke="#803b48" stroke-width="2"/>
            <path d="M58,92 Q74,104 90,92 T122,92 T162,92 L162,80 L58,80 Z" fill="#fff9ed"/>
            <rect x="80" y="50" width="8" height="30" rx="2" fill="#b66e70"/>
            <rect x="106" y="45" width="8" height="35" rx="2" fill="#b99a67"/>
            <rect x="132" y="50" width="8" height="30" rx="2" fill="#803b48"/>
            <g id="cake-flames">
              <circle class="flame-glow" cx="84" cy="36" r="11" fill="rgba(255,174,66,0.35)"/>
              <circle class="flame-glow" cx="110" cy="30" r="13" fill="rgba(255,174,66,0.4)"/>
              <circle class="flame-glow" cx="136" cy="36" r="11" fill="rgba(255,174,66,0.35)"/>
              <path class="svg-flame" d="M84,28 C89,37 89,46 84,48 C79,46 79,37 84,28 Z" fill="#ff9d2e"/>
              <path class="svg-flame" d="M84,34 C86.5,39 86.5,45 84,46.5 C81.5,45 81.5,39 84,34 Z" fill="#fff199"/>
              <path class="svg-flame" d="M110,22 C115,32 115,41 110,43 C105,41 105,32 110,22 Z" fill="#ff9d2e"/>
              <path class="svg-flame" d="M110,28 C112.5,34 112.5,40 110,41.5 C107.5,40 107.5,34 110,28 Z" fill="#fff199"/>
              <path class="svg-flame" d="M136,28 C141,37 141,46 136,48 C131,46 131,37 136,28 Z" fill="#ff9d2e"/>
              <path class="svg-flame" d="M136,34 C138.5,39 138.5,45 136,46.5 C133.5,45 133.5,39 136,34 Z" fill="#fff199"/>
            </g>
            <g id="cake-smokes" hidden>
              <path class="svg-smoke" d="M84,44 Q78,32 86,20" fill="none" stroke="#a28b76" stroke-width="2.5" stroke-linecap="round"/>
              <path class="svg-smoke" d="M110,39 Q116,26 108,14" fill="none" stroke="#a28b76" stroke-width="2.5" stroke-linecap="round"/>
              <path class="svg-smoke" d="M136,44 Q130,32 138,20" fill="none" stroke="#a28b76" stroke-width="2.5" stroke-linecap="round"/>
            </g>
          </svg>
          <button type="button" class="primary-button" id="blow-candles-action">🌬️ Tiup Apinya Sekarang ♡</button>
          <p class="modal-sub" id="cake-wish-status">Klik kuenya atau tombol di atas untuk meniup lilin!</p>
        </div>
      `);

      const blowBtn = document.getElementById("blow-candles-action");
      const flames = document.getElementById("cake-flames");
      const smokes = document.getElementById("cake-smokes");
      const cakeSvgEl = modalBody.querySelector(".cake-svg");

      const triggerBlow = (e) => {
        if (flames) flames.setAttribute("hidden", "true");
        if (smokes) smokes.removeAttribute("hidden");
        spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 46);

        setTimeout(() => {
          closeModal();
          if (bdayBanner) bdayBanner.hidden = false;
          runTopFlowerRain(5000);
          setTimeout(() => {
            if (bdayBanner) bdayBanner.hidden = true;
          }, 5000);
        }, 420);
      };
      if (blowBtn) blowBtn.addEventListener("click", triggerBlow);
      if (cakeSvgEl) cakeSvgEl.addEventListener("click", triggerBlow);
    });
  }

  // Hal 19: Ambil Bunga → Buket Bunga 3D Disodorkan ke Layar
  const bouquetGiftBtn = document.getElementById("bouquet-gift-btn");
  const bouquet3DStage = document.getElementById("bouquet-3d-stage");
  const bouquet3DBackdrop = document.getElementById("bouquet-3d-backdrop");
  const bouquet3DClose = document.getElementById("bouquet-3d-close");

  if (bouquetGiftBtn && bouquet3DStage) {
    bouquetGiftBtn.addEventListener("click", (e) => {
      bouquet3DStage.hidden = false;
      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 48);
    });
    const closeBouquet3D = () => { bouquet3DStage.hidden = true; };
    if (bouquet3DBackdrop) bouquet3DBackdrop.addEventListener("click", closeBouquet3D);
    if (bouquet3DClose) bouquet3DClose.addEventListener("click", closeBouquet3D);
  }

  // Hal 19: Kartu Tulis Balasan Untuk Eky
  const replyEkyBtn = document.getElementById("reply-eky-btn");
  if (replyEkyBtn) {
    replyEkyBtn.addEventListener("click", () => {
      const saved = localStorage.getItem("butet_reply_to_eky") || "";
      openModal(`
        <p class="modal-kicker">KARTU BALASAN DEMPUL</p>
        <h3 class="modal-title">Tulis Harapan / Balasan Untuk Eky 💌</h3>
        <textarea class="reply-textarea" id="reply-textarea" placeholder="Tulis pesan manis atau harapan ulang tahunmu di sini ya ayang..."></textarea>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="primary-button" id="save-reply-btn" style="width:auto;">Simpan di Album ♡</button>
          <button type="button" class="small-button" id="copy-reply-btn">Salin Pesanku</button>
        </div>
        <p class="modal-sub" id="reply-status"></p>
      `);
      const ta = document.getElementById("reply-textarea");
      const status = document.getElementById("reply-status");
      if (ta) ta.value = saved;
      document.getElementById("save-reply-btn").addEventListener("click", (e) => {
        localStorage.setItem("butet_reply_to_eky", ta.value);
        status.textContent = "✓ Pesanmu sudah tersimpan di album ini ♡";
        spawnFlyingParticles(e.clientX, e.clientY, "loveBurst", 24);
      });
      document.getElementById("copy-reply-btn").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(ta.value);
          status.textContent = "✓ Berhasil disalin! Tinggal paste di chat Eky ♡";
        } catch {
          status.textContent = "Pilih & salin teks di kotak atas ya ♡";
        }
      });
    });
  }

  /* =========================================================
     11. HALAMAN SURAT UTAMA
  ========================================================= */
  const envelope = document.getElementById("envelope");
  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const envelopeButton = document.getElementById("envelope-button");
  const letterHeaderCompact = document.getElementById("letter-header-compact");
  const letterContent = document.getElementById("letter-content");

  const sheet1 = document.getElementById("letter-sheet-1");
  const sheet2 = document.getElementById("letter-sheet-2");
  const prevSheetBtn = document.getElementById("letter-prev-sheet");
  const nextSheetBtn = document.getElementById("letter-next-sheet");
  const sheetIndicator = document.getElementById("letter-sheet-indicator");
  const closeLetterBtn = document.getElementById("letter-close-btn");

  function setLetterSheet(sheetNumber) {
    if (!sheet1 || !sheet2 || !prevSheetBtn || !nextSheetBtn || !sheetIndicator) return;
    const isFirst = sheetNumber === 1;
    sheet1.hidden = !isFirst;
    sheet2.hidden = isFirst;
    prevSheetBtn.disabled = isFirst;
    nextSheetBtn.disabled = !isFirst;
    sheetIndicator.textContent = `Halaman ${sheetNumber} / 2`;
  }

  function openLetter() {
    if (!envelope) return;
    envelope.classList.add("opened");
    setTimeout(() => {
      if (envelopeWrapper) envelopeWrapper.hidden = true;
      if (letterHeaderCompact) letterHeaderCompact.hidden = true;
      if (letterContent) letterContent.hidden = false;
      setLetterSheet(1);
    }, 520);
  }

  function closeLetter() {
    if (letterContent) letterContent.hidden = true;
    if (envelopeWrapper) envelopeWrapper.hidden = false;
    if (letterHeaderCompact) letterHeaderCompact.hidden = false;
    if (envelope) envelope.classList.remove("opened");
  }

  if (envelopeButton) envelopeButton.addEventListener("click", openLetter);
  if (envelope) {
    envelope.addEventListener("click", openLetter);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }
    });
  }
  if (prevSheetBtn) prevSheetBtn.addEventListener("click", () => setLetterSheet(1));
  if (nextSheetBtn) nextSheetBtn.addEventListener("click", () => setLetterSheet(2));
  if (closeLetterBtn) closeLetterBtn.addEventListener("click", closeLetter);

  /* =========================================================
     12. PEMUTAR MUSIK + NOT MUSIK MENGAPUNG + CANDLELIGHT MODE
  ========================================================= */
  const candleToggle = document.getElementById("candle-toggle");
  if (candleToggle) candleToggle.addEventListener("click", () => document.body.classList.toggle("candlelight-mode"));

  const audio = document.getElementById("audio");
  const globalPlay = document.getElementById("global-play");
  const audioPlay = document.getElementById("audio-play");
  const songArtCard = document.getElementById("song-art-card");
  const songNotesEmitter = document.getElementById("song-notes-emitter");

  const globalProgress = document.getElementById("global-progress");
  const audioProgress = document.getElementById("audio-progress");
  const globalSeek = document.getElementById("global-seek");
  const audioSeek = document.getElementById("audio-seek");

  const currentTimeEl = document.getElementById("current-time");
  const durationEl = document.getElementById("duration");
  const audioCurrentEl = document.getElementById("audio-current");
  const audioDurationEl = document.getElementById("audio-duration");

  const lyricRotator = document.getElementById("lyric-rotator");
  const lyricsList = [
    "“Take me home, I'm fallin', love me long, I'm rollin'…”",
    "“Want you to the bone, want you to the bone…”",
    "“Would you just take me home? Would you just love me long?”"
  ];
  let lyricIdx = 0;

  setInterval(() => {
    if (audio && !audio.paused) {
      if (lyricRotator) {
        lyricIdx = (lyricIdx + 1) % lyricsList.length;
        lyricRotator.textContent = lyricsList[lyricIdx];
      }
    }
  }, 5500);

  // Keluarkan not musik ♪ ♫ mengapung saat lagu berputar
  setInterval(() => {
    if (audio && !audio.paused && songNotesEmitter && pages[currentIndex]?.id === "page-song") {
      const note = document.createElement("span");
      note.className = "floating-music-note";
      note.textContent = ["♪", "♫", "✿", "♡"][Math.floor(Math.random() * 4)];
      note.style.left = `${20 + Math.random() * 60}%`;
      songNotesEmitter.appendChild(note);
      setTimeout(() => note.remove(), 2250);
    }
  }, 950);

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function updateMusicUI() {
    if (!audio) return;
    const isPlaying = !audio.paused;
    const icon = isPlaying ? "Ⅱ" : "▶";
    if (globalPlay) globalPlay.textContent = icon;
    if (audioPlay) audioPlay.textContent = icon;
    if (songArtCard) songArtCard.classList.toggle("is-playing", isPlaying);
  }

  async function toggleMusic() {
    if (!audio) return;
    if (audio.paused) {
      try { await audio.play(); } catch (err) { console.warn("Audio belum bisa diputar:", err); }
    } else {
      audio.pause();
    }
    updateMusicUI();
  }

  function seekAudio(event, barElement) {
    if (!audio || !audio.duration || !barElement) return;
    const rect = barElement.getBoundingClientRect();
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = ratio * audio.duration;
  }

  if (globalPlay) globalPlay.addEventListener("click", toggleMusic);
  if (audioPlay) audioPlay.addEventListener("click", toggleMusic);
  if (globalSeek) globalSeek.addEventListener("click", (e) => seekAudio(e, globalSeek));
  if (audioSeek) audioSeek.addEventListener("click", (e) => seekAudio(e, audioSeek));

  if (audio) {
    audio.addEventListener("play", updateMusicUI);
    audio.addEventListener("pause", updateMusicUI);
    audio.addEventListener("loadedmetadata", () => {
      const dur = formatTime(audio.duration);
      if (durationEl) durationEl.textContent = dur;
      if (audioDurationEl) audioDurationEl.textContent = dur;
    });

    audio.addEventListener("timeupdate", () => {
      const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      if (globalProgress) globalProgress.style.width = `${pct}%`;
      if (audioProgress) audioProgress.style.width = `${pct}%`;
      const cur = formatTime(audio.currentTime);
      if (currentTimeEl) currentTimeEl.textContent = cur;
      if (audioCurrentEl) audioCurrentEl.textContent = cur;
    });
  }

  /* =========================================================
     13. OUR TIME — HITUNG TANGGAL SPESIAL
  ========================================================= */
  const bdayAgeEl = document.getElementById("bday-age");
  const bdayCountdownEl = document.getElementById("bday-countdown");
  const annivElapsedEl = document.getElementById("anniv-elapsed");
  const annivCountdownEl = document.getElementById("anniv-countdown");

  function updateOurTime() {
    if (!bdayAgeEl || !bdayCountdownEl || !annivElapsedEl || !annivCountdownEl) return;
    const now = new Date();
    const birthDate = new Date(2006, 8, 17, 0, 0, 0);
    let years = now.getFullYear() - birthDate.getFullYear();
    const hadBirthday = now.getMonth() > 8 || (now.getMonth() === 8 && now.getDate() >= 17);
    if (!hadBirthday) years -= 1;

    const totalDaysAlive = Math.floor((now - birthDate) / (1000 * 60 * 60 * 24));
    bdayAgeEl.textContent = `${years} Tahun · ${totalDaysAlive.toLocaleString("id-ID")} Hari Bersinar`;

    let nextBday = new Date(now.getFullYear(), 8, 17, 0, 0, 0);
    if (now >= nextBday) nextBday = new Date(now.getFullYear() + 1, 8, 17, 0, 0, 0);
    const daysToBday = Math.ceil((nextBday - now) / (1000 * 60 * 60 * 24));
    bdayCountdownEl.textContent =
      now.getMonth() === 8 && now.getDate() === 17
        ? "Selamat ulang tahun hari ini, Dempul! ♡"
        : `${daysToBday} hari lagi menuju 17 September berikutnya`;

    const annivDate = new Date(2026, 10, 28, 0, 0, 0);
    const diffMs = now - annivDate;
    const absMs = Math.abs(diffMs);
    const days = Math.floor(absMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absMs / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((absMs / (1000 * 60)) % 60);
    const secs = Math.floor((absMs / 1000) % 60);

    annivElapsedEl.textContent = `${days} Hari · ${String(hours).padStart(2, "0")}j ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}d`;

    if (diffMs >= 0) {
      let nextAnniv = new Date(now.getFullYear(), 10, 28, 0, 0, 0);
      if (now >= nextAnniv) nextAnniv = new Date(now.getFullYear() + 1, 10, 28, 0, 0, 0);
      const daysToAnniv = Math.ceil((nextAnniv - now) / (1000 * 60 * 60 * 24));
      annivCountdownEl.textContent = `${daysToAnniv} hari lagi menuju anniversary berikutnya ♡`;
    } else {
      annivCountdownEl.textContent = "Menuju tanggal jadian 28 November 2026 ♡";
    }
  }

  updateOurTime();
  setInterval(updateOurTime, 1000);

  /* =========================================================
     14. EFEK LATAR: DEBU CAHAYA EMAS, HATI & KELOPAK BUNGA
  ========================================================= */
  function createDustMote() {
    const container = document.getElementById("dust-layer");
    if (!container) return;
    const mote = document.createElement("span");
    mote.className = "dust-mote";
    const size = 3 + Math.random() * 5;
    mote.style.width = `${size}px`;
    mote.style.height = `${size}px`;
    mote.style.left = `${Math.random() * 100}%`;
    mote.style.top = `${Math.random() * 100}%`;
    mote.style.animationDuration = `${6 + Math.random() * 6}s`;
    mote.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
    mote.style.setProperty("--dy", `${-30 - Math.random() * 70}px`);
    container.appendChild(mote);
    setTimeout(() => mote.remove(), 12500);
  }

  function createFloatingHeart() {
    const container = document.getElementById("floating-hearts");
    if (!container) return;
    const heart = document.createElement("span");
    heart.className = "heart-float";
    heart.textContent = ["♡", "♥", "✿", "✧"][Math.floor(Math.random() * 4)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 15}px`;
    heart.style.animationDuration = `${9 + Math.random() * 7}s`;
    heart.style.setProperty("--drift", `${Math.random() * 90 - 45}px`);
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 17000);
  }

  function createPetal() {
    const container = document.getElementById("petal-layer");
    if (!container) return;
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = ["✿", "❀", "✧"][Math.floor(Math.random() * 3)];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${12 + Math.random() * 13}px`;
    petal.style.animationDuration = `${10 + Math.random() * 8}s`;
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 19000);
  }

  function startWebsiteEffects() {
    for (let i = 0; i < 6; i++) setTimeout(createDustMote, i * 350);
    for (let i = 0; i < 4; i++) {
      setTimeout(createFloatingHeart, i * 450);
      setTimeout(createPetal, i * 550);
    }
    setInterval(createDustMote, 1100);
    setInterval(createFloatingHeart, 2100);
    setInterval(createPetal, 2500);
  }
});
