// 1. Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
}

// 2. 2027 AI Theme Switcher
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

// 3. Dynamic Typing Effect
const roles = [
  "Computer Engineering Graduate (2024)",
  "AI & Data Annotation Enthusiast",
  "Java & Problem-Solving Builder",
  "Detail-Oriented Software Developer"
];
const typingEl = document.getElementById("typingText");
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  if (!typingEl) return;
  const current = roles[roleIdx];
  typingEl.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);

  let delay = deleting ? 35 : 65;
  if (!deleting && charIdx > current.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
    delay = 350;
  }
  setTimeout(typeLoop, delay);
}
typeLoop();

// 4. Scroll Reveal Animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 5. Neural Constellation Canvas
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

  const nodes = Array.from({ length: 46 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45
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
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 130) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - dist / 130) * 0.18;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (mDist < 160) {
        ctx.strokeStyle = accent;
        ctx.globalAlpha = (1 - mDist / 160) * 0.35;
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

// 6. Copy-to-clipboard buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = original), 1500);
    } catch {
      btn.textContent = "Select & Copy";
    }
  });
});

// 7. Contact form feedback
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    formStatus.textContent = `Thank you, ${name || "there"}! Your message has been noted (demo mode).`;
    contactForm.reset();
  });
}

// 8. Interactive AI Assistant Drawer
const aiToggle = document.getElementById("aiToggle");
const aiDrawer = document.getElementById("aiDrawer");
const aiClose = document.getElementById("aiClose");
const aiMessages = document.getElementById("aiMessages");

const AI_ANSWERS = {
  skills: "Mangesh's skills include Python basics, AI & Machine Learning, Data Analytics (Excel, Power BI, Pandas), Frontend basics (HTML, CSS, JS, React), and Java.",
  education: "B.E. in Computer Engineering (2020–2024) from Genba Sopanrao Moze College of Engineering, Pune (SPPU).",
  project: "Featured projects: 1) Real Estate CRM (Customer/Owner/Lead management & Admin dashboard) and 2) AI Real Estate Assistant (AI recommendations, chatbot & API integration).",
  contact: "Reach Mangesh at +91 9579242218 or mangeshsw002@gmail.com (Pune, Maharashtra, India)."
};

if (aiToggle && aiDrawer && aiClose) {
  aiToggle.addEventListener("click", () => (aiDrawer.hidden = !aiDrawer.hidden));
  aiClose.addEventListener("click", () => (aiDrawer.hidden = true));

  document.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.q;
      const userDiv = document.createElement("div");
      userDiv.className = "ai-msg user";
      userDiv.textContent = chip.textContent;
      aiMessages.appendChild(userDiv);

      const botDiv = document.createElement("div");
      botDiv.className = "ai-msg bot";
      botDiv.textContent = AI_ANSWERS[key] || "Ask about skills, education, project, or contact!";
      aiMessages.appendChild(botDiv);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    });
  });
}

// 9. Dynamic Projects Showcase & Add Project Modal
const PROJECTS_KEY = "mw_portfolio_projects_v2";
const DEFAULT_PROJECTS = [
  {
    title: "Project 1: Real Estate CRM",
    tech: "CRM • Web App",
    features: [
      "Customer and owner management",
      "Property listing and search",
      "Lead management",
      "Follow-up reminders",
      "Admin dashboard"
    ]
  },
  {
    title: "Project 2: AI Real Estate Assistant",
    tech: "AI • Prompt Engineering • API",
    features: [
      "AI property recommendations",
      "Customer query chatbot",
      "Property description generation",
      "AI API integration"
    ]
  }
];

function loadProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    return raw ? JSON.parse(raw) : [...DEFAULT_PROJECTS];
  } catch {
    return [...DEFAULT_PROJECTS];
  }
}

let projectsList = loadProjects();
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects() {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = projectsList
    .map((p) => {
      const body = Array.isArray(p.features)
        ? `<ul class="check-list" style="margin-top:0.6rem;">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>`
        : `<p>${p.desc || ""}</p>`;
      return `
        <div class="skill-card glass">
          <span class="project-pill">${p.tech}</span>
          <h3>${p.title}</h3>
          ${body}
        </div>
      `;
    })
    .join("");
}

const openAddProjectBtn = document.getElementById("openAddProjectBtn");
const projectModal = document.getElementById("projectModal");
const closeProjectModal = document.getElementById("closeProjectModal");
const addProjectForm = document.getElementById("addProjectForm");

if (openAddProjectBtn && projectModal && closeProjectModal && addProjectForm) {
  openAddProjectBtn.addEventListener("click", () => (projectModal.hidden = false));
  closeProjectModal.addEventListener("click", () => (projectModal.hidden = true));
  addProjectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    projectsList.unshift({
      title: document.getElementById("projTitle").value.trim(),
      tech: document.getElementById("projTech").value.trim(),
      desc: document.getElementById("projDesc").value.trim()
    });
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projectsList));
    addProjectForm.reset();
    projectModal.hidden = true;
    renderProjects();
  });
}

renderProjects();

// 10. 3D Parallax Tilt on Hero Image Card
const heroTilt = document.getElementById("heroTilt");
if (heroTilt) {
  heroTilt.addEventListener("mousemove", (e) => {
    const rect = heroTilt.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroTilt.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  heroTilt.addEventListener("mouseleave", () => {
    heroTilt.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  });
}
