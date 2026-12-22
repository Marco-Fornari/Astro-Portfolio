import { caseStrings } from "../data/cases.js";

/* =========================================================
   I18N DICTIONARY — Italian / English
   ========================================================= */

export const I18N = {
  it: {
    "hero.title":
      "<span>DIFENDI</span><span>ANALIZZA</span><span>PROTEGGI</span>",
    "hero.role": "Developer · Cybersecurity",

    /* ABOUT */
    "about.kicker": "01 CHI SONO",
    "about.role": "Security Operations<i></i>Email Security<i></i>Sistemi e reti",
    "about.lede": "Ho iniziato come sviluppatore e mi sono spostato sulla <strong>sicurezza informatica</strong>. Nello stage in Overside ho costruito <strong>Overguard</strong>, una piattaforma contro phishing e frodi via email (BEC) per le piccole imprese: analisi degli header, controllo di SPF, DKIM e DMARC, reputazione di link e domini da feed di threat intelligence. Nei miei laboratori ho analizzato log Linux con Python e Splunk, configurato Active Directory su Windows Server e mappato una rete con Nmap. Uso l'AI ogni giorno come strumento di lavoro, controllando quello che produce e proteggendo i dati. Diplomato ITS con <strong>110 e lode</strong>, formato in Cyber Risk e Data Protection all'Università Politecnica delle Marche, in preparazione per la CEH.",
    "about.tag1": "Analisi",
    "about.tag2": "Difesa",
    "about.tag3": "Automazione",
    "about.goal": "Cosa cerco",
    "about.role1": "SOC Analyst (L1)",
    "about.role2": "Cyber Security Analyst",
    "about.role3": "IT Security Specialist",
    "about.goalText":
      "Cerco attivamente opportunità professionali nella sicurezza informatica e nella gestione delle infrastrutture IT, valorizzando il mio background nello sviluppo software.",
    "about.goalCta": "Contattami",

    /* EXPERIENCE */
    "xp.kicker": "02 PERCORSO",
    "xp.did": "Cosa ho fatto",
    "xp.learned": "Cosa ho imparato",
    "xp.stack": "Stack",

    "xp.j1.when": "FEB 2026 — LUG 2026",
    "xp.j1.role": "Junior Developer · Security Engineering",
    "xp.j1.desc":
      "Ho sviluppato Overguard, una piattaforma che aiuta le PMI a riconoscere email di phishing e tentativi di frode (Business Email Compromise). È stato anche il mio progetto di tesi ITS.",
    "xp.j1.points": "<li>Ho analizzato come le aziende del territorio gestiscono il rischio cyber (ISO 27001, GDPR) per capire quale prodotto proporre.</li>" +
      "<li>Ho costruito Overguard, piattaforma anti-phishing e anti-BEC per PMI: analisi di header, mittente, dominio e link, con estrazione degli indicatori di compromissione (IoC).</li>" +
      "<li>Punteggio di rischio da 0 a 10 basato su regole e ispirato al CVSS, con la reputazione da sei fonti di threat intelligence (VirusTotal, AlienVault OTX, URLScan.io, Hybrid Analysis, Google Safe Browsing, WHOIS), cache e fallback.</li>" +
      "<li>Modulo DLP per le email in uscita, estensioni per Chrome e Thunderbird.</li>" +
      "<li>Backend .NET 10 con API REST protette da JWT, PostgreSQL, Docker su Linux.</li>" +
      "<li>Testato su email di phishing reali e dataset pubblici per ridurre i falsi positivi. La misura dei risultati (precision, recall) era impostata ma non completata alla fine dello stage.</li>",
    "xp.j1.learn": "Come si legge un'email sospetta come farebbe un analista, e come si trasforma quel ragionamento in regole automatiche.",

    "xp.j2.when": "APR 2025 — GEN 2026",
    "xp.j2.role": "Junior Developer",
    "xp.j2.desc": "Ho lavorato sul portale aziendale, sia lato frontend che backend.",
    "xp.j2.points": "<li>Automazione del flusso dati tra Google Sheets e il portale aziendale (WordPress REST API).</li>" +
      "<li>Verifica e pulizia dei dati MySQL con SQL; area riservata con password protette da hashing.</li>",
    "xp.j2.learn":
      "A lavorare su un sistema già in uso, dove ogni modifica tocca dati e contenuti reali.",

    /* PROJECTS */

    "edu.title": "Formazione &amp; Certificazioni",
    "edu.e6.when": "2026 — IN CORSO",
    "edu.e6.org": "Ingegneria Informatica (L-8)",
    "edu.e6.desc": "Laurea triennale online in Ingegneria Informatica.",
    "edu.e4.when": "2026 — IN CORSO",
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

    /* CASES */
    "cases.kicker": "03 CASI DI ANALISI",
    "cases.headline": "Laboratori e <em>progetti.</em>",
    "cases.found": "Cosa ho trovato",
    "cases.tools": "Strumenti",
    "cases.prev": "Caso precedente",
    "cases.next": "Caso successivo",
    "cases.details": "Apri i dettagli",
    "cases.close": "Chiudi i dettagli",
    "cases.region": "Schede dei casi",

    /* SKILLS */
    "skills.kicker": "04 COMPETENZE",
    "skills.headline": "Gli strumenti con cui<br><em>analizzo e difendo.</em>",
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
    "contact.kicker": "05 CONTATTI",
    "contact.headline":
      "La sicurezza è un processo<br><em> non un prodotto.</em>",
    "contact.cvLabel": "CV: scarica il PDF",

    /* ETICHETTE per screen reader (data-i18n-label → aria-label) */
    "ui.scroll": "Vai alla sezione successiva",
    "ui.nav": "Menu principale",
    "ui.lang": "Lingua",
    "hero.figure": "Figura di spalle in penombra. Scorri o muovi il puntatore per scoprire un secondo livello sotto la superficie.",
    "region.home": "Introduzione",
    "region.about": "Chi è Marco Fornari",
    "region.experience": "Esperienza e formazione",
    "region.cases": "Casi di analisi",
    "region.skills": "Competenze",
    "region.contact": "Contatti",
  },
  en: {
    "hero.title": "<span>DEFEND</span><span>ANALYZE</span><span>PROTECT</span>",
    "hero.role": "Developer · Cybersecurity",

    /* ABOUT */
    "about.kicker": "01 ABOUT",
    "about.role": "Security Operations<i></i>Email Security<i></i>Systems &amp; Networks",
    "about.lede": "I started as a developer and moved into <strong>cybersecurity</strong>. During my internship at Overside I built <strong>Overguard</strong>, a platform against phishing and business email compromise (BEC) for small businesses: header analysis, SPF, DKIM and DMARC checks, link and domain reputation from threat intelligence feeds. In my labs I analyzed Linux logs with Python and Splunk, set up Active Directory on Windows Server and mapped a network with Nmap. I use AI every day as a work tool, checking what it produces and protecting data. ITS graduate with honours (<strong>110/110 cum laude</strong>), trained in Cyber Risk and Data Protection at Università Politecnica delle Marche, preparing for CEH.",
    "about.tag1": "Analysis",
    "about.tag2": "Defense",
    "about.tag3": "Automation",
    "about.goal": "Looking for",
    "about.role1": "SOC Analyst (L1)",
    "about.role2": "Cyber Security Analyst",
    "about.role3": "IT Security Specialist",
    "about.goalText":
      "I'm actively looking for professional opportunities in cybersecurity and IT infrastructure management, building on my background in software development.",
    "about.goalCta": "Contact me",

    /* EXPERIENCE */
    "xp.kicker": "02 JOURNEY",
    "xp.did": "What I did",
    "xp.learned": "What I learned",
    "xp.stack": "Stack",

    "xp.j1.when": "FEB 2026 — JUL 2026",
    "xp.j1.role": "Junior Developer · Security Engineering",
    "xp.j1.desc":
      "I built Overguard, a platform that helps small businesses spot phishing emails and Business Email Compromise fraud. It was also my ITS thesis project.",
    "xp.j1.points": "<li>Analyzed how local companies manage cyber risk (ISO 27001, GDPR) to decide which product to build.</li>" +
      "<li>Built Overguard, an anti-phishing and anti-BEC platform for SMBs: analysis of headers, sender, domain and links, with extraction of indicators of compromise (IoC).</li>" +
      "<li>Rule-based 0–10 risk score inspired by CVSS, using reputation from six threat intelligence sources (VirusTotal, AlienVault OTX, URLScan.io, Hybrid Analysis, Google Safe Browsing, WHOIS), with caching and fallback.</li>" +
      "<li>DLP module for outgoing email, Chrome and Thunderbird extensions.</li>" +
      "<li>.NET 10 backend with JWT-protected REST APIs, PostgreSQL, Docker on Linux.</li>" +
      "<li>Tested on real phishing emails and public datasets to reduce false positives. Measuring results (precision, recall) was set up but not completed when the internship ended.</li>",
    "xp.j1.learn": "How to read a suspicious email like an analyst, and how to turn that reasoning into automated rules.",

    "xp.j2.when": "APR 2025 — JAN 2026",
    "xp.j2.role": "Junior Developer",
    "xp.j2.desc": "I worked on the company portal, on both frontend and backend.",
    "xp.j2.points": "<li>Automated the data flow between Google Sheets and the company portal (WordPress REST API).</li>" +
      "<li>Validated and cleaned MySQL data with SQL; private area with hashed passwords.</li>",
    "xp.j2.learn":
      "How to work on a live system, where every change touches real data and content.",

    /* PROJECTS */

    "edu.title": "Education &amp; Certifications",
    "edu.e6.when": "2026 — IN PROGRESS",
    "edu.e6.org": "Computer Engineering (L-8)",
    "edu.e6.desc": "Online bachelor's degree in Computer Engineering.",
    "edu.e4.when": "2026 — IN PROGRESS",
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

    /* CASES */
    "cases.kicker": "03 ANALYSIS CASES",
    "cases.headline": "Labs and <em>projects.</em>",
    "cases.found": "What I found",
    "cases.tools": "Tools",
    "cases.prev": "Previous case",
    "cases.next": "Next case",
    "cases.details": "Open details",
    "cases.close": "Close details",
    "cases.region": "Case cards",

    /* SKILLS */
    "skills.kicker": "04 SKILLS",
    "skills.headline": "The tools I use<br><em>to analyze and defend.</em>",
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
    "contact.kicker": "05 CONTACT",
    "contact.headline": "Security is a process<br><em> not a product.</em>",
    "contact.cvLabel": "CV: download the PDF",

    /* LABELS for screen readers (data-i18n-label → aria-label) */
    "ui.scroll": "Go to next section",
    "ui.nav": "Main menu",
    "ui.lang": "Language",
    "hero.figure": "Figure seen from behind in low light. Scroll or move the pointer to reveal a second layer beneath the surface.",
    "region.home": "Introduction",
    "region.about": "About Marco Fornari",
    "region.experience": "Experience and education",
    "region.cases": "Analysis cases",
    "region.skills": "Skills",
    "region.contact": "Contact",
  },
};
export const NAV_I18N = {
  it: {
    home: "HOME",
    about: "CHI SONO",
    experience: "PERCORSO",
    cases: "CASI",
    skills: "COMPETENZE",
    contact: "CONTATTI",
  },
  en: {
    home: "HOME",
    about: "ABOUT",
    experience: "JOURNEY",
    cases: "CASES",
    skills: "SKILLS",
    contact: "CONTACT",
  },
};

/* testi dei casi di analisi: generati da src/data/cases.js */
const CASE_STRINGS = caseStrings();
Object.assign(I18N.it, CASE_STRINGS.it);
Object.assign(I18N.en, CASE_STRINGS.en);
