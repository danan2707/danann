
(() => {
  "use strict";

  const PASSWORD = "112826";

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const gate = $("#gate");
  const site = $("#site");
  const form = $("#password-form");
  const passwordInput = $("#password-input");
  const passwordError = $("#password-error");

  const audio = $("#audio");

  let effectsStarted = false;
  let heartTimer;
  let sparkleTimer;

  /* =================================
     PASSWORD
  ================================= */

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (passwordInput.value.trim() === PASSWORD) {
        gate.style.display = "none";
        site.classList.remove("site-hidden");
        site.setAttribute("aria-hidden", "false");

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

        startEffects();
      } else {
        passwordError.textContent =
          "Kata sandinya belum tepat. Coba lagi, ya ♡";

        passwordInput.value = "";
        passwordInput.focus();
      }
    });
  }

  /* =================================
     NAVIGATION + TRANSISI
  ================================= */

  function openPage(pageName) {
    const target = $(`[data-page-panel="${pageName}"]`);

    if (!target) return;

    const current = $(".page.active");

    if (current === target) return;

    if (current) {
      current.classList.remove("active", "page-enter");
      current.hidden = true;
    }

    $$(".nav-button[data-page]").forEach((button) => {
      button.classList.toggle(
        "active",
        button.dataset.page === pageName
      );
    });

    target.hidden = false;

    // Memicu ulang animasi saat halaman dibuka.
    void target.offsetWidth;

    target.classList.add("active", "page-enter");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    // Hilangkan class transisi setelah selesai.
    window.setTimeout(() => {
      target.classList.remove("page-enter");
    }, 1000);
  }

  $$("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      openPage(button.dataset.page);
    });
  });

  $$("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      openPage(button.dataset.go);
    });
  });

  /* =================================
     FLOATING HEARTS
  ================================= */

  function createHeart() {
    const layer = $("#floating-hearts");
    if (!layer || site.classList.contains("site-hidden")) return;

    const heart = document.createElement("span");

    heart.className = "heart-float";
    heart.textContent = Math.random() > .5 ? "♡" : "♥";

    heart.style.left = `${Math.random() * 96 + 2}%`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;
    heart.style.animationDuration = `${7 + Math.random() * 5}s`;
    heart.style.setProperty(
      "--drift",
      `${Math.random() * 100 - 50}px`
    );

    layer.appendChild(heart);

    window.setTimeout(() => heart.remove(), 13000);
  }

  /* =================================
     TWINKLING STARS
  ================================= */

  function createSparkle() {
    const layer = $("#floating-hearts");
    if (!layer || site.classList.contains("site-hidden")) return;

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle-float";
    sparkle.textContent = Math.random() > .5 ? "✦" : "✧";

    sparkle.style.left = `${Math.random() * 96 + 2}%`;
    sparkle.style.top = `${Math.random() * 88 + 5}%`;
    sparkle.style.fontSize = `${9 + Math.random() * 13}px`;
    sparkle.style.animationDuration = `${1.4 + Math.random() * 1.4}s`;

    layer.appendChild(sparkle);

    window.setTimeout(() => sparkle.remove(), 4000);
  }

  /* =================================
     START EFFECTS
  ================================= */

  function startEffects() {
    if (effectsStarted) return;

    effectsStarted = true;

    for (let i = 0; i < 8; i++) {
      window.setTimeout(createHeart, i * 180);
    }

    for (let i = 0; i < 10; i++) {
      window.setTimeout(createSparkle, i * 150);
    }

    heartTimer = window.setInterval(createHeart, 850);
    sparkleTimer = window.setInterval(createSparkle, 650);
  }

  /* =================================
     CURSOR SPARKLES
  ================================= */

  const cursorLayer = $("#cursor-sparkles");

  document.addEventListener("mousemove", (event) => {
    if (!cursorLayer || !effectsStarted) return;

    if (Math.random() > .72) return;

    const sparkle = document.createElement("span");

    sparkle.className = "cursor-sparkle";
    sparkle.textContent = Math.random() > .5 ? "✧" : "✦";

    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;

    cursorLayer.appendChild(sparkle);

    window.setTimeout(() => sparkle.remove(), 850);
  });

  /* =================================
     PHOTO CLICK EFFECT
  ================================= */

  $$(".polaroid, .hero-photo, .time-photo").forEach((photo) => {
    photo.addEventListener("click", () => {
      photo.classList.toggle("photo-active");
    });
  });

  /* =================================
     LETTER / ENVELOPE
  ================================= */

  const letterButton = $("#letter-button");
  const letterContent = $("#letter-content");
  const letterText = $("#letter-button-text");
  const envelope = $("#envelope-scene");

  if (letterButton && letterContent) {
    letterButton.addEventListener("click", () => {
      const opening = letterContent.hidden;

      letterContent.hidden = !opening;

      if (envelope) {
        envelope.classList.toggle("opened", opening);
      }

      letterButton.classList.toggle("letter-open", opening);

      letterButton.setAttribute(
        "aria-expanded",
        String(opening)
      );

      if (letterText) {
        letterText.textContent = opening
          ? "Close the letter ♡"
          : "Tap to open";
      }
    });
  }

  /* =================================
     MUSIC PLAYER
     Musik tetap berjalan antarhalaman
  ================================= */

  const globalPlay = $("#global-play");
  const musicToggle = $("#music-toggle");
  const musicLabel = $("#music-label");
  const audioPlay = $("#audio-play");

  const globalProgress = $("#global-progress-fill");
  const globalCurrent = $("#global-current-time");
  const globalDuration = $("#global-duration");

  const progressFill = $("#progress-fill");
  const currentTime = $("#current-time");
  const duration = $("#duration");

  const musicNote = $(".music-note");

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const secondsLeft = Math.floor(seconds % 60);

    return `${minutes}:${String(secondsLeft).padStart(2, "0")}`;
  }

  function updateMusicButtons(playing) {
    if (globalPlay) {
      globalPlay.textContent = playing ? "Ⅱ" : "▶";
      globalPlay.setAttribute(
        "aria-label",
        playing ? "Jeda lagu" : "Putar lagu"
      );
    }

    if (audioPlay) {
      audioPlay.textContent = playing ? "Ⅱ" : "▶";
      audioPlay.setAttribute(
        "aria-label",
        playing ? "Jeda lagu" : "Putar lagu"
      );
    }

    if (musicLabel) {
      musicLabel.textContent = playing
        ? "Pause music"
        : "Play music";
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
            "Lagu belum bisa diputar. Periksa file musiknya, ya.";
        }
      }
    } else {
      audio.pause();
    }
  }

  [globalPlay, musicToggle, audioPlay].forEach((button) => {
    if (button) {
      button.addEventListener("click", toggleAudio);
    }
  });

  if (audio) {
    audio.addEventListener("play", () => {
      updateMusicButtons(true);
    });

    audio.addEventListener("pause", () => {
      updateMusicButtons(false);
    });

    audio.addEventListener("ended", () => {
      updateMusicButtons(false);
    });

    audio.addEventListener("timeupdate", () => {
      const percent = audio.duration
        ? (audio.currentTime / audio.duration) * 100
        : 0;

      const current = formatTime(audio.currentTime);

      if (globalProgress) {
        globalProgress.style.width = `${percent}%`;
      }

      if (progressFill) {
        progressFill.style.width = `${percent}%`;
      }

      if (globalCurrent) {
        globalCurrent.textContent = current;
      }

      if (currentTime) {
        currentTime.textContent = current;
      }
    });

    audio.addEventListener("loadedmetadata", () => {
      const total = formatTime(audio.duration);

      if (globalDuration) {
        globalDuration.textContent = total;
      }

      if (duration) {
        duration.textContent = total;
      }
    });

    audio.addEventListener("error", () => {
      if (musicNote) {
        musicNote.textContent =
          "Browser tidak bisa membaca file musik. Coba periksa format dan nama file.";
      }

      updateMusicButtons(false);
    });
  }

  /* =================================
     CLEANUP
  ================================= */

  window.addEventListener("pagehide", () => {
    if (heartTimer) {
      clearInterval(heartTimer);
    }

    if (sparkleTimer) {
      clearInterval(sparkleTimer);
    }
  });

})();
