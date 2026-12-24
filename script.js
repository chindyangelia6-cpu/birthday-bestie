
/* =====================================
   PAGE NAVIGATION
===================================== */

function openMenu() {
  document.getElementById("menuScreen")?.classList.add("active");
}

function closeMenu() {
  document.getElementById("menuScreen")?.classList.remove("active");
}


/* =====================================
   WINDOW CONTROLS
===================================== */

function openWindow(windowId) {
  document.getElementById(windowId)?.classList.add("show");
}

function closeWindow(windowId) {
  const target = document.getElementById(windowId);

  if (!target) return;

  target.classList.remove("show");

  if (windowId === "letterWindow") {
    target.classList.remove("letter-opened");
  }
}


/* =====================================
   BIRTHDAY SURPRISE
===================================== */

function birthdaySurprise() {
  const modal = document.getElementById("birthdayModal");

  if (modal) {
    modal.classList.add("show");
    createHearts();
  }
}

function closeSurprise() {
  document.getElementById("birthdayModal")?.classList.remove("show");
}


/* =====================================
   FLOATING HEARTS
===================================== */

function createHearts() {
  const symbols = ["♡", "♥", "💕", "💗", "✨"];

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");

    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.color = "#e8a8c0";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.transition = "transform 3s ease, opacity 3s ease";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform =
        `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 3200);
  }
}


/* =====================================
   MODAL CLICK OUTSIDE
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const birthdayModal = document.getElementById("birthdayModal");

  birthdayModal?.addEventListener("click", (event) => {
    if (event.target === birthdayModal) {
      closeSurprise();
    }
  });
});


/* =====================================
   MUSIC PLAYER
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const bgMusic = document.getElementById("bgMusic");
  const playButton = document.getElementById("playMusic");
  const progress = document.getElementById("musicProgress");
  const currentTime = document.getElementById("currentTime");
  const duration = document.getElementById("duration");
  const volume = document.getElementById("musicVolume");
  const status = document.getElementById("musicStatus");

  if (!bgMusic || !playButton) {
    console.error("Music player HTML elements are missing.");
    return;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  }

  function updateStatus(message) {
    if (status) status.textContent = message;
  }

  // Initial volume
  bgMusic.volume = volume ? Number(volume.value) : 0.7;

  // Play / Pause
  playButton.addEventListener("click", async () => {
    if (bgMusic.paused) {
      try {
        updateStatus("Loading your song ♡");

        await bgMusic.play();

        playButton.textContent = "Ⅱ";
        updateStatus("Now playing for you ♡");

      } catch (error) {
        console.error("Music playback error:", error);

        playButton.textContent = "▶";
        updateStatus("Song could not be played. Check song.mp3 ♡");
      }
    } else {
      bgMusic.pause();

      playButton.textContent = "▶";
      updateStatus("Music paused ♡");
    }
  });

  // Metadata
  bgMusic.addEventListener("loadedmetadata", () => {
    if (duration) {
      duration.textContent = formatTime(bgMusic.duration);
    }
  });

  // Progress
  bgMusic.addEventListener("timeupdate", () => {
    if (!Number.isFinite(bgMusic.duration)) return;

    if (progress) {
      progress.value =
        (bgMusic.currentTime / bgMusic.duration) * 100;
    }

    if (currentTime) {
      currentTime.textContent = formatTime(bgMusic.currentTime);
    }
  });

  // Seek
  progress?.addEventListener("input", () => {
    if (Number.isFinite(bgMusic.duration)) {
      bgMusic.currentTime =
        (Number(progress.value) / 100) * bgMusic.duration;
    }
  });

  // Volume
  volume?.addEventListener("input", () => {
    bgMusic.volume = Number(volume.value);
  });

  // Play state
  bgMusic.addEventListener("play", () => {
    playButton.textContent = "Ⅱ";
  });

  bgMusic.addEventListener("pause", () => {
    playButton.textContent = "▶";
  });

  // Audio error
  bgMusic.addEventListener("error", () => {
    console.error("Audio file could not be loaded:", bgMusic.error);
    playButton.textContent = "▶";
    updateStatus("Song not found. Please check the MP3 file ♡");
  });

  // Ended
  bgMusic.addEventListener("ended", () => {
    playButton.textContent = "▶";

    if (progress) progress.value = 0;
    if (currentTime) currentTime.textContent = "0:00";

    updateStatus("Hope you enjoyed the song ♡");
  });
});


/* =====================================
   LETTER INTERACTION
===================================== */

function openLetterPaper() {
  document.getElementById("letterWindow")?.classList.add("letter-opened");
}

function closeLetterPaper() {
  document.getElementById("letterWindow")?.classList.remove("letter-opened");
}
