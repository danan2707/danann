/* BUTETTDEMPULLLL - NAVIGASI KLIK + ANIMASI + MUSIK GLOBAL */
(() => {
  "use strict";

  const PAGE_PASSWORD = "112826";

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const gate = $("#gate");
  const site = $("#site");
  const form = $("#password-form");
  const passwordInput = $("#password-input");
  const passwordError = $("#password-error");

  let started = false;
  let heartTimer = null;
  let sparkleTimer = null;
  let currentPage = "home";

  // PASSWORD
  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (passwordInput?.value === PAGE_PASSWORD) {
      gate.hidden = true;
      site.classList.remove("site-hidden");
      site.setAttribute("aria-hidden", "false");

      startEffects();
      showPage("home", false);
    } else {
      if (passwordError) {
        passwordError.textContent = "Kata sandinya belum tepat. Coba lagi, ya ♡";
      }

      if (passwordInput) {
        passwordInput.value = "";
        passwordInput.focus();
      }
    }
  });

  // NAVIGASI HALAMAN
  function showPage(pageName, animate = true) {
    const target = $(`[data-page-panel="${pageName}"]`);

    if (!target || (pageName === currentPage && target.classList.contains("active"))) {
      return;
    }

    const oldPage = $(`[data-page-panel="${currentPage}"]`);

    if (oldPage) {
      oldPage.classList.remove("active", "page-enter");
      oldPage.hidden = true;
    }

    target.hidden = false;
    target.classList.add("active");

    if (animate) {
      target.classList.remove("page-enter");
      void target.offsetWidth;
      target.classList.add("page-enter");
    }

    currentPage = pageName;

    $$(".nav-button[data-page]").forEach((button) => {
      const isActive = button.dataset.page === pageName;

      button.classList.toggle("active", isActive);

      if (button.tagName === "BUTTON" && button.closest("nav")) {
        button.setAttribute("aria-current", isActive ? "page" : "false");
      }
    });

    if (pageName === "memories" || pageName === "timeline") {
      animateItems(target);
    }

    if (pageName === "home") {
      animateItems(target);
    }
  }

  $$(".nav-button[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      showPage(button.dataset.page);
    });
  });

  $$("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      showPage(button.dataset.go);
    });
  });

  // ANIMASI MASUK KONTEN
  function animateItems(container) {
    const items = $$(".section-heading, .polaroid, .timeline-item, .intro-section > *, .hero > *", container);

    items.forEach((item, index) => {
      item.classList.remove("item-reveal");
      void item.offsetWidth;

      item.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * 75, 450)}ms`
      );

      item.classList.add("item-reveal");
    });
  }

  // ANIMASI LATAR
  function startEffects() {
    if (started) return;

    started = true;

    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 260);
    }

    for (let i = 0; i < 7; i++) {
      setTimeout(createSparkle, i * 180);
    }

    heartTimer = setInterval(createHeart, 850);
    sparkleTimer = setInterval(createSparkle, 620);

    animateItems($('[data-page-panel="home"]'));
  }

  // HATI BERTERBANGAN
  function createHeart() {
    const layer = $("#floating-hearts");

    if (!layer || document.hidden) return;

    const heart = document.createElement("span");

    heart.className = "heart-float";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = `${Math.random() * 96 + 2}%`;
    heart.style.fontSize = `${12 + Math.random() * 19}px`;

    heart.style.setProperty(
      "--drift",
      `${Math.random() * 130 - 65}px`
    );

    heart.style.animationDuration = `${7 + Math.random() * 6}s`;

    layer.appendChild(heart);

    setTimeout(() => heart.remove(), 14000);
  }

  // BINTANG BERKILAU
  function createSparkle() {
    const layer = $("#floating-hearts");

    if (!layer || document.hidden) return;

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle-float";
    sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    sparkle.style.left = `${Math.random() * 96 + 2}%`;
    sparkle.style.top = `${Math.random() * 88 + 5}%`;

    sparkle.style.fontSize = `${9 + Math.random() * 12}px`;
    sparkle.style.animationDuration = `${1.3 + Math.random() * 1.8}s`;

    layer.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 3800);
  }

  // EFEK KURSOR
  const cursorLayer = $("#cursor-sparkles");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover && cursorLayer) {
    let lastSparkle = 0;

    document.addEventListener("pointermove", (event) => {
      const now = performance.now();

      if (now - lastSparkle < 55 || !started) return;

      lastSparkle = now;

      const dot = document.createElement("span");

      dot.className = "cursor-sparkle";
      dot.textContent = Math.random() > 0.5 ? "✦" : "♡";

      dot.style.left = `${event.clientX}px`;
      dot.style.top = `${event.clientY}px`;

      cursorLayer.appendChild(dot);

      setTimeout(() => dot.remove(), 850);
    }, { passive: true });
  }

  // FOTO BISA DIKLIK
  $$(".polaroid, .hero-photo").forEach((photo) => {
    photo.setAttribute("tabindex", "0");
    photo.setAttribute("role", "button");
    photo.setAttribute("aria-label", "Sorot foto kenangan");

    const toggle = () => {
      photo.classList.toggle("photo-active");
    };

    photo.addEventListener("click", toggle);

    photo.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });

  // AMPLOP DAN SURAT
  const letterButton = $("#letter-button");
  const letterContent = $("#letter-content");
  const envelopeScene = $("#envelope-scene");
  const letterButtonText = $("#letter-button-text");

  letterButton?.addEventListener("click", () => {
    const willOpen = letterContent?.hidden ?? false;

    if (!letterContent) return;

    if (willOpen) {
      letterContent.hidden = false;

      envelopeScene?.classList.add("opened");
      letterButton.classList.add("letter-open");

      letterButton.setAttribute("aria-expanded", "true");

      if (letterButtonText) {
        letterButtonText.textContent = "Close the letter ♡";
      }
    } else {
      letterContent.hidden = true;

      envelopeScene?.classList.remove("opened");
      letterButton.classList.remove("letter-open");

      letterButton.setAttribute("aria-expanded", "false");

      if (letterButtonText) {
        letterButtonText.textContent = "Tap to open";
      }
    }
  });

  // MUSIK GLOBAL
  const audio = $("#audio");

  const playButtons = [
    $("#audio-play"),
    $("#global-play"),
    $("#music-toggle")
  ].filter(Boolean);

  const musicLabel = $("#music-label");

  const progressElements = [
    $("#progress-fill"),
    $("#global-progress-fill")
  ].filter(Boolean);

  const currentTimeElements = [
    $("#current-time"),
    $("#global-current-time")
  ].filter(Boolean);

  const durationElements = [
    $("#duration"),
    $("#global-duration")
  ].filter(Boolean);

  const musicNote = $(".music-note");

  function formatTime(value) {
    if (!Number.isFinite(value)) return "0:00";

    return `${Math.floor(value / 60)}:${String(
      Math.floor(value % 60)
    ).padStart(2, "0")}`;
  }

  function updateMusicUI() {
    if (!audio) return;

    const playing = !audio.paused;

    playButtons.forEach((button) => {
      if (button.id !== "music-toggle") {
        button.textContent = playing ? "Ⅱ" : "▶";
      }

      button.setAttribute(
        "aria-label",
        playing ? "Jeda lagu" : "Putar lagu"
      );
    });

    if (musicLabel) {
      musicLabel.textContent = playing ? "Pause music" : "Play music";
    }
  }

  async function toggleAudio() {
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();

        if (musicNote) {
          musicNote.textContent = "Now playing: To The Bone — Pamungkas ♡";
        }
      } catch (error) {
        if (musicNote) {
          musicNote.textContent = "Lagu belum dapat diputar. Periksa nama dan format file audio di repository GitHub.";
        }
      }
    } else {
      audio.pause();
    }

    updateMusicUI();
  }

  playButtons.forEach((button) => {
    button.addEventListener("click", toggleAudio);
  });

  audio?.addEventListener("play", updateMusicUI);
  audio?.addEventListener("pause", updateMusicUI);
  audio?.addEventListener("ended", updateMusicUI);

  audio?.addEventListener("timeupdate", () => {
    const percent = audio.duration
      ? (audio.currentTime / audio.duration) * 100
      : 0;

    progressElements.forEach((element) => {
      element.style.width = `${percent}%`;
    });

    currentTimeElements.forEach((element) => {
      element.textContent = formatTime(audio.currentTime);
    });
  });

  audio?.addEventListener("loadedmetadata", () => {
    durationElements.forEach((element) => {
      element.textContent = formatTime(audio.duration);
    });
  });

  audio?.addEventListener("error", () => {
    if (musicNote) {
      musicNote.textContent = "File audio tidak terbaca. Pastikan nama file dan ekstensi sama persis dengan file di GitHub.";
    }

    updateMusicUI();
  });

  // JEDA ANIMASI SAAT TAB TIDAK AKTIF
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (heartTimer) clearInterval(heartTimer);
      if (sparkleTimer) clearInterval(sparkleTimer);
    } else if (started) {
      heartTimer = setInterval(createHeart, 850);
      sparkleTimer = setInterval(createSparkle, 620);
    }
  });

  window.addEventListener("pagehide", () => {
    clearInterval(heartTimer);
    clearInterval(sparkleTimer);
  });

})();
