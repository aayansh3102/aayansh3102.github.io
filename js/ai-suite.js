(function () {
  // 1. PROFILE DATA (Apne exact email/LinkedIn/phone yahan update kar sakte hain)
  const PROFILE = {
    name: "Aayansh Singh",
    role: "Software Engineer — Java, Spring Boot & Enterprise Automation",
    exp: "2.5+ years",
    location: "India (Noida / Gurugram)",
    domain: "Insurance Domain, Enterprise Backend Applications & L1/L2 Production Support",
    portfolio: "https://aayansh3102.github.io/",
    cv: "https://aayansh3102.github.io/cv.pdf",
    github: "https://github.com/aayansh3102",
    linkedin: "https://www.linkedin.com/",
    allSkills: [
      "java", "java 8", "spring boot", "spring mvc", "hibernate", "servlet", "rest api",
      "sql", "oracle", "postgresql", "postgres", "mysql", "ms sql", "sql server",
      "jboss", "jboss eap", "linux", "servicenow", "jira", "manageengine",
      "git", "production support", "l1", "l2", "rca", "automation", "outlook com", "sla"
    ]
  };

  // State
  let lastIntentId = "whoami";
  let lastLang = "en";
  let isTyping = false;
  let currentTheme = localStorage.getItem("aayansh_ai_theme") || "dark"; // "dark" | "classy"

  // Random picker for natural non-robotic variations
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  // 2. LANGUAGE DETECTION (Hindi/Hinglish vs English)
  function detectLanguage(text) {
    if (/[\u0900-\u097F]/.test(text)) return "hi";
    const hints = [
      "kya", "hai", "hain", "ke", "ka", "ki", "ko", "me", "mein", "btao", "batao",
      "bta", "bata", "baare", "bare", "kaun", "kon", "kahan", "kaha", "kitne", "kitna",
      "uska", "uski", "unke", "inke", "aur", "thoda", "poora", "pura", "jankari",
      "kaam", "krta", "karta", "banaya", "diya", "do", "bhejo", "dikhao", "chahiye",
      "mera", "mere", "kar", "raha", "nahi", "nhi", "kaise", "kyu", "kyun", "kiska"
    ];
    const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
    return words.some(w => hints.includes(w)) ? "hi" : "en";
  }

  function isMoreDetailRequest(q) {
    const cues = [
      "aur", "more", "detail", "detailed", "details", "explain", "deep", "elaborate",
      "poora", "pura", "expand", "full", "zyada", "jyada", "thoda aur",
      "achhe se", "ache se", "describe", "tell me more", "next", "more info"
    ];
    return cues.some(c => q.includes(c));
  }

  // 3. NON-PROFESSIONAL GUARDRAIL (Personal / Off-Topic Redirect)
  const OFF_TOPIC_WORDS = [
    "girlfriend", "gf", "boyfriend", "bf", "love", "shaadi", "marriage", "wife", "husband",
    "date", "dating", "movie", "movies", "song", "songs", "gaana", "joke", "jokes", "meme",
    "cricket", "ipl", "football", "politics", "modi", "rahul", "election", "weather", "mausam",
    "food", "khana", "recipe", "game", "pubg", "bgmi", "religion", "caste", "age", "umr",
    "salary kitni", "ctc kitna", "bank balance", "astrology", "rashifal", "horror", "story",
    "news", "1+1", "2+2", "prime minister", "capital of"
  ];

  function isOffTopic(q) {
    return OFF_TOPIC_WORDS.some(w => q.includes(w));
  }

  const OFF_TOPIC_REPLIES = {
    en: [
      () => `That's a fun question, though I'm specifically built to answer <b>professional queries about Aayansh Singh</b> — like his Tech Mahindra experience, Java/Spring Boot stack, projects, or resume. What would you like to explore?`,
      () => `I keep things strictly professional here! 😊 I can't help with personal or off-topic questions, but I'd be happy to walk you through Aayansh's <b>career timeline, backend skills, or L1/L2 production support work</b>.`,
      () => `I'm focused solely on Aayansh's career and engineering portfolio. Ask me about his <b>Java 8 REST APIs, SQL databases, Insurance domain work, or Opportunity ID Automation project</b> instead!`
    ],
    hi: [
      () => `Ye badhiya sawal hai, par main sirf <b>Aayansh Singh ke professional career aur portfolio</b> ke liye banaya gaya hoon. Aap unke <b>Tech Mahindra experience, Java/Spring Boot skills, projects, ya resume</b> ke baare me pooch sakte hain!`,
      () => `Main personal ya off-topic baaton ka jawab nahi deta hoon 😊. Agar aap unke <b>experience, backend stack, production support, ya projects</b> ke baare me jaanna chahte hain, to zaroor poochiye!`,
      () => `Mera focus sirf Aayansh ke career aur technical work par hai. Aap pooch sakte hain: <b>"Tech Mahindra me kya role hai?"</b> ya <b>"Projects detail me btao"</b>.`
    ]
  };

  // 4. PROFESSIONAL INTENTS (Multiple Variations + Short & Detailed in Both Languages)
  const INTENTS = [
    {
      id: "greeting",
      priority: 1,
      keywords: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening", "good afternoon", "yo", "hola", "kya haal", "kaise ho"],
      en: [
        () => `Hi there! I'm Aayansh's AI portfolio assistant. Ask me anything about his <b>experience, Java/Spring Boot skills, projects, production support work, or resume</b>.`,
        () => `Hello! Welcome to Aayansh Singh's portfolio. How can I help you today — <b>Tech Mahindra role, tech stack, featured projects, or CV download?</b>`
      ],
      hi: [
        () => `Namaste! Main Aayansh ka AI portfolio assistant hoon. Aap unke <b>experience, Tech Mahindra role, Java/SQL skills, projects, ya resume</b> ke baare me kuch bhi pooch sakte hain.`,
        () => `Hello! Aayansh Singh ke portfolio me aapka swagat hai. Batayein main kya help karoon — <b>skills, experience, projects, ya CV link?</b>`
      ],
      en_detail: [() => `Try asking things like:<br>• "Tell me about Aayansh"<br>• "Explain his Tech Mahindra role"<br>• "What projects has he built?"<br>• "Share his resume link"`],
      hi_detail: [() => `Aap aise sawal pooch sakte hain:<br>• "Aayansh ke baare me btao"<br>• "Tech Mahindra me kya kaam hai?"<br>• "Projects detail me btao"<br>• "Resume link do"`]
    },
    {
      id: "whoami",
      priority: 2,
      keywords: [
        "who", "about", "intro", "introduction", "profile", "bio", "whoami", "aayansh",
        "kaun", "kon", "batao", "btao", "bta", "bata", "baare", "bare",
        "ke baare me", "ke bare me", "jankari", "tell me about", "overview", "summary", "info"
      ],
      en: [
        () => `<b>Aayansh Singh</b> is a Software Engineer with <b>${PROFILE.exp}</b> of experience across enterprise Java development, L1/L2 production support, and infrastructure monitoring in the Insurance domain. He is currently working at <b>Tech Mahindra Limited</b>.`,
        () => `With <b>${PROFILE.exp}</b> in the Insurance domain, <b>Aayansh Singh</b> specializes in Java 8, Spring Boot, REST APIs, SQL databases, and keeping mission-critical enterprise systems stable and automated — currently at <b>Tech Mahindra Limited</b>.`
      ],
      hi: [
        () => `<b>Aayansh Singh</b> ek Software Engineer hain jinhe Insurance domain me Java development, L1/L2 production support aur infrastructure monitoring ka <b>${PROFILE.exp}</b> ka experience hai. Filhal ye <b>Tech Mahindra Limited</b> me kaam kar rahe hain.`,
        () => `Insurance domain me <b>${PROFILE.exp}</b> ke experience ke saath, <b>Aayansh Singh</b> Java 8, Spring Boot, REST APIs, SQL databases aur automation par kaam karte hain — abhi <b>Tech Mahindra Limited</b> me.`
      ],
      en_detail: [
        () =>
          `<b>Detailed Profile — Aayansh Singh</b><br>` +
          `• <b>Role:</b> ${PROFILE.role}<br>` +
          `• <b>Experience:</b> ${PROFILE.exp} across Tech Mahindra Ltd., Globtier Infotech Ltd., and Orient Technologies Ltd.<br>` +
          `• <b>Backend:</b> Java 8, Spring Boot, Spring MVC, Hibernate, Servlet REST APIs<br>` +
          `• <b>Databases:</b> Oracle SQL, PostgreSQL, MySQL, MS SQL Server<br>` +
          `• <b>Ops & Tools:</b> L1/L2 Production Support, RCA, SLA compliance, Linux, JBoss EAP, ServiceNow, Jira & ManageEngine<br>` +
          `• <b>Location:</b> ${PROFILE.location}`
      ],
      hi_detail: [
        () =>
          `<b>Aayansh Singh — Poori Professional Jankari</b><br>` +
          `• <b>Role:</b> ${PROFILE.role}<br>` +
          `• <b>Experience:</b> ${PROFILE.exp} — Tech Mahindra Ltd., Globtier Infotech Ltd. aur Orient Technologies Ltd. ke saath<br>` +
          `• <b>Backend Stack:</b> Java 8, Spring Boot, Spring MVC, Hibernate, Servlet REST APIs<br>` +
          `• <b>Databases:</b> Oracle SQL, PostgreSQL, MySQL, MS SQL Server<br>` +
          `• <b>Ops & Tools:</b> L1/L2 Production Support, RCA, SLA compliance, Linux, JBoss EAP, ServiceNow, Jira aur ManageEngine<br>` +
          `• <b>Location:</b> ${PROFILE.location}`
      ]
    },
    {
      id: "experience",
      priority: 3,
      keywords: [
        "experience", "exp", "exprience", "work", "career", "history", "company", "companies", "job",
        "tech mahindra", "techm", "mahindra", "globtier", "orient", "current", "currently",
        "working", "years", "kitne saal", "kahan kaam", "office", "role", "designation"
      ],
      en: [
        () =>
          `Aayansh has <b>${PROFILE.exp}</b> of experience:<br>` +
          `• <b>Tech Mahindra Limited</b> — Software Engineer (Current)<br>` +
          `• <b>Globtier Infotech Limited</b> — Application Support Engineer<br>` +
          `• <b>Orient Technologies Limited</b> — Infrastructure Monitoring Engineer`
      ],
      hi: [
        () =>
          `Aayansh ko <b>${PROFILE.exp}</b> ka experience hai:<br>` +
          `• <b>Tech Mahindra Limited</b> — Software Engineer (Current)<br>` +
          `• <b>Globtier Infotech Limited</b> — Application Support Engineer<br>` +
          `• <b>Orient Technologies Limited</b> — Infrastructure Monitoring Engineer`
      ],
      en_detail: [
        () =>
          `<b>Career Timeline (Detailed):</b><br>` +
          `1) <b>Tech Mahindra Limited (Software Engineer):</b> Enterprise Java 8 REST APIs, Spring Boot, automation workflows, deployment validation, and production stability in the Insurance domain.<br>` +
          `2) <b>Globtier Infotech Limited (Application Support Engineer):</b> L1/L2 production support, incident resolution via ServiceNow/Jira, SQL debugging, and Root Cause Analysis (RCA).<br>` +
          `3) <b>Orient Technologies Limited (Infrastructure Monitoring Engineer):</b> Proactive server/database monitoring, ManageEngine alerting, and SLA uptime compliance.`
      ],
      hi_detail: [
        () =>
          `<b>Career Timeline (Detail me):</b><br>` +
          `1) <b>Tech Mahindra Limited (Software Engineer):</b> Insurance domain me Java 8 REST APIs, Spring Boot, workflow automation, deployment validation aur production stability.<br>` +
          `2) <b>Globtier Infotech Limited (Application Support Engineer):</b> L1/L2 support, ServiceNow/Jira incident handling, SQL query debugging aur Root Cause Analysis (RCA).<br>` +
          `3) <b>Orient Technologies Limited (Infrastructure Monitoring Engineer):</b> Servers/DB ki proactive monitoring, ManageEngine alerts aur SLA uptime maintain karna.`
      ]
    },
    {
      id: "skills",
      priority: 4,
      keywords: [
        "java", "java 8", "spring", "spring boot", "spring mvc", "hibernate", "servlet",
        "rest", "api", "rest api", "backend", "coding", "developer", "development",
        "language", "framework", "stack", "tech stack", "skills", "skill", "skils", "technology", "tools", "aata hai"
      ],
      en: [
        () => `<b>Core Tech Stack:</b> Java 8, Spring Boot, Spring MVC, Hibernate, Servlet REST APIs, Oracle/PostgreSQL/MySQL/MS SQL Server, JBoss EAP, Linux, ServiceNow, Jira, and ManageEngine.`
      ],
      hi: [
        () => `<b>Main Tech Stack:</b> Java 8, Spring Boot, Spring MVC, Hibernate, Servlet REST APIs, Oracle/PostgreSQL/MySQL/MS SQL Server, JBoss EAP, Linux, ServiceNow, Jira aur ManageEngine.`
      ],
      en_detail: [
        () =>
          `<b>Technical Stack Breakdown:</b><br>` +
          `• <b>Backend:</b> Java 8, Spring Boot, Spring MVC, Hibernate ORM, Servlet APIs, RESTful Web Services<br>` +
          `• <b>Databases:</b> Oracle SQL, PostgreSQL, MySQL, MS SQL Server (queries, debugging & validation)<br>` +
          `• <b>Servers & OS:</b> JBoss EAP, Linux / Shell commands<br>` +
          `• <b>ITSM & Automation:</b> Outlook COM Automation, ServiceNow, Jira, ManageEngine, Git`
      ],
      hi_detail: [
        () =>
          `<b>Technical Stack (Detail me):</b><br>` +
          `• <b>Backend:</b> Java 8, Spring Boot, Spring MVC, Hibernate ORM, Servlet APIs, REST Web Services<br>` +
          `• <b>Databases:</b> Oracle SQL, PostgreSQL, MySQL, MS SQL Server (queries, debugging aur validation)<br>` +
          `• <b>Servers & OS:</b> JBoss EAP, Linux / Shell commands<br>` +
          `• <b>Tools & Automation:</b> Outlook COM Automation, ServiceNow, Jira, ManageEngine, Git`
      ]
    },
    {
      id: "database",
      priority: 3,
      keywords: ["sql", "oracle", "postgres", "postgresql", "mysql", "ms sql", "database", "db", "query", "queries", "plsql"],
      en: [() => `Aayansh works hands-on with <b>Oracle SQL, PostgreSQL, MySQL, and MS SQL Server</b> — covering query debugging, data validation, reporting support, and Java backend integration.`],
      hi: [() => `Aayansh <b>Oracle SQL, PostgreSQL, MySQL aur MS SQL Server</b> par hands-on kaam karte hain — query debugging, data validation, reporting support aur backend integration ke saath.`],
      en_detail: [() => `His database work includes writing and optimizing complex SQL queries, validating production data fixes after deployments, troubleshooting L1/L2 data discrepancies, and connecting Java/Hibernate/JDBC services to Oracle, PostgreSQL, MySQL, and MS SQL Server.`],
      hi_detail: [() => `Database work me complex SQL queries likhna, deployment ke baad data validation karna, L1/L2 issues troubleshoot karna aur Java/Hibernate/JDBC ko Oracle, PostgreSQL, MySQL aur MS SQL Server se integrate karna shamil hai.`]
    },
    {
      id: "support_ops",
      priority: 3,
      keywords: [
        "support", "production", "prod", "l1", "l2", "rca", "incident", "ticket", "ticketing",
        "sla", "monitoring", "alert", "deployment", "release", "troubleshoot",
        "servicenow", "jira", "manageengine", "jboss", "linux", "server", "uptime", "domain", "insurance"
      ],
      en: [() => `In the <b>Insurance domain</b>, Aayansh handles L1/L2 production support, RCA, deployment validation, server/DB monitoring (Linux & JBoss EAP), and SLA compliance using ServiceNow, Jira, and ManageEngine.`],
      hi: [() => `<b>Insurance domain</b> me Aayansh L1/L2 production support, RCA, deployment validation, server/DB monitoring (Linux & JBoss EAP) aur SLA compliance handle karte hain — ServiceNow, Jira aur ManageEngine ke saath.`],
      en_detail: [() => `<b>Production Support & Ops Details:</b><br>• Triaging high-priority incidents and maintaining SLA compliance<br>• Performing Root Cause Analysis (RCA) & permanent fix coordination<br>• Deployment validation and log analysis on <b>Linux & JBoss EAP</b><br>• Ticketing & monitoring via <b>ServiceNow, Jira & ManageEngine</b>`],
      hi_detail: [() => `<b>Production Support & Ops Details:</b><br>• High-priority incidents handle karna aur SLA maintain karna<br>• Root Cause Analysis (RCA) aur permanent fix coordination<br>• <b>Linux aur JBoss EAP</b> par deployment validation aur log analysis<br>• <b>ServiceNow, Jira aur ManageEngine</b> par ticketing & monitoring`]
    },
    {
      id: "projects",
      priority: 4,
      keywords: ["project", "projects", "proj", "work sample", "built", "made", "opportunity", "proposal", "automation", "outlook", "form", "banaya"],
      en: [
        () =>
          `<b>Featured Projects:</b><br>` +
          `• <b>Opportunity ID Automation:</b> Java 8, REST APIs, Outlook COM & MS SQL Server<br>` +
          `• <b>Proposal Form Management Web App:</b> Spring MVC, Hibernate & MySQL`
      ],
      hi: [
        () =>
          `<b>Featured Projects:</b><br>` +
          `• <b>Opportunity ID Automation:</b> Java 8, REST APIs, Outlook COM aur MS SQL Server<br>` +
          `• <b>Proposal Form Management Web App:</b> Spring MVC, Hibernate aur MySQL`
      ],
      en_detail: [
        () =>
          `<b>Projects — Detailed Breakdown:</b><br>` +
          `1) <b>Opportunity ID Automation:</b> Automates manual email-to-database tracking using Java 8 Servlet REST APIs, Microsoft Outlook COM integration, and MS SQL Server — reducing manual errors and turnaround time.<br>` +
          `2) <b>Proposal Form Management Web App:</b> Full-stack Java web app built with Spring MVC, Hibernate ORM, and MySQL to manage proposal lifecycle, form validation, and reporting.`
      ],
      hi_detail: [
        () =>
          `<b>Projects — Poori Detail:</b><br>` +
          `1) <b>Opportunity ID Automation:</b> Java 8 Servlet REST APIs, Outlook COM integration aur MS SQL Server se manual email tracking ko automate kiya gaya hai — errors kam hote hain aur time bachta hai.<br>` +
          `2) <b>Proposal Form Management Web App:</b> Spring MVC, Hibernate ORM aur MySQL se bana web app jo proposal lifecycle, validation aur reporting manage karta hai.`
      ]
    },
    {
      id: "resume",
      priority: 4,
      keywords: ["resume", "cv", "pdf", "download", "biodata", "link", "file", "share", "bhejo"],
      en: [() => `You can download Aayansh's latest CV here:<br>👉 <a href="${PROFILE.cv}" target="_blank" style="color:var(--ai-accent);font-weight:600;">Download Resume (PDF)</a>`],
      hi: [() => `Aayansh ka latest CV yahan se download karein:<br>👉 <a href="${PROFILE.cv}" target="_blank" style="color:var(--ai-accent);font-weight:600;">Resume Download Karein (PDF)</a>`],
      en_detail: [() => `Direct Resume Link: <a href="${PROFILE.cv}" target="_blank" style="color:var(--ai-accent);">${PROFILE.cv}</a><br>It includes his experience timeline, Java/SQL stack, and key project responsibilities.`],
      hi_detail: [() => `Direct Resume Link: <a href="${PROFILE.cv}" target="_blank" style="color:var(--ai-accent);">${PROFILE.cv}</a><br>Isme poora experience, Java/SQL tech stack aur projects ki details hain.`]
    },
    {
      id: "contact",
      priority: 3,
      keywords: ["contact", "hire", "hiring", "email", "mail", "call", "phone", "reach", "connect", "linkedin", "github", "location", "noida", "gurugram", "gurgaon", "city", "opportunity", "switch", "relocate", "remote", "hybrid", "interview", "notice"],
      en: [
        () =>
          `<b>Connect with Aayansh:</b><br>` +
          `• GitHub: <a href="${PROFILE.github}" target="_blank" style="color:var(--ai-accent);">github.com/aayansh3102</a><br>` +
          `• Portfolio: <a href="${PROFILE.portfolio}" target="_blank" style="color:var(--ai-accent);">aayansh3102.github.io</a><br>` +
          `• Location: ${PROFILE.location}<br>` +
          `• Open to connecting for Java / Backend / Production Support / Automation roles. Grab his <a href="${PROFILE.cv}" target="_blank" style="color:var(--ai-accent);">Resume PDF</a> for direct contact info.`
      ],
      hi: [
        () =>
          `<b>Aayansh se Connect Karein:</b><br>` +
          `• GitHub: <a href="${PROFILE.github}" target="_blank" style="color:var(--ai-accent);">github.com/aayansh3102</a><br>` +
          `• Portfolio: <a href="${PROFILE.portfolio}" target="_blank" style="color:var(--ai-accent);">aayansh3102.github.io</a><br>` +
          `• Location: ${PROFILE.location}<br>` +
          `• Direct email/phone ke liye unka <a href="${PROFILE.cv}" target="_blank" style="color:var(--ai-accent);">Resume PDF</a> download karein.`
      ],
      en_detail: [() => `Aayansh is always happy to connect with engineering leaders, architects, and recruiters regarding Java 8, Spring Boot, REST API, SQL, and enterprise production support opportunities.`],
      hi_detail: [() => `Aayansh Java 8, Spring Boot, REST API, SQL aur enterprise production support opportunities ke liye engineering leaders, architects aur recruiters se connect karne ke liye ready hain.`]
    }
  ];

  // 5. CONVERSATIONAL REPLY ENGINE
  function generateReply(rawQuery) {
    const q = rawQuery.toLowerCase().trim();
    if (!q) return { html: "Please type a question!", lang: "en" };

    const lang = detectLanguage(q);
    if (isOffTopic(q)) {
      return { html: pick(OFF_TOPIC_REPLIES[lang])(), lang };
    }

    const wantsDetail = isMoreDetailRequest(q);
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
      if (score > 0) scored.push({ intent, score: score + intent.priority * 0.1 });
    }

    let chosen, secondary = null;
    if (scored.length > 0) {
      scored.sort((a, b) => b.score - a.score);
      chosen = scored[0].intent;
      if (scored.length >= 2 && scored[1].score >= 3 && chosen.id !== "greeting") {
        secondary = scored[1].intent;
      }
      lastIntentId = chosen.id;
      lastLang = lang;
    } else if (wantsDetail) {
      chosen = INTENTS.find(i => i.id === lastIntentId) || INTENTS[1];
    } else {
      chosen = INTENTS[1];
      lastLang = lang;
    }

    const useLang = wantsDetail && scored.length === 0 ? (lang === "hi" ? "hi" : lastLang) : lang;
    const key = wantsDetail ? `${useLang}_detail` : useLang;
    let html = pick(chosen[key])();
    if (secondary) {
      const sKey = wantsDetail ? `${useLang}_detail` : useLang;
      html += "<br><br>" + pick(secondary[sKey])();
    }
    return { html, lang: useLang };
  }
  // 6. THEME & STYLES (Dark Mode + Classy Mode + Min/Max)
  const style = document.createElement("style");
  style.innerHTML = `
    #ai-suite-root {
      --ai-bg: #0b1120;
      --ai-surface: #111827;
      --ai-surface-2: #1e293b;
      --ai-border: #334155;
      --ai-text: #e2e8f0;
      --ai-muted: #94a3b8;
      --ai-accent: #00e5ff;
      --ai-accent-text: #0b1120;
      --ai-user-bg: rgba(99,102,241,0.22);
      --ai-user-text: #e0e7ff;
      --ai-term-text: #10b981;
      --ai-shadow: 0 18px 48px rgba(0,0,0,0.65);
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }
    #ai-suite-root.theme-classy {
      --ai-bg: #faf8f4;
      --ai-surface: #ffffff;
      --ai-surface-2: #f1ede4;
      --ai-border: #d8cfc0;
      --ai-text: #1f2937;
      --ai-muted: #6b7280;
      --ai-accent: #1e3a5f;
      --ai-accent-text: #ffffff;
      --ai-user-bg: #e7eef6;
      --ai-user-text: #1e3a5f;
      --ai-term-text: #1e3a5f;
      --ai-shadow: 0 18px 44px rgba(30,58,95,0.18);
    }
    #ai-launcher {
      position: fixed; bottom: 22px; right: 22px; z-index: 9998;
      background: var(--ai-accent); color: var(--ai-accent-text);
      border: none; border-radius: 999px; padding: 12px 20px;
      font-size: 14px; font-weight: 700; cursor: pointer;
      box-shadow: 0 8px 26px rgba(0,0,0,0.35);
      display: flex; align-items: center; gap: 8px; transition: transform 0.2s, box-shadow 0.2s;
    }
    #ai-launcher:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(0,0,0,0.45); }
    #ai-min-bar {
      display: none; position: fixed; bottom: 22px; right: 22px; z-index: 9999;
      background: var(--ai-surface); color: var(--ai-text);
      border: 1px solid var(--ai-border); border-radius: 999px;
      padding: 10px 16px; font-size: 13px; font-weight: 600;
      box-shadow: var(--ai-shadow); cursor: pointer; align-items: center; gap: 10px;
    }
    #ai-min-bar.show { display: flex; }
    #ai-window {
      display: none; position: fixed; bottom: 22px; right: 22px;
      width: 390px; height: 540px; max-width: calc(100vw - 24px); max-height: calc(100vh - 36px);
      background: var(--ai-bg); color: var(--ai-text);
      border: 1px solid var(--ai-border); border-radius: 16px;
      box-shadow: var(--ai-shadow); z-index: 10000;
      flex-direction: column; overflow: hidden; transition: width 0.2s, height 0.2s, border-radius 0.2s;
    }
    #ai-window.open { display: flex; }
    #ai-window.maximized {
      width: min(920px, calc(100vw - 32px));
      height: calc(100vh - 32px);
      bottom: 16px; right: 16px; border-radius: 18px;
    }
    .ai-top {
      background: var(--ai-surface); border-bottom: 1px solid var(--ai-border);
      padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 8px;
    }
    .ai-brand { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 14px; color: var(--ai-text); }
    .ai-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--ai-accent); box-shadow: 0 0 8px var(--ai-accent); }
    .ai-controls { display: flex; align-items: center; gap: 4px; }
    .ai-icon-btn {
      background: transparent; border: 1px solid transparent; color: var(--ai-muted);
      border-radius: 7px; padding: 4px 7px; cursor: pointer; font-size: 13px; transition: 0.15s;
    }
    .ai-icon-btn:hover { background: var(--ai-surface-2); color: var(--ai-text); border-color: var(--ai-border); }
    .ai-tabs {
      display: flex; background: var(--ai-surface); border-bottom: 1px solid var(--ai-border);
      padding: 0 8px; gap: 4px;
    }
    .ai-tab {
      flex: 1; background: none; border: none; border-bottom: 2px solid transparent;
      color: var(--ai-muted); padding: 9px 4px; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .ai-tab.active { color: var(--ai-accent); border-bottom-color: var(--ai-accent); }
    .ai-panel { display: none; flex: 1; flex-direction: column; overflow: hidden; }
    .ai-panel.active { display: flex; }
    .ai-scroll { flex: 1; padding: 12px; overflow-y: auto; font-size: 13.5px; line-height: 1.55; }
    .ai-msg { margin-bottom: 10px; max-width: 90%; padding: 9px 12px; border-radius: 12px; word-wrap: break-word; }
    .ai-msg-user { margin-left: auto; background: var(--ai-user-bg); color: var(--ai-user-text); border-bottom-right-radius: 4px; }
    .ai-msg-bot { margin-right: auto; background: var(--ai-surface); color: var(--ai-text); border: 1px solid var(--ai-border); border-bottom-left-radius: 4px; }
    .ai-msg-actions { margin-top: 6px; display: flex; gap: 8px; }
    .ai-mini-link { background: none; border: none; color: var(--ai-muted); font-size: 11px; cursor: pointer; padding: 0; }
    .ai-mini-link:hover { color: var(--ai-accent); }
    .ai-thinking span {
      display: inline-block; width: 6px; height: 6px; margin: 0 2px; border-radius: 50%;
      background: var(--ai-accent); animation: aiBounce 1.2s infinite ease-in-out;
    }
    .ai-thinking span:nth-child(2) { animation-delay: 0.2s; }
    .ai-thinking span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes aiBounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }
    .ai-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 7px 10px; background: var(--ai-bg); border-top: 1px solid var(--ai-border); }
    .ai-chip {
      background: var(--ai-surface); color: var(--ai-text); border: 1px solid var(--ai-border);
      border-radius: 999px; padding: 4px 10px; font-size: 11.5px; cursor: pointer;
    }
    .ai-chip:hover { border-color: var(--ai-accent); color: var(--ai-accent); }
    .ai-footer { display: flex; gap: 6px; padding: 10px; background: var(--ai-surface); border-top: 1px solid var(--ai-border); }
    .ai-input {
      flex: 1; background: var(--ai-bg); color: var(--ai-text); border: 1px solid var(--ai-border);
      border-radius: 10px; padding: 9px 11px; font-size: 13px; outline: none;
    }
    .ai-input:focus { border-color: var(--ai-accent); }
    .ai-btn {
      background: var(--ai-accent); color: var(--ai-accent-text); border: none;
      border-radius: 10px; padding: 9px 14px; font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .ai-btn-sec {
      background: var(--ai-surface-2); color: var(--ai-text); border: 1px solid var(--ai-border);
      border-radius: 10px; padding: 9px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .ai-term { font-family: 'Cascadia Code', Consolas, monospace; color: var(--ai-term-text); white-space: pre-wrap; font-size: 12.5px; }
    .ai-score { font-size: 24px; font-weight: 800; color: var(--ai-accent); margin: 8px 0 4px; }
    .ai-tag-ok { display: inline-block; background: rgba(16,185,129,0.18); color: #10b981; border-radius: 5px; padding: 2px 7px; margin: 2px; font-size: 11px; font-weight: 600; }
    .ai-tag-miss { display: inline-block; background: rgba(239,68,68,0.16); color: #ef4444; border-radius: 5px; padding: 2px 7px; margin: 2px; font-size: 11px; font-weight: 600; }
  `;
  document.head.appendChild(style);

  // 7. BUILD UI
  const root = document.createElement("div");
  root.id = "ai-suite-root";
  if (currentTheme === "classy") root.classList.add("theme-classy");

  root.innerHTML = `
    <button id="ai-launcher">✨ Ask Aayansh AI</button>

    <div id="ai-min-bar">
      <span class="ai-dot"></span>
      <span>Aayansh AI (Minimized)</span>
      <span style="color:var(--ai-accent);font-size:12px;">Restore ▲</span>
    </div>

    <div id="ai-window">
      <div class="ai-top">
        <div class="ai-brand"><span class="ai-dot"></span> Aayansh AI</div>
        <div class="ai-controls">
          <button class="ai-icon-btn" id="ai-theme-btn" title="Switch Dark / Classy Mode">${currentTheme === "classy" ? "🌙 Dark" : "✦ Classy"}</button>
          <button class="ai-icon-btn" id="ai-clear-btn" title="Clear Chat">🗑</button>
          <button class="ai-icon-btn" id="ai-min-btn" title="Minimize">−</button>
          <button class="ai-icon-btn" id="ai-max-btn" title="Maximize">□</button>
          <button class="ai-icon-btn" id="ai-close-btn" title="Close">×</button>
        </div>
      </div>

      <div class="ai-tabs">
        <button class="ai-tab active" data-tab="panel-chat">💬 Chat</button>
        <button class="ai-tab" data-tab="panel-jd">📊 JD Match</button>
        <button class="ai-tab" data-tab="panel-term">$_ Terminal</button>
        <button class="ai-tab" data-tab="panel-voice">🔊 30s Bio</button>
      </div>

      <div class="ai-panel active" id="panel-chat">
        <div class="ai-scroll" id="chat-body">
          <div class="ai-msg ai-msg-bot">
            Hi! I'm Aayansh's AI portfolio assistant. Ask me any <b>professional question</b> in English or Hindi/Hinglish (e.g. <i>"Aayansh ke baare me btao"</i>, <i>"Tech Mahindra role"</i>, or <i>"aur detail me btao"</i>).
          </div>
        </div>
        <div class="ai-chips">
          <button class="ai-chip" data-q="Tell me about Aayansh">About</button>
          <button class="ai-chip" data-q="Tech Mahindra experience?">Experience</button>
          <button class="ai-chip" data-q="Skills batao">Skills</button>
          <button class="ai-chip" data-q="Projects detail me btao">Projects</button>
          <button class="ai-chip" data-q="Resume PDF link">Resume</button>
        </div>
        <div class="ai-footer">
          <input class="ai-input" id="chat-input" placeholder="Ask a professional question..." />
          <button class="ai-btn" id="chat-send">Send</button>
        </div>
      </div>

      <div class="ai-panel" id="panel-jd">
        <div class="ai-scroll">
          <p style="margin:0 0 8px;color:var(--ai-muted);font-size:12.5px;">Paste any Job Description to check how closely it aligns with Aayansh's profile.</p>
          <textarea class="ai-input" id="jd-input" style="width:100%;height:120px;resize:none;box-sizing:border-box;" placeholder="Paste JD requirements here..."></textarea>
          <button class="ai-btn" id="jd-analyze" style="width:100%;margin-top:8px;">Analyze Match</button>
          <div id="jd-result" style="margin-top:10px;"></div>
        </div>
      </div>

      <div class="ai-panel" id="panel-term">
        <div class="ai-scroll ai-term" id="term-body">aayansh@dev:~$ help
Commands: whoami | skills | experience | support | projects | resume | contact | clear</div>
        <div class="ai-footer">
          <input class="ai-input" id="term-input" placeholder="Enter command..." />
          <button class="ai-btn" id="term-run">Run</button>
        </div>
      </div>

      <div class="ai-panel" id="panel-voice">
        <div class="ai-scroll">
          <div class="ai-msg ai-msg-bot" style="max-width:100%;">
            ${INTENTS[1].en[0]()}
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;">
            <button class="ai-btn" id="voice-play" style="flex:1;">▶ Play Voice Summary</button>
            <button class="ai-btn-sec" id="voice-stop">■ Stop</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  // 8. WINDOW CONTROLS
  const launcher = document.getElementById("ai-launcher");
  const win = document.getElementById("ai-window");
  const minBar = document.getElementById("ai-min-bar");
  const themeBtn = document.getElementById("ai-theme-btn");

  launcher.onclick = () => { launcher.style.display = "none"; minBar.classList.remove("show"); win.classList.add("open"); };
  document.getElementById("ai-close-btn").onclick = () => { win.classList.remove("open", "maximized"); minBar.classList.remove("show"); launcher.style.display = "flex"; };
  document.getElementById("ai-min-btn").onclick = () => { win.classList.remove("open"); minBar.classList.add("show"); };
  minBar.onclick = () => { minBar.classList.remove("show"); win.classList.add("open"); };
  document.getElementById("ai-max-btn").onclick = () => { win.classList.toggle("maximized"); };

  themeBtn.onclick = () => {
    currentTheme = currentTheme === "dark" ? "classy" : "dark";
    root.classList.toggle("theme-classy", currentTheme === "classy");
    themeBtn.textContent = currentTheme === "classy" ? "🌙 Dark" : "✦ Classy";
    localStorage.setItem("aayansh_ai_theme", currentTheme);
  };

  document.querySelectorAll(".ai-tab").forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll(".ai-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".ai-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    };
  });

  // 9. STREAMING TYPING EFFECT
  function stripHtml(html) {
    return html.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");
  }

  function addBotMessageStream(html, bodyEl) {
    isTyping = true;
    const msg = document.createElement("div");
    msg.className = "ai-msg ai-msg-bot";
    msg.innerHTML = `<div class="ai-thinking"><span></span><span></span><span></span></div>`;
    bodyEl.appendChild(msg);
    bodyEl.scrollTop = bodyEl.scrollHeight;

    setTimeout(() => {
      const tokens = html.match(/(<[^>]+>|[^<\s]+|\s+)/g) || [html];
      let idx = 0;
      let built = "";
      msg.innerHTML = "";
      const timer = setInterval(() => {
        if (idx >= tokens.length) {
          clearInterval(timer);
          const act = document.createElement("div");
          act.className = "ai-msg-actions";
          const copyBtn = document.createElement("button");
          copyBtn.className = "ai-mini-link";
          copyBtn.textContent = "Copy";
          copyBtn.onclick = () => {
            navigator.clipboard?.writeText(stripHtml(html));
            copyBtn.textContent = "Copied!";
            setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
          };
          act.appendChild(copyBtn);
          msg.appendChild(act);
          isTyping = false;
          bodyEl.scrollTop = bodyEl.scrollHeight;
          return;
        }
        built += tokens[idx++];
        msg.innerHTML = built;
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }, 28);
    }, 450);
  }

  function sendChat(preset) {
    if (isTyping) return;
    const inp = document.getElementById("chat-input");
    const body = document.getElementById("chat-body");
    const text = (typeof preset === "string" ? preset : inp.value).trim();
    if (!text) return;
    const uMsg = document.createElement("div");
    uMsg.className = "ai-msg ai-msg-user";
    uMsg.textContent = text;
    body.appendChild(uMsg);
    if (typeof preset !== "string") inp.value = "";
    const { html } = generateReply(text);
    addBotMessageStream(html, body);
  }

  document.getElementById("chat-send").onclick = () => sendChat();
  document.getElementById("chat-input").addEventListener("keydown", e => { if (e.key === "Enter") sendChat(); });
  document.querySelectorAll(".ai-chip").forEach(chip => { chip.onclick = () => sendChat(chip.dataset.q); });
  document.getElementById("ai-clear-btn").onclick = () => {
    document.getElementById("chat-body").innerHTML = `<div class="ai-msg ai-msg-bot">Chat cleared! Ask me any professional question about Aayansh.</div>`;
  };

  // 10. JD MATCHER
  const CHECK_SKILLS = [
    "java", "java 8", "spring boot", "spring mvc", "hibernate", "rest api",
    "servlet", "sql", "oracle", "postgresql", "mysql", "ms sql", "jboss",
    "linux", "servicenow", "jira", "manageengine", "git", "production support", "rca", "automation"
  ];
  document.getElementById("jd-analyze").onclick = () => {
    const jd = document.getElementById("jd-input").value.toLowerCase();
    if (!jd.trim()) return;
    const matched = CHECK_SKILLS.filter(s => jd.includes(s));
    const bonus = ["docker", "kubernetes", "aws", "microservices", "kafka", "jenkins", "ci/cd", "python"];
    const missing = bonus.filter(s => jd.includes(s));
    const denom = Math.max(4, matched.length + missing.length);
    const score = matched.length === 0 ? 15 : Math.min(98, Math.round((matched.length / denom) * 100));
    const okHtml = matched.map(s => `<span class="ai-tag-ok">✓ ${s}</span>`).join(" ");
    const missHtml = missing.map(s => `<span class="ai-tag-miss">! ${s}</span>`).join(" ");
    document.getElementById("jd-result").innerHTML = `
      <div class="ai-score">${score}% Profile Match</div>
      <div><strong>Matched (${matched.length}):</strong><br>${okHtml || "No exact core keywords found — paste full requirements."}</div>
      ${missing.length ? `<div style="margin-top:8px;"><strong>Additional JD Keywords:</strong><br>${missHtml}</div>` : ""}
    `;
  };

  // 11. TERMINAL
  function runTerm() {
    const inp = document.getElementById("term-input");
    const out = document.getElementById("term-body");
    const cmd = inp.value.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") { out.textContent = "aayansh@dev:~$ "; inp.value = ""; return; }
    let res = "";
    if (cmd === "help") res = "Commands: whoami | skills | experience | support | projects | resume | contact | clear";
    else if (cmd === "skills") res = PROFILE.allSkills.join(" | ");
    else res = stripHtml(generateReply(cmd).html);
    out.textContent += `\n\naayansh@dev:~$ ${cmd}\n${res}`;
    inp.value = "";
    out.scrollTop = out.scrollHeight;
  }
  document.getElementById("term-run").onclick = runTerm;
  document.getElementById("term-input").addEventListener("keydown", e => { if (e.key === "Enter") runTerm(); });

  // 12. VOICE SUMMARY
  document.getElementById("voice-play").onclick = () => {
    if (!("speechSynthesis" in window)) return alert("Voice not supported in this browser.");
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(stripHtml(INTENTS[1].en[0]()));
    utter.rate = 1;
    window.speechSynthesis.speak(utter);
  };
  document.getElementById("voice-stop").onclick = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  };
})();
