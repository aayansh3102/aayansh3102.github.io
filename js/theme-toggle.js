(function () {
  // Remove any old style/elements to prevent duplicates
  ["site-theme-style", "classy-bg-layer", "site-theme-fab"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement("style");
  style.id = "site-theme-style";
  style.innerHTML = `
    /* Prevent mobile horizontal overflow */
    html, body {
      max-width: 100vw !important;
      overflow-x: hidden !important;
    }

    /* Animated Aurora Background (Classy Light Mode) */
    @keyframes classyAurora {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes blobFloat {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33%      { transform: translate(30px, -20px) scale(1.06); }
      66%      { transform: translate(-20px, 18px) scale(0.95); }
    }

    #classy-bg-layer {
      display: none;
      position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden;
      background: linear-gradient(125deg, #f8fafc, #eef2ff, #ecfeff, #f5f3ff, #f8fafc);
      background-size: 300% 300%;
      animation: classyAurora 16s ease infinite;
    }
    body.site-classy #classy-bg-layer { display: block; }

    #classy-bg-layer::before,
    #classy-bg-layer::after {
      content: "";
      position: absolute; border-radius: 50%; filter: blur(85px); opacity: 0.42;
      animation: blobFloat 14s ease-in-out infinite;
    }
    #classy-bg-layer::before {
      width: 380px; height: 380px; top: -70px; left: -70px;
      background: radial-gradient(circle, #06b6d4, transparent 70%);
    }
    #classy-bg-layer::after {
      width: 420px; height: 420px; bottom: -90px; right: -70px;
      background: radial-gradient(circle, #8b5cf6, transparent 70%);
      animation-delay: -6s;
    }

    /* Clean Floating Toggle Pill (Bottom-Left) */
    #site-theme-fab {
      position: fixed; bottom: 18px; left: 16px; z-index: 9998;
      background: rgba(15, 23, 42, 0.92); color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 999px;
      padding: 9px 15px; font-size: 12.5px; font-weight: 700;
      cursor: pointer; box-shadow: 0 8px 22px rgba(15, 23, 42, 0.25);
      display: flex; align-items: center; gap: 6px;
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      transition: transform 0.2s, box-shadow 0.2s;
      font-family: 'Segoe UI', system-ui, sans-serif;
    }
    #site-theme-fab:hover { transform: translateY(-2px); }

    /* ================= CLASSY MODE ================= */
    body.site-classy {
      background: transparent !important;
      color: #1e293b !important;
    }

    /* Navbar (Frosted Glass) */
    body.site-classy header,
    body.site-classy nav,
    body.site-classy .navbar {
      background: rgba(255, 255, 255, 0.82) !important;
      backdrop-filter: blur(16px) !important;
      -webkit-backdrop-filter: blur(16px) !important;
      border-bottom: 1px solid rgba(226, 232, 240, 0.9) !important;
      box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05) !important;
    }

    /* FIX: Mobile Slide-Out Menu Drawer (White Frosted + Crisp Dark Links) */
    body.site-classy .mobile-menu,
    body.site-classy .nav-links,
    body.site-classy .nav-menu,
    body.site-classy .drawer,
    body.site-classy .sidebar,
    body.site-classy [class*="mobile-nav"],
    body.site-classy [class*="nav-drawer"],
    body.site-classy [class*="menu-open"],
    body.site-classy ul[class*="nav"] {
      background: rgba(255, 255, 255, 0.96) !important;
      backdrop-filter: blur(18px) !important;
      -webkit-backdrop-filter: blur(18px) !important;
      border-left: 1px solid #e2e8f0 !important;
      box-shadow: -8px 0 30px rgba(15, 23, 42, 0.12) !important;
    }
    body.site-classy .mobile-menu a,
    body.site-classy .nav-links a,
    body.site-classy .nav-menu a,
    body.site-classy .drawer a,
    body.site-classy ul[class*="nav"] a {
      color: #0f172a !important;
      font-weight: 600 !important;
    }

    /* Keep section containers transparent */
    body.site-classy section,
    body.site-classy section > div,
    body.site-classy .section-header {
      background: transparent !important;
      box-shadow: none !important;
    }

    /* Translucent Glass Cards */
    body.site-classy [class*="card"],
    body.site-classy [class*="timeline-content"],
    body.site-classy [class*="experience-card"],
    body.site-classy [class*="project-card"],
    body.site-classy [class*="stats"],
    body.site-classy [class*="terminal"],
    body.site-classy pre,
    body.site-classy article {
      background: rgba(255, 255, 255, 0.72) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
      border: 1px solid rgba(255, 255, 255, 0.95) !important;
      box-shadow: 0 8px 28px rgba(15, 23, 42, 0.06) !important;
      color: #1e293b !important;
      border-radius: 14px !important;
    }

    /* Gradient Hero Name */
    body.site-classy h1 {
      background: linear-gradient(90deg, #06b6d4, #6366f1, #9333ea) !important;
      -webkit-background-clip: text !important;
      background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
    }
    body.site-classy h2,
    body.site-classy h3,
    body.site-classy h4,
    body.site-classy strong {
      color: #0f172a !important;
    }
    body.site-classy p,
    body.site-classy li,
    body.site-classy span,
    body.site-classy a {
      color: #334155 !important;
    }

    /* Primary Gradient Buttons (Download Resume + AI Launcher) */
    body.site-classy a[href*="cv"],
    body.site-classy a[href*="pdf"],
    body.site-classy .btn-primary,
    body.site-classy #ai-launcher {
      background: linear-gradient(90deg, #06b6d4, #8b5cf6) !important;
      color: #ffffff !important;
      border: none !important;
      box-shadow: 0 8px 22px rgba(99, 102, 241, 0.35) !important;
    }
    body.site-classy a[href*="cv"] *,
    body.site-classy a[href*="pdf"] *,
    body.site-classy .btn-primary *,
    body.site-classy #ai-launcher * {
      color: #ffffff !important;
    }

    /* Secondary Outlined Button (Explore Projects) */
    body.site-classy a[href*="project"],
    body.site-classy .btn-secondary,
    body.site-classy .btn-outline {
      background: rgba(255, 255, 255, 0.85) !important;
      color: #1e293b !important;
      border: 1.5px solid #cbd5e1 !important;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05) !important;
    }

    /* FIX: Social Icon Buttons (Clean White Glass + Crisp Dark Icons) */
    body.site-classy [class*="social"] a,
    body.site-classy .icon-btn,
    body.site-classy a[aria-label*="Email"],
    body.site-classy a[aria-label*="GitHub"],
    body.site-classy a[aria-label*="LinkedIn"],
    body.site-classy a[href*="mailto:"],
    body.site-classy a[href*="tel:"] {
      background: rgba(255, 255, 255, 0.9) !important;
      border: 1px solid #cbd5e1 !important;
      color: #0f172a !important;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06) !important;
    }
    body.site-classy [class*="social"] a svg,
    body.site-classy [class*="social"] a i {
      color: #0f172a !important;
      fill: #0f172a !important;
    }

    /* Gradient Date / Pill Badges */
    body.site-classy [class*="badge"],
    body.site-classy [class*="date"] {
      background: linear-gradient(90deg, #06b6d4, #8b5cf6) !important;
      color: #ffffff !important;
      border: none !important;
    }

    body.site-classy #site-theme-fab {
      background: #0f172a !important;
      color: #ffffff !important;
    }
  `;
  document.head.appendChild(style);

  // Inject animated background layer
  const bgLayer = document.createElement("div");
  bgLayer.id = "classy-bg-layer";
  document.body.prepend(bgLayer);

  // Create toggle button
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
