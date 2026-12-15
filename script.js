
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
  let heartTimer = null;
  let sparkleTimer = null;
  let lastTouchEffect = 0;

  /* =================================
     PHOTO COLLECTION
     1-6 WEBP
     7-26 JPG
  ================================= */

  const photos = [
    "./memory-1.webp",
    "./memory-2.webp",
    "./memory-3.webp",
    "./memory-4.webp",
    "./memory-5.webp",
    "./memory-6.webp",
    "./memory-7.jpg",
    "./memory-8.jpg",
    "./memory-9.jpg",
    "./memory-10.jpg",
    "./memory-11.jpg",
    "./memory-12.jpg",
    "./memory-13.jpg",
    "./memory-14.jpg",
    "./memory-15.jpg",
    "./memory-16.jpg",
    "./memory-17.jpg",
    "./memory-18.jpg",
    "./memory-19.jpg",
    "./memory-20.jpg",
    "./memory-21.jpg",
    "./memory-22.jpg",
    "./memory-23.jpg",
    "./memory-24.jpg",
    "./memory-25.jpg",
    "./memory-26.jpg"
  ];

  const captions = [
    "golden hour ♡",
    "little adventure",
    "one lovely day",
    "sweet memories",
    "tiny moments",
    "always a favorite",
    "a little happiness",
    "our favorite story",
    "just another day",
    "lovely little things",
    "a memory to keep",
    "somewhere in time",
    "our happy place",
    "a piece of us",
    "beautiful moments",
    "little by little",
    "the best memories",
    "a day to remember",
    "endless stories",
    "my favorite view",
    "one more memory",
    "together is nice",
    "simple but special",
    "our little world",
    "forever remembered",
    "and more to come ♡"
  ];

  /* =================================
     CREATE PHOTO GALLERY
  ================================= */

  function createPhotoFigure(src, index, type) {
    const figure = document.createElement("figure");

    figure.className = type === "timeline"
      ? "time-photo"
      : `polaroid ${index % 2 === 0 ? "tilt-left" : "tilt-right"}`;

    const image = document.createElement("img");
    image.src = src;
    image.alt = `Kenangan kita ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.textContent = captions[index] || "little memories ♡";

    figure.append(image, caption);

    figure.addEventListener("click", () => {
      figure.classList.toggle("photo-active");
    });

    return figure;
  }

  function buildGalleries() {
    const memoriesGallery = $("#memories-gallery");
    const timelineGallery = $("#timeline-gallery");

    if (memoriesGallery) {
      photos.forEach((src, index) => {
        memoriesGallery.appendChild(
          createPhotoFigure(src, index, "memory")
        );
      });
    }

    if (timelineGallery) {
      // Urutan kedua dibuat berbeda dari Memories.
      const timelineOrder = [
        0, 6, 2, 10, 4, 8, 1, 12, 5,
        14, 3, 16, 7, 18, 9, 20, 11,
        22, 13, 24, 15, 17, 19, 21, 23, 25
      ];

      timelineOrder.forEach((index) => {
        timelineGallery.appendChild(
          createPhotoFigure(photos[index], index, "timeline")
        );
      });
    }
  }

  buildGalleries();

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
     NAVIGATION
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

    void target.offsetWidth;

    target.classList.add("active", "page-enter");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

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

    if (!layer || !effectsStarted) return;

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
     FLOATING SPARKLES
  ================================= */

  function createSparkle() {
    const layer = $("#floating-hearts");

    if (!layer || !effectsStarted) return;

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

    heartTimer = window.setInterval(createHeart, 1200);
    sparkleTimer = window.setInterval(createSparkle, 900);
  }

  /* =================================
     TOUCH LOVE BURST
  ================================= */

  function createTouchLove(x, y) {
    const layer = $("#floating-hearts");

    if (!layer || !effectsStarted) return;

    const hearts = ["♡", "♥", "💗", "💕", "💖", "✧"];

    const mainHeart = document.createElement("span");

    mainHeart.className = "touch-love-main";
    mainHeart.textContent = "♥";
    mainHeart.style.left = `${x}px`;
    mainHeart.style.top = `${y}px`;

    layer.appendChild(mainHeart);

    window.setTimeout(() => mainHeart.remove(), 900);

    for (let i = 0; i < 9; i++) {
      const heart = document.createElement("span");

      heart.className = "touch-love";
      heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

      const angle = (Math.PI * 2 * i) / 9;
      const distance = 45 + Math.random() * 65;

      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;

      heart.style.setProperty(
        "--love-x",
        `${Math.cos(angle) * distance}px`
      );

      heart.style.setProperty(
        "--love-y",
        `${Math.sin(angle) * distance}px`
      );

      heart.style.setProperty(
        "--love-size",
        `${14 + Math.random() * 13}px`
      );

      heart.style.setProperty(
        "--love-rotate",
        `${Math.random() * 100 - 50}deg`
      );

      layer.appendChild(heart);

      window.setTimeout(() => heart.remove(), 1300);
    }
  }

  document.addEventListener("pointerdown", (event) => {
    if (!effectsStarted) return;
    if (site.classList.contains("site-hidden")) return;
    if (event.button !== 0) return;

    // Menghindari efek berlebihan jika perangkat
    // mengirimkan event sentuhan berulang.
    const now = Date.now();

    if (now - lastTouchEffect < 90) return;

    lastTouchEffect = now;

    createTouchLove(event.clientX, event.clientY);
  });

  /* =================================
     CURSOR SPARKLES
  ================================= */

  const cursorLayer = $("#cursor-sparkles");

  document.addEventListener("mousemove", (event) => {
    if (!cursorLayer || !effectsStarted) return;
    if (Math.random() > .78) return;

    const sparkle = document.createElement("span");

    sparkle.className = "cursor-sparkle";
    sparkle.textContent = Math.random() > .5 ? "✧" : "✦";

    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;

    cursorLayer.appendChild(sparkle);

    window.setTimeout(() => sparkle.remove(), 850);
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
          "Browser tidak bisa membaca file musik. Periksa nama dan format file.";
      }

      updateMusicButtons(false);
    });
  }

  /* =================================
     CLEANUP
  ================================= */

  window.addEventListener("pagehide", () => {
    if (heartTimer) clearInterval(heartTimer);
    if (sparkleTimer) clearInterval(sparkleTimer);
  });

})();
