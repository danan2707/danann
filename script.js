// Ganti kode sandi di bawah jika ingin mengubah sandi halaman.
const PAGE_PASSWORD = "112826";
const gate = document.getElementById("gate");
const site = document.getElementById("site");
document.getElementById("password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("password-input");
  if (input.value === PAGE_PASSWORD) {
    gate.style.display = "none";
    site.classList.remove("site-hidden");
    window.scrollTo(0, 0);
  } else {
    document.getElementById("password-error").textContent = "Kata sandinya belum tepat. Coba lagi, ya ♡";
    input.value = "";
    input.focus();
  }
});

const letterButton = document.getElementById("letter-button");
letterButton.addEventListener("click", () => {
  const content = document.getElementById("letter-content");
  const isOpen = !content.hidden;
  content.hidden = isOpen;
  letterButton.setAttribute("aria-expanded", String(!isOpen));
  document.getElementById("letter-button-text").textContent = isOpen ? "Tap to open the letter" : "Close the letter ♡";
});

const audio = document.getElementById("audio");
const playButton = document.getElementById("audio-play");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
function toggleAudio() {
  if (audio.paused) {
    audio.play().catch(() => {
      document.querySelector(".music-note").textContent =
        "File lagu belum tersedia. Tambahkan MP3 bernama to-the-bone.mp3 ke folder assets/music.";
    });
  } else audio.pause();
}
playButton.addEventListener("click", toggleAudio);
musicToggle.addEventListener("click", toggleAudio);
audio.addEventListener("play", () => { playButton.textContent = "Ⅱ"; musicLabel.textContent = "Pause music"; });
audio.addEventListener("pause", () => { playButton.textContent = "▶"; musicLabel.textContent = "Play music"; });
audio.addEventListener("timeupdate", () => {
  const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("current-time").textContent = fmt(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => document.getElementById("duration").textContent = fmt(audio.duration));
function fmt(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}
setInterval(() => {
  const heart = document.createElement("span");
  heart.className = "heart-float";
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}, 1100);
