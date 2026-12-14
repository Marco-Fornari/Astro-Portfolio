/* =========================================================
   CASI DI ANALISI — laboratori e progetti, uno per pagina dello slider
   ---------------------------------------------------------
   Ogni caso: id, card (etichetta e titolo corti sul fronte della
   card), stop (nome breve), label, title,
   goal, did (elenco), found (facoltativo), tools, ref (facoltativo:
   tecnica MITRE ATT&CK o framework). Testi IT/EN con t(it, en).
   Le chiavi i18n (cases.<id>.<campo>) si generano da qui:
   per aggiungere un caso basta un oggetto in questo array.
   ========================================================= */

const t = (it, en = it) => ({ it, en });
const LAB = t("Laboratorio · 2026", "Lab · 2026");

export const CASES = [
  {
    id: "overguard",
    card: { label: t("Progetto di stage", "Internship project"), title: t("Overguard") },
    stop: t("Phishing"),
    label: t("Progetto di stage · Overside · 2026", "Internship project · Overside · 2026"),
    title: t("Overguard: phishing e BEC nella posta delle PMI", "Overguard: phishing and BEC in small-business mailboxes"),
    goal: t(
      "Dire a un dipendente di una piccola impresa, dentro la sua casella di posta, quanto è rischiosa un'email.",
      "Tell an employee of a small business, right inside their mailbox, how risky an email is."
    ),
    did: [
      t("Ho analizzato header SMTP, SPF, DKIM e DMARC, mittente, dominio e link il cui testo non corrisponde all'indirizzo reale.",
        "Analysed SMTP headers, SPF, DKIM and DMARC, sender, domain, and links whose text doesn't match the real address."),
      t("Ho estratto gli IoC e controllato la loro reputazione su feed di threat intelligence (VirusTotal, URLScan.io e altri).",
        "Extracted the IoCs and checked their reputation on threat intelligence feeds (VirusTotal, URLScan.io and others)."),
      t("Ho combinato i segnali in un punteggio da 0 a 10 basato su regole, ispirato al CVSS.",
        "Combined the signals into a rule-based 0–10 score, inspired by CVSS."),
    ],
    found: t(
      "La soglia è stata calibrata su email di phishing reali ricevute in azienda e su dataset pubblici, per ridurre i falsi positivi. La misura quantitativa (precision, recall, falsi positivi) era impostata ma non è stata completata prima della fine dello stage.",
      "The threshold was tuned on real phishing emails received by the company and on public datasets, to cut false positives. Quantitative measurement (precision, recall, false positives) was set up but not completed before the internship ended."
    ),
    tools: [".NET 10", "PostgreSQL", "Docker", "Chrome", "Thunderbird", "Threat intelligence"],
    ref: { code: "T1566", name: t("Phishing") },
  },
  {
    id: "bruteforce",
    card: { label: t("Laboratorio · Log", "Lab · Logs"), title: t("Brute force") },
    stop: t("Brute force"),
    label: LAB,
    title: t("Un brute force nascosto nei log Linux", "A brute-force attack hidden in Linux logs"),
    goal: t(
      "Trovare tentativi di accesso sospetti in un log di autenticazione Linux.",
      "Find suspicious login attempts in a Linux authentication log."
    ),
    did: [
      t("Uno script Python che individua accessi falliti e utenti sconosciuti ed esporta i risultati in CSV.",
        "A Python script that flags failed logins and unknown users and exports the results to CSV."),
      t("Analisi in Excel e visualizzazione in Splunk.", "Analysis in Excel and visualisation in Splunk."),
    ],
    found: t(
      "Sui log pubblici di LogHub, un probabile attacco brute force sull'utente root da 2 indirizzi IP.",
      "In LogHub's public logs, a likely brute-force attack on the root user from 2 IP addresses."
    ),
    tools: ["Python", "Excel", "Splunk"],
    ref: { code: "T1110", name: t("Brute Force") },
  },
  {
    id: "ad",
    card: { label: t("Laboratorio · Identità", "Lab · Identity"), title: t("Active Directory") },
    stop: t("Active Directory"),
    label: LAB,
    title: t("Un dominio Active Directory da zero", "An Active Directory domain from scratch"),
    goal: t(
      "Costruire l'ambiente che quasi ogni azienda usa per gestire utenti e accessi.",
      "Build the environment almost every company uses to manage users and access."
    ),
    did: [
      t("Due macchine virtuali Windows Server 2022 su Azure.", "Two Windows Server 2022 virtual machines on Azure."),
      t("Installazione di AD DS, creazione del dominio e collegamento di un client.", "Installed AD DS, created the domain and joined a client."),
      t("Creazione di utenti e gruppi.", "Created users and groups."),
    ],
    found: t(
      "Come sono organizzati account e permessi in un dominio, cioè dove si guarda quando un account viene compromesso.",
      "How accounts and permissions are organised in a domain, which is where you look when an account is compromised."
    ),
    tools: ["Microsoft Azure", "Windows Server 2022", "Active Directory (AD DS)"],
    ref: { code: "T1078", name: t("Valid Accounts · contesto", "Valid Accounts · context") },
  },
  {
    id: "nmap",
    card: { label: t("Laboratorio · Rete", "Lab · Network"), title: t("Nmap") },
    stop: t("Nmap"),
    label: LAB,
    title: t("Mappare una rete con Nmap", "Mapping a network with Nmap"),
    goal: t(
      "Capire quali dispositivi e servizi sono esposti in una rete.",
      "Find out which devices and services are exposed on a network."
    ),
    did: [
      t("Ping scan di una rete domestica /24.", "Ping sweep of a /24 home network."),
      t("Scansione delle porte del router.", "Port scan of the router."),
    ],
    found: t(
      "3 porte aperte su 1000 (53 DNS, 80 HTTP, 443 HTTPS) e i servizi collegati.",
      "3 open ports out of 1000 (53 DNS, 80 HTTP, 443 HTTPS) and the services behind them."
    ),
    tools: ["Nmap"],
    ref: { code: "T1046", name: t("Network Service Discovery") },
  },
  {
    id: "zap",
    card: { label: t("Laboratorio · Web app", "Lab · Web app"), title: t("OWASP ZAP") },
    stop: t("OWASP ZAP"),
    label: LAB,
    title: t("Attaccare un sito di prova con OWASP ZAP", "Attacking a test site with OWASP ZAP"),
    goal: t(
      "Trovare vulnerabilità in un'applicazione web dall'esterno (test DAST).",
      "Find vulnerabilities in a web application from the outside (DAST testing)."
    ),
    did: [
      t("Test con OWASP ZAP su un sito di prova volutamente vulnerabile.", "Ran OWASP ZAP against a deliberately vulnerable test site."),
    ],
    found: t(
      "Punti vulnerabili a SQL Injection e Cross-Site Scripting (XSS).",
      "Entry points vulnerable to SQL injection and cross-site scripting (XSS)."
    ),
    tools: ["OWASP ZAP"],
    ref: { code: "T1190", name: t("Exploit Public-Facing Application") },
  },
  {
    id: "azure",
    card: { label: t("Laboratorio · Cloud", "Lab · Cloud"), title: t("Rischio su Azure", "Azure risk") },
    stop: t("Azure"),
    label: LAB,
    title: t("Analisi del rischio su Azure", "Risk assessment on Azure"),
    goal: t(
      "Valutare i rischi di un ambiente cloud con due standard riconosciuti.",
      "Assess the risks of a cloud environment against two recognised standards."
    ),
    did: [
      t("Valutazione dei rischi con NIST Cybersecurity Framework e CIS Controls.", "Risk assessment with the NIST Cybersecurity Framework and CIS Controls."),
    ],
    /* found: da aggiungere quando c'è il risultato del report */
    tools: ["Microsoft Azure", "NIST CSF", "CIS Controls"],
    ref: { code: "NIST · CIS", name: t("Framework di riferimento", "Reference frameworks"), framework: true },
  },
  {
    id: "site",
    card: { label: t("Progetto personale", "Personal project"), title: t("Questo sito", "This site") },
    stop: t("Questo sito", "This site"),
    label: t("Progetto personale · 2026", "Personal project · 2026"),
    title: t("Questo sito, sicuro dal primo giorno", "This site, secure from day one"),
    goal: t(
      "Un portfolio che sia esso stesso una prova di sicurezza.",
      "A portfolio that is itself a piece of security evidence."
    ),
    did: [
      t("Header di sicurezza HTTP (CSP, HSTS, Permissions-Policy).", "HTTP security headers (CSP, HSTS, Permissions-Policy)."),
      t("Analisi statica con Semgrep e regole personalizzate.", "Static analysis with Semgrep and custom rules."),
      t("Controllo delle dipendenze con npm audit.", "Dependency checks with npm audit."),
    ],
    found: t("Valutazione A+ su securityheaders.com.", "Rated A+ on securityheaders.com."),
    tools: ["Astro", "Netlify", "Semgrep", "npm audit"],
  },
];

/* chiavi per il dizionario i18n: { it: {...}, en: {...} } */
export function caseStrings() {
  const out = { it: {}, en: {} };
  for (const lang of ["it", "en"]) {
    for (const c of CASES) {
      const k = `cases.${c.id}`;
      out[lang][`${k}.stop`] = c.stop[lang];
      out[lang][`${k}.cardLabel`] = c.card.label[lang];
      out[lang][`${k}.cardTitle`] = c.card.title[lang];
      out[lang][`${k}.label`] = c.label[lang];
      out[lang][`${k}.title`] = c.title[lang];
      out[lang][`${k}.goal`] = c.goal[lang];
      out[lang][`${k}.did`] = c.did.map(d => `<li>${d[lang]}</li>`).join("");
      if (c.found) out[lang][`${k}.found`] = c.found[lang];
      if (c.ref) out[lang][`${k}.ref`] = c.ref.name[lang];
    }
  }
  return out;
}
