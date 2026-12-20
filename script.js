// Tambah atau edit daftar kenangan di sini (bebas sebanyak apa pun!).
// Properti `src` bersifat OPSIONAL: jika foto tidak ada atau dikosongkan (""),
// animasi kanvas & rasi bintang tetap tampil penuh tanpa kotak kosong/error.
// Pilihan `scene`: "starfall" | "lanterns" | "fireflies" | "rainlights" | "aurora" | "heartworks"
const MEMORIES = [
  {
    src: "photos/foto1.jpg",
    scene: "starfall",
    date: "Chapter 01",
    title: "Senyum yang bikin jatuh cinta lagi",
    caption: "Hari waktu kamu senyum tanpa sadar, aku langsung sadar kalau aku mau jagain senyum ini selama mungkin.",
    sign: "Selamanya favoritku"
  },
  {
    src: "photos/foto2.jpg",
    scene: "lanterns",
    date: "Chapter 02",
    title: "Waktu yang selalu terasa kurang",
    caption: "Pulang paling malam pun rasanya masih kurang lama kalau masih sama kamu. Setiap menit selalu berarti.",
    sign: "Jangan bosan jalan bareng"
  },
  {
    src: "",
    scene: "fireflies",
    date: "Chapter 03",
    title: "Sebelahmu selalu jadi rumah",
    caption: "Di antara semua tempat ramai dan kepala yang penuh pikiran, duduk di sebelahmu selalu bikin semuanya tenang.",
    sign: "Tempat pulang paling nyaman"
  },
  {
    src: "",
    scene: "rainlights",
    date: "Chapter 04",
    title: "Lebih banyak tawa tahun ini",
    caption: "Semoga di umur barumu ini, lebih banyak hal kecil yang bikin kamu ketawa lepas dan hati tetap hangat.",
    sign: "Aku ikut bahagia lihatnya"
  },
  {
    src: "",
    scene: "aurora",
    date: "Chapter 05",
    title: "Langkah kecil bersama",
    caption: "Terima kasih sudah sabar menemaniku tumbuh, belajar, dan melewati hari-hari yang tidak selalu mudah.",
    sign: "Bareng terus ya"
  },
  {
    src: "",
    scene: "heartworks",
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

const cinemaCanvas = document.getElementById("cinema-canvas");
const cinemaCtx = cinemaCanvas.getContext("2d");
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

const constellationSkyEl = document.getElementById("constellation-sky");
const constellationCanvas = document.getElementById("constellation-canvas");
const constellationCtx = constellationCanvas.getContext("2d");
const constellationNodesEl = document.getElementById("constellation-nodes");
const starCardEl = document.getElementById("star-card");
const starCardImgEl = document.getElementById("star-card-img");
const starEmblemEl = document.getElementById("star-emblem");
const starCardDateEl = document.getElementById("star-card-date");
const starCardTitleEl = document.getElementById("star-card-title");
const starCardCaptionEl = document.getElementById("star-card-caption");
const starCardSignEl = document.getElementById("star-card-sign");
const starPrevBtn = document.getElementById("star-prev");
const starNextBtn = document.getElementById("star-next");
const polaroidTrackEl = document.getElementById("polaroid-track");
const polPrevBtn = document.getElementById("pol-prev");
const polNextBtn = document.getElementById("pol-next");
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

// --- Partikel Cahaya Latar (Gerak Diagonal Kiri-Atas ke Kanan-Bawah / Sebaliknya) ---
let ambientDots = [];
function resizeCanvases() {
  ambientCanvas.width = confettiCanvas.width = window.innerWidth;
  ambientCanvas.height = confettiCanvas.height = window.innerHeight;
  const count = Math.min(52, Math.floor(window.innerWidth / 24));
  ambientDots = Array.from({ length: count }, () => ({
    x: Math.random() * ambientCanvas.width,
    y: Math.random() * ambientCanvas.height,
    r: Math.random() * 2.4 + 1,
    vx: Math.random() * 0.42 + 0.14,
    vy: -(Math.random() * 0.28 + 0.08),
    alpha: Math.random() * 0.55 + 0.22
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
    if (d.x > ambientCanvas.width + 10) d.x = -10;
    if (d.y < -10) {
      d.y = ambientCanvas.height + 10;
      d.x = Math.random() * ambientCanvas.width;
    }
    ambientCtx.beginPath();
    ambientCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ambientCtx.fillStyle = `rgba(255, 245, 220, ${d.alpha})`;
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
  const colors = ["#ff2e7a", "#ff85b3", "#fff59d", "#ffffff", "#ffb3d1"];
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

// --- Render Hybrid Cinema & Rasi Bintang Kenangan ---
const starPoints = [];
let activeStar = 0;
const visitedStars = new Set([0]);
const availablePhotos = new Map();

function buildStarCoords(total) {
  const presets = [
    [0.2, 0.34], [0.36, 0.22], [0.5, 0.36],
    [0.64, 0.22], [0.8, 0.35], [0.68, 0.6],
    [0.5, 0.76], [0.32, 0.6]
  ];
  return Array.from({ length: total }, (_, i) => {
    if (i < presets.length) return { x: presets[i][0], y: presets[i][1] };
    const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
    return {
      x: 0.5 + Math.cos(angle) * 0.32,
      y: 0.5 + Math.sin(angle) * 0.28
    };
  });
}

function showStarMemory(idx) {
  activeStar = (idx + MEMORIES.length) % MEMORIES.length;
  visitedStars.add(activeStar);
  const m = MEMORIES[activeStar];

  constellationNodesEl.querySelectorAll(".star-node").forEach((node, i) => {
    node.classList.toggle("is-active", i === activeStar);
    node.classList.toggle("is-visited", visitedStars.has(i));
  });

  starCardEl.classList.add("is-switching");
  setTimeout(() => {
    starCardDateEl.textContent = m.date;
    starCardTitleEl.textContent = m.title;
    starCardCaptionEl.textContent = m.caption;
    starCardSignEl.textContent = m.sign;

    const hasPhoto = Boolean(m.src && availablePhotos.get(activeStar) !== false);
    if (hasPhoto) {
      starCardImgEl.src = m.src;
      starCardImgEl.alt = m.title;
      starCardImgEl.hidden = false;
      starEmblemEl.hidden = true;
    } else {
      starCardImgEl.hidden = true;
      starCardImgEl.removeAttribute("src");
      starEmblemEl.hidden = false;
    }
    starCardEl.classList.remove("is-switching");
  }, 150);
}

starCardImgEl.addEventListener("error", () => {
  availablePhotos.set(activeStar, false);
  starCardImgEl.hidden = true;
  starEmblemEl.hidden = false;
});

starPrevBtn.addEventListener("click", () => showStarMemory(activeStar - 1));
starNextBtn.addEventListener("click", () => showStarMemory(activeStar + 1));

const POLAROID_ICONS = ["&#10084;", "&#10022;", "&#10047;", "&#9733;", "&#10085;", "&#10048;"];

function renderMemories() {
  const coords = buildStarCoords(MEMORIES.length);
  MEMORIES.forEach((m, idx) => {
    // 1. Frame foto melayang di Cinema (hanya tampil jika src valid)
    const slide = document.createElement("div");
    slide.className = "cinema-slide";
    if (m.src) {
      const card = document.createElement("div");
      card.className = "cinema-photo-card";
      const img = document.createElement("img");
      img.src = m.src;
      img.alt = m.title;
      img.loading = idx < 2 ? "eager" : "lazy";
      img.addEventListener("load", () => availablePhotos.set(idx, true));
      img.addEventListener("error", () => {
        availablePhotos.set(idx, false);
        slide.classList.add("is-missing");
      });
      card.appendChild(img);
      slide.appendChild(card);
    } else {
      availablePhotos.set(idx, false);
      slide.classList.add("is-missing");
    }
    cinemaSlidesEl.appendChild(slide);

    // 2. Progress segment
    const seg = document.createElement("button");
    seg.type = "button";
    seg.className = "progress-seg";
    seg.setAttribute("aria-label", `Lompat ke bab ${idx + 1}`);
    const fill = document.createElement("span");
    fill.className = "progress-seg-fill";
    seg.appendChild(fill);
    seg.addEventListener("click", () => goToSlide(idx, true));
    cinemaDotsEl.appendChild(seg);

    // 3. Node bintang di rasi
    const pos = coords[idx];
    starPoints.push(pos);
    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = "star-node";
    starBtn.style.left = `${pos.x * 100}%`;
    starBtn.style.top = `${pos.y * 100}%`;
    starBtn.setAttribute("aria-label", `Buka ${m.date}: ${m.title}`);
    starBtn.innerHTML = `<span class="star-node-core"></span><span class="star-node-tag">${formatNum(idx + 1)}</span>`;
    starBtn.addEventListener("click", () => showStarMemory(idx));
    constellationNodesEl.appendChild(starBtn);

    // 4. Kartu Polaroid Horizontal 3D Flip (dengan ilustrasi lembut jika tanpa foto)
    const pol = document.createElement("article");
    pol.className = "polaroid";
    pol.tabIndex = 0;
    pol.setAttribute("role", "button");
    pol.setAttribute("aria-pressed", "false");
    const icon = POLAROID_ICONS[idx % POLAROID_ICONS.length];
    pol.innerHTML = `
      <div class="polaroid-inner">
        <div class="polaroid-face polaroid-front">
          <div class="polaroid-img-wrap">
            ${m.src ? `<img src="${m.src}" alt="${m.title}" loading="lazy" />` : ""}
            <div class="polaroid-art" ${m.src ? "hidden" : ""}>
              <span class="polaroid-art-icon" aria-hidden="true">${icon}</span>
              <span class="polaroid-art-label">${m.date}</span>
            </div>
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
    const pImg = pol.querySelector("img");
    const pArt = pol.querySelector(".polaroid-art");
    if (pImg) {
      pImg.addEventListener("error", () => {
        pImg.remove();
        pArt.hidden = false;
      });
    }
    const toggleFlip = () => {
      const flipped = pol.classList.toggle("is-flipped");
      pol.setAttribute("aria-pressed", String(flipped));
    };
    pol.addEventListener("click", toggleFlip);
    pol.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
    polaroidTrackEl.appendChild(pol);
  });
  showStarMemory(0);
}

polPrevBtn.addEventListener("click", () => {
  polaroidTrackEl.scrollBy({ left: -270, behavior: "smooth" });
});
polNextBtn.addEventListener("click", () => {
  polaroidTrackEl.scrollBy({ left: 270, behavior: "smooth" });
});

// --- Animasi Kanvas Hybrid Cinema (Nuansa Pink Cerah Gradasi) ---
const SCENES = ["starfall", "lanterns", "fireflies", "rainlights", "aurora", "heartworks"];
const sceneSeeds = Array.from({ length: 42 }, (_, i) => ({
  x: Math.random(),
  y: Math.random(),
  s: Math.random() * 1.8 + 0.6,
  v: Math.random() * 0.6 + 0.35,
  p: i * 0.77
}));
let cinemaRaf = null;

function resizeStageCanvases() {
  const cRect = cinemaCanvas.parentElement.getBoundingClientRect();
  if (cRect.width > 0) {
    cinemaCanvas.width = Math.round(cRect.width);
    cinemaCanvas.height = Math.round(cRect.height);
  }
  const sRect = constellationSkyEl.getBoundingClientRect();
  if (sRect.width > 0) {
    constellationCanvas.width = Math.round(sRect.width);
    constellationCanvas.height = Math.round(sRect.height);
  }
}
window.addEventListener("resize", resizeStageCanvases);

function drawCinemaFrame(t) {
  const w = cinemaCanvas.width;
  const h = cinemaCanvas.height;
  if (!w || !h) return;

  const item = MEMORIES[currentSlide] || MEMORIES[0];
  const scene = item.scene || SCENES[currentSlide % SCENES.length];

  const palettes = {
    starfall: ["#ff80b5", "#b81e62"],
    lanterns: ["#ff9a9e", "#d6296c"],
    fireflies: ["#ff77ad", "#9e1c58"],
    rainlights: ["#ff88ba", "#ad2465"],
    aurora: ["#ffa6c9", "#c9226b"],
    heartworks: ["#ff70a6", "#b0185b"]
  };
  const [cTop, cBot] = palettes[scene] || palettes.starfall;
  const bg = cinemaCtx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, cTop);
  bg.addColorStop(1, cBot);
  cinemaCtx.fillStyle = bg;
  cinemaCtx.fillRect(0, 0, w, h);

  if (scene === "aurora") {
    for (let band = 0; band < 3; band++) {
      cinemaCtx.beginPath();
      cinemaCtx.moveTo(0, h * 0.55);
      for (let x = 0; x <= w; x += 24) {
        const y = h * (0.34 + band * 0.08) + Math.sin(x * 0.008 + t * 0.9 + band) * 32;
        cinemaCtx.lineTo(x, y);
      }
      cinemaCtx.lineTo(w, h);
      cinemaCtx.lineTo(0, h);
      cinemaCtx.closePath();
      cinemaCtx.fillStyle = band % 2 === 0 ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 245, 157, 0.14)";
      cinemaCtx.fill();
    }
  }

  sceneSeeds.forEach((d, i) => {
    const px = ((d.x + (scene === "rainlights" ? -t * 0.08 * d.v : t * 0.03 * d.v + Math.sin(t * 0.4 + d.p) * 0.02)) % 1 + 1) % 1 * w;
    const py = ((d.y + (scene === "lanterns" || scene === "heartworks" ? -t * 0.06 * d.v : scene === "rainlights" ? t * 0.35 * d.v : 0)) % 1 + 1) % 1 * h;

    if (scene === "rainlights") {
      cinemaCtx.strokeStyle = `rgba(255, 255, 255, ${0.22 + d.s * 0.1})`;
      cinemaCtx.lineWidth = 1.2;
      cinemaCtx.beginPath();
      cinemaCtx.moveTo(px, py);
      cinemaCtx.lineTo(px - 6, py + 16 * d.v);
      cinemaCtx.stroke();
    } else if (scene === "lanterns") {
      const lw = 10 + d.s * 5;
      const lh = lw * 1.35;
      const glow = cinemaCtx.createRadialGradient(px, py, 1, px, py, lw * 2.3);
      glow.addColorStop(0, "rgba(255, 245, 180, 0.65)");
      glow.addColorStop(1, "rgba(255, 245, 180, 0)");
      cinemaCtx.fillStyle = glow;
      cinemaCtx.beginPath();
      cinemaCtx.arc(px, py, lw * 2.3, 0, Math.PI * 2);
      cinemaCtx.fill();
      cinemaCtx.fillStyle = "rgba(255, 232, 166, 0.9)";
      cinemaCtx.fillRect(px - lw / 2, py - lh / 2, lw, lh);
    } else if (scene === "heartworks") {
      const pulse = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.5 + d.p));
      cinemaCtx.save();
      cinemaCtx.translate(px, py);
      cinemaCtx.fillStyle = i % 2 === 0 ? `rgba(255, 255, 255, ${pulse * 0.65})` : `rgba(255, 245, 157, ${pulse * 0.6})`;
      drawHeart(cinemaCtx, 4.5 + d.s * 3.5);
      cinemaCtx.restore();
    } else {
      const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.8 + d.p));
      cinemaCtx.beginPath();
      cinemaCtx.arc(px, py, d.s * (scene === "fireflies" ? 2.2 : 1.4), 0, Math.PI * 2);
      cinemaCtx.fillStyle = scene === "fireflies" ? `rgba(255, 245, 157, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
      cinemaCtx.fill();
    }
  });

  if (scene === "starfall") {
    const cycle = (t * 0.38) % 1;
    const sx = w * (0.85 - cycle * 0.7);
    const sy = h * (0.12 + cycle * 0.45);
    const grad = cinemaCtx.createLinearGradient(sx, sy, sx + 90, sy - 48);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    grad.addColorStop(1, "rgba(255, 245, 157, 0)");
    cinemaCtx.strokeStyle = grad;
    cinemaCtx.lineWidth = 2.4;
    cinemaCtx.beginPath();
    cinemaCtx.moveTo(sx, sy);
    cinemaCtx.lineTo(sx + 90, sy - 48);
    cinemaCtx.stroke();
  }
}

// --- Animasi Kanvas Rasi Bintang ---
const skyTwinkles = Array.from({ length: 55 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.5 + 0.5,
  phase: Math.random() * Math.PI * 2
}));

function drawConstellationFrame(t) {
  const w = constellationCanvas.width;
  const h = constellationCanvas.height;
  if (!w || !h) return;
  constellationCtx.clearRect(0, 0, w, h);

  for (const s of skyTwinkles) {
    const a = 0.25 + 0.65 * Math.abs(Math.sin(t * 1.3 + s.phase));
    constellationCtx.beginPath();
    constellationCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
    constellationCtx.fillStyle = `rgba(255, 255, 255, ${a})`;
    constellationCtx.fill();
  }

  if (starPoints.length > 1) {
    for (let i = 0; i < starPoints.length - 1; i++) {
      const a = starPoints[i];
      const b = starPoints[i + 1];
      const lit = visitedStars.has(i) && visitedStars.has(i + 1);
      constellationCtx.beginPath();
      constellationCtx.moveTo(a.x * w, a.y * h);
      constellationCtx.lineTo(b.x * w, b.y * h);
      constellationCtx.strokeStyle = lit ? "rgba(255, 245, 157, 0.9)" : "rgba(255, 255, 255, 0.35)";
      constellationCtx.lineWidth = lit ? 2.2 : 1.2;
      constellationCtx.setLineDash(lit ? [] : [5, 6]);
      constellationCtx.stroke();
    }
    constellationCtx.setLineDash([]);
  }
}

function tickStages(now) {
  const t = now * 0.001;
  drawCinemaFrame(t);
  drawConstellationFrame(t);
  if (!prefersReducedMotion) cinemaRaf = requestAnimationFrame(tickStages);
}

renderMemories();
resizeStageCanvases();
if (prefersReducedMotion) {
  drawCinemaFrame(1.2);
  drawConstellationFrame(1.2);
} else {
  cinemaRaf = requestAnimationFrame(tickStages);
}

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
  requestAnimationFrame(resizeStageCanvases);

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
