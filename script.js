// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Toast notification helper
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2600);
}

// Copy to clipboard helper
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied: ${text}`);
  } catch {
    showToast(`Copy failed — ${text}`);
  }
}

document.getElementById('copyEmailHero')?.addEventListener('click', () => {
  copyText('mangeshsw002@gmail.com', 'Email');
});

document.querySelectorAll('.copy-mini').forEach((btn) => {
  btn.addEventListener('click', () => {
    const value = btn.getAttribute('data-copy');
    if (value) {
      copyText(value, value.includes('@') ? 'Email' : 'Phone');
    }
  });
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Contact form -> mailto
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const company = document.getElementById('senderCompany').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  const subject = encodeURIComponent(
    `Portfolio Inquiry from ${name}${company ? ` (${company})` : ''}`
  );
  const body = encodeURIComponent(
    `Hi Mangesh,\n\n${message}\n\nBest regards,\n${name}${company ? `\n${company}` : ''}`
  );

  window.location.href = `mailto:mangeshsw002@gmail.com?subject=${subject}&body=${body}`;
  showToast('Opening your email client...');
});

// Scroll reveal animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Active nav link highlight on scroll
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((sec) => navObserver.observe(sec));
