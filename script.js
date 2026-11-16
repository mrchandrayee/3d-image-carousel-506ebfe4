const carousel = document.getElementById("carousel");
const toggle = document.getElementById("toggle");
const copy = document.getElementById("copy");
const sourceCode = document.getElementById("sourceCode");

const cssSnippet = `.carousel {
  position: relative;
  width: 260px;
  height: 360px;
  transform-style: preserve-3d;
  animation: rotateCarousel 20s linear infinite;
}
.carousel:hover {
  animation-play-state: paused;
}
.card {
  position: absolute;
  width: 260px;
  height: 360px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0,0,0,.45),
              0 10px 20px rgba(255,255,255,.08);
  transform-style: preserve-3d;
  border: 2px solid rgba(255,255,255,.1);
  transition: .4s;
  -webkit-box-reflect: below 12px
    linear-gradient(transparent, rgba(0,0,0,.45));
}
.card:nth-child(1) {
  transform: rotateY(0deg) translateZ(340px);
}
.card:nth-child(2) {
  transform: rotateY(45deg) translateZ(340px);
}
.card:nth-child(3) {
  transform: rotateY(90deg) translateZ(340px);
}
.card:nth-child(4) {
  transform: rotateY(135deg) translateZ(340px);
}
.card:nth-child(5) {
  transform: rotateY(180deg) translateZ(340px);
}
.card:nth-child(6) {
  transform: rotateY(225deg) translateZ(340px);
}
.card:nth-child(7) {
  transform: rotateY(270deg) translateZ(340px);
}
.card:nth-child(8) {
  transform: rotateY(315deg) translateZ(340px);
}
@keyframes rotateCarousel {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(360deg); }
}`;

sourceCode.textContent = cssSnippet;
let paused = false;
let rotation = 0;

toggle.addEventListener("click", () => {
  paused = !paused;
  carousel.style.animationPlayState = paused ? "paused" : "running";
  toggle.textContent = paused ? "Play" : "Pause";
  toggle.setAttribute("aria-pressed", String(paused));
});

function nudge(direction) {
  const current = getComputedStyle(carousel).transform;
  const matrix = new DOMMatrix(current);
  const angle = Math.atan2(matrix.m13, matrix.m11) * (180 / Math.PI);
  rotation = angle + direction * 45;
  carousel.style.animation = "none";
  carousel.style.transform = `rotateY(${rotation}deg)`;
  paused = true;
  toggle.textContent = "Play";
  toggle.setAttribute("aria-pressed", "true");
}
document.getElementById("prev").addEventListener("click", () => nudge(-1));
document.getElementById("next").addEventListener("click", () => nudge(1));

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssSnippet);
  } catch {
    const area = document.createElement("textarea");
    area.value = cssSnippet;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  copy.textContent = "Copied!";
  window.setTimeout(() => { copy.textContent = "Copy CSS"; }, 1300);
});

// Pointer drag interaction for touchscreens and mouse users.
let dragStart = null;
carousel.addEventListener("pointerdown", (event) => {
  dragStart = event.clientX;
  carousel.setPointerCapture(event.pointerId);
  carousel.style.animationPlayState = "paused";
});
carousel.addEventListener("pointerup", (event) => {
  if (dragStart === null) return;
  const delta = event.clientX - dragStart;
  if (Math.abs(delta) > 8) {
    rotation += delta * 0.45;
    carousel.style.animation = "none";
    carousel.style.transform = `rotateY(${rotation}deg)`;
    paused = true;
    toggle.textContent = "Play";
    toggle.setAttribute("aria-pressed", "true");
  }
  dragStart = null;
});
carousel.addEventListener("pointercancel", () => { dragStart = null; });
