// Glassy Animated Classy Light Mode Toggle (Replace old theme block with this)
(function () {
  const oldStyle = document.getElementById("site-theme-style");
  if (oldStyle) oldStyle.remove();
  const oldBtn = document.getElementById("site-theme-fab");
  if (oldBtn) oldBtn.remove();

  const style = document.createElement("style");
  style.id = "site-theme-style";
  style.innerHTML = `
    /* Animated Soft Aurora Background (Classy Mode) */
    @keyframes classyAurora {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes blobFloat {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      33%      { transform: translate(35px, -25px) scale(1.08); }
      66%      { transform: translate(-25px, 20px) scale(0.95); }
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
      position: absolute; border-radius: 50%; filter: blur(85px); opacity: 0.45;
      animation: blobFloat 14s ease-in-out infinite;
    }
    #classy-bg-layer::before {
      width: 420px; height: 420px; top: -80px; left: -80px;
      background: radial-gradient(circle, #06b6d4, transparent 70%);
    }
    #classy-bg-layer::after {
      width: 460px; height: 460px; bottom: -100px; right: -80px;
      background: radial-gradient(circle, #8b5cf6, transparent 70%);
      animation-delay: -6s;
    }

    /* Bottom-Left Floating Toggle Button */
    #site-theme-fab {
      position: fixed; bottom: 22px; left: 22px; z-index: 9998;
      background: #0f172a; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.18); border-radius: 999px;
      padding: 10px 18px; font-size: 13px; font-weight: 700;
      cursor: pointer; box-shadow: 0 8px 24px rgba(15,23,42,0.28);
      display: flex; align-items: center; gap: 6px;
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      transition: transform 0.2s, box-shadow 0.2s;
      font-family: 'Segoe UI', system-ui, sans-serif;
    }
    #site-theme-fab:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(15,23,42,0.38); }

    /* Base Classy Mode */
    body.site-classy {
      background: transparent !important;
      color: #1e293b !important;
    }

    /* Translucent Frosted Navbar */
    body.site-classy header,
    body.site-classy nav,
    body.site-classy .navbar {
      background: rgba(255, 255, 255, 0.72) !important;
      backdrop-filter: blur(16px) !important;
      -webkit-backdrop-filter: blur(16px) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.85) !important;
      box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05) !important;
    }

    /* Keep section wrappers clean & transparent */
    body.site-classy section,
    body.site-classy section > div,
    body.site-classy .section-header {
      background: transparent !important;
      box-shadow: none !important;
    }

    /* Translucent Glass Cards */
    body.site-classy [class*="card"],
    body.site-classy [class*="timeline"],
    body.site-classy [class*="box"],
    body.site-classy [class*="stats"],
    body.site-classy [class*="terminal"],
    body.site-classy pre,
    body.site-classy article {
      background: rgba(255, 255, 255, 0.65) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
      border: 1px solid rgba(255, 255, 255, 0.9) !important;
      box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06) !important;
      color: #1e293b !important;
    }

    /* Gradient Brand & Hero Name */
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

    /* Gradient Primary Buttons & AI Launcher */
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

    /* Gradient Date / Pill Badges */
    body.site-classy [class*="badge"],
    body.site-classy [class*="date"] {
      background: linear-gradient(90deg, #06b6d4, #8b5cf6) !important;
      color: #ffffff !important;
      border: none !important;
    }

    body.site-classy #site-theme-fab {
      background: rgba(15, 23, 42, 0.9);
      color: #ffffff;
    }
  `;
  document.head.appendChild(style);

  // Inject animated background layer once
  if (!document.getElementById("classy-bg-layer")) {
    const bgLayer = document.createElement("div");
    bgLayer.id = "classy-bg-layer";
    document.body.prepend(bgLayer);
  }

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
