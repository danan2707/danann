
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
      }, 450);
    } else {
      passwordError.textContent = "Hmm, coba ingat-ingat lagi ya ♡";
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  /* ALL 26 PHOTOS IN THE CORRECT ORDER */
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

  const photosPerPage = 6;
  const galleryStates = {
    memories: 0,
    timeline: 0
  };

  /* PHOTO BURST */
  function createBurst(x, y, amount = 18, className = "burst-piece") {
    const layer = document.getElementById("burst-layer");
    const symbols = ["♡", "♥", "✿", "❀", "✧", "✦", "❤"];

    for (let i = 0; i < amount; i++) {
      const piece = document.createElement("span");
      const angle = (Math.PI * 2 * i) / amount + Math.random() * 0.3;
      const distance = 55 + Math.random() * 115;

      piece.className = className;
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.setProperty("--x", `${x}px`);
      piece.style.setProperty("--y", `${y}px`);
      piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      piece.style.setProperty("--size", `${13 + Math.random() * 19}px`);
      piece.style.setProperty("--rot", `${Math.random() * 150 - 75}deg`);
      piece.style.setProperty("--duration", `${700 + Math.random() * 550}ms`);

      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 1400);
    }
  }

  /* CREATE PHOTO CARD */
  function createPhotoCard(photo, index, type) {
    const figure = document.createElement("figure");
    figure.className = type === "memory" ? "polaroid" : "time-photo";

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = `Kenangan ${index + 1}`;
    image.loading = "eager";

    image.addEventListener("error", () => {
      figure.classList.add("photo-missing");
      figure.innerHTML = `
        <div class="missing-photo">
          <span>♡</span>
          <small>${photo.src}</small>
        </div>
        <figcaption>${photo.caption}</figcaption>
      `;
      console.warn("Foto tidak ditemukan:", photo.src);
    }, { once: true });

    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;

    figure.appendChild(image);
    figure.appendChild(caption);

    if (index % 2 === 0) {
      figure.style.transform = "rotate(-2deg)";
    } else {
      figure.style.transform = "rotate(2deg)";
    }

    figure.addEventListener("click", (event) => {
      figure.classList.toggle("photo-active");
      createBurst(event.clientX, event.clientY, 20);
    });

    return figure;
  }

  /* PAGINATED GALLERIES */
  function renderGallery(type) {
    const isMemory = type === "memories";
    const gallery = document.getElementById(
      isMemory ? "memories-gallery" : "timeline-gallery"
    );
    const count = document.getElementById(
      isMemory ? "memories-count" : "timeline-count"
    );
    const previous = document.getElementById(
      isMemory ? "memories-prev" : "timeline-prev"
    );
    const next = document.getElementById(
      isMemory ? "memories-next" : "timeline-next"
    );

    const pageIndex = galleryStates[type];
    const start = pageIndex * photosPerPage;
    const end = Math.min(start + photosPerPage, photos.length);

    gallery.innerHTML = "";

    photos.slice(start, end).forEach((photo, localIndex) => {
      gallery.appendChild(
        createPhotoCard(photo, start + localIndex, isMemory ? "memory" : "timeline")
      );
    });

    count.textContent = `${start + 1}–${end} / ${photos.length}`;
    previous.disabled = pageIndex === 0;
    next.disabled = end >= photos.length;
  }

  function changeGalleryPage(type, direction) {
    const maxPage = Math.ceil(photos.length / photosPerPage) - 1;
    const nextPage = galleryStates[type] + direction;

    if (nextPage < 0 || nextPage > maxPage) return;

    galleryStates[type] = nextPage;
    renderGallery(type);
  }

  document.getElementById("memories-prev").addEventListener("click", () => {
    changeGalleryPage("memories", -1);
  });
  document.getElementById("memories-next").addEventListener("click", () => {
    changeGalleryPage("memories", 1);
  });
  document.getElementById("timeline-prev").addEventListener("click", () => {
    changeGalleryPage("timeline", -1);
  });
  document.getElementById("timeline-next").addEventListener("click", () => {
    changeGalleryPage("timeline", 1);
  });

  renderGallery("memories");
  renderGallery("timeline");

  /* PAGE NAVIGATION */
  const pageNames = ["home", "memories", "letter", "song", "timeline"];
  let currentPage = "home";
  let navigationLocked = false;

  function flowerTransition() {
    const layer = document.getElementById("transition-layer");
    const symbols = ["✿", "❀", "✧", "♡", "🌸"];

    for (let i = 0; i < 32; i++) {
      const petal = document.createElement("span");
      petal.className = "transition-petal";
      petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      petal.style.setProperty("--x", `${Math.random() * 100}vw`);
      petal.style.setProperty("--y", `${Math.random() * 100}vh`);
      petal.style.setProperty("--dx", `${Math.random() * 300 - 150}px`);
      petal.style.setProperty("--dy", `${Math.random() * 260 - 130}px`);
      petal.style.setProperty("--size", `${15 + Math.random() * 23}px`);
      petal.style.setProperty("--rot", `${Math.random() * 300 - 150}deg`);
      petal.style.setProperty("--duration", `${650 + Math.random() * 500}ms`);
      layer.appendChild(petal);
      setTimeout(() => petal.remove(), 1300);
    }
  }

  function openPage(pageName) {
    if (!pageNames.includes(pageName) || pageName === currentPage || navigationLocked) {
      return;
    }

    navigationLocked = true;
    const oldPage = document.querySelector(".page.active");
    const newPage = document.querySelector(`[data-page="${pageName}"]`);

    flowerTransition();

    if (oldPage) {
      oldPage.classList.add("leaving");
    }

    setTimeout(() => {
      if (oldPage) {
        oldPage.classList.remove("active", "leaving", "entering");
      }

      newPage.classList.add("active", "entering");
      currentPage = pageName;

      setTimeout(() => {
        newPage.classList.remove("entering");
        navigationLocked = false;
      }, 800);
    }, 300);
  }

  document.querySelectorAll("[data-next]").forEach((button) => {
    button.addEventListener("click", () => openPage(button.dataset.next));
  });

  document.querySelectorAll("[data-prev]").forEach((button) => {
    button.addEventListener("click", () => openPage(button.dataset.prev));
  });

  /* LETTER ENVELOPE */
  const envelope = document.getElementById("envelope");
  const envelopeButton = document.getElementById("envelope-button");
  const letterContent = document.getElementById("letter-content");

  envelopeButton.addEventListener("click", () => {
    const opened = envelope.classList.toggle("opened");

    if (opened) {
      envelopeButton.textContent = "♡ Close letter";
      setTimeout(() => {
        letterContent.hidden = false;
      }, 400);
    } else {
      envelopeButton.textContent = "✉ Open my letter";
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

  audio.addEventListener("error", () => {
    console.warn("File musik tidak dapat dibaca. Periksa nama file musik di GitHub.");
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

  function startWebsiteEffects() {
    for (let i = 0; i < 5; i++) {
      setTimeout(createFloatingHeart, i * 400);
      setTimeout(createPetal, i * 500);
    }

    setInterval(createFloatingHeart, 1800);
    setInterval(createPetal, 2200);
  }

  /* CLICK HERO PHOTO */
  document.querySelectorAll(".photo-clickable").forEach((photo) => {
    photo.addEventListener("click", (event) => {
      createBurst(event.clientX, event.clientY, 24);
    });
  });
});
