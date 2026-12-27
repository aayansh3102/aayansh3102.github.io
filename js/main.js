// =========================================================
// AAYANSH SINGH // PORTFOLIO INTERACTIONS & BG ANIMATION
// =========================================================

// 1. CONTINUOUS INTERACTIVE PARTICLE + NETWORK BACKGROUND
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const mouse = { x: null, y: null, radius: 140 };

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});
window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 2 + 1;
    this.vx = (Math.random() - 0.5) * 0.7;
    this.vy = (Math.random() - 0.5) * 0.7;
    const colors = ['#00f0ff', '#a855f7', '#00ff9d', '#60a5fa'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;

    // Mouse subtle interaction
    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= dx * force * 0.025;
        this.y -= dy * force * 0.025;
      }
    }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor((width * height) / 14000), 100);
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function connectParticles() {
  const maxDist = 135;
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        const opacity = 1 - dist / maxDist;
        ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.22})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateBg() {
  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
  }
  connectParticles();
  requestAnimationFrame(animateBg);
}

initParticles();
animateBg();

// 2. TYPING EFFECT IN HERO
const roles = [
  'Software Engineer // Java & Enterprise Systems',
  'Backend API & Automation Developer',
  'L1/L2 Production Support & Infra Monitoring',
  'Spring Boot • JBoss EAP • SQL Specialist'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 40 : 75;
  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typeLoop, speed);
}
if (typedEl) typeLoop();

// 3. NAVBAR SCROLL EFFECT & MOBILE MENU
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
  });
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = menuToggle.querySelector('i');
    if (icon) {
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-xmark');
    }
  });
});

// 4. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// Standalone Dark ↔ Classy Mode Toggle for main.js
(function () {
  const siteThemeStyle = document.createElement("style");
  siteThemeStyle.innerHTML = `
    #site-theme-fab {
      position: fixed; bottom: 22px; left: 22px; z-index: 9998;
      background: #111827; color: #f8fafc;
      border: 1px solid #334155; border-radius: 999px;
      padding: 10px 16px; font-size: 13px; font-weight: 700;
      cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.35);
      display: flex; align-items: center; gap: 6px; transition: 0.25s;
      font-family: 'Segoe UI', system-ui, sans-serif;
    }
    body.site-classy { background: #f8f6f1 !important; color: #1e293b !important; }
    body.site-classy header, body.site-classy nav, body.site-classy .navbar {
      background: rgba(255,255,255,0.94) !important; border-bottom: 1px solid #e2ddd2 !important;
    }
    body.site-classy h1, body.site-classy h2, body.site-classy h3,
    body.site-classy p, body.site-classy span, body.site-classy a, body.site-classy li {
      color: #1f2937 !important;
    }
    body.site-classy .card, body.site-classy section > div,
    body.site-classy pre, body.site-classy code {
      background-color: #ffffff !important; border-color: #dfd8ca !important;
      color: #1e293b !important; box-shadow: 0 4px 16px rgba(30,58,95,0.06) !important;
    }
    body.site-classy #site-theme-fab {
      background: #1e3a5f; color: #ffffff; border-color: #1e3a5f;
    }
  `;
  document.head.appendChild(siteThemeStyle);

  const btn = document.createElement("button");
  btn.id = "site-theme-fab";
  document.body.appendChild(btn);

  function applyTheme(mode) {
    const isClassy = mode === "classy";
    document.body.classList.toggle("site-classy", isClassy);
    const aiRoot = document.getElementById("ai-suite-root");
    if (aiRoot) aiRoot.classList.toggle("theme-classy", isClassy);
    btn.textContent = isClassy ? "🌙 Dark Mode" : "✦ Classy Mode";
    localStorage.setItem("aayansh_ai_theme", mode);
  }

  let mode = localStorage.getItem("aayansh_ai_theme") || "dark";
  applyTheme(mode);

  btn.onclick = () => {
    mode = mode === "dark" ? "classy" : "dark";
    applyTheme(mode);
  };
})();

