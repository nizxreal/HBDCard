const LETTER_TEXT = `Selamat ulang tahun ya, Sayang.

Di umur barumu ini, aku tidak muluk-muluk. Aku cuma ingin kamu selalu sehat, selalu dikelilingi hal-hal baik, dan jangan pernah ragu sama betapa berharganya dirimu.

Kalau suatu hari kamu capek sama dunia, ingat ya, ada aku yang selalu siap dengerin cerita kamu, tanpa menghakimi, tanpa buru-buru.

Terima kasih sudah jadi rumah yang paling tenang buat aku. Selamat bertambah usia, tetaplah jadi kamu yang selalu aku sayang.`;

const gate = document.getElementById("intro-gate");
const openBtn = document.getElementById("open-btn");
const story = document.getElementById("story");
const candleBtn = document.getElementById("candle-btn");
const flame = document.getElementById("flame");
const wishStatus = document.getElementById("wish-status");
const typedLetter = document.getElementById("typed-letter");
const replayBtn = document.getElementById("replay-confetti");
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
let animId = null;
let letterStarted = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 110) {
  const colors = ["#e57a84", "#e7be8a", "#fffaf4", "#f3a6b8", "#ffd166"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 11 - 3,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2
    });
  }
  if (!animId) tickConfetti();
}

function tickConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.alpha > 0.02 && p.y < canvas.height + 20);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.24;
    p.vx *= 0.99;
    p.rot += p.vRot;
    p.alpha -= 0.006;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }

  if (particles.length > 0) {
    animId = requestAnimationFrame(tickConfetti);
  } else {
    animId = null;
  }
}

function typeLetter() {
  if (letterStarted) return;
  letterStarted = true;
  let i = 0;
  const step = () => {
    typedLetter.textContent = LETTER_TEXT.slice(0, i);
    i++;
    if (i <= LETTER_TEXT.length) {
      setTimeout(step, 26);
    }
  };
  step();
}

// Buka gerbang awal
openBtn.addEventListener("click", () => {
  gate.classList.add("is-open");
  story.hidden = false;
  launchConfetti(90);

  const revealSections = document.querySelectorAll(".section-reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        if (entry.target.classList.contains("letter-section")) {
          typeLetter();
        }
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.18 }
  );
  revealSections.forEach((el) => observer.observe(el));
});

// Tiup lilin
let candleLit = true;
candleBtn.addEventListener("click", () => {
  if (!candleLit) {
    candleLit = true;
    flame.classList.remove("is-out");
    wishStatus.textContent = "Lilinnya dinyalakan lagi. Buat doa baru, Sayang.";
    return;
  }
  candleLit = false;
  flame.classList.add("is-out");
  wishStatus.textContent = "Semoga semua doamu hari ini dikabulkan satu per satu.";
  launchConfetti(130);
});

// Tap polaroid di layar sentuh
document.querySelectorAll(".polaroid").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-active");
  });
});

// Fallback bila foto belum diisi
document.querySelectorAll(".polaroid-img-wrap img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.display = "none";
    img.parentElement.classList.add("is-missing");
  });
});

replayBtn.addEventListener("click", () => {
  launchConfetti(130);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
