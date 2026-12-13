/* =========================================================
   SKILLS — sette gruppi, prima la sicurezza poi lo sviluppo
   ---------------------------------------------------------
   Ogni voce: name (sempre uguale in IT/EN), icon (file in
   src/icons/skills/<icon>.svg) oppure mono (sigla, se manca
   un logo), ctx = dove/come l'ho usata, mostrato nello zoom.
   Il contatore del gruppo conta le voci qui sotto: resta
   sempre allineato a quello che si vede.
   Titoli e parole chiave dei gruppi: src/i18n/dictionary.js
   (skills.<id> e skills.<id>.kw).
   ========================================================= */

const t = (it, en = it) => ({ it, en });

export const AREAS = [
  {
    id: "logs",
    items: [
      { name: "Splunk", icon: "splunk", ctx: t("Analisi dei log di autenticazione Linux", "Linux authentication log analysis") },
      { name: "Python", icon: "python", ctx: t("Script per individuare accessi falliti nei log", "Scripts that flag failed logins in logs") },
      { name: "Excel", icon: "excel", ctx: t("Analisi e filtri sui log esportati in CSV", "Analysing and filtering logs exported to CSV") },
    ],
  },
  {
    id: "email",
    items: [
      { name: "VirusTotal", icon: "virustotal", ctx: t("Overguard · reputazione di link, domini e file", "Overguard · link, domain and file reputation") },
      { name: "URLScan.io", icon: "urlscan", ctx: t("Overguard · analisi dei link", "Overguard · link analysis") },
      { name: "AlienVault OTX", icon: "otx", ctx: t("Overguard · indicatori di compromissione", "Overguard · indicators of compromise") },
      { name: "Hybrid Analysis", icon: "hybridanalysis", ctx: t("Overguard · reputazione di file e URL", "Overguard · file and URL reputation") },
      { name: "Google Safe Browsing", icon: "safebrowsing", ctx: t("Overguard · URL malevoli noti", "Overguard · known malicious URLs") },
      { name: "WHOIS", icon: "whois", ctx: t("Overguard · età e registrazione dei domini", "Overguard · domain age and registration") },
    ],
  },
  {
    id: "infra",
    items: [
      { name: "Windows Server 2022", icon: "windowsserver", ctx: t("Lab · due VM su Azure", "Lab · two VMs on Azure") },
      { name: "Active Directory", icon: "activedirectory", ctx: t("Lab · AD DS, dominio, utenti e gruppi", "Lab · AD DS, domain, users and groups") },
      { name: "Microsoft Azure", icon: "azure", ctx: t("Lab · VM e valutazione del rischio cloud", "Lab · VMs and cloud risk assessment") },
      { name: "Linux", icon: "linux", ctx: t("Processi, networking, log", "Processes, networking, logs") },
      { name: "Docker", icon: "docker", ctx: t("Overguard · deploy su Linux", "Overguard · deployment on Linux") },
      { name: "Nmap", icon: "nmap", ctx: t("Lab · ping scan e scansione delle porte", "Lab · ping sweep and port scan") },
      { name: "Wireshark", icon: "wireshark", ctx: t("Analisi del traffico di rete", "Network traffic analysis") },
      { name: "Kali Linux", icon: "kali", ctx: t("Laboratorio di preparazione CEH", "CEH preparation lab") },
    ],
  },
  {
    id: "appsec",
    items: [
      { name: "OWASP ZAP", icon: "owaspzap", ctx: t("Lab · DAST: SQL Injection e XSS", "Lab · DAST: SQL injection and XSS") },
      { name: "Burp Suite", icon: "burpsuite", ctx: t("Test di applicazioni web", "Web application testing") },
      { name: "OWASP", icon: "owasp", ctx: t("Top 10 · sicurezza applicativa", "Top 10 · application security") },
      { name: "Semgrep", icon: "semgrep", ctx: t("SAST con regole personalizzate", "SAST with custom rules") },
      { name: "npm audit", icon: "npm", ctx: t("SCA · controllo delle dipendenze", "SCA · dependency checks") },
      { name: "Metasploit", icon: "metasploit", ctx: t("Exploitation in laboratorio · CEH", "Lab exploitation · CEH") },
    ],
  },
  {
    id: "risk",
    items: [
      { name: "NIST CSF", icon: "nist", ctx: t("Lab · valutazione del rischio su Azure", "Lab · Azure risk assessment") },
      { name: "CIS Controls", icon: "cis", ctx: t("Lab · valutazione del rischio su Azure", "Lab · Azure risk assessment") },
      { name: "GDPR", icon: "gdpr", ctx: t("UNIVPM · Cyber Risk & Data Protection") },
    ],
  },
  {
    id: "ai",
    items: [
      { name: "Claude", icon: "claude", ctx: t("Sviluppo assistito · Claude Code", "AI-assisted development · Claude Code") },
      { name: "ChatGPT", icon: "openai", ctx: t("Ricerca, studio e documentazione", "Research, study and documentation") },
      { name: "Perplexity", icon: "perplexity", ctx: t("Ricerca con fonti verificabili", "Research with checkable sources") },
      { name: "GitHub Copilot", icon: "copilot", ctx: t("Completamento del codice nell'IDE", "In-IDE code completion") },
      { name: "Ollama", icon: "ollama", ctx: t("Modelli LLM in locale, i dati restano sul PC", "Local LLMs, data stays on the machine") },
      { name: "Model Context Protocol", icon: "mcp", ctx: t("Collegare strumenti e dati agli agenti AI", "Connecting tools and data to AI agents") },
    ],
  },
  {
    id: "dev",
    items: [
      { name: "C#", icon: "csharp", ctx: t("Overguard · backend .NET 10") },
      { name: ".NET / ASP.NET Core", icon: "dotnet", ctx: t("API REST · Clean Architecture", "REST APIs · Clean Architecture") },
      { name: "Entity Framework Core", icon: "efcore", ctx: t("ORM su PostgreSQL", "ORM on PostgreSQL") },
      { name: "Python", icon: "python", ctx: t("Scripting e automazione", "Scripting and automation") },
      { name: "Bash", icon: "bash", ctx: t("Scripting su Linux", "Linux scripting") },
      { name: "JavaScript", icon: "javascript", ctx: t("Frontend ed estensioni browser", "Frontend and browser extensions") },
      { name: "PHP", icon: "php", ctx: t("Levante Yachts · portale aziendale", "Levante Yachts · company portal") },
      { name: "SQL", icon: "sql", ctx: t("Query, verifica e bonifica dei dati", "Querying, checking and cleaning data") },
      { name: "PostgreSQL", icon: "postgresql", ctx: t("Overguard · database") },
      { name: "MySQL", icon: "mysql", ctx: t("Levante Yachts · database") },
      { name: "Flutter", icon: "flutter", ctx: t("App mobile multipiattaforma", "Cross-platform mobile apps") },
      { name: "HTML5", icon: "html5", ctx: t("Markup semantico e accessibile", "Semantic, accessible markup") },
      { name: "CSS3", icon: "css3", ctx: t("Layout responsive, nessun framework", "Responsive layout, no framework") },
      { name: "Astro", icon: "astro", ctx: t("Questo portfolio · sito statico", "This portfolio · static site") },
      { name: "WordPress", icon: "wordpress", ctx: t("Pubblicazione automatizzata via API REST", "Automated publishing via REST API") },
      { name: "Git", icon: "git", ctx: t("Versionamento del codice", "Version control") },
      { name: "GitHub", icon: "github", ctx: t("Repository e collaborazione", "Repositories and collaboration") },
      { name: "GitHub Actions", icon: "githubactions", ctx: t("CI e controlli automatici", "CI and automated checks") },
      { name: "Netlify", icon: "netlify", ctx: t("Deploy di questo sito con header di sicurezza", "Deploys this site with security headers") },
      { name: "Postman", icon: "postman", ctx: t("Test e debug di API REST", "Testing and debugging REST APIs") },
      { name: "Chrome Extensions", icon: "chrome", ctx: t("Overguard · estensione Manifest V3", "Overguard · Manifest V3 extension") },
      { name: "Thunderbird", icon: "thunderbird", ctx: t("Overguard · estensione per la posta", "Overguard · mail client add-on") },
      { name: "VS Code", icon: "vscode", ctx: t("Editor") },
      { name: "JetBrains Rider", icon: "rider", ctx: t("IDE per .NET", "IDE for .NET") },
    ],
  },
];
