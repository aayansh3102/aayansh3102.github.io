(function () {
  ["site-theme-style", "classy-bg-layer", "site-theme-fab"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const style = document.createElement("style");
  style.id = "site-theme-style";
  style.innerHTML = `
    /* Safe overflow fix without breaking sticky/fixed mobile elements */
    body.site-classy {
      overflow-x: clip;
      background: transparent !important;
      color: #1e293b !important;
    }

    /* Animated Aurora Background (Purely behind content) */
    @keyframes classyAurora {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    #classy-bg-layer {
      display: none;
      position: fixed; inset: 0; z-index: -1; pointer-events: none;
      background: linear-gradient(125deg, #f8fafc, #eef2ff, #ecfeff, #f5f3ff, #f8fafc);
      background-size: 300% 300%;
      animation: classyAurora 16s ease infinite;
    }
    body.site-classy #classy-bg-layer { display: block; }

    /* Compact Mobile-Friendly Floating Toggle (Bottom-Left) */
    #site-theme-fab {
      position: fixed; bottom: 16px; left: 14px; z-index: 9998;
      background: rgba(15, 23, 42, 0.92); color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.2); border-radius: 999px;
      padding: 8px 14px; font-size: 12px; font-weight: 700;
      cursor: pointer; box-shadow: 0 6px 20px rgba(15,23,42,0.25);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      font-family: 'Segoe UI', system-ui, sans-serif;
    }
    body.site-classy #site-theme-fab {
      background: #0f172a; color: #ffffff;
    }

    /* Navbar (Colors only — no layout changes) */
    body.site-classy header,
    body.site-classy nav,
    body.site-classy .navbar {
      background: rgba(255, 255, 255, 0.85) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
      border-bottom-color: #e2e8f0 !important;
    }

    /* Mobile Drawer (Colors only) */
    body.site-classy .mobile-menu,
    body.site-classy .nav-links,
    body.site-classy .nav-menu,
    body.site-classy .drawer {
      background: rgba(255, 255, 255, 0.97) !important;
      border-left-color: #e2e8f0 !important;
    }
    body.site-classy .mobile-menu a,
    body.site-classy .nav-links a,
    body.site-classy .nav-menu a,
    body.site-classy .drawer a {
      color: #0f172a !important;
    }

    /* Cards (Only background/border/shadow — original responsive width/padding untouched) */
    body.site-classy [class*="card"],
    body.site-classy [class*="timeline-content"],
    body.site-classy [class*="experience-card"],
    body.site-classy [class*="project-card"],
    body.site-classy [class*="stats"],
    body.site-classy article {
      background: rgba(255, 255, 255, 0.78) !important;
      border-color: rgba(226, 232, 240, 0.95) !important;
      box-shadow: 0 6px 22px rgba(15, 23, 42, 0.06) !important;
      color: #1e293b !important;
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
    body.site-classy strong { color: #0f172a !important; }
    body.site-classy p,
    body.site-classy li,
    body.site-classy span,
    body.site-classy a { color: #334155 !important; }

    /* Gradient Primary Buttons & AI Launcher */
    body.site-classy a[href*="cv"],
    body.site-classy a[href*="pdf"],
    body.site-classy .btn-primary,
    body.site-classy #ai-launcher {
      background: linear-gradient(90deg, #06b6d4, #8b5cf6) !important;
      color: #ffffff !important;
      border-color: transparent !important;
    }
    body.site-classy a[href*="cv"] *,
    body.site-classy a[href*="pdf"] *,
    body.site-classy .btn-primary *,
    body.site-classy #ai-launcher * {
      color: #ffffff !important;
    }

    /* Social Icons */
    body.site-classy [class*="social"] a,
    body.site-classy a[href*="mailto:"],
    body.site-classy a[href*="tel:"] {
      background: rgba(255, 255, 255, 0.92) !important;
      border-color: #cbd5e1 !important;
      color: #0f172a !important;
    }
    body.site-classy [class*="social"] a svg,
    body.site-classy [class*="social"] a i {
      color: #0f172a !important;
      fill: #0f172a !important;
    }

    /* Date / Pill Badges */
    body.site-classy [class*="badge"],
    body.site-classy [class*="date"] {
      background: linear-gradient(90deg, #06b6d4, #8b5cf6) !important;
      color: #ffffff !important;
      border-color: transparent !important;
    }
  `;
  document.head.appendChild(style);

  const bgLayer = document.createElement("div");
  bgLayer.id = "classy-bg-layer";
  document.body.prepend(bgLayer);

  const btn = document.createElement("button");
  btn.id = "site-theme-fab";
  document.body.appendChild(btn);

  function applyTheme(mode) {
    const isClassy = mode === "classy";
    document.body.classList.toggle("site-classy", isClassy);
    const aiRoot = document.getElementById("ai-suite-root");
    if (aiRoot) aiRoot.classList.toggle("theme-classy", isClassy);
    btn.textContent = isClassy ? "🌙 Dark" : "✦ Classy";
    localStorage.setItem("aayansh_ai_theme", mode);
  }

  let mode = localStorage.getItem("aayansh_ai_theme") || "dark";
  applyTheme(mode);

  btn.onclick = () => {
    mode = mode === "dark" ? "classy" : "dark";
    applyTheme(mode);
  };
})();
