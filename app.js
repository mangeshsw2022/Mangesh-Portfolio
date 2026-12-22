// 1. Theme Switcher
const themeDots = document.querySelectorAll("[data-set-theme]");
const savedTheme = localStorage.getItem("mw_ai_theme") || "cyan";
document.documentElement.setAttribute("data-theme", savedTheme);
themeDots.forEach((d) => d.classList.toggle("active", d.dataset.setTheme === savedTheme));

themeDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const theme = dot.dataset.setTheme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("mw_ai_theme", theme);
    themeDots.forEach((d) => d.classList.toggle("active", d === dot));
  });
});

// 2. Typing Role Effect
const roles = [
  "B.E. Computer Engineering (2024)",
  "Python & AI/ML Enthusiast",
  "Data Analytics • Power BI • Pandas",
  "Frontend • HTML • CSS • JS • React"
];
const typingEl = document.getElementById("typingText");
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  if (!typingEl) return;
  const current = roles[roleIdx];
  typingEl.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);

  let delay = deleting ? 32 : 60;
  if (!deleting && charIdx > current.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
    delay = 320;
  }
  setTimeout(typeLoop, delay);
}
typeLoop();

// 3. Neural Constellation Background
const canvas = document.getElementById("neuralCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const mouse = { x: -999, y: -999 };

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const nodes = Array.from({ length: 42 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4
  }));

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#00f0ff";

    nodes.forEach((n, i) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.7, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 130) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - dist / 130) * 0.16;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (mDist < 150) {
        ctx.strokeStyle = accent;
        ctx.globalAlpha = (1 - mDist / 150) * 0.32;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// 4. Copy-to-clipboard contact pills
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy");
    if (!value) return;
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = "✓ Copied!";
      setTimeout(() => (btn.textContent = original), 1400);
    } catch {
      btn.textContent = value;
    }
  });
});
