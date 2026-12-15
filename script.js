document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. PASSWORD GATE
  ========================================================= */
  const gate = document.getElementById("gate");
  const site = document.getElementById("site");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (passwordInput.value.trim() === "112826") {
      gate.classList.add("gate-exit");
      setTimeout(() => {
        gate.style.display = "none";
        site.classList.remove("site-hidden");
        startWebsiteEffects();
      }, 480);
    } else {
      passwordError.textContent = "Hmm, coba ingat-ingat lagi tanggal spesial kita ya ♡";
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

  // Pembagian 26 foto menjadi 5 halaman Memories (6 + 6 + 5 + 5 + 4 = 26)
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

    // Ornamen bervariasi per bingkai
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

  // Bangun halaman Memories 1 .. Memories N tepat setelah Home
  const pageContainer = document.getElementById("page-container");
  const momentsPage = document.getElementById("page-moments");

  memoryChunks.forEach((chunk, chunkIdx) => {
    const pageNum = chunkIdx + 1;
    const section = document.createElement("section");
    section.className = "page";
    section.id = `page-memories-${pageNum}`;
    section.dataset.page = `memories-${pageNum}`;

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
        <span class="page-number"></span>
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

  // Terapkan deteksi rasio juga untuk foto Home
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
     3. ANIMASI FOTO 3D + BUNGA DARI BELAKANG SAAT DIKLIK
  ========================================================= */
  const stage3D = document.getElementById("photo-3d-stage");
  const backdrop3D = document.getElementById("photo-3d-backdrop");
  const backFlowersLayer = document.getElementById("photo-3d-back-flowers");
  const frontFlowersLayer = document.getElementById("photo-3d-front-flowers");
  const cardSlot3D = document.getElementById("photo-3d-card-slot");

  let active3DTimeout = null;
  let isPhotoAnimating = false;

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
      const angle = i * 72;
      const petal = document.createElementNS(ns, "ellipse");
      petal.setAttribute("cx", "0");
      petal.setAttribute("cy", "-11");
      petal.setAttribute("rx", "7.5");
      petal.setAttribute("ry", "10.5");
      petal.setAttribute("fill", i % 2 === 0 ? outer : inner);
      petal.setAttribute("opacity", "0.94");
      petal.setAttribute("transform", `rotate(${angle})`);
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
      const isForegroundPass = i % 3 === 0; // Sebagian melintas ke ruang depan melewati sisi foto
      const isFar = i % 4 === 1;

      const wrap = document.createElement("div");
      wrap.className = `flower-3d-item ${isFar ? "is-far" : isForegroundPass ? "is-near" : ""}`;

      const baseSize = isFar
        ? 22 + Math.random() * 18
        : isForegroundPass
          ? 42 + Math.random() * 34
          : 28 + Math.random() * 24;

      wrap.appendChild(createSvgFlower(baseSize, i));

      // Arah menyebar melewati sisi kiri/kanan/atas/bawah foto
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

      const startZ = -220 - Math.random() * 120;
      const endZ = isForegroundPass ? 220 + Math.random() * 140 : isFar ? -80 : 60;

      const startScale = 0.2;
      const endScale = isFar ? 0.85 : isForegroundPass ? 1.55 : 1.15;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 220);
      const delay = Math.random() * 380;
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

  function close3DPhoto(clone, sourceFigure) {
    if (!isPhotoAnimating) return;
    clearTimeout(active3DTimeout);

    const rect = sourceFigure.getBoundingClientRect();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const dx = rect.left + rect.width / 2 - centerX;
    const dy = rect.top + rect.height / 2 - centerY;
    const origTilt = sourceFigure.style.getPropertyValue("--tilt") || "-2deg";

    stage3D.classList.remove("is-open");

    const returnAnim = clone.animate(
      [
        {
          transform: "translate3d(0px, 0px, 140px) scale(1.08) rotateY(-4deg) rotateX(2deg) rotateZ(-2deg)",
          opacity: 1
        },
        {
          transform: `translate3d(${dx}px, ${dy}px, 0px) scale(0.55) rotateY(0deg) rotateX(0deg) rotateZ(${origTilt})`,
          opacity: 0
        }
      ],
      {
        duration: 520,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards"
      }
    );

    returnAnim.onfinish = () => {
      sourceFigure.style.visibility = "";
      cardSlot3D.innerHTML = "";
      backFlowersLayer.innerHTML = "";
      frontFlowersLayer.innerHTML = "";
      stage3D.hidden = true;
      isPhotoAnimating = false;
    };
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

    const rect = sourceFigure.getBoundingClientRect();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const dx = rect.left + rect.width / 2 - centerX;
    const dy = rect.top + rect.height / 2 - centerY;
    const origTilt = sourceFigure.style.getPropertyValue("--tilt") || "-2deg";

    const clone = document.createElement("figure");
    clone.className = "photo-3d-clone";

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
    cardSlot3D.innerHTML = "";
    cardSlot3D.appendChild(clone);

    sourceFigure.style.visibility = "hidden";
    stage3D.hidden = false;

    requestAnimationFrame(() => {
      stage3D.classList.add("is-open");
      spawn3DFlowersAroundPhoto();

      clone.animate(
        [
          {
            transform: `translate3d(${dx}px, ${dy}px, -40px) scale(0.55) rotateZ(${origTilt})`,
            opacity: 0.75
          },
          {
            transform: "translate3d(0px, 0px, 140px) scale(1.08) rotateY(-4deg) rotateX(2deg) rotateZ(-2deg)",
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

    const closeHandler = () => close3DPhoto(clone, sourceFigure);
    clone.addEventListener("click", closeHandler, { once: true });
    backdrop3D.addEventListener("click", closeHandler, { once: true });

    // Setelah bunga menghilang, foto otomatis kembali ke posisi semula
    active3DTimeout = setTimeout(() => {
      close3DPhoto(clone, sourceFigure);
    }, 2800);
  }

  document.addEventListener("click", (event) => {
    const figure = event.target.closest(".photo-clickable");
    if (figure) {
      open3DPhoto(figure);
    }
  });

  /* =========================================================
     4. TRANSISI PERPINDAHAN HALAMAN: RIBUAN BUNGA (CANVAS 60FPS)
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
    const total = w < 650 ? 190 : 280; // Ramai memenuhi layar namun tetap ringan

    const palettes = [
      { c1: "#f5d6d0", c2: "#e8b6b1", core: "#c59f67", petals: 5 },
      { c1: "#e5ada8", c2: "#c77d80", core: "#e6cfa4", petals: 5 },
      { c1: "#fff6ea", c2: "#efd5ca", core: "#b99a67", petals: 6 },
      { c1: "#b66e70", c2: "#803b48", core: "#ebd4a2", petals: 5 },
      { c1: "#f2c4c0", c2: "#d99294", core: "#b99a67", petals: 6 }
    ];

    const particles = [];
    for (let i = 0; i < total; i++) {
      // Sebagian mekar dari pusat layar, sebagian menyapu dari berbagai sisi
      const fromCenter = i < total * 0.65;
      const angle = Math.random() * Math.PI * 2;
      const startX = fromCenter ? w * (0.35 + Math.random() * 0.3) : Math.random() * w;
      const startY = fromCenter ? h * (0.35 + Math.random() * 0.3) : Math.random() * h;
      const speed = (fromCenter ? 140 : 90) + Math.random() * 340;
      const depth = Math.random(); // 0 jauh, 1 sangat dekat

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

        drawPaintedFlower(
          px,
          py,
          p.size * scale,
          p.rot + p.vRot * localT,
          alpha,
          p.palette
        );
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
     5. NAVIGASI HALAMAN SEQUENTIAL
  ========================================================= */
  const pages = Array.from(document.querySelectorAll("#page-container > .page"));
  let currentIndex = 0;
  let navigationLocked = false;

  // Perbarui nomor halaman (01 / 10, dst.) dan event tombol Sebelumnya/Selanjutnya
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
     6. HALAMAN SURAT (AMPLOP SEGEL + 2 HALAMAN KERTAS VINTAGE)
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
     7. PEMUTAR MUSIK (TETAP NYALA ANTARHALAMAN & BISA SEEK)
  ========================================================= */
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
     8. OUR TIME — HITUNG TANGGAL SPESIAL (17 SEP 2006 & 28 NOV 2026)
  ========================================================= */
  const bdayAgeEl = document.getElementById("bday-age");
  const bdayCountdownEl = document.getElementById("bday-countdown");
  const annivElapsedEl = document.getElementById("anniv-elapsed");
  const annivCountdownEl = document.getElementById("anniv-countdown");

  function updateOurTime() {
    const now = new Date();

    // Ulang tahun: 17 September 2006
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

    // Tanggal jadian: 28 November 2026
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
     9. FLOATING HEARTS & KELOPAK BUNGA HALUS DI LATAR
  ========================================================= */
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
    for (let i = 0; i < 4; i++) {
      setTimeout(createFloatingHeart, i * 450);
      setTimeout(createPetal, i * 550);
    }
    setInterval(createFloatingHeart, 2100);
    setInterval(createPetal, 2500);
  }
});
