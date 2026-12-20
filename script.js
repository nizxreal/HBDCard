// Tambah atau edit daftar foto kenangan di sini (bebas sebanyak apa pun!).
// Cukup taruh file fotonya di folder photos/ lalu tambahkan item baru di bawah.
const MEMORIES = [
  {
    src: "photos/foto1.jpg",
    date: "Chapter 01",
    title: "Senyum yang bikin jatuh cinta lagi",
    caption: "Hari waktu kamu senyum tanpa sadar, aku langsung sadar kalau aku mau jagain senyum ini selama mungkin.",
    sign: "Selamanya favoritku"
  },
  {
    src: "photos/foto2.jpg",
    date: "Chapter 02",
    title: "Waktu yang selalu terasa kurang",
    caption: "Pulang paling malam pun rasanya masih kurang lama kalau masih sama kamu. Setiap menit selalu berarti.",
    sign: "Jangan bosan jalan bareng"
  },
  {
    src: "photos/foto3.jpg",
    date: "Chapter 03",
    title: "Sebelahmu selalu jadi rumah",
    caption: "Di antara semua tempat ramai dan kepala yang penuh pikiran, duduk di sebelahmu selalu bikin semuanya tenang.",
    sign: "Tempat pulang paling nyaman"
  },
  {
    src: "photos/foto4.jpg",
    date: "Chapter 04",
    title: "Lebih banyak tawa tahun ini",
    caption: "Semoga di umur barumu ini, lebih banyak hal kecil yang bikin kamu ketawa lepas kayak di foto ini.",
    sign: "Aku ikut bahagia lihatnya"
  },
  {
    src: "photos/foto5.jpg",
    date: "Chapter 05",
    title: "Langkah kecil bersama",
    caption: "Terima kasih sudah sabar menemaniku tumbuh, belajar, dan melewati hari-hari yang tidak selalu mudah.",
    sign: "Bareng terus ya"
  },
  {
    src: "photos/foto6.jpg",
    date: "Chapter 06",
    title: "Bab berikutnya milik kita",
    caption: "Masih banyak tempat yang belum kita datangi dan cerita yang belum kita tulis. Aku siap jalanin semuanya sama kamu.",
    sign: "Selamat ulang tahun, Sayang"
  }
];

const LETTER_TEXT = `Selamat ulang tahun ya, Sayang.

Di umur barumu ini, aku tidak minta hal yang muluk-muluk. Aku cuma ingin kamu selalu sehat, selalu dikelilingi hal-hal baik, dan jangan pernah ragu sama betapa berharganya dirimu.

Kalau suatu hari dunia terasa terlalu berisik atau pundakmu lagi capek, ingat ya: kamu selalu punya tempat untuk pulang. Aku selalu ada di sini buat dengerin semua ceritamu, tanpa menghakimi, tanpa buru-buru.

Terima kasih sudah bertahan sejauh ini, dan terima kasih sudah memilih berjalan bersamaku. Selamat bertambah usia, tetaplah jadi kamu yang selalu aku sayang.`;

const SLIDE_DURATION_MS = 5800;

const gate = document.getElementById("intro-gate");
const openBtn = document.getElementById("open-btn");
const story = document.getElementById("story");
const candleBtn = document.getElementById("candle-btn");
const flame = document.getElementById("flame");
const flameHalo = document.getElementById("flame-halo");
const smokeWrap = document.getElementById("smoke-wrap");
const wishStatus = document.getElementById("wish-status");

const cinemaSlidesEl = document.getElementById("cinema-slides");
const cinemaOverlayEl = document.querySelector(".cinema-overlay");
const cinemaDateEl = document.getElementById("cinema-date");
const cinemaCounterEl = document.getElementById("cinema-counter");
const cinemaTitleEl = document.getElementById("cinema-title");
const cinemaCaptionEl = document.getElementById("cinema-caption");
const cinemaDotsEl = document.getElementById("cinema-dots");
const cinemaControlsEl = document.querySelector(".cinema-controls");
const fbPrevBtn = document.getElementById("fb-prev");
const fbNextBtn = document.getElementById("fb-next");
const fbToggleBtn = document.getElementById("fb-toggle");

const galleryGridEl = document.getElementById("gallery-grid");
const typedLetter = document.getElementById("typed-letter");
const replayFlashbackBtn = document.getElementById("replay-flashback");
const replayBtn = document.getElementById("replay-confetti");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const hugBtn = document.getElementById("hug-btn");
const hugRing = document.getElementById("hug-ring-fill");
const hugStatus = document.getElementById("hug-status");

