(function () {
  // 1. Rich Knowledge Base
  const PROFILE = {
    name: "Aayansh Singh",
    role: "Software Engineer — Java & Enterprise Automation",
    exp: "2.5+ years",
    location: "India (Noida / Gurugram)",
    domain: "Insurance Domain, Enterprise Backend Applications & L1/L2 Production Support",
    portfolio: "https://aayansh3102.github.io/",
    cv: "https://aayansh3102.github.io/cv.pdf",
    linkedin: "https://www.linkedin.com/in/",
    github: "https://github.com/aayansh3102",
    companies: [
      "Tech Mahindra Limited — Software Engineer (Java, Spring Boot, Production Support & Automation)",
      "Globtier Infotech Limited — Application Support Engineer (L1/L2 Support, RCA, SQL & Monitoring)",
      "Orient Technologies Limited — Infrastructure Monitoring Engineer (Servers, Alerts & SLA Compliance)"
    ],
    skills: {
      backend: ["java", "java 8", "spring boot", "spring mvc", "hibernate", "servlet", "rest api", "rest apis", "api", "jdbc", "jsp", "backend"],
      database: ["sql", "oracle", "oracle sql", "postgresql", "postgres", "mysql", "ms sql", "sql server", "database", "db", "pl/sql", "queries"],
      infra: ["jboss", "jboss eap", "linux", "unix", "server", "deployment", "monitoring", "shell", "infrastructure", "uptime", "sla"],
      tools: ["servicenow", "jira", "manageengine", "git", "github", "outlook com", "automation", "postman", "ticket", "incident", "rca", "l1", "l2"]
    },
    allSkillsFlat: [
      "java", "java 8", "spring boot", "spring mvc", "hibernate", "servlet", "rest api",
      "sql", "oracle", "postgresql", "postgres", "mysql", "ms sql", "sql server",
      "jboss", "jboss eap", "linux", "servicenow", "jira", "manageengine",
      "git", "production support", "l1", "l2", "rca", "automation", "outlook com", "sla"
    ],
    projects: [
      "1) Opportunity ID Automation: Automated end-to-end ID tracking using Java 8 Servlet REST APIs, Microsoft Outlook COM integration, and MS SQL Server.",
      "2) Proposal Form Management Web App: Built with Spring MVC, Hibernate ORM, and MySQL for smooth form lifecycle and validation."
    ],
    summaryText:
      "Aayansh Singh is a Software Engineer with 2.5+ years of experience in Java enterprise development, L1/L2 production support, and infrastructure monitoring within the Insurance domain. Currently at Tech Mahindra Limited, he specializes in Java 8, Spring Boot, REST APIs, Oracle, PostgreSQL, MS SQL Server, JBoss EAP, Linux, and automation tools like ServiceNow, Jira, and ManageEngine."
  };

  // 2. Permutations & Combinations Intent Engine (English + Hinglish + Synonyms)
  const INTENTS = [
    {
      id: "greeting",
      priority: 1,
      keywords: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening", "yo", "hola", "kya haal"],
      reply: () =>
        `Hey! I'm Aayansh's AI assistant. You can ask me about his <b>experience</b>, <b>Tech Mahindra role</b>, <b>Java/SQL skills</b>, <b>projects</b>, <b>production support</b>, or <b>resume link</b>.`
    },
    {
      id: "whoami",
      priority: 2,
      keywords: ["who", "about", "intro", "introduction", "profile", "bio", "whoami", "kaun", "batao", "tell me about", "overview", "summary"],
      reply: () => PROFILE.summaryText
    },
    {
      id: "experience",
      priority: 3,
      keywords: [
        "experience", "exp", "work", "career", "history", "company", "companies", "job",
        "tech mahindra", "techm", "mahindra", "globtier", "orient", "current", "currently",
        "working", "years", "kitne saal", "kahan kaam", "office", "role", "designation"
      ],
      reply: () =>
        `Aayansh has <b>${PROFILE.exp}</b> of experience in the <b>${PROFILE.domain}</b>:<br>• ` +
        PROFILE.companies.join("<br>• ")
    },
    {
      id: "java_backend",
      priority: 4,
      keywords: [
        "java", "java 8", "spring", "spring boot", "spring mvc", "hibernate", "servlet",
        "rest", "api", "rest api", "backend", "coding", "developer", "development",
        "language", "framework", "oop", "microservices", "stack", "tech stack", "skills", "skill"
      ],
      reply: () =>
        `<b>Core Technical Stack:</b><br>` +
        `• <b>Backend:</b> Java 8, Spring Boot, Spring MVC, Hibernate, Servlet REST APIs<br>` +
        `• <b>Databases:</b> Oracle SQL, PostgreSQL, MySQL, MS SQL Server<br>` +
        `• <b>Servers & OS:</b> JBoss EAP, Linux<br>` +
        `• <b>Ops & Tools:</b> ServiceNow, Jira, ManageEngine, Git, Outlook COM Automation`
    },
    {
      id: "database",
      priority: 3,
      keywords: ["sql", "oracle", "postgres", "postgresql", "mysql", "ms sql", "database", "db", "query", "queries", "data", "plsql"],
      reply: () =>
        `Aayansh works hands-on with <b>Oracle SQL, PostgreSQL, MySQL, and MS SQL Server</b> — including complex query debugging, data validation, reporting support, and backend integration.`
    },
    {
      id: "support_ops",
      priority: 3,
      keywords: [
        "support", "production", "prod", "l1", "l2", "rca", "incident", "ticket", "ticketing",
        "sla", "monitoring", "alert", "deployment", "release", "bug", "issue", "troubleshoot",
        "servicenow", "jira", "manageengine", "jboss", "linux", "server", "downtime", "uptime", "domain", "insurance"
      ],
      reply: () =>
        `<b>Production Support & Ops Expertise:</b><br>` +
        `• L1/L2 Production Support in the <b>Insurance domain</b><br>` +
        `• Root Cause Analysis (RCA), SLA compliance & deployment validation<br>` +
        `• Server & DB monitoring on <b>Linux & JBoss EAP</b><br>` +
        `• Incident management via <b>ServiceNow, Jira & ManageEngine</b>`
    },
    {
      id: "projects",
      priority: 4,
      keywords: ["project", "projects", "work sample", "built", "made", "opportunity", "proposal", "automation", "outlook", "com", "form", "portfolio", "banaya"],
      reply: () => `<b>Featured Projects:</b><br>• ` + PROFILE.projects.join("<br>• ")
    },
    {
      id: "resume",
      priority: 4,
      keywords: ["resume", "cv", "pdf", "download", "biodata", "link", "file", "share"],
      reply: () =>
        `You can view or download Aayansh's latest CV here:<br>👉 <a href="${PROFILE.cv}" target="_blank" style="color:#00f0ff;font-weight:600;">Download Resume (PDF)</a>`
    },
    {
      id: "contact",
      priority: 3,
      keywords: ["contact", "hire", "email", "mail", "call", "phone", "reach", "connect", "linkedin", "github", "location", "noida", "gurugram", "gurgaon", "city", "kahan se"],
      reply: () =>
        `<b>Connect with Aayansh:</b><br>` +
        `• GitHub: <a href="${PROFILE.github}" target="_blank" style="color:#00f0ff;">github.com/aayansh3102</a><br>` +
        `• Portfolio: <a href="${PROFILE.portfolio}" target="_blank" style="color:#00f0ff;">aayansh3102.github.io</a><br>` +
        `• Location: ${PROFILE.location}<br>` +
        `• For direct email/phone, grab the latest <a href="${PROFILE.cv}" target="_blank" style="color:#00f0ff;">Resume PDF</a>.`
    },
    {
      id: "notice_hire",
      priority: 3,
      keywords: ["available", "open to work", "opportunity", "switch", "relocate", "remote", "hybrid", "interview", "notice", "salary", "ctc", "expected", "job change"],
      reply: () =>
        `Aayansh is open to connecting with engineering leaders, architects, and recruiters for <b>Java / Backend / Production Support / Automation</b> roles. Feel free to reach out via LinkedIn or download his CV for contact details.`
    }
  ];

  // Smart Multi-Intent Matcher
  function getBotReply(rawQuery) {
    const q = rawQuery.toLowerCase().trim();
    if (!q) return "Please type a question!";

    const words = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    const scored = [];

    for (const intent of INTENTS) {
      let score = 0;
      for (const kw of intent.keywords) {
        if (kw.includes(" ")) {
          if (q.includes(kw)) score += 4;
        } else if (words.includes(kw)) {
          score += 3;
        } else if (kw.length >= 4 && q.includes(kw)) {
          score += 2;
        }
      }
      if (score > 0) {
        scored.push({ intent, score: score + intent.priority * 0.1 });
      }
    }

    if (scored.length === 0) {
      return `I didn't catch an exact match for that, so here's a quick overview:<br><br>${PROFILE.summaryText}<br><br>Try asking about: <b>skills</b>, <b>experience</b>, <b>projects</b>, <b>production support</b>, or <b>resume</b>.`;
    }

    scored.sort((a, b) => b.score - a.score);
    // Combine top 2 intents if user asked multiple things (e.g. "skills and resume")
    if (scored.length >= 2 && scored[1].score >= 3 && scored[0].intent.id !== "greeting") {
      return scored[0].intent.reply() + "<br><br>" + scored[1].intent.reply();
    }
    return scored[0].intent.reply();
  }

  // 3. Inject Neon Styles
  const style = document.createElement("style");
  style.innerHTML = `
    #ai-dock { position: fixed; bottom: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 8px; align-items: flex-end; font-family: 'Segoe UI', system-ui, sans-serif; }
    .ai-pill-btn { background: #0d1117; color: #00f0ff; border: 1px solid #00f0ff; border-radius: 999px; padding: 9px 15px; cursor: pointer; font-size: 13px; font-weight: 600; box-shadow: 0 0 12px rgba(0,240,255,0.25); transition: 0.2s; }
    .ai-pill-btn:hover { background: #00f0ff; color: #0d1117; box-shadow: 0 0 18px rgba(0,240,255,0.55); }
    .ai-modal { display: none; position: fixed; bottom: 80px; right: 20px; width: 350px; max-width: calc(100vw - 32px); background: #0f172a; color: #e2e8f0; border: 1px solid #334155; border-radius: 14px; box-shadow: 0 14px 36px rgba(0,0,0,0.7); z-index: 10000; overflow: hidden; }
    .ai-modal.open { display: flex; flex-direction: column; }
    .ai-header { background: #1e293b; padding: 10px 14px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; font-size: 14px; font-weight: 600; color: #00f0ff; }
    .ai-close { background: none; border: none; color: #94a3b8; font-size: 20px; cursor: pointer; line-height: 1; }
    .ai-body { padding: 12px; max-height: 290px; overflow-y: auto; font-size: 13px; line-height: 1.5; }
    .ai-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 6px 12px; background: #0b1120; border-top: 1px solid #1e293b; }
    .ai-chip { background: #1e293b; color: #cbd5e1; border: 1px solid #334155; border-radius: 999px; padding: 4px 10px; font-size: 11px; cursor: pointer; }
    .ai-chip:hover { border-color: #00f0ff; color: #00f0ff; }
    .ai-footer { display: flex; gap: 6px; padding: 10px; border-top: 1px solid #334155; background: #0b1120; }
    .ai-input { flex: 1; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 8px 10px; font-size: 13px; outline: none; }
    .ai-send { background: #00f0ff; color: #0b1120; border: none; border-radius: 8px; padding: 8px 12px; font-weight: 700; cursor: pointer; }
    .ai-msg-user { text-align: right; color: #a78bfa; margin-bottom: 8px; }
    .ai-msg-bot { text-align: left; color: #e2e8f0; background: #1e293b; padding: 8px 10px; border-radius: 8px; margin-bottom: 8px; }
    .ai-term-out { font-family: monospace; color: #10b981; white-space: pre-wrap; font-size: 12.5px; }
    textarea.ai-input { width: 100%; height: 95px; resize: none; box-sizing: border-box; }
    .ai-score { font-size: 22px; font-weight: 800; color: #10b981; margin: 6px 0; }
    .ai-tag-ok { display: inline-block; background: rgba(16,185,129,0.2); color: #34d399; border-radius: 4px; padding: 2px 6px; margin: 2px; font-size: 11px; }
    .ai-tag-miss { display: inline-block; background: rgba(248,113,113,0.18); color: #fca5a5; border-radius: 4px; padding: 2px 6px; margin: 2px; font-size: 11px; }
  `;
  document.head.appendChild(style);

  // 4. Inject Dock & Modals
  const container = document.createElement("div");
  container.innerHTML = `
    <div id="ai-dock">
      <button class="ai-pill-btn" id="btn-voice">🔊 30s AI Summary</button>
      <button class="ai-pill-btn" id="btn-jd">📊 JD Matcher</button>
      <button class="ai-pill-btn" id="btn-term">$_ AI Terminal</button>
      <button class="ai-pill-btn" id="btn-chat">💬 Ask Aayansh AI</button>
    </div>

    <div class="ai-modal" id="modal-chat">
      <div class="ai-header"><span>Ask Aayansh AI</span><button class="ai-close" data-close="modal-chat">&times;</button></div>
      <div class="ai-body" id="chat-body">
        <div class="ai-msg-bot">Hi! Ask me anything about Aayansh's skills, Tech Mahindra experience, projects, or resume (English & Hinglish supported).</div>
      </div>
      <div class="ai-chips">
        <button class="ai-chip" data-q="What is his experience?">Experience</button>
        <button class="ai-chip" data-q="Core tech stack and skills?">Skills</button>
        <button class="ai-chip" data-q="Featured projects?">Projects</button>
        <button class="ai-chip" data-q="Resume PDF link">Resume</button>
      </div>
      <div class="ai-footer">
        <input class="ai-input" id="chat-input" placeholder="Ask in English or Hinglish..." />
        <button class="ai-send" id="chat-send">Send</button>
      </div>
    </div>

    <div class="ai-modal" id="modal-jd">
      <div class="ai-header"><span>AI JD Matcher</span><button class="ai-close" data-close="modal-jd">&times;</button></div>
      <div class="ai-body">
        <textarea class="ai-input" id="jd-input" placeholder="Paste any Job Description here..."></textarea>
        <button class="ai-send" id="jd-analyze" style="width:100%; margin-top:8px;">Analyze Match</button>
        <div id="jd-result" style="margin-top:10px;"></div>
      </div>
    </div>

    <div class="ai-modal" id="modal-term">
      <div class="ai-header"><span>aayansh@dev:~$</span><button class="ai-close" data-close="modal-term">&times;</button></div>
      <div class="ai-body ai-term-out" id="term-body">Type 'help' for commands: whoami, skills, experience, support, projects, resume, contact, clear.</div>
      <div class="ai-footer">
        <input class="ai-input" id="term-input" placeholder="Enter command..." />
        <button class="ai-send" id="term-run">Run</button>
      </div>
    </div>

    <div class="ai-modal" id="modal-voice">
      <div class="ai-header"><span>30-Sec AI Summary</span><button class="ai-close" data-close="modal-voice">&times;</button></div>
      <div class="ai-body">
        <p>${PROFILE.summaryText}</p>
        <div style="display:flex; gap:8px; margin-top:10px;">
          <button class="ai-send" id="voice-play" style="flex:1;">▶ Play Voice</button>
          <button class="ai-send" id="voice-stop" style="flex:1; background:#334155; color:#fff;">■ Stop</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(container);

  // Modal Toggle
  const modals = ["modal-chat", "modal-jd", "modal-term", "modal-voice"];
  function openModal(id) {
    modals.forEach(m => document.getElementById(m).classList.remove("open"));
    document.getElementById(id).classList.add("open");
  }
  document.getElementById("btn-chat").onclick = () => openModal("modal-chat");
  document.getElementById("btn-jd").onclick = () => openModal("modal-jd");
  document.getElementById("btn-term").onclick = () => openModal("modal-term");
  document.getElementById("btn-voice").onclick = () => openModal("modal-voice");
  document.querySelectorAll(".ai-close").forEach(btn => {
    btn.onclick = () => document.getElementById(btn.dataset.close).classList.remove("open");
  });

  // Chatbot Handlers + Quick Chips
  function sendChat(preset) {
    const inp = document.getElementById("chat-input");
    const body = document.getElementById("chat-body");
    const text = (typeof preset === "string" ? preset : inp.value).trim();
    if (!text) return;
    body.innerHTML += `<div class="ai-msg-user">${text}</div>`;
    body.innerHTML += `<div class="ai-msg-bot">${getBotReply(text)}</div>`;
    if (typeof preset !== "string") inp.value = "";
    body.scrollTop = body.scrollHeight;
  }
  document.getElementById("chat-send").onclick = () => sendChat();
  document.getElementById("chat-input").addEventListener("keydown", e => { if (e.key === "Enter") sendChat(); });
  document.querySelectorAll(".ai-chip").forEach(chip => {
    chip.onclick = () => sendChat(chip.dataset.q);
  });

  // Smart JD Matcher
  const CHECK_SKILLS = [
    "java", "java 8", "spring boot", "spring mvc", "hibernate", "rest api",
    "servlet", "sql", "oracle", "postgresql", "mysql", "ms sql", "jboss",
    "linux", "servicenow", "jira", "manageengine", "git", "production support", "rca", "automation"
  ];
  document.getElementById("jd-analyze").onclick = () => {
    const jd = document.getElementById("jd-input").value.toLowerCase();
    if (!jd.trim()) return;
    const matched = CHECK_SKILLS.filter(s => jd.includes(s));
    const bonusChecked = ["docker", "kubernetes", "aws", "microservices", "kafka", "jenkins", "ci/cd", "python"];
    const missing = bonusChecked.filter(s => jd.includes(s));
    const denom = Math.max(4, matched.length + missing.length);
    const score = matched.length === 0 ? 15 : Math.min(98, Math.round((matched.length / denom) * 100));

    const okHtml = matched.map(s => `<span class="ai-tag-ok">✓ ${s}</span>`).join(" ");
    const missHtml = missing.map(s => `<span class="ai-tag-miss">! ${s}</span>`).join(" ");

    document.getElementById("jd-result").innerHTML = `
      <div class="ai-score">${score}% Profile Match</div>
      <div><strong>Matched (${matched.length}):</strong><br>${okHtml || "No exact core keywords detected — paste full JD."}</div>
      ${missing.length ? `<div style="margin-top:6px;"><strong>Extra JD Keywords to Discuss:</strong><br>${missHtml}</div>` : ""}
    `;
  };

  // Terminal Handler
  function stripHtml(html) {
    return html.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");
  }
  function runTerm() {
    const inp = document.getElementById("term-input");
    const out = document.getElementById("term-body");
    const cmd = inp.value.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") { out.textContent = ""; inp.value = ""; return; }
    let res = "";
    if (cmd === "help") res = "Commands: whoami, skills, experience, support, projects, resume, contact, clear";
    else if (cmd === "whoami") res = `${PROFILE.name} — ${PROFILE.role} (${PROFILE.exp})`;
    else if (cmd === "skills") res = PROFILE.allSkillsFlat.join(" | ");
    else if (cmd === "experience") res = PROFILE.companies.join("\n");
    else if (cmd === "support") res = stripHtml(INTENTS.find(i => i.id === "support_ops").reply());
    else if (cmd === "projects") res = PROFILE.projects.join("\n");
    else if (cmd === "resume") res = `CV URL: ${PROFILE.cv}`;
    else if (cmd === "contact") res = `GitHub: ${PROFILE.github}\nPortfolio: ${PROFILE.portfolio}\nLocation: ${PROFILE.location}`;
    else res = stripHtml(getBotReply(cmd));
    out.textContent += `\n$ ${cmd}\n${res}\n`;
    inp.value = "";
    out.scrollTop = out.scrollHeight;
  }
  document.getElementById("term-run").onclick = runTerm;
  document.getElementById("term-input").addEventListener("keydown", e => { if (e.key === "Enter") runTerm(); });

  // Voice Summary
  document.getElementById("voice-play").onclick = () => {
    if (!("speechSynthesis" in window)) return alert("Voice not supported in this browser.");
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(PROFILE.summaryText);
    utter.rate = 1;
    window.speechSynthesis.speak(utter);
  };
  document.getElementById("voice-stop").onclick = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  };
})();
