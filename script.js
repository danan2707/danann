/* =========================================================
   BUTETTDEMPULLLL - SCRIPT.JS
   Sinkron dengan ID dan class pada index.html.
   ========================================================= */

(() => {
  "use strict";

  const PAGE_PASSWORD = "112826";

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const gate = $("#gate");
  const site = $("#site");
  const form = $("#password-form");
  const passwordInput = $("#password-input");
  const passwordError = $("#password-error");

  let started = false;
  let heartInterval = null;
  let sparkleInterval = null;


  // ==========================================
  // PASSWORD GATE
  // ==========================================

  if (form && gate && site) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (passwordInput?.value === PAGE_PASSWORD) {

        gate.hidden = true;
        gate.style.display = "none";

        site.classList.remove("site-hidden");
        site.setAttribute("aria-hidden", "false");

        window.scrollTo(0, 0);

        startEffects();

      } else {

        if (passwordError) {
          passwordError.textContent =
            "Kata sandinya belum tepat. Coba lagi, ya ♡";
        }

        if (passwordInput) {
          passwordInput.value = "";
          passwordInput.focus();
        }

      }
    });
  }


  // ==========================================
  // MEMULAI ANIMASI
  // ==========================================

  function startEffects() {

    if (started) return;

    started = true;

    for (let i = 0; i < 5; i++) {
      window.setTimeout(createHeart, i * 240);
    }

    for (let i = 0; i < 6; i++) {
      window.setTimeout(createSparkle, i * 180);
    }

    heartInterval = window.setInterval(createHeart, 950);

    sparkleInterval = window.setInterval(createSparkle, 700);

    startScrollReveal();
  }


  // ==========================================
  // HATI BERGERAK DARI BAWAH
  // ==========================================

  function createHeart() {

    const layer = $("#floating-hearts");

    if (!layer) return;

    const heart = document.createElement("span");

    heart.className = "heart-float";

    heart.textContent =
      Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left =
      `${Math.random() * 96 + 2}%`;

    heart.style.fontSize =
      `${12 + Math.random() * 17}px`;

    heart.style.animationDuration =
      `${7 + Math.random() * 5}s`;

    layer.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, 13000);
  }


  // ==========================================
  // BINTANG BERKELAP-KELIP
  // ==========================================

  function createSparkle() {

    const layer = $("#floating-hearts");

    if (!layer) return;

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle-float";

    sparkle.textContent =
      Math.random() > 0.5 ? "✦" : "✧";

    sparkle.style.left =
      `${Math.random() * 96 + 2}%`;

    sparkle.style.top =
      `${Math.random() * 88 + 5}%`;

    sparkle.style.fontSize =
      `${9 + Math.random() * 10}px`;

    sparkle.style.animationDuration =
      `${1.4 + Math.random() * 1.4}s`;

    layer.appendChild(sparkle);

    window.setTimeout(() => {
      sparkle.remove();
    }, 4000);
  }


  // ==========================================
  // FOTO DIKLIK UNTUK MEMPERBESAR
  // ==========================================

  $$(".polaroid, .hero-photo").forEach((photo) => {

    photo.addEventListener("click", () => {

      photo.classList.toggle("photo-active");

    });

  });


  // ==========================================
  // SURAT / AMPLOP
  // ==========================================

  const letterButton = $("#letter-button");

  const letterContent = $("#letter-content");

  const letterText = $("#letter-button-text");

  if (letterButton && letterContent) {

    letterButton.addEventListener("click", () => {

      const open = letterContent.hidden;

      letterContent.hidden = !open;

      letterButton.classList.toggle("letter-open", open);

      letterButton.setAttribute(
        "aria-expanded",
        String(open)
      );

      if (letterText) {

        letterText.textContent = open
          ? "Close the letter ♡"
          : "Tap to open the letter";

      }

    });

  }


  // ==========================================
  // KONTEN MUNCUL SAAT SCROLL
  // ==========================================

  function startScrollReveal() {

    const elements = $$(
      ".intro-section, .memories-section, .letter-section, .song-section, .timeline-section, .timeline-item"
    );

    if (!("IntersectionObserver" in window)) {

      elements.forEach((element) => {
        element.classList.add("show-content");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("show-content");

            currentObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    elements.forEach((element) => {

      element.classList.add("reveal-content");

      observer.observe(element);

    });
  }


  // ==========================================
  // PEMUTAR MUSIK
  // ==========================================

  const audio = $("#audio");

  const playButton = $("#audio-play");

  const musicToggle = $("#music-toggle");

  const musicLabel = $("#music-label");

  const progressFill = $("#progress-fill");

  const currentTime = $("#current-time");

  const duration = $("#duration");

  const musicNote = $(".music-note");


  function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
      return "0:00";
    }

    const min = Math.floor(seconds / 60);

    const sec = Math.floor(seconds % 60);

    return `${min}:${String(sec).padStart(2, "0")}`;
  }


  function updateAudioButtons(playing) {

    if (playButton) {

      playButton.textContent =
        playing ? "Ⅱ" : "▶";

      playButton.setAttribute(
        "aria-label",
        playing ? "Jeda lagu" : "Putar lagu"
      );

    }

    if (musicLabel) {

      musicLabel.textContent =
        playing ? "Pause music" : "Play music";

    }
  }


  async function toggleAudio() {

    if (!audio) return;

    if (audio.paused) {

      try {

        await audio.play();

        if (musicNote) {
          musicNote.textContent =
            "Now playing: To the Bone — Pamungkas ♡";
        }

      } catch (error) {

        if (musicNote) {
          musicNote.textContent =
            "Lagu tidak dapat diputar. Periksa file AAC atau gunakan MP3.";
        }

      }

    } else {

      audio.pause();

    }
  }


  if (playButton) {
    playButton.addEventListener("click", toggleAudio);
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", toggleAudio);
  }


  if (audio) {

    audio.addEventListener("play", () => {
      updateAudioButtons(true);
    });

    audio.addEventListener("pause", () => {
      updateAudioButtons(false);
    });

    audio.addEventListener("ended", () => {
      updateAudioButtons(false);
    });


    audio.addEventListener("timeupdate", () => {

      const percent = audio.duration
        ? (audio.currentTime / audio.duration) * 100
        : 0;

      if (progressFill) {
        progressFill.style.width = `${percent}%`;
      }

      if (currentTime) {
        currentTime.textContent =
          formatTime(audio.currentTime);
      }

    });


    audio.addEventListener("loadedmetadata", () => {

      if (duration) {
        duration.textContent =
          formatTime(audio.duration);
      }

    });


    audio.addEventListener("error", () => {

      if (musicNote) {
        musicNote.textContent =
          "Browser tidak membaca file AAC. Jika perlu, konversi ke MP3 lalu ubah src di index.html.";
      }

      updateAudioButtons(false);

    });

  }


  // ==========================================
  // MEMBERSIHKAN TIMER
  // ==========================================

  window.addEventListener("pagehide", () => {

    if (heartInterval) {
      clearInterval(heartInterval);
    }

    if (sparkleInterval) {
      clearInterval(sparkleInterval);
    }

  });

})();
