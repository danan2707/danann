
/* =========================================================
   BUTETTDEMPULLLL — INTERAKSI & ANIMASI
   ========================================================= */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const PAGE_PASSWORD = "112826";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* PASSWORD */
  const gate = $("#gate");
  const site = $("#site");
  const passwordForm = $("#password-form");
  const passwordInput = $("#password-input");
  const passwordError = $("#password-error");

  if (passwordForm && gate && site) {
    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (passwordInput.value === PAGE_PASSWORD) {
        gate.classList.add("gate-leaving");

        window.setTimeout(() => {
          gate.hidden = true;
          site.classList.remove("site-hidden");
          site.classList.add("site-ready");

          window.scrollTo({ top: 0, behavior: "instant" });

          startAmbientEffects();
          observeSections();
        }, 420);

      } else {
        passwordError.textContent =
          "Kata sandinya belum tepat. Coba lagi, ya ♡";

        passwordInput.value = "";
        passwordInput.focus();

        passwordForm.classList.remove("shake");
        void passwordForm.offsetWidth;
        passwordForm.classList.add("shake");
      }
    });
  }

  /* ANIMASI SURAT */
  const letterButton = $("#letter-button");
  const letterContent = $("#letter-content");
  const letterButtonText = $("#letter-button-text");

  if (letterButton && letterContent) {
    letterButton.addEventListener("click", () => {
      const opening = letterContent.hidden;

      letterButton.classList.toggle("envelope-open", opening);
      letterContent.hidden = !opening;

      letterButton.setAttribute(
        "aria-expanded",
        String(opening)
      );

      if (letterButtonText) {
        letterButtonText.textContent = opening
          ? "Close the letter ♡"
          : "Tap to open the letter";
      }
    });
  }

  /* PEMUTAR MUSIK */
  const audio = $("#audio");
  const playButton = $("#audio-play");
  const musicToggle = $("#music-toggle");
  const musicLabel = $("#music-label");
  const musicNote = $("#music-note");
  const progressFill = $("#progress-fill");
  const currentTime = $("#current-time");
  const durationText = $("#duration");

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "0:00";
    }

    return `${Math.floor(seconds / 60)}:${String(
      Math.floor(seconds % 60)
    ).padStart(2, "0")}`;
  };

  const updatePlayState = (playing) => {
    if (playButton) {
      playButton.textContent = playing ? "Ⅱ" : "▶";

      playButton.setAttribute(
        "aria-label",
        playing ? "Jeda lagu" : "Putar lagu"
      );
    }

    if (musicLabel) {
      musicLabel.textContent = playing
        ? "Pause music"
        : "Play music";
    }

    const artwork = $(".song-art");

    if (artwork) {
      artwork.classList.toggle("is-playing", playing);
    }
  };

  async function toggleAudio() {
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();

        if (musicNote) {
          musicNote.textContent = "Now playing ♡";
        }

      } catch (error) {
        if (musicNote) {
          musicNote.textContent =
            "Lagu belum dapat diputar. Periksa nama file AAC, lokasi file, dan dukungan format browser.";
        }
      }

    } else {
      audio.pause();
    }
  }

  playButton?.addEventListener("click", toggleAudio);
  musicToggle?.addEventListener("click", toggleAudio);

  audio?.addEventListener("play", () => {
    updatePlayState(true);
  });

  audio?.addEventListener("pause", () => {
    updatePlayState(false);
  });

  audio?.addEventListener("ended", () => {
    updatePlayState(false);
  });

  audio?.addEventListener("timeupdate", () => {
    const percent = audio.duration
      ? (audio.currentTime / audio.duration) * 100
      : 0;

    if (progressFill) {
      progressFill.style.width = `${percent}%`;
    }

    if (currentTime) {
      currentTime.textContent = formatTime(audio.currentTime);
    }
  });

  audio?.addEventListener("loadedmetadata", () => {
    if (durationText) {
      durationText.textContent = formatTime(audio.duration);
    }
  });

  audio?.addEventListener("error", () => {
    if (musicNote) {
      musicNote.textContent =
        "File musik tidak ditemukan atau format AAC tidak didukung browser. Pastikan nama dan lokasi file sesuai.";
    }
  });

  /* PROGRESS BAR MUSIK */
  const progressBar = $(".audio-progress");

  if (progressBar && audio) {
    progressBar.setAttribute("role", "slider");
    progressBar.setAttribute("aria-label", "Posisi lagu");
    progressBar.setAttribute("tabindex", "0");

    const seek = (event) => {
      if (!Number.isFinite(audio.duration) || !audio.duration) {
        return;
      }

      const rect = progressBar.getBoundingClientRect();

      const ratio = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / rect.width)
      );

      audio.currentTime = ratio * audio.duration;
    };

    progressBar.addEventListener("click", seek);

    progressBar.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        audio.currentTime = Math.min(
          audio.duration,
          audio.currentTime + 5
        );
      }

      if (event.key === "ArrowLeft") {
        audio.currentTime = Math.max(
          0,
          audio.currentTime - 5
        );
      }
    });
  }

  /* FOTO DIPERBESAR / LIGHTBOX */
  const lightbox = $("#photo-lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxClose = $("#lightbox-close");

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("visible");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-active");

    window.setTimeout(() => {
      if (
        !lightbox.classList.contains("visible") &&
        lightboxImage
      ) {
        lightboxImage.src = "";
      }
    }, 260);
  }

  $$(".polaroid img, .hero-photo img").forEach((img) => {
    img.tabIndex = 0;
    img.style.cursor = "zoom-in";

    const open = () => {
      if (!lightbox || !lightboxImage) return;

      lightboxImage.src = img.currentSrc || img.src;
      lightboxImage.alt = img.alt || "Foto kenangan";

      if (lightboxCaption) {
        const caption =
          img.closest("figure")
            ?.querySelector("figcaption")
            ?.textContent || img.alt || "";

        lightboxCaption.textContent = caption;
      }

      lightbox.classList.add("visible");
      lightbox.setAttribute("aria-hidden", "false");

      document.body.classList.add("lightbox-active");
    };

    img.addEventListener("click", open);

    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  /* ANIMASI SCROLL */
  function observeSections() {
    const targets = $$(
      ".section, .timeline-item, .letter-card, .section-heading"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((item) => {
        item.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    targets.forEach((item) => {
      if (!item.classList.contains("hero")) {
        observer.observe(item);
      } else {
        item.classList.add("is-visible");
      }
    });
  }

  /* HATI DAN BINTANG BERGERAK */
  let ambientStarted = false;
  let heartTimer = null;
  let starTimer = null;

  function addFloatingHeart() {
    const container = $("#floating-hearts");

    if (!container || document.hidden) return;

    const heart = document.createElement("span");

    heart.className = "heart-float";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = `${Math.random() * 96}%`;
    heart.style.fontSize = `${12 + Math.random() * 17}px`;
    heart.style.animationDuration = `${7 + Math.random() * 6}s`;
    heart.style.opacity = `${0.45 + Math.random() * 0.45}`;

    container.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, 14000);
  }

  function addFloatingStar() {
    const container = $("#floating-stars");

    if (!container || document.hidden) return;

    const star = document.createElement("span");

    star.className = "star-float";
    star.textContent = Math.random() > 0.5 ? "✦" : "✧";

    star.style.left = `${Math.random() * 96}%`;
    star.style.top = `${Math.random() * 92}%`;
    star.style.fontSize = `${8 + Math.random() * 13}px`;
    star.style.animationDuration = `${1.8 + Math.random() * 2.8}s`;

    container.appendChild(star);

    window.setTimeout(() => {
      star.remove();
    }, 6000);
  }

  function startAmbientEffects() {
    if (ambientStarted) return;

    ambientStarted = true;

    addFloatingHeart();
    addFloatingStar();

    heartTimer = window.setInterval(
      addFloatingHeart,
      1250
    );

    starTimer = window.setInterval(
      addFloatingStar,
      850
    );
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (heartTimer) {
        window.clearInterval(heartTimer);
      }

      if (starTimer) {
        window.clearInterval(starTimer);
      }

      heartTimer = null;
      starTimer = null;

    } else if (ambientStarted) {
      if (!heartTimer) {
        heartTimer = window.setInterval(
          addFloatingHeart,
          1250
        );
      }

      if (!starTimer) {
        starTimer = window.setInterval(
          addFloatingStar,
          850
        );
      }
    }
  });

  /* GAMBAR RUSAK */
  $$("img").forEach((img) => {
    img.addEventListener("error", () => {
      img.classList.add("image-missing");
    });
  });

  /* NAVIGASI */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const target = $(link.getAttribute("href"));

      target?.setAttribute("tabindex", "-1");
    });
  });

  /* JIKA HALAMAN TANPA PASSWORD GATE */
  if (site && !site.classList.contains("site-hidden")) {
    site.classList.add("site-ready");

    startAmbientEffects();
    observeSections();
  }
});