const ambientCanvas = document.getElementById("ambient-canvas");
const ambientCtx = ambientCanvas.getContext("2d");
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- Partikel Cahaya Latar ---
let ambientDots = [];
function resizeCanvases() {
  ambientCanvas.width = confettiCanvas.width = window.innerWidth;
  ambientCanvas.height = confettiCanvas.height = window.innerHeight;
  const count = Math.min(48, Math.floor(window.innerWidth / 26));
  ambientDots = Array.from({ length: count }, () => ({
    x: Math.random() * ambientCanvas.width,
    y: Math.random() * ambientCanvas.height,
    r: Math.random() * 2 + 0.8,
    vy: -(Math.random() * 0.3 + 0.1),
    vx: (Math.random() - 0.5) * 0.15,
    alpha: Math.random() * 0.45 + 0.15
  }));
}
window.addEventListener("resize", resizeCanvases);
resizeCanvases();

function tickAmbient() {
  if (prefersReducedMotion) return;
  ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
  for (const d of ambientDots) {
    d.x += d.vx;
    d.y += d.vy;
    if (d.y < -10) {
      d.y = ambientCanvas.height + 10;
      d.x = Math.random() * ambientCanvas.width;
    }
    ambientCtx.beginPath();
    ambientCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ambientCtx.fillStyle = `rgba(231, 190, 138, ${d.alpha})`;
    ambientCtx.fill();
  }
  requestAnimationFrame(tickAmbient);
}
tickAmbient();

// --- Konfeti & Partikel Hati ---
let particles = [];
let confettiId = null;

function drawHeart(ctx, size) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.7, 0, s * 1.45);
  ctx.bezierCurveTo(s * 1.4, s * 0.7, s, -s * 0.4, 0, s * 0.4);
  ctx.fill();
}

function launchConfetti(count = 110, originX = 0.5, originY = 0.38) {
  if (prefersReducedMotion) return;
  const colors = ["#e57a84", "#e7be8a", "#fffaf4", "#f3a6b8", "#ffd166"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: confettiCanvas.width * (originX + (Math.random() - 0.5) * 0.35),
      y: confettiCanvas.height * originY,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 3,
      size: Math.random() * 6 + 4.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.18,
      isHeart: Math.random() < 0.28
    });
  }
  if (!confettiId) tickConfetti();
}

function tickConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  particles = particles.filter((p) => p.alpha > 0.02 && p.y < confettiCanvas.height + 24);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.23;
    p.vx *= 0.99;
    p.rot += p.vRot;
    p.alpha -= 0.0055;

    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(0, p.alpha);
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    if (p.isHeart) {
      drawHeart(confettiCtx, p.size);
    } else {
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    }
    confettiCtx.restore();
  }

  if (particles.length > 0) {
    confettiId = requestAnimationFrame(tickConfetti);
  } else {
    confettiId = null;
  }
}

// --- Kotak Musik Web Audio ---
const MELODY = [
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.6], [261.63, 0.6], [349.23, 0.6], [329.63, 1.1],
  [261.63, 0.35], [261.63, 0.25], [293.66, 0.6], [261.63, 0.6], [392.0, 0.6], [349.23, 1.1],
  [261.63, 0.35], [261.63, 0.25], [523.25, 0.6], [440.0, 0.6], [349.23, 0.55], [329.63, 0.55], [293.66, 1.0],
  [466.16, 0.35], [466.16, 0.25], [440.0, 0.6], [349.23, 0.6], [392.0, 0.6], [349.23, 1.3]
];

let audioCtx = null;
let musicPlaying = false;
let noteTimer = null;
let noteIndex = 0;

function playBellNote(freq, dur) {
  if (!audioCtx || !musicPlaying) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.075, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.3);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + dur * 1.35);
}

function scheduleNextNote() {
  if (!musicPlaying) return;
  const [freq, dur] = MELODY[noteIndex % MELODY.length];
  playBellNote(freq, dur);
  noteIndex++;
  noteTimer = setTimeout(scheduleNextNote, dur * 680);
}

function setMusicState(on) {
  musicPlaying = on;
  musicToggle.classList.toggle("is-muted", !on);
  musicLabel.textContent = on ? "Musik: Nyala" : "Musik: Mati";
  if (on) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    clearTimeout(noteTimer);
    scheduleNextNote();
  } else {
    clearTimeout(noteTimer);
  }
}
musicToggle.addEventListener("click", () => setMusicState(!musicPlaying));

