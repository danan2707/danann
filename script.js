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

  // Pembagian 26 foto ke 5 halaman Memories (6 + 6 + 5 + 5 + 4 = 26)
  const memoryChunks = [
    { start: 0, count: 6, subtitle: "Babak awal kenangan kita yang selalu hangat diingat." },
    { start: 6, count: 6, subtitle: "Potongan hari-hari kecil yang selalu bikin senyum." },
    { start: 12, count: 5, subtitle: "Cerita sederhana yang selalu punya tempat istimewa." },
    { start: 17, count: 5, subtitle: "Momen-momen manis yang tidak ingin kulupakan." },
    { start: 22, count: 4, subtitle: "Lembaran terakhir album ini, sebelum banyak cerita baru lagi." }
  ];

  const frameVariants = [
    "frame-polaroid",
    "frame-classic",
    "frame-floral",
    "frame-lace",
    "frame-stamp",
    "frame-ribbon"
  ];
  const tilts = [-3.2, 2.4, -1.8, 3.1, -2.5, 1.9];

  function applyImageAspectRatio(figure, img) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (!w || !h) return;

    const inner = figure.querySelector(".photo-frame-inner");
    if (inner) {
      inner.style.setProperty("--img-ratio", `${w} / ${h}`);
    }

    figure.classList.remove("is-portrait", "is-landscape", "is-square");
    const ratio = w / h;
    if (ratio > 1.08) {
      figure.classList.add("is-landscape");
    } else if (ratio < 0.92) {
      figure.classList.add("is-portrait");
    } else {
      figure.classList.add("is-square");
    }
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

    if (img.complete && img.naturalWidth) {
      applyImageAspectRatio(figure, img);
    }

    return figure;
  }

  // Bangun halaman Memories 1 .. Memories 5 tepat setelah Home
  const pageContainer = document.getElementById("page-container");
  const momentsPage = document.getElementById("page-moments");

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
    const slice = photos.slice(chunk.start, chunk.start + chunk.count);
    slice.forEach((photo, localIdx) => {
      gallery.appendChild(createScrapPhotoCard(photo, chunk.start + localIdx));
    });

    pageContainer.insertBefore(section, momentsPage);
  });

  const homeImg = document.querySelector("#page-home .hero-photo img");
  const homeFig = document.querySelector("#page-home .hero-photo");
  if (homeImg && homeFig) {
    if (homeImg.complete && homeImg.naturalWidth) {
      applyImageAspectRatio(homeFig, homeImg);
    } else {
      homeImg.addEventListener("load", () => applyImageAspectRatio(homeFig, homeImg));
    }
  }

  /* =========================================================
     3. ANIMASI FOTO 3D + BUNGA DARI BELAKANG + BALIK SEMUA FOTO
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
      petal.setAttribute("cx", "0");
      petal.setAttribute("cy", "-11");
      petal.setAttribute("rx", "7.5");
      petal.setAttribute("ry", "10.5");
      petal.setAttribute("fill", i % 2 === 0 ? outer : inner);
      petal.setAttribute("opacity", "0.94");
      petal.setAttribute("transform", `rotate(${i * 72})`);
      svg.appendChild(petal);
    }
    const center = document.createElementNS(ns, "circle");
    center.setAttribute("cx", "0");
    center.setAttribute("cy", "0");
    center.setAttribute("r", "4.8");
    center.setAttribute("fill", core);
    svg.appendChild(center);

    return svg;
  }

  function spawn3DFlowersAroundPhoto() {
    backFlowersLayer.innerHTML = "";
    frontFlowersLayer.innerHTML = "";

    const totalFlowers = 48;
    for (let i = 0; i < totalFlowers; i++) {
      const isForegroundPass = i % 3 === 0;
      const isFar = i % 4 === 1;

      const wrap = document.createElement("div");
      wrap.className = `flower-3d-item ${isFar ? "is-far" : isForegroundPass ? "is-near" : ""}`;

      const baseSize = isFar
        ? 22 + Math.random() * 18
        : isForegroundPass
          ? 42 + Math.random() * 34
          : 28 + Math.random() * 24;

      wrap.appendChild(createSvgFlower(baseSize, i));

      const angle = (Math.PI * 2 * i) / totalFlowers + (Math.random() - 0.5) * 0.35;
      const startRadius = 10 + Math.random() * 45;
      const endRadius = isFar
        ? 180 + Math.random() * 150
        : isForegroundPass
          ? 240 + Math.random() * 260
          : 200 + Math.random() * 200;

      const startX = Math.cos(angle) * startRadius;
      const startY = Math.sin(angle) * startRadius;
      const endX = Math.cos(angle) * endRadius;
      const endY = Math.sin(angle) * endRadius;

      const startZ = -120 - Math.random() * 80;
      const endZ = isForegroundPass ? 220 + Math.random() * 140 : isFar ? -40 : 80;

      const startScale = 0.25;
      const endScale = isFar ? 0.9 : isForegroundPass ? 1.55 : 1.18;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 220);
      const delay = Math.random() * 360;
      const duration = isFar ? 2400 + Math.random() * 600 : 1850 + Math.random() * 650;

      const targetContainer = isForegroundPass ? frontFlowersLayer : backFlowersLayer;
      targetContainer.appendChild(wrap);

      wrap.animate(
        [
          {
            opacity: 0,
            transform: `translate(-50%, -50%) translate3d(${startX}px, ${startY}px, ${startZ}px) scale(${startScale}) rotate(0deg)`
          },
          {
            opacity: 0.98,
            offset: 0.25,
            transform: `translate(-50%, -50%) translate3d(${(startX + endX) * 0.48}px, ${(startY + endY) * 0.48}px, ${(startZ + endZ) * 0.42}px) scale(${(startScale + endScale) * 0.58}) rotate(${spin * 0.45}deg)`
          },
          {
            opacity: 0.92,
            offset: 0.65,
            transform: `translate(-50%, -50%) translate3d(${endX * 0.85}px, ${endY * 0.85}px, ${endZ * 0.8}px) scale(${endScale * 0.92}) rotate(${spin * 0.8}deg)`
          },
          {
            opacity: 0,
            transform: `translate(-50%, -50%) translate3d(${endX}px, ${endY}px, ${endZ}px) scale(${endScale}) rotate(${spin}deg)`
          }
        ],
        {
          duration,
          delay,
          easing: "cubic-bezier(0.22, 0.72, 0.24, 1)",
          fill: "forwards"
        }
      );
    }
  }

  function open3DPhoto(sourceFigure) {
    if (isPhotoAnimating) return;
    isPhotoAnimating = true;

    const sourceImg = sourceFigure.querySelector("img");
    const sourceCap = sourceFigure.querySelector("figcaption");
    if (!sourceImg) {
      isPhotoAnimating = false;
      return;
    }

    const photoIdx = Number(sourceFigure.dataset.photoIndex || 0);

    const rect = sourceFigure.getBoundingClientRect();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const dx = rect.left + rect.width / 2 - centerX;
    const dy = rect.top + rect.height / 2 - centerY;
    const origTilt = sourceFigure.style.getPropertyValue("--tilt") || "-2deg";

    const flipWrap = document.createElement("div");
    flipWrap.className = "photo-3d-flip-wrap";

    const clone = document.createElement("figure");
    clone.className = "photo-3d-clone photo-3d-face";

    const inner = document.createElement("div");
    inner.className = "photo-frame-inner";
    const w = sourceImg.naturalWidth || 3;
    const h = sourceImg.naturalHeight || 4;
    inner.style.setProperty("--img-ratio", `${w} / ${h}`);

    const img = document.createElement("img");
    img.src = sourceImg.src;
    img.alt = sourceImg.alt;
    inner.appendChild(img);

    const cap = document.createElement("figcaption");
    cap.textContent = sourceCap ? sourceCap.textContent : "";
    clone.append(inner, cap);

    // Bagian belakang SEMUA 26 foto bertuliskan "i love u more than u love me"
    const backNote = document.createElement("div");
    backNote.className = "photo-3d-back-note photo-3d-face";
    backNote.innerHTML = `
      <small>MEMORI #${String(photoIdx + 1).padStart(2, "0")} · FOR DEMPUL</small>
      <p>“i love u more than u love me”</p>
      <span>— with lots of love, from Eky ♡</span>
    `;

    flipWrap.append(clone, backNote);
    cardSlot3D.innerHTML = "";
    cardSlot3D.appendChild(flipWrap);

    photoFlipBtn.textContent = "✎ Balik lihat catatan";
    sourceFigure.style.visibility = "hidden";
    stage3D.hidden = false;

    requestAnimationFrame(() => {
      stage3D.classList.add("is-open");
      spawn3DFlowersAroundPhoto();

      cardSlot3D.animate(
        [
          {
            transform: `translate3d(${dx}px, ${dy}px, -40px) scale(0.55) rotateZ(${origTilt})`,
            opacity: 0.75
          },
          {
            transform: "translate3d(0px, 0px, 140px) scale(1.06) rotateY(-4deg) rotateX(2deg) rotateZ(-2deg)",
            opacity: 1
          }
        ],
        {
          duration: 620,
          easing: "cubic-bezier(0.2, 0.85, 0.25, 1)",
          fill: "forwards"
        }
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
          {
            transform: "translate3d(0px, 0px, 140px) scale(1.06) rotateY(-4deg) rotateX(2deg) rotateZ(-2deg)",
            opacity: 1
          },
          {
            transform: `translate3d(${rDx}px, ${rDy}px, 0px) scale(0.55) rotateY(0deg) rotateX(0deg) rotateZ(${origTilt})`,
            opacity: 0
          }
        ],
        {
          duration: 500,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          fill: "forwards"
        }
      );

      retAnim.onfinish = () => {
        sourceFigure.style.visibility = "";
        cardSlot3D.innerHTML = "";
        backFlowersLayer.innerHTML = "";
        frontFlowersLayer.innerHTML = "";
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
      photoFlipBtn.textContent = flipped ? "↺ Lihat foto depan" : "✎ Balik lihat catatan";
    };

    photoFlipBtn.onclick = toggleFlip;
    clone.onclick = toggleFlip;
    backNote.onclick = toggleFlip;
    photoCloseBtn.onclick = (e) => {
      e.stopPropagation();
      closeFn();
    };
    backdrop3D.onclick = closeFn;

    active3DTimeout = setTimeout(() => {
      if (current3DCloseFn) current3DCloseFn();
    }, 3200);
  }

  document.addEventListener("click", (event) => {
    const figure = event.target.closest(".photo-clickable");
    if (figure) {
      open3DPhoto(figure);
    }
  });

  /* =========================================================
     4. SENTUH / KLIK LAYAR DI MANA SAJA → BUNGA BETERBANGAN
  ========================================================= */
  const touchFlowerLayer = document.getElementById("touch-flower-layer");

  function spawnFlyingParticles(x, y, mode = "flowers", amount = 14) {
    if (!touchFlowerLayer || site.classList.contains("site-hidden")) return;

    const flowerPool = ["✿", "❀", "🌸", "🌺", "✧"];
    const loveExplosionPool = ["🌸", "🌺", "✿", "❀", "💘", "💘", "♡", "♥", "❤", "💖", "💘"];
    const colors = ["#b66e70", "#d9a5a0", "#803b48", "#c87a82", "#b99a67"];

    for (let i = 0; i < amount; i++) {
      const piece = document.createElement("span");
      piece.className = "touch-fly-piece";

      const useSvg = mode === "flowers" ? i % 2 === 0 : i % 4 === 0;
      const size = mode === "loveBurst" ? 18 + Math.random() * 20 : 15 + Math.random() * 17;

      if (useSvg) {
        piece.appendChild(createSvgFlower(size + 6, i));
      } else {
        const list = mode === "loveBurst" ? loveExplosionPool : flowerPool;
        piece.textContent = list[Math.floor(Math.random() * list.length)];
        piece.style.fontSize = `${size}px`;
        piece.style.color = colors[i % colors.length];
      }

      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.6;
      const distance = mode === "loveBurst"
        ? 90 + Math.random() * 260
        : 45 + Math.random() * 125;

      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - (mode === "loveBurst" ? 40 : 25);
      const rot = (Math.random() - 0.5) * 280;
      const duration = mode === "loveBurst" ? 1100 + Math.random() * 700 : 800 + Math.random() * 500;

      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      touchFlowerLayer.appendChild(piece);

      piece.animate(
        [
          { opacity: 0, transform: "translate(-50%, -50%) scale(0.3) rotate(0deg)" },
          { opacity: 1, offset: 0.2, transform: `translate(calc(-50% + ${dx * 0.3}px), calc(-50% + ${dy * 0.3}px)) scale(1.1) rotate(${rot * 0.3}deg)` },
          { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.85) rotate(${rot}deg)` }
        ],
        {
          duration,
          easing: "cubic-bezier(0.2, 0.75, 0.3, 1)",
          fill: "forwards"
        }
      );

      setTimeout(() => piece.remove(), duration + 80);
    }
  }

  // Setiap kali layar disentuh/diklik di mana saja, muncul bunga beterbangan
  document.addEventListener("pointerdown", (e) => {
    if (!site.classList.contains("site-hidden")) {
      spawnFlyingParticles(e.clientX, e.clientY, "flowers", 12);
    }
  });

  /* =========================================================
     5. TRANSISI PERPINDAHAN HALAMAN: RIBUAN BUNGA (CANVAS 60FPS)
  ========================================================= */
  const transitionCanvas = document.getElementById("flower-transition-canvas");
  const ctx = transitionCanvas.getContext("2d");

  function resizeTransitionCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    transitionCanvas.width = window.innerWidth * dpr;
    transitionCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeTransitionCanvas();
  window.addEventListener("resize", resizeTransitionCanvas);

  function drawPaintedFlower(x, y, size, rotation, alpha, palette) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotation);

    const petals = palette.petals;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petals);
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
    const w = window.innerWidth;
    const h = window.innerHeight;
    const total = w < 650 ? 195 : 290;

    const palettes = [
      { c1: "#f5d6d0", c2: "#e8b6b1", core: "#c59f67", petals: 5 },
      { c1: "#e5ada8", c2: "#c77d80", core: "#e6cfa4", petals: 5 },
      { c1: "#fff6ea", c2: "#efd5ca", core: "#b99a67", petals: 6 },
      { c1: "#b66e70", c2: "#803b48", core: "#ebd4a2", petals: 5 },
      { c1: "#f2c4c0", c2: "#d99294", core: "#b99a67", petals: 6 }
    ];

    const particles = [];
    for (let i = 0; i < total; i++) {
      const fromCenter = i < total * 0.65;
      const angle = Math.random() * Math.PI * 2;
      const startX = fromCenter ? w * (0.35 + Math.random() * 0.3) : Math.random() * w;
      const startY = fromCenter ? h * (0.35 + Math.random() * 0.3) : Math.random() * h;
      const speed = (fromCenter ? 140 : 90) + Math.random() * 340;
      const depth = Math.random();

      particles.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        size: 12 + depth * 42,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 4.2,
        delay: Math.random() * 0.22,
        palette: palettes[i % palettes.length]
      });
    }

    const totalDuration = 1150;
    const startTime = performance.now();
    let switched = false;

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);

      ctx.clearRect(0, 0, w, h);

      if (!switched && progress >= 0.36) {
        switched = true;
        onMidpoint();
      }

      for (const p of particles) {
        const localT = Math.max(0, (progress - p.delay) / (1 - p.delay));
        if (localT <= 0) continue;

        const px = p.x + p.vx * localT;
        const py = p.y + p.vy * localT;
        const scale = localT < 0.35 ? 0.3 + (localT / 0.35) * 0.9 : 1.2 + (localT - 0.35) * 0.25;
        const alpha =
          localT < 0.22
            ? localT / 0.22
            : localT > 0.62
              ? Math.max(0, 1 - (localT - 0.62) / 0.38)
              : 0.94;

        drawPaintedFlower(px, py, p.size * scale, p.rot + p.vRot * localT, alpha, p.palette);
      }

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
        onComplete();
      }
    }

    requestAnimationFrame(frame);
  }

  /* =========================================================
     6. NAVIGASI HALAMAN SEQUENTIAL
  ========================================================= */
  const pages = Array.from(document.querySelectorAll("#page-container > .page"));
  let currentIndex = 0;
  let navigationLocked = false;

  pages.forEach((page, idx) => {
    const numberEl = page.querySelector(".page-number");
    if (numberEl) {
      numberEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;
    }

    const prevBtn = page.querySelector(".page-button.previous");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (idx > 0) goToPage(idx - 1);
      });
    }

    const nextBtn = page.querySelector(".page-button.next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const target = idx < pages.length - 1 ? idx + 1 : 0;
        goToPage(target);
      });
    }
  });

  function goToPage(targetIndex) {
    if (navigationLocked || targetIndex === currentIndex || targetIndex < 0 || targetIndex >= pages.length) {
      return;
    }

    navigationLocked = true;
    const oldPage = pages[currentIndex];
    const newPage = pages[targetIndex];

    oldPage.classList.add("leaving");

    runFlowerPageTransition(
      () => {
        oldPage.classList.remove("active", "leaving", "entering");
        newPage.classList.add("active", "entering");
        currentIndex = targetIndex;
      },
      () => {
        newPage.classList.remove("entering");
        navigationLocked = false;
      }
    );
  }

  /* =========================================================
     7. MODAL INTERAKTIF (TOPLES, 3 KUPON, KUE ULTAH, BUKET BUNGA)
  ========================================================= */
  const modal = document.getElementById("interactive-modal");
  const modalBody = document.getElementById("modal-body");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseX = document.getElementById("modal-close-x");

  function openModal(htmlContent) {
    modalBody.innerHTML = htmlContent;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    modalBody.innerHTML = "";
  }

  modalBackdrop.addEventListener("click", closeModal);
  modalCloseX.addEventListener("click", closeModal);

  // A. Toples Surat → "haii sayang i lovee uu"
  const jarBtn = document.getElementById("jar-btn");
  const jarDisplay = document.getElementById("jar-note-display");

  if (jarBtn) {
    jarBtn.addEventListener("click", (e) => {
      if (jarDisplay) {
        jarDisplay.textContent = "“haii sayang i lovee uu” ♡";
      }
      openModal(`
        <p class="modal-kicker">SURAT KECIL DARI TOPLES</p>
        <h3 class="modal-title">Untuk Dempul ♡</h3>
        <div class="modal-big-msg">“haii sayang i lovee uu”</div>
        <p class="modal-sub">Disimpan hangat dari Eky, khusus buat kamu baca hari ini ♡</p>
      `);
      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 36);
    });
  }

  // B. 3 Kupon Cinta + Ledakan Banyak Bunga, Panah Hati & Love
  const couponData = {
    liburan: {
      title: "Kupon Liburan ♡",
      message: "carimi di mana nanti kita gas",
      sub: "Siapkan tujuanmu ya ayang, tinggal bilang kita berangkat! 🚗✨"
    },
    peluk: {
      title: "Kupon Peluk ♡",
      message: "selamat anda kena prank",
      sub: "Hahaha kena prank! Tapi peluk aslinya tetap ada kok nanti pas ketemu 😝♡"
    },
    cerita: {
      title: "Kupon Cerita ♡",
      message: "kodongg ayangku cupcupcupcupp sinii ceritaa",
      sub: "Sini cerita apa saja, Eky selalu siap dengerin kamu kapan pun ♡"
    }
  };

  document.querySelectorAll(".coupon-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      const key = card.dataset.coupon;
      const data = couponData[key];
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

      // Aksi ledakan banyak bunga, banyak panah hati (💘) & banyak love
      const cx = e.clientX || window.innerWidth / 2;
      const cy = e.clientY || window.innerHeight / 2;
      spawnFlyingParticles(cx, cy, "loveBurst", 48);
      setTimeout(() => spawnFlyingParticles(window.innerWidth * 0.25, window.innerHeight * 0.4, "loveBurst", 28), 160);
      setTimeout(() => spawnFlyingParticles(window.innerWidth * 0.75, window.innerHeight * 0.4, "loveBurst", 28), 280);
    });
  });

  // C. Kue Ulang Tahun dengan Lilin & Api Menyala Saat Diklik
  const cakeWishBtn = document.getElementById("cake-wish-btn");
  if (cakeWishBtn) {
    cakeWishBtn.addEventListener("click", () => {
      openModal(`
        <p class="modal-kicker">HAPPY BIRTHDAY, DEMPUL!</p>
        <h3 class="modal-title">Kue Ulang Tahun Untukmu 🎂</h3>
        <div class="cake-stage">
          <svg class="cake-svg" viewBox="0 0 220 200" aria-label="Kue ulang tahun">
            <!-- Piring -->
            <ellipse cx="110" cy="175" rx="88" ry="14" fill="#e6d2b9" stroke="#b99a67" stroke-width="2"/>
            <!-- Badan Kue Bawah -->
            <rect x="38" y="120" width="144" height="50" rx="10" fill="#d9a5a0" stroke="#803b48" stroke-width="2"/>
            <path d="M38,132 Q56,146 74,132 T110,132 T146,132 T182,132 L182,120 L38,120 Z" fill="#fff9ed"/>
            <!-- Kue Atas -->
            <rect x="58" y="80" width="104" height="42" rx="8" fill="#f3d5d1" stroke="#803b48" stroke-width="2"/>
            <path d="M58,92 Q74,104 90,92 T122,92 T162,92 L162,80 L58,80 Z" fill="#fff9ed"/>
            <!-- 3 Lilin -->
            <rect x="80" y="50" width="8" height="30" rx="2" fill="#b66e70"/>
            <rect x="106" y="45" width="8" height="35" rx="2" fill="#b99a67"/>
            <rect x="132" y="50" width="8" height="30" rx="2" fill="#803b48"/>
            <!-- Api Lilin -->
            <g id="cake-flames">
              <path class="svg-flame" d="M84,28 C89,37 89,46 84,48 C79,46 79,37 84,28 Z" fill="#ff9d2e"/>
              <path class="svg-flame" d="M84,34 C86.5,39 86.5,45 84,46.5 C81.5,45 81.5,39 84,34 Z" fill="#fff199"/>
              <path class="svg-flame" d="M110,22 C115,32 115,41 110,43 C105,41 105,32 110,22 Z" fill="#ff9d2e"/>
              <path class="svg-flame" d="M110,28 C112.5,34 112.5,40 110,41.5 C107.5,40 107.5,34 110,28 Z" fill="#fff199"/>
              <path class="svg-flame" d="M136,28 C141,37 141,46 136,48 C131,46 131,37 136,28 Z" fill="#ff9d2e"/>
              <path class="svg-flame" d="M136,34 C138.5,39 138.5,45 136,46.5 C133.5,45 133.5,39 136,34 Z" fill="#fff199"/>
            </g>
            <!-- Asap Saat Ditiup -->
            <g id="cake-smokes" hidden>
              <path class="svg-smoke" d="M84,44 Q78,32 86,20" fill="none" stroke="#a28b76" stroke-width="2.5" stroke-linecap="round"/>
              <path class="svg-smoke" d="M110,39 Q116,26 108,14" fill="none" stroke="#a28b76" stroke-width="2.5" stroke-linecap="round"/>
              <path class="svg-smoke" d="M136,44 Q130,32 138,20" fill="none" stroke="#a28b76" stroke-width="2.5" stroke-linecap="round"/>
            </g>
          </svg>
          <button type="button" class="primary-button" id="blow-candles-action">🌬️ Tiup Apinya Sekarang ♡</button>
          <p class="modal-sub" id="cake-wish-status">Tutup mata sebentar, buat permohonan terbaikmu, lalu klik tiup!</p>
        </div>
      `);

      const blowBtn = document.getElementById("blow-candles-action");
      const flames = document.getElementById("cake-flames");
      const smokes = document.getElementById("cake-smokes");
      const wishStatus = document.getElementById("cake-wish-status");
      let isOut = false;

      blowBtn.addEventListener("click", (e) => {
        if (!isOut) {
          isOut = true;
          flames.setAttribute("hidden", "true");
          smokes.removeAttribute("hidden");
          blowBtn.textContent = "🔥 Nyalakan Lilin Lagi";
          wishStatus.textContent = "Yeay! Semoga semua harapanmu di tahun ini terwujud satu per satu, Dempul ♡";
          runFlowerPageTransition(() => {}, () => {});
          spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 42);
        } else {
          isOut = false;
          flames.removeAttribute("hidden");
          smokes.setAttribute("hidden", "true");
          blowBtn.textContent = "🌬️ Tiup Apinya Sekarang ♡";
          wishStatus.textContent = "Apinya menyala lagi! Make another wish ♡";
        }
      });
    });
  }

  // D. Buket Bunga Mekar Kreatif Saat Diklik
  const bouquetGiftBtn = document.getElementById("bouquet-gift-btn");
  if (bouquetGiftBtn) {
    bouquetGiftBtn.addEventListener("click", (e) => {
      openModal(`
        <p class="modal-kicker">THESE ARE FOR YOU</p>
        <h3 class="modal-title">Buket Bunga Untuk Dempul 💐</h3>
        <div class="bouquet-stage">
          <svg class="bouquet-svg" viewBox="0 0 200 210" aria-label="Buket bunga romantis">
            <!-- Daun -->
            <ellipse cx="62" cy="84" rx="22" ry="12" transform="rotate(-32 62 84)" fill="#7d9674"/>
            <ellipse cx="138" cy="84" rx="22" ry="12" transform="rotate(32 138 84)" fill="#7d9674"/>
            <ellipse cx="100" cy="54" rx="14" ry="26" fill="#6b8563"/>
            <!-- Bunga-bunga Mekar -->
            <g transform="translate(70,74)">
              <circle cx="0" cy="-12" r="10" fill="#f3d5d1"/>
              <circle cx="11" cy="-4" r="10" fill="#d9a5a0"/>
              <circle cx="7" cy="10" r="10" fill="#e8b8b4"/>
              <circle cx="-7" cy="10" r="10" fill="#d9a5a0"/>
              <circle cx="-11" cy="-4" r="10" fill="#f3d5d1"/>
              <circle cx="0" cy="0" r="6" fill="#b99a67"/>
            </g>
            <g transform="translate(130,74)">
              <circle cx="0" cy="-12" r="10" fill="#d9a5a0"/>
              <circle cx="11" cy="-4" r="10" fill="#b66e70"/>
              <circle cx="7" cy="10" r="10" fill="#d9a5a0"/>
              <circle cx="-7" cy="10" r="10" fill="#e8b8b4"/>
              <circle cx="-11" cy="-4" r="10" fill="#b66e70"/>
              <circle cx="0" cy="0" r="6" fill="#f3d5d1"/>
            </g>
            <g transform="translate(100,58)">
              <circle cx="0" cy="-14" r="12" fill="#b66e70"/>
              <circle cx="13" cy="-5" r="12" fill="#803b48"/>
              <circle cx="8" cy="11" r="12" fill="#b66e70"/>
              <circle cx="-8" cy="11" r="12" fill="#d9a5a0"/>
              <circle cx="-13" cy="-5" r="12" fill="#803b48"/>
              <circle cx="0" cy="0" r="7" fill="#ebd4a2"/>
            </g>
            <g transform="translate(100,96)">
              <circle cx="0" cy="-11" r="9" fill="#fff3e4"/>
              <circle cx="10" cy="-3" r="9" fill="#f3d5d1"/>
              <circle cx="6" cy="9" r="9" fill="#fff3e4"/>
              <circle cx="-6" cy="9" r="9" fill="#e8b8b4"/>
              <circle cx="-10" cy="-3" r="9" fill="#fff3e4"/>
              <circle cx="0" cy="0" r="5" fill="#b99a67"/>
            </g>
            <!-- Kertas Pembungkus Vintage & Pita Burgundy -->
            <polygon points="48,104 152,104 116,192 84,192" fill="#e6d2b9" stroke="#b99a67" stroke-width="2"/>
            <polygon points="58,104 142,104 112,186 88,186" fill="#f7ebd7"/>
            <rect x="82" y="142" width="36" height="10" rx="4" fill="#803b48"/>
            <circle cx="100" cy="147" r="7" fill="#b66e70"/>
          </svg>
          <div class="bouquet-cards-mini">
            <span>♡ Kamu selalu berharga</span>
            <span>✿ Tetap jadi Dempul yang manis</span>
            <span>✦ Terima kasih sudah hadir</span>
            <span>♡ Dari Eky, selamanya</span>
          </div>
          <p class="modal-sub">Setiap bunga di buket ini mewakili rasa syukurku memilikimu ♡</p>
        </div>
      `);
      spawnFlyingParticles(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, "loveBurst", 44);
    });
  }

  /* =========================================================
     8. HALAMAN SURAT (AMPLOP SEGEL + 2 HALAMAN + TINTA PENA)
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
    const isFirst = sheetNumber === 1;
    sheet1.hidden = !isFirst;
    sheet2.hidden = isFirst;
    prevSheetBtn.disabled = isFirst;
    nextSheetBtn.disabled = !isFirst;
    sheetIndicator.textContent = `Halaman ${sheetNumber} / 2`;
  }

  function openLetter() {
    envelope.classList.add("opened");
    setTimeout(() => {
      envelopeWrapper.hidden = true;
      letterHeaderCompact.hidden = true;
      letterContent.hidden = false;
      setLetterSheet(1);
    }, 520);
  }

  function closeLetter() {
    letterContent.hidden = true;
    envelopeWrapper.hidden = false;
    letterHeaderCompact.hidden = false;
    envelope.classList.remove("opened");
  }

  envelopeButton.addEventListener("click", openLetter);
  envelope.addEventListener("click", openLetter);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLetter();
    }
  });
  prevSheetBtn.addEventListener("click", () => setLetterSheet(1));
  nextSheetBtn.addEventListener("click", () => setLetterSheet(2));
  closeLetterBtn.addEventListener("click", closeLetter);

  /* =========================================================
     9. PEMUTAR MUSIK + CANDLELIGHT MODE + KUTIPAN LIRIK
  ========================================================= */
  const candleToggle = document.getElementById("candle-toggle");
  if (candleToggle) {
    candleToggle.addEventListener("click", () => {
      document.body.classList.toggle("candlelight-mode");
    });
  }

  const audio = document.getElementById("audio");
  const globalPlay = document.getElementById("global-play");
  const audioPlay = document.getElementById("audio-play");
  const songArtCard = document.getElementById("song-art-card");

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
    if (!audio.paused && lyricRotator) {
      lyricIdx = (lyricIdx + 1) % lyricsList.length;
      lyricRotator.textContent = lyricsList[lyricIdx];
    }
  }, 5500);

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function updateMusicUI() {
    const isPlaying = !audio.paused;
    const icon = isPlaying ? "Ⅱ" : "▶";
    globalPlay.textContent = icon;
    audioPlay.textContent = icon;
    if (songArtCard) {
      songArtCard.classList.toggle("is-playing", isPlaying);
    }
  }

  async function toggleMusic() {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (err) {
        console.warn("Audio belum bisa diputar:", err);
      }
    } else {
      audio.pause();
    }
    updateMusicUI();
  }

  function seekAudio(event, barElement) {
    if (!audio.duration) return;
    const rect = barElement.getBoundingClientRect();
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = ratio * audio.duration;
  }

  globalPlay.addEventListener("click", toggleMusic);
  audioPlay.addEventListener("click", toggleMusic);
  globalSeek.addEventListener("click", (e) => seekAudio(e, globalSeek));
  audioSeek.addEventListener("click", (e) => seekAudio(e, audioSeek));

  audio.addEventListener("play", updateMusicUI);
  audio.addEventListener("pause", updateMusicUI);

  audio.addEventListener("loadedmetadata", () => {
    const dur = formatTime(audio.duration);
    durationEl.textContent = dur;
    audioDurationEl.textContent = dur;
  });

  audio.addEventListener("timeupdate", () => {
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    globalProgress.style.width = `${pct}%`;
    audioProgress.style.width = `${pct}%`;
    const cur = formatTime(audio.currentTime);
    currentTimeEl.textContent = cur;
    audioCurrentEl.textContent = cur;
  });

  /* =========================================================
     10. OUR TIME — HITUNG TANGGAL SPESIAL (17 SEP 2006 & 28 NOV 2026)
  ========================================================= */
  const bdayAgeEl = document.getElementById("bday-age");
  const bdayCountdownEl = document.getElementById("bday-countdown");
  const annivElapsedEl = document.getElementById("anniv-elapsed");
  const annivCountdownEl = document.getElementById("anniv-countdown");

  function updateOurTime() {
    const now = new Date();

    const birthDate = new Date(2006, 8, 17, 0, 0, 0);
    let years = now.getFullYear() - birthDate.getFullYear();
    const hadBirthdayThisYear =
      now.getMonth() > 8 || (now.getMonth() === 8 && now.getDate() >= 17);
    if (!hadBirthdayThisYear) years -= 1;

    const totalDaysAlive = Math.floor((now - birthDate) / (1000 * 60 * 60 * 24));
    bdayAgeEl.textContent = `${years} Tahun · ${totalDaysAlive.toLocaleString("id-ID")} Hari Bersinar`;

    let nextBday = new Date(now.getFullYear(), 8, 17, 0, 0, 0);
    if (now >= nextBday) {
      nextBday = new Date(now.getFullYear() + 1, 8, 17, 0, 0, 0);
    }
    const daysToBday = Math.ceil((nextBday - now) / (1000 * 60 * 60 * 24));
    bdayCountdownEl.textContent =
      now.getMonth() === 8 && now.getDate() === 17
        ? "Selamat ulang tahun hari ini, Dempul! ♡"
        : `${daysToBday} hari lagi menuju 17 September berikutnya`;

    const annivDate = new Date(2026, 10, 28, 0, 0, 0);
    const diffMs = now - annivDate;

    if (diffMs >= 0) {
      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diffMs / (1000 * 60)) % 60);
      const secs = Math.floor((diffMs / 1000) % 60);
      annivElapsedEl.textContent = `${days} Hari · ${String(hours).padStart(2, "0")}j ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}d`;

      let nextAnniv = new Date(now.getFullYear(), 10, 28, 0, 0, 0);
      if (now >= nextAnniv) {
        nextAnniv = new Date(now.getFullYear() + 1, 10, 28, 0, 0, 0);
      }
      const daysToAnniv = Math.ceil((nextAnniv - now) / (1000 * 60 * 60 * 24));
      annivCountdownEl.textContent = `${daysToAnniv} hari lagi menuju anniversary berikutnya ♡`;
    } else {
      const absMs = Math.abs(diffMs);
      const days = Math.floor(absMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((absMs / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((absMs / (1000 * 60)) % 60);
      const secs = Math.floor((absMs / 1000) % 60);
      annivElapsedEl.textContent = `${days} Hari · ${String(hours).padStart(2, "0")}j ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}d`;
      annivCountdownEl.textContent = "Menuju tanggal jadian 28 November 2026 ♡";
    }
  }

  updateOurTime();
  setInterval(updateOurTime, 1000);

  /* =========================================================
     11. EFEK LATAR: DEBU CAHAYA EMAS, HATI & KELOPAK BUNGA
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
    for (let i = 0; i < 6; i++) {
      setTimeout(createDustMote, i * 350);
    }
    for (let i = 0; i < 4; i++) {
      setTimeout(createFloatingHeart, i * 450);
      setTimeout(createPetal, i * 550);
    }
    setInterval(createDustMote, 1100);
    setInterval(createFloatingHeart, 2100);
    setInterval(createPetal, 2500);
  }
});
