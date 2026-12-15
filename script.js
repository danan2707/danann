
document.addEventListener("DOMContentLoaded", () => {

  /* PASSWORD */
  const gate = document.getElementById("gate");
  const site = document.getElementById("site");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (passwordInput.value === "112826") {
      gate.classList.add("gate-exit");

      setTimeout(() => {
        gate.style.display = "none";
        site.classList.remove("site-hidden");

        startWebsiteEffects();
        revealObserver.observeAll?.();
      }, 500);
    } else {
      passwordError.textContent = "Hmm, coba ingat-ingat lagi ya ♡";
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  /* GALLERY PHOTOS */
  const photos = [
    { src: "memory-1.webp", caption: "golden hour ♡" },
    { src: "memory-2.webp", caption: "little adventure" },
    { src: "memory-3.webp", caption: "one lovely day" },
    { src: "memory-4.webp", caption: "sweet memories" },
    { src: "memory-5.webp", caption: "tiny moments" },
    { src: "memory-6.webp", caption: "always a favorite" }
  ];

  const memoriesGallery = document.getElementById("memories-gallery");
  const timelineGallery = document.getElementById("timeline-gallery");

  function createPhoto(photo, index, type) {
    const figure = document.createElement("figure");
    figure.className = type === "memory" ? "polaroid" : "time-photo";

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.caption;
    image.loading = "lazy";

    image.addEventListener("error", () => {
      figure.style.display = "none";
      console.warn("Foto tidak ditemukan:", photo.src);
    });

    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;

    figure.appendChild(image);
    figure.appendChild(caption);

    figure.addEventListener("click", () => {
      figure.classList.toggle("photo-active");
    });

    if (index % 2 === 0) {
      figure.classList.add("tilt-left");
    } else {
      figure.classList.add("tilt-right");
    }

    return figure;
  }

  photos.forEach((photo, index) => {
    memoriesGallery.appendChild(createPhoto(photo, index, "memory"));
    timelineGallery.appendChild(createPhoto(photo, index, "timeline"));
  });

  /* NAVIGATION - SMOOTH SCROLL */
  const navButtons = document.querySelectorAll("[data-scroll]");

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.scroll;
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  /* ACTIVE NAVIGATION */
  const sections = document.querySelectorAll(
    "#home, #memories, #letter, #song, #timeline"
  );

  const navLinks = document.querySelectorAll(".nav-button");

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.dataset.scroll === entry.target.id
          );
        });
      }
    });
  }, {
    threshold: 0.35
  });

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

  /* SCROLL REVEAL */
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

  /* ENVELOPE */
  const envelope = document.getElementById("envelope");
  const envelopeButton = document.getElementById("envelope-button");
  const letterContent = document.getElementById("letter-content");

  envelopeButton.addEventListener("click", () => {
    const opened = envelope.classList.toggle("opened");

    if (opened) {
      envelopeButton.innerHTML = "♡ Close letter";
      setTimeout(() => {
        letterContent.hidden = false;
      }, 450);
    } else {
      envelopeButton.innerHTML = '<span class="envelope-emoji">✉</span> Open my letter';
      letterContent.hidden = true;
    }
  });

  /* MUSIC PLAYER */
  const audio = document.getElementById("audio");
  const globalPlay = document.getElementById("global-play");
  const audioPlay = document.getElementById("audio-play");
  const musicToggle = document.getElementById("music-toggle");

  const globalProgress = document.getElementById("global-progress");
  const audioProgress = document.getElementById("audio-progress");

  const currentTime = document.getElementById("current-time");
  const duration = document.getElementById("duration");
  const audioCurrent = document.getElementById("audio-current");
  const audioDuration = document.getElementById("audio-duration");

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  }

  async function toggleMusic() {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.log("Musik belum dapat diputar:", error);
      }
    } else {
      audio.pause();
    }

    updateMusicButtons();
  }

  function updateMusicButtons() {
    const playing = !audio.paused;

    globalPlay.textContent = playing ? "Ⅱ" : "▶";
    audioPlay.textContent = playing ? "Ⅱ" : "▶";
    musicToggle.textContent = playing ? "♫ Pause music" : "♫ Play music";
  }

  globalPlay.addEventListener("click", toggleMusic);
  audioPlay.addEventListener("click", toggleMusic);
  musicToggle.addEventListener("click", toggleMusic);

  audio.addEventListener("play", updateMusicButtons);
  audio.addEventListener("pause", updateMusicButtons);

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
    audioDuration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    const percent = audio.duration
      ? (audio.currentTime / audio.duration) * 100
      : 0;

    globalProgress.style.width = `${percent}%`;
    audioProgress.style.width = `${percent}%`;

    currentTime.textContent = formatTime(audio.currentTime);
    audioCurrent.textContent = formatTime(audio.currentTime);
  });

  /* FLOATING HEARTS */
  function createFloatingHeart() {
    const container = document.getElementById("floating-hearts");
    const heart = document.createElement("span");

    heart.className = "heart-float";
    heart.textContent = ["♡", "♥", "❤", "✿"][Math.floor(Math.random() * 4)];

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 17}px`;
    heart.style.animationDuration = `${8 + Math.random() * 7}s`;
    heart.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 16000);
  }

  /* FALLING PETALS */
  function createPetal() {
    const container = document.getElementById("petal-layer");
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = ["✿", "❀", "✧"][Math.floor(Math.random() * 3)];

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${12 + Math.random() * 14}px`;
    petal.style.animationDuration = `${9 + Math.random() * 8}s`;

    container.appendChild(petal);

    setTimeout(() => petal.remove(), 18000);
  }

  /* CURSOR SPARKLES */
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    if (Math.random() > 0.82) {
      const sparkle = document.createElement("span");

      sparkle.className = "cursor-sparkle";
      sparkle.textContent = ["✦", "✧", "♡"][Math.floor(Math.random() * 3)];

      sparkle.style.left = `${event.clientX}px`;
      sparkle.style.top = `${event.clientY}px`;

      document.getElementById("cursor-sparkles").appendChild(sparkle);

      setTimeout(() => sparkle.remove(), 850);
    }
  });

  /* HEART BURST WHEN SCREEN IS TOUCHED */
  document.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, input, nav, .global-player")) return;

    const mainHeart = document.createElement("span");
    mainHeart.className = "touch-love-main";
    mainHeart.textContent = "♥";
    mainHeart.style.left = `${event.clientX}px`;
    mainHeart.style.top = `${event.clientY}px`;

    document.body.appendChild(mainHeart);

    setTimeout(() => mainHeart.remove(), 850);

    for (let i = 0; i < 7; i++) {
      const heart = document.createElement("span");
      const angle = (Math.PI * 2 * i) / 7;
      const distance = 35 + Math.random() * 55;

      heart.className = "touch-love";
      heart.textContent = ["♡", "♥", "✧", "✿"][Math.floor(Math.random() * 4)];

      heart.style.left = `${event.clientX}px`;
      heart.style.top = `${event.clientY}px`;
      heart.style.setProperty("--love-x", `${Math.cos(angle) * distance}px`);
      heart.style.setProperty("--love-y", `${Math.sin(angle) * distance}px`);
      heart.style.setProperty("--love-size", `${14 + Math.random() * 15}px`);
      heart.style.setProperty("--love-rotate", `${Math.random() * 70 - 35}deg`);

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 1200);
    }
  });

  /* START EFFECTS */
  function startWebsiteEffects() {
    createFloatingHeart();
    createPetal();

    setInterval(createFloatingHeart, 1800);
    setInterval(createPetal, 2200);
  }

});