// --- Render Flashback Cinema & Galeri Polaroid dari MEMORIES ---
function renderMemories() {
  MEMORIES.forEach((m, idx) => {
    // 1. Cinema slide
    const slide = document.createElement("div");
    slide.className = "cinema-slide";
    slide.dataset.placeholder = `${m.date} — ${m.title}`;
    const img = document.createElement("img");
    img.src = m.src;
    img.alt = m.title;
    img.loading = idx < 2 ? "eager" : "lazy";
    img.addEventListener("error", () => {
      img.style.display = "none";
      slide.classList.add("is-missing");
    });
    slide.appendChild(img);
    cinemaSlidesEl.appendChild(slide);

    // 2. Progress segment
    const seg = document.createElement("button");
    seg.type = "button";
    seg.className = "progress-seg";
    seg.setAttribute("aria-label", `Lompat ke foto ${idx + 1}`);
    const fill = document.createElement("span");
    fill.className = "progress-seg-fill";
    seg.appendChild(fill);
    seg.addEventListener("click", () => goToSlide(idx, true));
    cinemaDotsEl.appendChild(seg);

    // 3. Polaroid flip card
    const card = document.createElement("article");
    card.className = "polaroid";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
      <div class="polaroid-inner">
        <div class="polaroid-face polaroid-front">
          <div class="polaroid-img-wrap">
            <img src="${m.src}" alt="${m.title}" loading="lazy" />
          </div>
          <p class="polaroid-caption">${m.title}</p>
          <span class="flip-hint">Ketuk untuk balik &rarr;</span>
        </div>
        <div class="polaroid-face polaroid-back">
          <span class="back-tag">${m.date}</span>
          <p>${m.caption}</p>
          <span class="back-sign">${m.sign}</span>
        </div>
      </div>
    `;
    const pImg = card.querySelector("img");
    pImg.addEventListener("error", () => {
      pImg.style.display = "none";
      pImg.parentElement.classList.add("is-missing");
    });
    const toggleFlip = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    };
    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
    galleryGridEl.appendChild(card);
  });
}
renderMemories();

// --- Logika Cinema Flashback ---
let currentSlide = 0;
let fbTimer = null;
let fbPlaying = true;
let fbStarted = false;

function formatNum(n) {
  return String(n).padStart(2, "0");
}

function goToSlide(index, resetTimer = true) {
  const slides = cinemaSlidesEl.querySelectorAll(".cinema-slide");
  const segs = cinemaDotsEl.querySelectorAll(".progress-seg");
  if (!slides.length) return;

  currentSlide = (index + slides.length) % slides.length;
  const item = MEMORIES[currentSlide];

  slides.forEach((s, i) => {
    const active = i === currentSlide;
    s.classList.toggle("is-active", active);
    if (active) {
      const img = s.querySelector("img");
      if (img) {
        img.style.animation = "none";
        void img.offsetWidth;
        img.style.animation = "";
      }
    }
  });

  segs.forEach((seg, i) => {
    seg.classList.remove("is-active", "is-done");
    if (i < currentSlide) seg.classList.add("is-done");
    if (i === currentSlide) {
      void seg.offsetWidth;
      seg.classList.add("is-active");
    }
  });

  cinemaOverlayEl.classList.add("is-switching");
  setTimeout(() => {
    cinemaDateEl.textContent = item.date;
    cinemaCounterEl.textContent = `${formatNum(currentSlide + 1)} / ${formatNum(slides.length)}`;
    cinemaTitleEl.textContent = item.title;
    cinemaCaptionEl.textContent = item.caption;
    cinemaOverlayEl.classList.remove("is-switching");
  }, 240);

  if (resetTimer && fbPlaying) scheduleFlashback();
}

function scheduleFlashback() {
  clearTimeout(fbTimer);
  if (!fbPlaying || prefersReducedMotion) return;
  fbTimer = setTimeout(() => goToSlide(currentSlide + 1, true), SLIDE_DURATION_MS);
}

function startFlashback(fromStart = false) {
  fbStarted = true;
  fbPlaying = true;
  fbToggleBtn.textContent = "Jeda";
  cinemaControlsEl.classList.remove("is-paused");
  goToSlide(fromStart ? 0 : currentSlide, true);
}

fbPrevBtn.addEventListener("click", () => goToSlide(currentSlide - 1, true));
fbNextBtn.addEventListener("click", () => goToSlide(currentSlide + 1, true));
fbToggleBtn.addEventListener("click", () => {
  fbPlaying = !fbPlaying;
  fbToggleBtn.textContent = fbPlaying ? "Jeda" : "Lanjut";
  cinemaControlsEl.classList.toggle("is-paused", !fbPlaying);
  if (fbPlaying) {
    scheduleFlashback();
  } else {
    clearTimeout(fbTimer);
  }
});

// --- Surat Efek Ketik ---
let letterStarted = false;
function typeLetter() {
  if (letterStarted) return;
  letterStarted = true;
  if (prefersReducedMotion) {
    typedLetter.textContent = LETTER_TEXT;
    return;
  }
  typedLetter.classList.add("is-typing");
  let i = 0;
  const step = () => {
    typedLetter.textContent = LETTER_TEXT.slice(0, i);
    i++;
    if (i <= LETTER_TEXT.length) {
      setTimeout(step, 24);
    } else {
      typedLetter.classList.remove("is-typing");
    }
  };
  step();
}

// --- Gerbang Pembuka ---
openBtn.addEventListener("click", () => {
  gate.classList.add("is-open");
  story.hidden = false;
  musicToggle.hidden = false;
  setMusicState(true);
  launchConfetti(105);

  const revealSections = document.querySelectorAll(".section-reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        if (entry.target.classList.contains("flashback-section") && !fbStarted) {
          startFlashback(true);
        }
        if (entry.target.classList.contains("letter-section")) typeLetter();
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.16 }
  );
  revealSections.forEach((el) => observer.observe(el));
});

// --- Lilin (Tanpa Mic) ---
let candleLit = true;
candleBtn.addEventListener("click", () => {
  if (!candleLit) {
    candleLit = true;
    flame.classList.remove("is-out");
    flameHalo.classList.remove("is-out");
    smokeWrap.classList.remove("is-smoking");
    wishStatus.textContent = "Lilinnya dinyalakan lagi. Buat doa baru, Sayang.";
    return;
  }
  candleLit = false;
  flame.classList.add("is-out");
  flameHalo.classList.add("is-out");
  smokeWrap.classList.remove("is-smoking");
  void smokeWrap.offsetWidth;
  smokeWrap.classList.add("is-smoking");
  wishStatus.textContent = "Doamu terkirim. Sekarang lihat kilas balik kita di bawah ya.";
  launchConfetti(140, 0.5, 0.48);

  setTimeout(() => {
    document.querySelector(".flashback-section").scrollIntoView({ behavior: "smooth" });
    if (!fbStarted) startFlashback(true);
  }, 1500);
});

// --- Tahan Tombol untuk Pelukan Virtual ---
const CIRCUMFERENCE = 339.292;
const HOLD_MS = 1800;
let holdStart = 0;
let holdRaf = null;
let hugCompleted = false;

function resetHold() {
  if (hugCompleted) return;
  cancelAnimationFrame(holdRaf);
  hugBtn.classList.remove("is-holding");
  hugRing.style.strokeDashoffset = CIRCUMFERENCE;
  hugStatus.textContent = "Tahan terus sampai penuh ya, Sayang";
}

function stepHold(ts) {
  if (!holdStart) holdStart = ts;
  const progress = Math.min(1, (ts - holdStart) / HOLD_MS);
  hugRing.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  if (progress >= 1) {
    hugCompleted = true;
    hugBtn.classList.remove("is-holding");
    hugBtn.classList.add("is-done");
    hugStatus.textContent = "Pelukan terkirim. Anggap ini pelukan paling hangat dariku.";
    if (navigator.vibrate) navigator.vibrate([40, 60, 80]);
    launchConfetti(120, 0.5, 0.6);
    return;
  }
  holdRaf = requestAnimationFrame(stepHold);
}

hugBtn.addEventListener("pointerdown", () => {
  if (hugCompleted) {
    launchConfetti(70, 0.5, 0.6);
    return;
  }
  holdStart = 0;
  hugBtn.classList.add("is-holding");
  hugStatus.textContent = "Mengirim pelukan...";
  holdRaf = requestAnimationFrame(stepHold);
});
hugBtn.addEventListener("pointerup", resetHold);
hugBtn.addEventListener("pointerleave", resetHold);
hugBtn.addEventListener("pointercancel", resetHold);

// --- Tombol Penutup ---
replayFlashbackBtn.addEventListener("click", () => {
  document.querySelector(".flashback-section").scrollIntoView({ behavior: "smooth" });
  startFlashback(true);
});

replayBtn.addEventListener("click", () => {
  launchConfetti(150);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
