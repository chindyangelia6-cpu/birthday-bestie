
/* =========================
   PAGE NAVIGATION
========================= */

function openMenu() {
  const menu = document.getElementById("menuScreen");

  if (menu) {
    menu.classList.add("active");
  }
}

function closeMenu() {
  const menu = document.getElementById("menuScreen");

  if (menu) {
    menu.classList.remove("active");
  }
}

/* =========================
   WINDOW CONTROLS
========================= */

function openWindow(windowId) {
  const target = document.getElementById(windowId);

  if (target) {
    target.classList.add("show");
  }
}

function closeWindow(windowId) {
  const target = document.getElementById(windowId);

  if (target) {
    target.classList.remove("show");
  }
}

/* =========================
   BIRTHDAY SURPRISE
========================= */

function birthdaySurprise() {
  const modal = document.getElementById("birthdayModal");

  if (modal) {
    modal.classList.add("show");
    createHearts();
  }
}

function closeSurprise() {
  const modal = document.getElementById("birthdayModal");

  if (modal) {
    modal.classList.remove("show");
  }
}

/* =========================
   FLOATING HEARTS
========================= */

function createHearts() {
  const heartSymbols = ["♡", "♥", "💕", "💗", "✨"];

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");

    heart.textContent =
      heartSymbols[
        Math.floor(Math.random() * heartSymbols.length)
      ];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.color = "#e8a8c0";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "200";
    heart.style.transition =
      "transform 3s ease, opacity 3s ease";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.transform =
        `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;

      heart.style.opacity = "0";
    }, 50);

    setTimeout(() => {
      heart.remove();
    }, 3100);
  }
}

/* =========================
   MODAL CLICK OUTSIDE
========================= */

const birthdayModal =
  document.getElementById("birthdayModal");

if (birthdayModal) {
  birthdayModal.addEventListener("click", function(event) {
    if (event.target === birthdayModal) {
      closeSurprise();
    }
  });
}


/* =====================================
   MUSIC PLAYER
===================================== */

const bgMusic = document.getElementById("bgMusic");
const playMusic = document.getElementById("playMusic");
const musicProgress = document.getElementById("musicProgress");
const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");
const musicVolume = document.getElementById("musicVolume");
const musicStatus = document.getElementById("musicStatus");

function formatMusicTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Play and pause
playMusic.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      playMusic.textContent = "Ⅱ";
      musicStatus.textContent = "Now playing for you ♡";
    } catch (error) {
      musicStatus.textContent = "Song could not be played. Check the file ♡";
      console.error("Music playback error:", error);
    }
  } else {
    bgMusic.pause();
    playMusic.textContent = "▶";
    musicStatus.textContent = "Music paused ♡";
  }
});

// Load duration
bgMusic.addEventListener("loadedmetadata", () => {
  durationText.textContent = formatMusicTime(bgMusic.duration);
});

// Update progress
bgMusic.addEventListener("timeupdate", () => {
  if (!Number.isFinite(bgMusic.duration)) return;

  musicProgress.value =
    (bgMusic.currentTime / bgMusic.duration) * 100;

  currentTimeText.textContent =
    formatMusicTime(bgMusic.currentTime);
});

// Seek music
musicProgress.addEventListener("input", () => {
  if (Number.isFinite(bgMusic.duration)) {
    bgMusic.currentTime =
      (musicProgress.value / 100) * bgMusic.duration;
  }
});

// Volume
musicVolume.addEventListener("input", () => {
  bgMusic.volume = Number(musicVolume.value);
});

bgMusic.volume = 0.7;

// When song ends
bgMusic.addEventListener("ended", () => {
  playMusic.textContent = "▶";
  musicProgress.value = 0;
  currentTimeText.textContent = "0:00";
  musicStatus.textContent = "Hope you enjoyed the song ♡";
});


/* =====================================
   LETTER INTERACTION
===================================== */

function openLetterPaper() {
  const letterWindow = document.getElementById("letterWindow");

  if (letterWindow) {
    letterWindow.classList.add("letter-opened");
  }
}

function closeLetterPaper() {
  const letterWindow = document.getElementById("letterWindow");

  if (letterWindow) {
    letterWindow.classList.remove("letter-opened");
  }
}


function closeWindow(windowId) {
  const target = document.getElementById(windowId);

  if (target) {
    target.classList.remove("show");

    if (windowId === "letterWindow") {
      target.classList.remove("letter-opened");
    }
  }
}
