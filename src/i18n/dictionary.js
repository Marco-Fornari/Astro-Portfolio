/* =========================================================
   I18N DICTIONARY — Italian / English
   ========================================================= */

export const I18N = {
  it: {
    "hero.title":
      "<span>DIFENDI</span><span>ANALIZZA</span><span>PROTEGGI</span>",
    "hero.role": "Developer · Cybersecurity",

    /* ABOUT */
    "about.kicker": "01 / CHI SONO",
    "about.role": "Cybersecurity<i></i>IT Infrastructure<i></i>Software Development",
    "about.lede":
      "Diplomato ITS in Industrial Software Development con <strong>110 e lode</strong>. Unisco competenze di sviluppo software, <strong>sicurezza informatica</strong> e <strong>intelligenza artificiale</strong> per realizzare soluzioni digitali sicure ed efficienti.",
    "about.tag1": "Sviluppo",
    "about.tag2": "Cybersecurity",
    "about.tag3": "Infrastrutture IT",
    "about.goal": "Cosa cerco",
    "about.role1": "Cybersecurity Specialist",
    "about.role2": "Cybersecurity Analyst",
    "about.role3": "Network &amp; System Administrator",
    "about.goalText":
      "Cerco attivamente opportunità professionali nella sicurezza informatica e nella gestione delle infrastrutture IT, valorizzando il mio background nello sviluppo software.",
    "about.goalCta": "Contattami",

    /* EXPERIENCE */
    "xp.kicker": "02 / ESPERIENZA — STORIA DI SISTEMA",
    "xp.did": "Cosa ho fatto",
    "xp.learned": "Cosa ho imparato",
    "xp.stack": "Stack",

    "xp.j1.when": "FEB 2026 — LUG 2026",
    "xp.j1.role": "Junior Developer · Security Engineering",
    "xp.j1.desc":
      "Ho sviluppato Overguard, una piattaforma che aiuta le PMI a riconoscere email di phishing e tentativi di frode (Business Email Compromise). È stato anche il mio progetto di tesi ITS.",
    "xp.j1.points":
      "<li>Analisi automatica di header, mittente, dominio e link delle email, con estrazione degli indicatori di compromissione (IoC).</li>" +
      "<li>Punteggio di rischio basato su 6 fonti di threat intelligence (VirusTotal, AlienVault OTX, URLScan.io, Hybrid Analysis, Google Safe Browsing, WHOIS), con cache e fallback quando una fonte non risponde.</li>" +
      "<li>Modulo DLP che controlla i contenuti sensibili nelle email in uscita.</li>" +
      "<li>Backend .NET 10 con API REST protette da JWT, PostgreSQL e deploy Docker su Linux; estensioni per Chrome e Thunderbird collegate al backend.</li>",
    "xp.j1.learn":
      "A progettare un sistema completo, dal database alle estensioni del browser, e a chiedermi da subito cosa può andare storto: una fonte che smette di rispondere, un limite di chiamate API superato, un dato che esce quando non dovrebbe.",

    "xp.j2.when": "APR 2025 — GEN 2026",
    "xp.j2.role": "Junior Developer",
    "xp.j2.desc": "Ho lavorato sul portale aziendale, sia lato frontend che backend.",
    "xp.j2.points":
      "<li>Pubblicazione dei contenuti automatizzata collegando WordPress e Google Sheets tramite API REST.</li>" +
      "<li>Gestione del database MySQL, con query SQL per verificare e ripulire i dati.</li>" +
      "<li>Sviluppo di pagine e funzionalità in HTML, CSS, JavaScript e PHP.</li>",
    "xp.j2.learn":
      "A lavorare su un sistema già in uso, dove ogni modifica tocca dati e contenuti reali.",

    /* PROJECTS */
    "proj.title": "Progetti",
    "proj.p1.title": "Questo portfolio",
    "proj.p1.desc":
      "Il sito che stai leggendo: l'ho costruito partendo dalla sicurezza, non aggiungendola alla fine.",
    "proj.p1.points":
      "<li>Sito statico, per ridurre al minimo la superficie d'attacco.</li>" +
      "<li>Header di sicurezza HTTP (CSP, HSTS, Permissions-Policy) con valutazione A+ su securityheaders.com.</li>" +
      "<li>Analisi del codice con Semgrep e regole personalizzate, controllo delle dipendenze con npm audit.</li>",
    "proj.p1.learn":
      "A mettere in pratica su un progetto mio quello che avevo studiato: hardening, analisi statica e triage dei risultati.",

    /* EDUCATION */
    "edu.title": "Formazione &amp; Certificazioni",
    "edu.e6.when": "IN CORSO — 2026",
    "edu.e6.org": "Ingegneria Informatica (L-8)",
    "edu.e6.desc": "Laurea triennale online in Ingegneria Informatica.",
    "edu.e4.when": "IN CORSO — 2026",
    "edu.e4.desc":
      "Preparazione in corso: ethical hacking, vulnerabilità, sicurezza di reti e sistemi.",
    "edu.e1.sub":
      "INDUSTRIAL SOFTWARE DEVELOPER<br>EQF LIVELLO 5 · 110/110 E LODE",
    "edu.e1.desc":
      "Percorso tecnico superiore biennale in sviluppo software industriale.",
    "edu.e2.desc":
      "Corso di perfezionamento (25 CFU): GDPR, gestione del rischio, sicurezza di reti e software.",
    "edu.e3.desc":
      "Python, Linux, SQL, SIEM, IDS, risk assessment, identificazione delle minacce, controlli di sicurezza.",
    "edu.e5.desc":
      "Laurea triennale: storia e linguaggi del cinema, del teatro e dei media audiovisivi; analisi critica, scrittura e comunicazione.",

    /* SKILLS */
    "skills.kicker": "03 / COMPETENZE — STACK",
    "skills.headline": "Gli strumenti con cui<br><em>analizzo e difendo.</em>",
    "skills.count": "strumenti",
    "skills.logs": "Monitoraggio e analisi dei log",
    "skills.logs.kw":
      "Analisi dei log con Python · Fondamenti di SIEM e IDS · Rilevamento brute force · Triage ed escalation",
    "skills.email": "Email security e threat intelligence",
    "skills.email.kw":
      "Rilevamento phishing &amp; BEC · Header SMTP · SPF, DKIM, DMARC · Correlazione IoC · Risk scoring · DLP",
    "skills.infra": "Sistemi, reti e cloud",
    "skills.infra.kw":
      "TCP/IP · DNS · HTTP/HTTPS · Active Directory (AD DS) · Utenti, gruppi e permessi",
    "skills.appsec": "Sicurezza applicativa",
    "skills.appsec.kw":
      "DAST · SAST · SCA · Hardening HTTP (CSP, HSTS) · JWT",
    "skills.risk": "Rischio e conformità",
    "skills.risk.kw":
      "Risk assessment · NIST Cybersecurity Framework · CIS Controls · GDPR",
    "skills.ai": "AI usata con giudizio",
    "skills.ai.kw":
      "Sviluppo assistito dall'AI · Prompt engineering · LLM in locale · Revisione critica degli output · Più LLM scelti per compito",
    "skills.dev": "Sviluppo e automazione",
    "skills.dev.kw":
      "Clean Architecture · API REST · JWT · Estensioni browser · Automazione via API",

    /* CONTACT */
    "contact.kicker": "04 / CONTATTI",
    "contact.headline":
      "La sicurezza è un processo<br><em> non un prodotto.</em>",
    "contact.cv": "Scarica il CV",
  },
  en: {
    "hero.title": "<span>DEFEND</span><span>ANALYZE</span><span>PROTECT</span>",
    "hero.role": "Developer · Cybersecurity",

    /* ABOUT */
    "about.kicker": "01 / ABOUT",
    "about.role": "Cybersecurity<i></i>IT Infrastructure<i></i>Software Development",
    "about.lede":
      "ITS graduate in Industrial Software Development with <strong>110/110 cum laude</strong>. I bring together software development, <strong>cybersecurity</strong> and <strong>artificial intelligence</strong> to build digital solutions that are secure and efficient.",
    "about.tag1": "Development",
    "about.tag2": "Cybersecurity",
    "about.tag3": "IT Infrastructure",
    "about.goal": "Looking for",
    "about.role1": "Cybersecurity Specialist",
    "about.role2": "Cybersecurity Analyst",
    "about.role3": "Network &amp; System Administrator",
    "about.goalText":
      "I'm actively looking for professional opportunities in cybersecurity and IT infrastructure management, building on my background in software development.",
    "about.goalCta": "Contact me",

    /* EXPERIENCE */
    "xp.kicker": "02 / EXPERIENCE — SYSTEM HISTORY",
    "xp.did": "What I did",
    "xp.learned": "What I learned",
    "xp.stack": "Stack",

    "xp.j1.when": "FEB 2026 — JUL 2026",
    "xp.j1.role": "Junior Developer · Security Engineering",
    "xp.j1.desc":
      "I built Overguard, a platform that helps small businesses spot phishing emails and Business Email Compromise fraud. It was also my ITS thesis project.",
    "xp.j1.points":
      "<li>Automated analysis of email headers, sender, domain and links, with extraction of indicators of compromise (IoCs).</li>" +
      "<li>Risk scoring across 6 threat intelligence sources (VirusTotal, AlienVault OTX, URLScan.io, Hybrid Analysis, Google Safe Browsing, WHOIS), with caching and fallback when a source doesn't respond.</li>" +
      "<li>DLP module that checks outgoing emails for sensitive content.</li>" +
      "<li>.NET 10 backend with JWT-secured REST APIs, PostgreSQL and Docker deployment on Linux; Chrome and Thunderbird extensions connected to the backend.</li>",
    "xp.j1.learn":
      "How to design a complete system, from the database to the browser extensions, and to ask early on what can go wrong: a source that stops responding, an API rate limit, data leaving when it shouldn't.",

    "xp.j2.when": "APR 2025 — JAN 2026",
    "xp.j2.role": "Junior Developer",
    "xp.j2.desc": "I worked on the company portal, on both frontend and backend.",
    "xp.j2.points":
      "<li>Automated content publishing by connecting WordPress and Google Sheets through REST APIs.</li>" +
      "<li>Managed the MySQL database, writing SQL queries to verify and clean data.</li>" +
      "<li>Built pages and features in HTML, CSS, JavaScript and PHP.</li>",
    "xp.j2.learn":
      "How to work on a live system, where every change touches real data and content.",

    /* PROJECTS */
    "proj.title": "Projects",
    "proj.p1.title": "This portfolio",
    "proj.p1.desc":
      "The site you're reading: I built it with security as the starting point, not an add-on.",
    "proj.p1.points":
      "<li>Static site, to keep the attack surface as small as possible.</li>" +
      "<li>HTTP security headers (CSP, HSTS, Permissions-Policy), rated A+ on securityheaders.com.</li>" +
      "<li>Code scanning with Semgrep and custom rules, dependency checks with npm audit.</li>",
    "proj.p1.learn":
      "To apply what I'd studied to a project of my own: hardening, static analysis and triaging the findings.",

    /* EDUCATION */
    "edu.title": "Education &amp; Certifications",
    "edu.e6.when": "IN PROGRESS — 2026",
    "edu.e6.org": "Computer Engineering (L-8)",
    "edu.e6.desc": "Online bachelor's degree in Computer Engineering.",
    "edu.e4.when": "IN PROGRESS — 2026",
    "edu.e4.desc":
      "Currently preparing: ethical hacking, vulnerabilities, network and system security.",
    "edu.e1.sub":
      "INDUSTRIAL SOFTWARE DEVELOPER<br>EQF LEVEL 5 · 110/110 CUM LAUDE",
    "edu.e1.desc":
      "Two-year higher technical program in industrial software development.",
    "edu.e2.desc":
      "Postgraduate course (25 ECTS): GDPR, risk management, network and software security.",
    "edu.e3.desc":
      "Python, Linux, SQL, SIEM, IDS, risk assessment, threat identification, security controls.",
    "edu.e5.desc":
      "Bachelor's degree: history and languages of film, theatre and audiovisual media; critical analysis, writing and communication.",

    /* SKILLS */
    "skills.kicker": "03 / SKILLS — STACK",
    "skills.headline": "The tools I use<br><em>to analyze and defend.</em>",
    "skills.count": "tools",
    "skills.logs": "Monitoring &amp; log analysis",
    "skills.logs.kw":
      "Log analysis with Python · SIEM &amp; IDS fundamentals · Brute-force detection · Triage &amp; escalation",
    "skills.email": "Email security &amp; threat intelligence",
    "skills.email.kw":
      "Phishing &amp; BEC detection · SMTP headers · SPF, DKIM, DMARC · IoC correlation · Risk scoring · DLP",
    "skills.infra": "Systems, networks &amp; cloud",
    "skills.infra.kw":
      "TCP/IP · DNS · HTTP/HTTPS · Active Directory (AD DS) · Users, groups &amp; permissions",
    "skills.appsec": "Application security",
    "skills.appsec.kw":
      "DAST · SAST · SCA · HTTP hardening (CSP, HSTS) · JWT",
    "skills.risk": "Risk &amp; compliance",
    "skills.risk.kw":
      "Risk assessment · NIST Cybersecurity Framework · CIS Controls · GDPR",
    "skills.ai": "AI, used with judgment",
    "skills.ai.kw":
      "AI-assisted development · Prompt engineering · Local LLMs · Critical review of outputs · The right LLM for each task",
    "skills.dev": "Development &amp; automation",
    "skills.dev.kw":
      "Clean Architecture · REST API · JWT · Browser extensions · API automation",

    /* CONTACT */
    "contact.kicker": "04 / CONTACT",
    "contact.headline": "Security is a process<br><em> not a product.</em>",
    "contact.cv": "Download CV",
  },
};
export const NAV_I18N = {
  it: {
    home: "HOME",
    about: "CHI SONO",
    experience: "ESPERIENZA",
    skills: "COMPETENZE",
    contact: "CONTATTI",
  },
  en: {
    home: "HOME",
    about: "ABOUT",
    experience: "EXPERIENCE",
    skills: "SKILLS",
    contact: "CONTACT",
  },
};
