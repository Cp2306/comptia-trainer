// Add as many items as you want to each exam array below.
// Make sure every "id" is unique (e.g., "sec-4", "cysa-4", "pen-4").
//
// Two item types are supported:
// 1. type: "recall" -> User types the answer (port, flag, acronym). Use answers: ["636"]
// 2. type: "mc"     -> Multiple choice with optional code/log "snippet"

const QUESTION_BANK = {
  "SY0-801": [
    {
      id: "sec-1",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number for LDAPS (LDAP over TLS/SSL):",
      answers: ["636"],
      explanation: "LDAPS uses TCP port 636 to encrypt directory queries, replacing unencrypted LDAP on port 389."
    },
    {
      id: "sec-2",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port used for SNMP Trap notifications:",
      answers: ["162"],
      explanation: "SNMP agents send asynchronous alerts (traps) to the manager on UDP 162, while polling happens on UDP 161."
    },
    {
      id: "sec-3",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker embeds hidden instructions inside a webpage that an enterprise LLM assistant summarizes, tricking the model into exfiltrating chat context. Which attack is this?",
      options: [
        "Indirect Prompt Injection",
        "Model Inversion",
        "ARP Poisoning",
        "Pass-the-Ticket"
      ],
      answerIndex: 0,
      explanation: "Indirect prompt injection hides malicious instructions inside external data sources that an AI model processes."
    }
  ],

  "CS0-004": [
    {
      id: "cysa-1",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Apache access log snippet below. What attack pattern is occurring?",
      snippet: `198.51.100.42 - - [04/Dec/2026:14:12:09] "GET /login.php?user=admin' OR '1'='1'-- HTTP/1.1" 200 4512`,
      options: [
        "SQL Injection (Authentication Bypass)",
        "Cross-Site Request Forgery (CSRF)",
        "Directory Traversal",
        "XML External Entity (XXE)"
      ],
      answerIndex: 0,
      explanation: "The tautology `' OR '1'='1'--` in the query string attempts to force the SQL WHERE clause to evaluate to true."
    },
    {
      id: "cysa-2",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when a user account fails to log on:",
      answers: ["4625"],
      explanation: "Event ID 4625 logs failed logon attempts (4624 is a successful logon)."
    },
    {
      id: "cysa-3",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Two servers share the exact same CVSS 8.8 vulnerability. Server A is internet-facing with an active exploit in the wild; Server B is isolated in a lab VLAN. What should drive remediation priority?",
      options: [
        "Exploitability and asset exposure/criticality",
        "Alphabetical hostname order",
        "Patch file size",
        "CVSS base score alone"
      ],
      answerIndex: 0,
      explanation: "Risk-based vulnerability management prioritizes active exploitation (EPSS/KEV) and internet exposure over raw CVSS scores."
    }
  ],

  "PT0-003": [
    {
      id: "pen-1",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform service/version detection on open ports:",
      answers: ["-sV"],
      explanation: "The `-sV` flag probes open ports to determine the exact service name and software version running."
    },
    {
      id: "pen-2",
      domain: "Network Scanning",
      type: "mc",
      prompt: "You run the command below during an internal engagement. What does the `-Pn` flag instruct Nmap to do?",
      snippet: `nmap -sS -Pn -p 445,3389 10.10.20.0/24`,
      options: [
        "Skip host discovery (treat all targets as online)",
        "Output results in grepable format",
        "Perform a full TCP connect scan",
        "Disable DNS resolution only"
      ],
      answerIndex: 0,
      explanation: "`-Pn` skips ICMP/ping host discovery so firewalls blocking ping probes don't stop Nmap from scanning the target ports."
    },
    {
      id: "pen-3",
      domain: "Attacks & Exploits",
      type: "recall",
      prompt: "Type the Nmap flag used to run a TCP SYN (half-open) stealth scan:",
      answers: ["-sS"],
      explanation: "`-sS` sends a SYN packet and tears down the handshake with RST after receiving SYN-ACK without completing a full TCP connection."
    }
  ]
};
