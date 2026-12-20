const LETTER_TEXT = `Selamat ulang tahun ya, Sayang.

Di umur barumu ini, aku tidak minta hal yang muluk-muluk. Aku cuma ingin kamu selalu sehat, selalu dikelilingi hal-hal baik, dan jangan pernah ragu sama betapa berharganya dirimu.

Kalau suatu hari dunia terasa terlalu berisik atau pundakmu lagi capek, ingat ya: kamu selalu punya tempat untuk pulang. Aku selalu ada di sini buat dengerin semua ceritamu, tanpa menghakimi, tanpa buru-buru.

Terima kasih sudah bertahan sejauh ini, dan terima kasih sudah memilih berjalan bersamaku. Selamat bertambah usia, tetaplah jadi kamu yang selalu aku sayang.`;

const gate = document.getElementById("intro-gate");
const openBtn = document.getElementById("open-btn");
const story = document.getElementById("story");
const candleBtn = document.getElementById("candle-btn");
const flame = document.getElementById("flame");
const flameHalo = document.getElementById("flame-halo");
const smokeWrap = document.getElementById("smoke-wrap");
const wishStatus = document.getElementById("wish-status");
const micBtn = document.getElementById("mic-btn");
const typedLetter = document.getElementById("typed-letter");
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

// --- Resize & Partikel Latar ---
let ambientDots = [];
function resizeCanvases() {
  ambientCanvas.width = confettiCanvas.width = window.innerWidth;
  ambientCanvas.height = confettiCanvas.height = window.innerHeight;
  const count = Math.min(45, Math.floor(window.innerWidth / 28));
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

// --- Kotak Musik Web Audio (tanpa file mp3 eksternal) ---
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
  launchConfetti(100);

  const revealSections = document.querySelectorAll(".section-reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        if (entry.target.classList.contains("letter-section")) typeLetter();
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.16 }
  );
  revealSections.forEach((el) => observer.observe(el));
});

// --- Lilin & Tiup Mikrofon ---
let candleLit = true;
let micStream = null;
let micRaf = null;

function blowOutCandle(viaMic = false) {
  if (!candleLit) return;
  candleLit = false;
  flame.classList.add("is-out");
  flameHalo.classList.add("is-out");
  smokeWrap.classList.remove("is-smoking");
  void smokeWrap.offsetWidth;
  smokeWrap.classList.add("is-smoking");
  wishStatus.textContent = viaMic
    ? "Berhasil ditiup! Semoga semua doamu hari ini terkabul, Sayang."
    : "Semoga semua doamu hari ini dikabulkan satu per satu.";
  launchConfetti(140, 0.5, 0.48);
  stopMic();
}

candleBtn.addEventListener("click", () => {
  if (!candleLit) {
    candleLit = true;
    flame.classList.remove("is-out");
    flameHalo.classList.remove("is-out");
    smokeWrap.classList.remove("is-smoking");
    wishStatus.textContent = "Lilinnya dinyalakan lagi. Buat doa baru, Sayang.";
    return;
  }
  blowOutCandle(false);
});

function stopMic() {
  if (micRaf) cancelAnimationFrame(micRaf);
  micRaf = null;
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
  micBtn.classList.remove("is-listening");
  micBtn.textContent = "Gunakan Mikrofon untuk Tiup";
}

micBtn.addEventListener("click", async () => {
  if (micStream) {
    stopMic();
    return;
  }
  if (!candleLit) candleBtn.click();
  if (!navigator.mediaDevices?.getUserMedia) {
    wishStatus.textContent = "Browser tidak mendukung mikrofon, ketuk apinya saja ya.";
    return;
  }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const micCtx = new (window.AudioContext || window.webkitAudioContext)();
    const source = micCtx.createMediaStreamSource(micStream);
    const analyser = micCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    micBtn.classList.add("is-listening");
    micBtn.textContent = "Mendengarkan tiupan... (ketuk untuk batal)";
    wishStatus.textContent = "Tiup agak dekat ke mikrofon HP-mu...";

    const listen = () => {
      if (!micStream || !candleLit) return;
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg > 42) {
        micCtx.close().catch(() => {});
        blowOutCandle(true);
        return;
      }
      micRaf = requestAnimationFrame(listen);
    };
    listen();
  } catch {
    wishStatus.textContent = "Izin mikrofon ditolak, ketuk apinya langsung untuk meniup.";
    stopMic();
  }
});

// --- Polaroid 3D Flip ---
document.querySelectorAll(".polaroid").forEach((card) => {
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
});

// Fallback bila foto belum diisi
document.querySelectorAll(".polaroid-img-wrap img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.display = "none";
    img.parentElement.classList.add("is-missing");
  });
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

replayBtn.addEventListener("click", () => {
  launchConfetti(150);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
