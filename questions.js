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
    },
     {
      id: "sec-4",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for SSH, SCP, and SFTP:",
      answers: ["22"],
      explanation: "SSH, SCP, and SFTP all operate securely over TCP port 22."
    },
    {
      id: "sec-5",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for RDP (Remote Desktop Protocol):",
      answers: ["3389"],
      explanation: "RDP uses TCP and UDP port 3389 for graphical remote Windows sessions."
    },
    {
      id: "sec-6",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used for Syslog:",
      answers: ["514"],
      explanation: "Standard unencrypted Syslog sends log messages over UDP port 514 (Syslog over TLS uses TCP 6514)."
    },
    {
      id: "sec-7",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for direct SMB file sharing:",
      answers: ["445"],
      explanation: "Modern SMB runs directly over TCP port 445 without needing NetBIOS."
    },
    {
      id: "sec-8",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by NTP (Network Time Protocol):",
      answers: ["123"],
      explanation: "NTP synchronizes clocks across network devices over UDP port 123 for accurate log correlation."
    },
    {
      id: "sec-9",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used for RADIUS authentication:",
      answers: ["1812"],
      explanation: "RADIUS uses UDP port 1812 for authentication/authorization and UDP 1813 for accounting."
    },
    {
      id: "sec-10",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for TACACS+:",
      answers: ["49"],
      explanation: "TACACS+ uses TCP port 49 and encrypts the entire payload, unlike RADIUS."
    },
    {
      id: "sec-11",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for IMAPS (IMAP over TLS):",
      answers: ["993"],
      explanation: "IMAPS encrypts email retrieval over TCP port 993 (unencrypted IMAP uses port 143)."
    },
    {
      id: "sec-12",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP/UDP port number used for Kerberos authentication:",
      answers: ["88"],
      explanation: "Kerberos ticket-granting requests operate over port 88."
    },
    {
      id: "sec-13",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Microsoft SQL Server:",
      answers: ["1433"],
      explanation: "Microsoft SQL Server listens on TCP port 1433 by default."
    },
    {
      id: "sec-14",
      domain: "General Security Concepts",
      type: "mc",
      prompt: "A security team places decoy files and fake credentials inside an internal file share to detect lateral movement early. Which control is this?",
      options: [
        "Honeytoken / Deception technology",
        "Data Loss Prevention (DLP)",
        "Mandatory Access Control (MAC)",
        "Network Access Control (NAC)"
      ],
      answerIndex: 0,
      explanation: "Honeytokens are decoy data artifacts designed to trigger an alert the moment an unauthorized actor accesses them."
    },
    {
      id: "sec-15",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "In a Zero Trust architecture, which component evaluates user identity, device posture, and context before granting access to a resource?",
      options: [
        "Policy Decision Point (PDP)",
        "Public Key Infrastructure (PKI)",
        "Border Gateway Protocol (BGP)",
        "RAID Controller"
      ],
      answerIndex: 0,
      explanation: "The Policy Decision Point (PDP) evaluates trust signals and makes the allow/deny decision, while the PEP enforces it."
    },
    {
      id: "sec-16",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic property ensures that if a server's long-term private key is compromised in the future, previously captured TLS session traffic cannot be decrypted?",
      options: [
        "Perfect Forward Secrecy (PFS)",
        "Key Escrow",
        "Salting",
        "Security through Obscurity"
      ],
      answerIndex: 0,
      explanation: "Perfect Forward Secrecy uses ephemeral session keys (such as ECDHE) so past sessions remain unreadable even if the server private key leaks."
    },
    {
      id: "sec-17",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker compromises a popular third-party JavaScript library used by hundreds of websites to skim payment data. What type of attack is this?",
      options: [
        "Supply Chain Attack",
        "Watering Hole Attack",
        "ARP Spoofing",
        "Bluesnarfing"
      ],
      answerIndex: 0,
      explanation: "Compromising an upstream software vendor, library, or dependency to infect downstream users is a supply chain attack."
    },
    {
      id: "sec-18",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker intentionally feeds mislabeled samples into an organization's machine learning training pipeline to degrade malware detection accuracy. What is this called?",
      options: [
        "Data Poisoning",
        "Model Extraction",
        "Credential Stuffing",
        "Session Hijacking"
      ],
      answerIndex: 0,
      explanation: "Data poisoning corrupts training data so the resulting AI/ML model makes flawed predictions or misses threats."
    },
    {
      id: "sec-19",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "A user receives dozens of unexpected MFA push notifications at 2:00 AM until they tap 'Approve' just to stop the alerts. Which attack succeeded?",
      options: [
        "MFA Fatigue (Push Bombing)",
        "Pass-the-Hash",
        "Typosquatting",
        "SIM Swapping"
      ],
      answerIndex: 0,
      explanation: "MFA fatigue spams push requests until a user approves one; number matching helps stop this attack."
    },
    {
      id: "sec-20",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which federation standard uses XML-based assertions to enable Single Sign-On (SSO) between an Identity Provider (IdP) and a Service Provider (SP)?",
      options: [
        "SAML 2.0",
        "OAuth 2.0",
        "RADIUS",
        "IKEv2"
      ],
      answerIndex: 0,
      explanation: "SAML (Security Assertion Markup Language) exchanges signed XML tokens for enterprise web SSO."
    },
    {
      id: "sec-21",
      domain: "Network Security",
      type: "mc",
      prompt: "Which switch feature prevents rogue DHCP servers from assigning unauthorized IP addresses or default gateways to clients on a local VLAN?",
      options: [
        "DHCP Snooping",
        "Port Mirroring (SPAN)",
        "802.1Q Trunking",
        "Split Tunneling"
      ],
      answerIndex: 0,
      explanation: "DHCP Snooping designates trusted and untrusted switch ports, dropping DHCP Offer messages from unauthorized ports."
    },
    {
      id: "sec-22",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless security standard uses Simultaneous Authentication of Equals (SAE) to protect against offline dictionary attacks?",
      options: [
        "WPA3",
        "WPA2-PSK",
        "WEP",
        "WPS"
      ],
      answerIndex: 0,
      explanation: "WPA3 replaces the WPA2 four-way handshake with SAE (Dragonfly) to prevent offline password cracking."
    },
    {
      id: "sec-23",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which platform automates repetitive incident response workflows—such as isolating an infected host and blocking an IP—via predefined playbooks?",
      options: [
        "SOAR",
        "SIEM",
        "CASB",
        "WAF"
      ],
      answerIndex: 0,
      explanation: "SOAR (Security Orchestration, Automation, and Response) executes automated response playbooks across security tools."
    },
    {
      id: "sec-24",
      domain: "Security Operations",
      type: "mc",
      prompt: "After confirming active ransomware encryption on a production file server, what is the FIRST action an analyst should take?",
      options: [
        "Isolate the host from the network (Containment)",
        "Reimage the server immediately",
        "Delete the ransom note",
        "Run a full vulnerability scan across the subnet"
      ],
      answerIndex: 0,
      explanation: "Containment stops lateral spread to other shares while preserving volatile memory for investigation."
    },
    {
      id: "sec-25",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which metric defines the maximum tolerable duration of downtime after a disruption before unacceptable business impact occurs?",
      options: [
        "RTO (Recovery Time Objective)",
        "RPO (Recovery Point Objective)",
        "MTBF (Mean Time Between Failures)",
        "ALE (Annualized Loss Expectancy)"
      ],
      answerIndex: 0,
      explanation: "RTO measures acceptable downtime duration, whereas RPO measures acceptable data loss measured backward in time."
    },
    {
      id: "sec-26",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "An asset is valued at 100,000 USD, a threat has a 40% Exposure Factor, and it occurs once every 2 years (ARO = 0.5). What is the Annualized Loss Expectancy (ALE)?",
      options: [
        "20,000 USD",
        "40,000 USD",
        "50,000 USD",
        "80,000 USD"
      ],
      answerIndex: 0,
      explanation: "SLE = 100,000 x 0.40 = 40,000 USD. ALE = SLE (40,000) x ARO (0.5) = 20,000 USD."
},
{
id: "sec-27",
domain: "Cryptography",
type: "mc",
prompt: "Which PKI mechanism allows a web server to fetch a timestamped revocation response from a CA and attach it directly to its TLS handshake?",
options: [
"OCSP Stapling",
"Certificate Pinning",
"CRL Distribution",
"Key Stretching"
],
answerIndex: 0,
explanation: "OCSP Stapling reduces latency and improves client privacy by having the server attach its own signed OCSP status."
},
{
id: "sec-28",
domain: "Threats & Vulnerabilities",
type: "mc",
prompt: "An attacker registers 'rnicrosoft.com' (using 'r' and 'n' instead of 'm') to trick users into entering credentials. Which technique is this?",
options: [
"Typosquatting / Homoglyph attack",
"DNS Cache Poisoning",
"Subdomain Takeover",
"Domain Hijacking"
],
answerIndex: 0,
explanation: "Typosquatting and homoglyph attacks use lookalike characters to spoof trusted domain names."
},
    {
      id: "sec-29",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for HTTPS (HTTP over TLS):",
      answers: ["443"],
      explanation: "HTTPS encrypts web traffic using TLS over TCP port 443."
    },
    {
      id: "sec-30",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP/TCP port number used by DNS (Domain Name System):",
      answers: ["53"],
      explanation: "DNS uses UDP port 53 for standard name queries and TCP port 53 for zone transfers and large responses."
    },
    {
      id: "sec-31",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for implicit SMTPS (SMTP over TLS):",
      answers: ["465"],
      explanation: "TCP port 465 is used for implicit SMTPS, while TCP 587 is used for authenticated SMTP submission with STARTTLS."
    },
    {
      id: "sec-32",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for implicit FTPS control connections:",
      answers: ["990"],
      explanation: "Implicit FTPS uses TCP port 990 for control and TCP port 989 for data, distinct from SFTP which uses TCP 22."
    },
    {
      id: "sec-33",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Telnet (unencrypted remote terminal):",
      answers: ["23"],
      explanation: "Telnet transmits credentials and commands in plaintext over TCP port 23 and should be replaced by SSH (port 22)."
    },
    {
      id: "sec-34",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for POP3S (POP3 over TLS):",
      answers: ["995"],
      explanation: "POP3S encrypts mail retrieval over TCP port 995, replacing plaintext POP3 on port 110."
    },
    {
      id: "sec-35",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for MySQL database connections:",
      answers: ["3306"],
      explanation: "MySQL listens on TCP port 3306 by default."
    },
    {
      id: "sec-36",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for PostgreSQL database connections:",
      answers: ["5432"],
      explanation: "PostgreSQL listens on TCP port 5432 by default."
    },
    {
      id: "sec-37",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by SNMP for agent polling:",
      answers: ["161"],
      explanation: "SNMP managers poll agents on UDP port 161, while agents send asynchronous traps on UDP port 162."
    },
    {
      id: "sec-38",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Syslog over TLS:",
      answers: ["6514"],
      explanation: "Syslog over TLS encrypts log transport over TCP port 6514, replacing plaintext UDP 514."
    },
    {
      id: "sec-39",
      domain: "General Security Concepts",
      type: "mc",
      prompt: "Which security principle dictates that users and service accounts should only be granted the minimum permissions required to perform their specific tasks?",
      options: [
        "Least Privilege",
        "Separation of Duties",
        "Defense in Depth",
        "Non-Repudiation"
      ],
      answerIndex: 0,
      explanation: "Least privilege restricts access rights to the bare minimum needed, limiting blast radius if an account is compromised."
    },
    {
      id: "sec-40",
      domain: "General Security Concepts",
      type: "mc",
      prompt: "A bank requires two separate administrators to approve any wire transfer exceeding 50,000 USD so no single insider can commit fraud alone. Which control is this?",
      options: [
        "Separation of Duties (Dual Control)",
        "Job Rotation",
        "Mandatory Vacation",
        "Implicit Deny"
      ],
      answerIndex: 0,
      explanation: "Separation of duties divides critical tasks across multiple individuals to prevent unilateral fraud or error."
    },
    {
      id: "sec-41",
      domain: "General Security Concepts",
      type: "mc",
      prompt: "Which security property guarantees that the sender of a digitally signed message cannot later deny having sent it?",
      options: [
        "Non-Repudiation",
        "Availability",
        "Confidentiality",
        "Obfuscation"
      ],
      answerIndex: 0,
      explanation: "Digital signatures bind a message to the signer's private key, providing cryptographic proof of origin and non-repudiation."
    },
    {
      id: "sec-42",
      domain: "General Security Concepts",
      type: "mc",
      prompt: "Bollards, security guards, and mantrap access control vestibules fall under which category of security controls?",
      options: [
        "Physical Controls",
        "Technical Controls",
        "Administrative Controls",
        "Compensating Controls"
      ],
      answerIndex: 0,
      explanation: "Physical controls are tangible barriers and mechanisms that protect facilities, hardware, and personnel."
    },
    {
      id: "sec-43",
      domain: "General Security Concepts",
      type: "mc",
      prompt: "An organization deploys an EDR agent, a network IDS, and a SIEM alert rule to detect malware execution across endpoints and traffic. Which control function do these serve?",
      options: [
        "Detective Controls",
        "Preventive Controls",
        "Deterrent Controls",
        "Corrective Controls"
      ],
      answerIndex: 0,
      explanation: "Detective controls identify and alert on suspicious or malicious activity during or after it occurs."
    },
    {
      id: "sec-44",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "In a Zero Trust model, what is the role of the Policy Enforcement Point (PEP)?",
      options: [
        "Intercepting access requests and enforcing the allow or deny decision made by the PDP",
        "Issuing X.509 digital certificates to internal servers",
        "Storing hashed user passwords in Active Directory",
        "Scanning source code for buffer overflows"
      ],
      answerIndex: 0,
      explanation: "The PEP sits in the data path, enabling, monitoring, and terminating connections based on commands from the Policy Decision Point."
    },
    {
      id: "sec-45",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which network design practice divides a data center into granular security zones so lateral movement between workloads is blocked by default?",
      options: [
        "Microsegmentation",
        "Port Aggregation (LACP)",
        "NAT Overload (PAT)",
        "Anycast Routing"
      ],
      answerIndex: 0,
      explanation: "Microsegmentation enforces fine-grained east-west traffic policies between individual workloads or servers."
    },
    {
      id: "sec-46",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "A high-security research lab physically disconnects its test workstations from the internet and all corporate networks. What is this isolation method called?",
      options: [
        "Air-Gapping",
        "Split Tunneling",
        "SD-WAN",
        "Reverse Proxying"
      ],
      answerIndex: 0,
      explanation: "Air-gapping physically isolates a system or network from any external network connections."
    },
    {
      id: "sec-47",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which cloud security service sits between users and cloud applications (SaaS) to enforce DLP policies, visibility, and access controls on shadow IT?",
      options: [
        "CASB (Cloud Access Security Broker)",
        "WAF (Web Application Firewall)",
        "HSM (Hardware Security Module)",
        "SIEM (Security Information and Event Management)"
      ],
      answerIndex: 0,
      explanation: "A CASB acts as a policy enforcement gatekeeper between enterprise users and cloud service providers."
    },
    {
      id: "sec-48",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which dedicated hardware appliance tamper-proofs cryptographic keys and offloads high-speed encryption/signing operations?",
      options: [
        "HSM (Hardware Security Module)",
        "TPM (Trusted Platform Module)",
        "NAC (Network Access Control)",
        "KVM Switch"
      ],
      answerIndex: 0,
      explanation: "An HSM is a dedicated network or PCIe appliance built to safeguard and manage cryptographic keys at enterprise scale."
    },
    
     {
      id: "sec-49",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic technique adds a unique random value to each password before hashing to defeat precomputed rainbow table attacks?",
      options: [
        "Salting",
        "Key Escrow",
        "Steganography",
        "Tokenization"
      ],
      answerIndex: 0,
      explanation: "Salting ensures identical passwords produce completely different hashes, rendering precomputed rainbow tables useless."
    },
    {
      id: "sec-50",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which password-hashing algorithm is specifically designed to be memory-hard to resist GPU and ASIC cracking attacks?",
      options: [
        "Argon2",
        "SHA-1",
        "MD5",
        "RC4"
      ],
      answerIndex: 0,
      explanation: "Argon2 (specifically Argon2id) uses configurable memory, time, and parallelism costs to slow down hardware-accelerated password cracking."
    },
    {
      id: "sec-51",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which symmetric encryption mode provides both confidentiality and built-in data authentication (AEAD) with high performance?",
      options: [
        "AES-GCM (Galois/Counter Mode)",
        "AES-ECB (Electronic Codebook)",
        "DES-CBC",
        "3DES"
      ],
      answerIndex: 0,
      explanation: "AES-GCM is an Authenticated Encryption with Associated Data (AEAD) mode widely used in TLS 1.3 and IPsec."
    },
    {
      id: "sec-52",
      domain: "Cryptography",
      type: "mc",
      prompt: "Why is Electronic Codebook (ECB) mode considered insecure for encrypting structured data?",
      options: [
        "Identical plaintext blocks encrypt into identical ciphertext blocks, leaking data patterns",
        "It requires an asymmetric private key for every packet",
        "It only supports 40-bit key lengths",
        "It cannot encrypt files larger than 1 KB"
      ],
      answerIndex: 0,
      explanation: "ECB lacks an initialization vector (IV) and diffusion across blocks, leaving patterns visible in the ciphertext."
    },
    {
      id: "sec-53",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which process replaces sensitive credit card numbers in a database with non-sensitive surrogate values while storing the original mapping in a secure vault?",
      options: [
        "Tokenization",
        "Data Masking",
        "Salting",
        "Key Stretching"
      ],
      answerIndex: 0,
      explanation: "Tokenization substitutes sensitive fields with random tokens that have no mathematical relationship to the original value, reducing PCI-DSS scope."
    },
    {
      id: "sec-54",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which hardware chip soldered onto a motherboard securely stores disk encryption keys (like BitLocker) and verifies boot integrity?",
      options: [
        "TPM (Trusted Platform Module)",
        "HSM (Hardware Security Module)",
        "RAID Controller",
        "KVM Switch"
      ],
      answerIndex: 0,
      explanation: "A TPM is an on-board cryptoprocessor that binds encryption keys and platform measurements to a specific physical device."
    },
    {
      id: "sec-55",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which key exchange protocol uses elliptic curves to establish a shared secret over an insecure channel with smaller key sizes than classic Diffie-Hellman?",
      options: [
        "ECDHE (Elliptic Curve Diffie-Hellman Ephemeral)",
        "AES-256",
        "SHA-384",
        "HMAC"
      ],
      answerIndex: 0,
      explanation: "ECDHE provides fast key agreement and Perfect Forward Secrecy using shorter elliptic-curve keys."
    },
    {
      id: "sec-56",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which file format is commonly used to submit a Certificate Signing Request (CSR) to a Certificate Authority in Base64-encoded ASCII text?",
      options: [
        "PEM (.pem / .csr)",
        "PFX (.pfx)",
        "PCAP (.pcap)",
        "ISO (.iso)"
      ],
      answerIndex: 0,
      explanation: "PEM files wrap Base64-encoded certificates or CSRs between BEGIN and END header lines."
    },
    {
      id: "sec-57",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which archival container format bundles both an X.509 certificate AND its corresponding password-protected private key into a single binary file?",
      options: [
        "PKCS#12 (.pfx / .p12)",
        "DER (.der)",
        "CRL (.crl)",
        "TXT (.txt)"
      ],
      answerIndex: 0,
      explanation: "PKCS#12 (.pfx or .p12) packages the public certificate chain together with the encrypted private key for server imports."
    },
    {
      id: "sec-58",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which technique hides a secret payload inside the least significant bits of an image or audio file without altering its visible appearance?",
      options: [
        "Steganography",
        "Data Masking",
        "Hashing",
        "Obfuscation"
      ],
      answerIndex: 0,
      explanation: "Steganography conceals the existence of a message inside a carrier file, unlike encryption which scrambles readable text."
    },
    {
      id: "sec-59",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker queries a public machine learning API thousands of times with crafted inputs to reconstruct a copy of the proprietary model's weights and behavior. Which attack is this?",
      options: [
        "Model Extraction (Model Stealing)",
        "Data Poisoning",
        "ARP Spoofing",
        "DNS Sinkholing"
      ],
      answerIndex: 0,
      explanation: "Model extraction abuses repeated API inference queries to clone a proprietary AI model's functionality."
    },
    {
      id: "sec-60",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker crafts a subtle adversarial sticker on a stop sign that causes an autonomous vision model to classify it as a speed limit sign. What is this attack?",
      options: [
        "Evasion Attack (Adversarial Input)",
        "Model Inversion",
        "SQL Injection",
        "Credential Stuffing"
      ],
      answerIndex: 0,
      explanation: "Evasion attacks manipulate inputs at inference time to fool a trained ML classifier into making a wrong prediction."
    },
    {
      id: "sec-61",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker queries an AI model to infer whether a specific individual's medical record was included in the model's private training dataset. Which privacy attack is this?",
      options: [
        "Membership Inference Attack",
        "Pass-the-Hash",
        "SYN Flood",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "Membership inference exploits model confidence scores to determine if a specific data record was part of the training set."
    },
    {
      id: "sec-62",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker compromises a niche industry forum frequently visited by defense contractors and embeds an exploit kit on the site. Which attack strategy is this?",
      options: [
        "Watering Hole Attack",
        "Vishing",
        "Pretexting",
        "Bluesnarfing"
      ],
      answerIndex: 0,
      explanation: "A watering hole attack infects a legitimate website trusted by a targeted group rather than attacking the group directly."
    },
    {
      id: "sec-63",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker takes over an abandoned cloud storage bucket or SaaS tenant still pointed to by a company's active DNS CNAME record (`https://company.com`). What is this vulnerability?",
      options: [
        "Subdomain Takeover (Dangling DNS)",
        "DNS Cache Poisoning",
        "BGP Hijacking",
        "ARP Spoofing"
      ],
      answerIndex: 0,
      explanation: "When a DNS CNAME points to a deprovisioned external resource, an attacker can claim that resource and serve malicious content under the company's domain."
    },
    {
      id: "sec-64",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker sends forged unsolicited ARP replies on a local LAN segment to map their own MAC address to the default gateway's IP address. What does this enable?",
      options: [
        "On-Path (Man-in-the-Middle) traffic interception",
        "Remote code execution over WAN",
        "SQL database table dropping",
        "Brute-forcing WPA3 SAE"
      ],
      answerIndex: 0,
      explanation: "ARP poisoning corrupts local ARP caches so hosts send gateway traffic through the attacker's machine."
    },
    {
      id: "sec-65",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which network switch security feature validates ARP packets against the DHCP snooping binding database to block ARP spoofing?",
      options: [
        "Dynamic ARP Inspection (DAI)",
        "PortFast",
        "BPDU Guard",
        "802.1X"
      ],
      answerIndex: 0,
      explanation: "DAI inspects incoming ARP packets and drops any whose IP-to-MAC binding does not match trusted DHCP snooping records."
    },
    {
      id: "sec-66",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker exploits a flaw in an application where two threads access and modify a shared file simultaneously between a security check and file execution. What vulnerability is this?",
      options: [
        "Race Condition (TOCTOU - Time-of-Check to Time-of-Use)",
        "Integer Overflow",
        "Cross-Site Request Forgery",
        "Directory Traversal"
      ],
      answerIndex: 0,
      explanation: "A TOCTOU race condition occurs when a resource's state changes between the moment it is verified and the moment it is used."
},
{
id: "sec-67",
domain: "Threats & Vulnerabilities",
type: "mc",
prompt: "An attacker tests a list of username-and-password pairs leaked from a breached third-party website against a banking login portal. What attack is this?",
options: [
"Credential Stuffing",
"Password Spraying",
"Rainbow Table Attack",
"Kerberoasting"
],
answerIndex: 0,
explanation: "Credential stuffing automates testing leaked credential pairs across other sites, exploiting password reuse."
},
{
id: "sec-68",
domain: "Threats & Vulnerabilities",
type: "mc",
prompt: "A user calls the IT help desk claiming to be the VP of Finance locked out of their account while traveling and pressures the technician to bypass verification. Which social engineering principle is being abused?",
options: [
"Authority and Urgency",
"Scarcity",
"Familiarity",
"Consensus"
],
answerIndex: 0,
explanation: "Attackers combine executive authority with artificial urgency to intimidate staff into skipping identity verification procedures."
},
     {
      id: "sec-69",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which authorization framework allows a third-party application to access limited resources on a user's behalf via scoped access tokens without exposing the user's password?",
      options: [
        "OAuth 2.0",
        "LDAP",
        "TACACS+",
        "Kerberos"
      ],
      answerIndex: 0,
      explanation: "OAuth 2.0 delegates scoped API authorization using bearer tokens rather than sharing user credentials."
    },
    {
      id: "sec-70",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which authentication layer built on top of OAuth 2.0 uses JSON Web Tokens (JWT) to verify a user's identity for modern web and mobile apps?",
      options: [
        "OpenID Connect (OIDC)",
        "RADIUS",
        "SAML 1.1",
        "CHAP"
      ],
      answerIndex: 0,
      explanation: "OpenID Connect (OIDC) adds an identity layer with ID tokens (JWTs) on top of OAuth 2.0 authorization."
    },
    {
      id: "sec-71",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which access control model grants permissions based on a user's job function or organizational title rather than assigning rights individually?",
      options: [
        "RBAC (Role-Based Access Control)",
        "DAC (Discretionary Access Control)",
        "MAC (Mandatory Access Control)",
        "ABAC (Attribute-Based Access Control)"
      ],
      answerIndex: 0,
      explanation: "RBAC maps permissions to predefined roles (such as HR Analyst or Network Admin) to simplify access management."
    },
    {
      id: "sec-72",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which access control model evaluates dynamic context—such as user department, device compliance, time of day, and geolocation—before granting access?",
      options: [
        "ABAC (Attribute-Based Access Control)",
        "DAC (Discretionary Access Control)",
        "RBAC (Role-Based Access Control)",
        "Rule-Based Access Control"
      ],
      answerIndex: 0,
      explanation: "ABAC uses boolean policies combining subject, resource, and environmental attributes for fine-grained decisions."
    },
    {
      id: "sec-73",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which access control model enforces strict classification labels (such as Top Secret or Confidential) controlled centrally by the operating system rather than file owners?",
      options: [
        "MAC (Mandatory Access Control)",
        "DAC (Discretionary Access Control)",
        "RBAC (Role-Based Access Control)",
        "PAM (Privileged Access Management)"
      ],
      answerIndex: 0,
      explanation: "MAC enforces system-mandated security labels and clearance levels that individual users cannot override."
    },
    {
      id: "sec-74",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which Privileged Access Management (PAM) practice grants administrative rights only for a short, approved time window and revokes them automatically afterward?",
      options: [
        "Just-in-Time (JIT) Access",
        "Credential Vaulting",
        "Password Rotation",
        "Single Sign-On (SSO)"
      ],
      answerIndex: 0,
      explanation: "JIT access eliminates standing administrative privileges by elevating permissions temporarily on demand."
    },
    {
      id: "sec-75",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which phishing-resistant MFA standard uses public-key cryptography bound to a hardware security key or device biometric authenticator?",
      options: [
        "FIDO2 / WebAuthn (Passkeys)",
        "SMS One-Time Passcode",
        "Voice Call Verification",
        "Security Questions"
      ],
      answerIndex: 0,
      explanation: "FIDO2/WebAuthn binds cryptographic keys to the origin domain, blocking adversary-in-the-middle phishing proxies."
    },
    {
      id: "sec-76",
      domain: "Network Security",
      type: "mc",
      prompt: "Which port-based network access control standard authenticates wired or wireless endpoints using EAP before opening a switch port?",
      options: [
        "IEEE 802.1X",
        "IEEE 802.11r",
        "IEEE 802.3af",
        "IEEE 802.1Q"
      ],
      answerIndex: 0,
      explanation: "802.1X uses a Supplicant, Authenticator (switch/AP), and Authentication Server (RADIUS) to control network port access."
    },
    {
      id: "sec-77",
      domain: "Network Security",
      type: "mc",
      prompt: "Which email authentication DNS record specifies which mail servers are authorized to send email on behalf of a domain?",
      options: [
        "SPF (Sender Policy Framework)",
        "DKIM (DomainKeys Identified Mail)",
        "DMARC",
        "PTR Record"
      ],
      answerIndex: 0,
      explanation: "SPF publishes a TXT record listing authorized sending IP addresses and mail servers for a domain."
    },
    {
      id: "sec-78",
      domain: "Network Security",
      type: "mc",
      prompt: "Which email security protocol attaches a cryptographic signature to outgoing email headers so receiving servers can verify message integrity?",
      options: [
        "DKIM (DomainKeys Identified Mail)",
        "SPF (Sender Policy Framework)",
        "STARTTLS",
        "S/MIME Encryption"
      ],
      answerIndex: 0,
      explanation: "DKIM signs outgoing emails with the domain's private key, verified via a public key published in DNS."
    },
    {
      id: "sec-79",
      domain: "Network Security",
      type: "mc",
      prompt: "Which DNS policy record instructs receiving mail servers how to handle messages that fail SPF or DKIM checks (none, quarantine, or reject) and sends aggregate reports?",
      options: [
        "DMARC",
        "DNSSEC",
        "DANE",
        "CAA"
      ],
      answerIndex: 0,
      explanation: "DMARC ties SPF and DKIM alignment together and enforces quarantine or reject policies against domain spoofing."
    },
    {
      id: "sec-80",
      domain: "Network Security",
      type: "mc",
      prompt: "Which technology adds cryptographic signatures to DNS records to prevent attackers from forging DNS responses via cache poisoning?",
      options: [
        "DNSSEC",
        "DoH (DNS over HTTPS)",
        "DoT (DNS over TLS)",
        "Split-Horizon DNS"
      ],
      answerIndex: 0,
      explanation: "DNSSEC signs DNS zones with RRSIG and DNSKEY records to guarantee origin authenticity and integrity."
    },
    {
      id: "sec-81",
      domain: "Network Security",
      type: "mc",
      prompt: "Which protocol encrypts DNS queries inside standard HTTPS traffic on TCP port 443 to prevent local network eavesdropping?",
      options: [
        "DoH (DNS over HTTPS)",
        "DoT (DNS over TLS)",
        "DNSSEC",
        "mDNS"
      ],
      answerIndex: 0,
      explanation: "DoH encapsulates DNS queries inside HTTPS on port 443, whereas DoT uses dedicated TCP port 853."
    },
    {
      id: "sec-82",
      domain: "Network Security",
      type: "mc",
      prompt: "Which IPsec protocol provides confidentiality (encryption) as well as integrity and authentication for IP packets?",
      options: [
        "ESP (Encapsulating Security Payload)",
        "AH (Authentication Header)",
        "IKEv1",
        "GRE"
      ],
      answerIndex: 0,
      explanation: "ESP encrypts and authenticates packet payloads, whereas Authentication Header (AH) provides integrity without encryption."
    },
    {
      id: "sec-83",
      domain: "Network Security",
      type: "mc",
      prompt: "Which firewall architecture inspects HTTP/HTTPS traffic at Layer 7 to block SQL injection, XSS, and OWASP Top 10 web attacks?",
      options: [
        "WAF (Web Application Firewall)",
        "Stateless Packet Filter",
        "Forward Proxy",
        "Layer 2 Bridge"
      ],
      answerIndex: 0,
      explanation: "A WAF parses HTTP requests, headers, and payloads to detect and block application-layer web attacks."
    },
     {
      id: "sec-84",
      domain: "Network Security",
      type: "mc",
      prompt: "Which VPN configuration routes only corporate subnet traffic through the encrypted tunnel while sending general internet traffic directly through the user's local ISP?",
      options: [
        "Split Tunneling",
        "Full Tunneling",
        "Reverse Tunneling",
        "GRE Encapsulation"
      ],
      answerIndex: 0,
      explanation: "Split tunneling reduces VPN bandwidth load by routing only internal destination traffic over the corporate tunnel."
    },
    {
      id: "sec-85",
      domain: "Network Security",
      type: "mc",
      prompt: "Which network design places public-facing web and mail servers in an isolated perimeter subnet separated from the internal LAN by firewalls?",
      options: [
        "Screened Subnet (DMZ)",
        "Air-Gapped Enclave",
        "Management VLAN",
        "Loopback Interface"
      ],
      answerIndex: 0,
      explanation: "A screened subnet isolates internet-facing services so a compromised web server does not automatically expose the internal network."
    },
    {
      id: "sec-86",
      domain: "Network Security",
      type: "mc",
      prompt: "Which switch security feature shuts down a port immediately if it receives a Bridge Protocol Data Unit from an unauthorized switch plugged into an access port?",
      options: [
        "BPDU Guard",
        "DHCP Snooping",
        "Port Security",
        "802.1X"
      ],
      answerIndex: 0,
      explanation: "BPDU Guard protects Spanning Tree topology by disabling edge ports if someone connects an unauthorized switch."
    },
    {
      id: "sec-87",
      domain: "Network Security",
      type: "mc",
      prompt: "Which switch feature restricts the maximum number of MAC addresses allowed on a single physical port to prevent MAC flooding attacks?",
      options: [
        "Port Security",
        "SPAN / Port Mirroring",
        "LACP",
        "VTP Pruning"
      ],
      answerIndex: 0,
      explanation: "Port Security binds allowed MAC addresses to a switch port and blocks or shuts down the port if an attacker floods random MACs."
    },
    {
      id: "sec-88",
      domain: "Network Security",
      type: "mc",
      prompt: "Which proxy configuration sits in front of backend web servers to handle TLS termination, load balancing, and caching for incoming client requests?",
      options: [
        "Reverse Proxy",
        "Forward Proxy",
        "SOCKS5 Client",
        "Transparent Bridge"
      ],
      answerIndex: 0,
      explanation: "A reverse proxy intercepts incoming external traffic on behalf of internal servers, hiding backend IP addresses and offloading TLS."
    },
    {
      id: "sec-89",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which endpoint security solution continuously monitors process behavior, memory activity, and file modifications to detect and isolate advanced threats?",
      options: [
        "EDR (Endpoint Detection and Response)",
        "FIM (File Integrity Monitoring)",
        "MDM (Mobile Device Management)",
        "HIPS Signature Filter"
      ],
      answerIndex: 0,
      explanation: "EDR records behavioral telemetry on endpoints so analysts and automated rules can detect and contain post-exploitation activity."
    },
    {
      id: "sec-90",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which security control monitors critical system binaries and configuration files by comparing current cryptographic hashes against a known-good baseline?",
      options: [
        "FIM (File Integrity Monitoring)",
        "DLP (Data Loss Prevention)",
        "NAC (Network Access Control)",
        "UEBA"
      ],
      answerIndex: 0,
      explanation: "File Integrity Monitoring detects unauthorized edits to sensitive files by alerting whenever file hashes change unexpectedly."
    },
    {
      id: "sec-91",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which analytics capability establishes behavioral baselines for accounts and hosts to alert on anomalies such as unusual login hours or abnormal data downloads?",
      options: [
        "UEBA (User and Entity Behavior Analytics)",
        "Stateful Packet Inspection",
        "Static Code Analysis",
        "Certificate Pinning"
      ],
      answerIndex: 0,
      explanation: "UEBA uses statistical baselines and machine learning to spot insider threats and compromised accounts acting out of character."
    },
    {
      id: "sec-92",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which backup strategy copies only files modified since the most recent full backup, requiring only two backup sets (the last full and latest backup) to restore?",
      options: [
        "Differential Backup",
        "Incremental Backup",
        "Snapshot Copy",
        "Synthetic Archive"
      ],
      answerIndex: 0,
      explanation: "Differential backups capture all changes since the last full backup, making restoration faster than chaining multiple incremental backups."
    },
    {
      id: "sec-93",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which backup strategy copies only files changed since the last backup of ANY type (full or incremental), minimizing daily backup window time?",
      options: [
        "Incremental Backup",
        "Differential Backup",
        "Full Backup",
        "Mirror Backup"
      ],
      answerIndex: 0,
      explanation: "Incremental backups copy only changes since the previous backup job, saving storage and time but requiring the full chain to restore."
    },
    {
      id: "sec-94",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which backup rule recommends keeping at least three copies of data across two different storage media types, with at least one copy stored offsite or immutable?",
      options: [
        "3-2-1 Backup Rule",
        "RAID 10 Standard",
        "RPO Zero Policy",
        "Chain of Custody Rule"
      ],
      answerIndex: 0,
      explanation: "The 3-2-1 rule protects against hardware failure, site disasters, and ransomware by maintaining an isolated offsite/immutable copy."
    },
    {
      id: "sec-95",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which vulnerability management concept involves applying temporary safeguards—such as WAF virtual patching or strict ACLs—when an official vendor patch cannot be installed immediately?",
      options: [
        "Compensating Control",
        "Risk Transference",
        "Risk Acceptance",
        "False Positive Triage"
      ],
      answerIndex: 0,
      explanation: "Compensating controls lower exploitability to an acceptable level until the primary remediation (patching) can occur."
    },
    {
      id: "sec-96",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which type of vulnerability scan logs into target servers using read-only service credentials to inspect installed packages, registry keys, and missing OS patches accurately?",
      options: [
        "Credentialed (Authenticated) Scan",
        "Uncredentialed External Scan",
        "Passive Traffic Sniffing",
        "TCP SYN Discovery Scan"
      ],
      answerIndex: 0,
      explanation: "Credentialed scans inspect local system configurations directly, uncovering missing patches that external port scans cannot see."
    },
    {
      id: "sec-97",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "An organization purchases a cybersecurity insurance policy to offset financial losses from a potential data breach. Which risk response strategy is this?",
      options: [
        "Risk Transference",
        "Risk Avoidance",
        "Risk Mitigation",
        "Risk Acceptance"
      ],
      answerIndex: 0,
      explanation: "Purchasing cyber insurance or outsourcing high-risk processing shifts financial liability to a third party."
    },
    {
      id: "sec-98",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "A company decides to shut down a legacy unencrypted FTP service completely because the cost of securing it outweighs its business value. Which risk strategy is this?",
      options: [
        "Risk Avoidance",
        "Risk Transference",
        "Risk Acceptance",
        "Risk Mitigation"
      ],
      answerIndex: 0,
      explanation: "Risk avoidance eliminates the risk entirely by stopping the activity or retiring the vulnerable system."
    },
     {
      id: "sec-99",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which metric defines the maximum tolerable amount of data loss measured backward in time before a disaster occurs (e.g., losing no more than 1 hour of transactions)?",
      options: [
        "RPO (Recovery Point Objective)",
        "RTO (Recovery Time Objective)",
        "MTTR (Mean Time to Repair)",
        "SLA (Service Level Agreement)"
      ],
      answerIndex: 0,
      explanation: "RPO dictates backup frequency by defining how much data an organization can afford to lose measured backward in time."
    },
    {
      id: "sec-100",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which process identifies an organization's mission-essential functions, critical dependencies, and the financial or operational consequences of disruption?",
      options: [
        "BIA (Business Impact Analysis)",
        "Penetration Test",
        "Vulnerability Scan",
        "Change Management Review"
      ],
      answerIndex: 0,
      explanation: "A Business Impact Analysis determines criticality tiers, RTO/RPO targets, and financial impact for business processes."
    },
    {
      id: "sec-101",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which contractual agreement defines technical security controls, encryption standards, breach notification timelines, and audit rights between a company and a third-party vendor?",
      options: [
        "ISA / Security Addendum (Interconnection Security Agreement)",
        "NDA (Non-Disclosure Agreement)",
        "Acceptable Use Policy (AUP)",
        "Rules of Engagement (RoE)"
      ],
      answerIndex: 0,
      explanation: "An ISA or vendor security addendum formalizes technical safeguards, data handling obligations, and breach reporting requirements."
    },
    {
      id: "sec-102",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which privacy role is legally responsible for determining the purposes and means of processing personal data under regulations like GDPR?",
      options: [
        "Data Controller",
        "Data Processor",
        "Data Custodian",
        "Privacy Auditor"
      ],
      answerIndex: 0,
      explanation: "The Data Controller decides why and how personal data is processed, whereas a Data Processor handles data on the controller's behalf."
    },
    {
      id: "sec-103",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which technical privacy control irreversibly removes or aggregates identifying fields in a dataset so individuals cannot be re-identified during analytics?",
      options: [
        "Data Anonymization",
        "Data Encryption at Rest",
        "Role-Based Access Control",
        "File Integrity Monitoring"
      ],
      answerIndex: 0,
      explanation: "Anonymization permanently strips or generalizes PII so records can no longer be linked back to specific individuals."
    },
    {
      id: "sec-104",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which administrative control requires employees in sensitive financial or IT roles to take consecutive time off while another staff member covers their duties, helping uncover ongoing fraud?",
      options: [
        "Mandatory Vacation",
        "Separation of Duties",
        "Least Privilege",
        "Background Screening"
      ],
      answerIndex: 0,
      explanation: "Mandatory vacation forces temporary handover of duties, making it difficult for an insider to conceal unauthorized activity."
    },
    {
      id: "sec-105",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for HTTP (unencrypted web traffic):",
      answers: ["80"],
      explanation: "HTTP transmits unencrypted web requests and responses over TCP port 80."
    },
    {
      id: "sec-106",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for standard unencrypted LDAP directory queries:",
      answers: ["389"],
      explanation: "Standard LDAP uses TCP/UDP port 389, while encrypted LDAPS uses TCP port 636."
    },
    {
      id: "sec-107",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for authenticated SMTP email submission with STARTTLS:",
      answers: ["587"],
      explanation: "TCP port 587 is the standard port for authenticated mail submission upgraded with STARTTLS encryption."
    },
    {
      id: "sec-108",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used for DNS over QUIC or DNS over TLS (DoT):",
      answers: ["853"],
      explanation: "DNS over TLS (DoT) and DNS over QUIC (DoQ) use dedicated port 853, whereas DoH uses TCP 443."
    },
    {
      id: "sec-109",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by TFTP (Trivial File Transfer Protocol):",
      answers: ["69"],
      explanation: "TFTP provides lightweight, unauthenticated file transfers over UDP port 69, often used for PXE network booting."
    },
    {
      id: "sec-110",
      domain: "Cloud & Virtualization",
      type: "mc",
      prompt: "Under the Cloud Shared Responsibility Model for Infrastructure as a Service (IaaS), which layer is the CUSTOMER responsible for patching and securing?",
      options: [
        "Guest Operating System, applications, and IAM configurations",
        "Physical data center perimeter and biometric locks",
        "Underlying hypervisor firmware and physical host servers",
        "Physical storage array cabling"
      ],
      answerIndex: 0,
      explanation: "In IaaS, the cloud provider secures the physical facility and hypervisor, while the customer manages guest OS patches, firewall rules, and data."
    },
    {
      id: "sec-111",
      domain: "Cloud & Virtualization",
      type: "mc",
      prompt: "Which security risk occurs when an attacker exploits a flaw in a hypervisor to break out of a guest virtual machine and access the underlying host or neighboring VMs?",
      options: [
        "VM Escape",
        "VM Sprawl",
        "Resource Exhaustion",
        "Shadow IT"
      ],
      answerIndex: 0,
      explanation: "VM escape breaches hypervisor isolation, allowing code inside one virtual machine to interact directly with the host OS."
    },
    {
      id: "sec-112",
      domain: "Cloud & Virtualization",
      type: "mc",
      prompt: "Which cloud security practice defines firewall rules, VPC networks, and IAM policies in version-controlled declarative templates so infrastructure is deployed consistently?",
      options: [
        "Infrastructure as Code (IaC)",
        "Serverless Computing",
        "Container Orchestration",
        "Multi-Tenancy"
      ],
      answerIndex: 0,
      explanation: "Infrastructure as Code (using tools like Terraform or CloudFormation) enables repeatable, auditable, and automated security configurations."
    },
    {
      id: "sec-113",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which mobile security configuration restricts corporate email and documents inside an encrypted workspace separate from personal apps on a BYOD phone?",
      options: [
        "Containerization (Work Profile)",
        "Full Device Wipe",
        "Geofencing",
        "Jailbreaking"
      ],
      answerIndex: 0,
      explanation: "Containerization isolates corporate apps and data on BYOD devices so IT can wipe work data without touching personal photos or messages."
    },
    {
      id: "sec-114",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker crafts a prompt that tricks an enterprise AI chatbot into revealing its confidential system instructions and internal API tool definitions. What is this attack?",
      options: [
        "Prompt Extraction / System Prompt Leakage",
        "Model Inversion",
        "ARP Cache Poisoning",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Prompt extraction manipulates an LLM into outputting its hidden system prompt or developer instructions."
    },
    {
      id: "sec-115",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An organization blocks employees from pasting proprietary source code and customer PII into public generative AI websites using browser-level monitoring. Which control is this?",
      options: [
        "Data Loss Prevention (DLP)",
        "Dynamic ARP Inspection (DAI)",
        "Port Security",
        "Network Access Control (NAC)"
      ],
      answerIndex: 0,
      explanation: "DLP inspects outbound web uploads and clipboard paste events to stop sensitive data from leaving the organization."
    },
    {
      id: "sec-116",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which security risk arises when a developer relies on an LLM to suggest software packages and unknowingly installs a non-existent library name that an attacker has registered with malware?",
      options: [
        "AI Package Hallucination / Slopsquatting",
        "Session Fixation",
        "Clickjacking",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "Attackers monitor recurring package names hallucinated by coding LLMs and publish malicious packages under those exact names."
    },
    {
      id: "sec-117",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which standard defines the structure of public-key digital certificates used in TLS/HTTPS and enterprise PKI?",
      options: [
        "X.509",
        "X.25",
        "IEEE 802.11",
        "RFC 1918"
      ],
      answerIndex: 0,
      explanation: "X.509 is the international standard defining public key certificate formats, fields, and revocation extensions."
    },
    {
      id: "sec-118",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which DNS record type allows a domain owner to specify which Certificate Authorities (CAs) are authorized to issue TLS certificates for that domain?",
      options: [
        "CAA (Certification Authority Authorization)",
        "TXT",
        "MX",
        "SRV"
      ],
      answerIndex: 0,
      explanation: "A CAA record prevents unauthorized or compromised CAs from issuing certificates for your domain."
    },
    {
      id: "sec-119",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which symmetric block cipher algorithm uses a 128-bit block size and supports key lengths of 128, 192, or 256 bits?",
      options: [
        "AES (Advanced Encryption Standard)",
        "DES (Data Encryption Standard)",
        "RSA",
        "SHA-256"
      ],
      answerIndex: 0,
      explanation: "AES encrypts 128-bit data blocks using 128-, 192-, or 256-bit keys and is the global standard for symmetric encryption."
    },
    {
      id: "sec-120",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic function combines a secret key with a message hash to verify both data integrity and sender authenticity?",
      options: [
        "HMAC (Hash-based Message Authentication Code)",
        "Base64 Encoding",
        "CRC32 Checksum",
        "PBKDF2 Salt"
      ],
      answerIndex: 0,
      explanation: "HMAC uses a shared secret key alongside a cryptographic hash function (such as HMAC-SHA256) to authenticate messages."
    },
    {
      id: "sec-121",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which key derivation function intentionally applies thousands of hashing iterations to slow down brute-force password guessing?",
      options: [
        "PBKDF2 / bcrypt",
        "MD5",
        "SHA-1",
        "ROT13"
      ],
      answerIndex: 0,
      explanation: "Key stretching algorithms like PBKDF2, bcrypt, and Argon2 increase computational cost per guess to defeat offline cracking."
    },
    {
      id: "sec-122",
      domain: "Network Security",
      type: "mc",
      prompt: "Which secure architecture combines SD-WAN networking with cloud-native security services such as SWG, CASB, FWaaS, and ZTNA into a single cloud-delivered model?",
      options: [
        "SASE (Secure Access Service Edge)",
        "RAID (Redundant Array of Independent Disks)",
        "MPLS",
        "BGP"
      ],
      answerIndex: 0,
      explanation: "SASE converges wide-area networking and cloud security enforcement close to distributed users and branch offices."
    },
    {
      id: "sec-123",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless attack sends forged management frames to force a client off an access point so an attacker can capture the WPA2 4-way handshake upon reconnection?",
      options: [
        "Deauthentication Flood",
        "Bluesnarfing",
        "Evil Twin Beacon",
        "NFC Relay"
      ],
      answerIndex: 0,
      explanation: "Unencrypted 802.11 deauth frames kick clients off an AP; Protected Management Frames (802.11w) mitigate this attack."
    },
    {
      id: "sec-124",
      domain: "Network Security",
      type: "mc",
      prompt: "Which firewall capability tracks active TCP/UDP connection states (such as SYN, ESTABLISHED) and automatically permits return traffic for valid outbound sessions?",
      options: [
        "Stateful Packet Inspection",
        "Stateless ACL Filtering",
        "ARP Inspection",
        "DNS Sinkholing"
      ],
      answerIndex: 0,
      explanation: "Stateful firewalls maintain a session state table to validate whether incoming packets belong to an established connection."
    },
    {
      id: "sec-125",
      domain: "Network Security",
      type: "mc",
      prompt: "Which technique redirects malicious domain queries on an internal DNS server to a controlled non-routable IP address to block malware C2 callbacks?",
      options: [
        "DNS Sinkholing",
        "DNS Zone Transfer",
        "Split-Horizon DNS",
        "Reverse DNS Lookup"
      ],
      answerIndex: 0,
      explanation: "DNS sinkholing resolves known malicious domains to an internal sinkhole server, severing C2 communication and identifying infected hosts."
    },
    {
      id: "sec-126",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which digital forensics concept documents every person who handled, transferred, or analyzed physical or digital evidence from seizure to courtroom?",
      options: [
        "Chain of Custody",
        "Order of Volatility",
        "Legal Hold",
        "Data Retention Schedule"
      ],
      answerIndex: 0,
      explanation: "Chain of custody logs establish accountability and prove evidence was never tampered with or left unattended."
    },
    {
      id: "sec-127",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which directive suspends normal automated data deletion and backup rotation policies when litigation or a regulatory investigation is anticipated?",
      options: [
        "Legal Hold",
        "Right to Erasure",
        "Data Minimization",
        "Acceptable Use Policy"
      ],
      answerIndex: 0,
      explanation: "A legal hold preserves all relevant emails, logs, and files to prevent spoliation of evidence during legal proceedings."
    },
    {
      id: "sec-128",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which vulnerability classification framework assigns standardized names to known software flaws (such as CVE-2026-12345)?",
      options: [
        "CVE (Common Vulnerabilities and Exposures)",
        "CVSS (Common Vulnerability Scoring System)",
        "CWE (Common Weakness Enumeration)",
        "CPE (Common Platform Enumeration)"
      ],
      answerIndex: 0,
      explanation: "CVE assigns unique public identifiers to specific vulnerabilities, while CWE categorizes the underlying software weakness type."
    },
       {
      id: "sec-129",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for unencrypted FTP control commands:",
      answers: ["21"],
      explanation: "FTP uses TCP port 21 for control commands and TCP port 20 for active-mode data transfers."
    },
    {
      id: "sec-130",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for standard unencrypted SMTP mail routing between servers:",
      answers: ["25"],
      explanation: "SMTP relays email messages between mail servers over TCP port 25."
    },
    {
      id: "sec-131",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for unencrypted POP3 email retrieval:",
      answers: ["110"],
      explanation: "Plaintext POP3 downloads email over TCP port 110 (encrypted POP3S uses TCP port 995)."
    },
    {
      id: "sec-132",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for unencrypted IMAP email access:",
      answers: ["143"],
      explanation: "Plaintext IMAP operates over TCP port 143 (encrypted IMAPS uses TCP port 993)."
    },
    {
      id: "sec-133",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by DHCP servers to listen for client discovery broadcasts:",
      answers: ["67"],
      explanation: "DHCP servers listen on UDP port 67 and clients receive responses on UDP port 68."
    },
    {
      id: "sec-134",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which authentication protocol uses a symmetric key, three-way challenge-response handshake, and avoids transmitting plaintext passwords over the wire?",
      options: [
        "CHAP (Challenge-Handshake Authentication Protocol)",
        "PAP (Password Authentication Protocol)",
        "Telnet",
        "HTTP Basic Auth"
      ],
      answerIndex: 0,
      explanation: "CHAP authenticates peers using periodic cryptographic challenges without ever sending the password across the link."
    },
    {
      id: "sec-135",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "In Kerberos authentication, which ticket is issued by the Key Distribution Center (KDC) after initial login and later used to request access to specific application servers?",
      options: [
        "TGT (Ticket-Granting Ticket)",
        "CRL (Certificate Revocation List)",
        "SAML Assertion",
        "Session Cookie"
      ],
      answerIndex: 0,
      explanation: "The Authentication Service issues a TGT, which the client presents to the Ticket-Granting Service (TGS) to obtain service tickets."
    },
    {
      id: "sec-136",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which IAM practice automatically provisions, updates, and deprovisions user accounts across SaaS applications when an employee is hired, promoted, or terminated in HR?",
      options: [
        "Identity Lifecycle Management (SCIM)",
        "Credential Stuffing",
        "Privilege Escalation",
        "Password Spraying"
      ],
      answerIndex: 0,
      explanation: "Automated identity lifecycle management (often using SCIM) prevents orphaned accounts when employees leave or change roles."
    },
    {
      id: "sec-137",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker compromises a legitimate user's browser session cookie over an unencrypted Wi-Fi network and replays it to impersonate the user without knowing their password. Which attack is this?",
      options: [
        "Session Hijacking (Sidejacking)",
        "SQL Injection",
        "Buffer Overflow",
        "DNS Amplification"
      ],
      answerIndex: 0,
      explanation: "Session hijacking steals an active session token; HTTPS and the `Secure` and `HttpOnly` cookie flags mitigate it."
    },
    {
      id: "sec-138",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which vulnerability occurs when a program writes more data into a fixed-length memory allocation than it can hold, overwriting adjacent memory and potentially executing arbitrary code?",
      options: [
        "Buffer Overflow",
        "Directory Traversal",
        "Cross-Site Scripting",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "Buffer overflows corrupt adjacent stack or heap memory; ASLR, DEP/NX, and memory-safe languages help prevent exploitation."
    },
    {
      id: "sec-139",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which operating system memory protection randomizes the locations of stack, heap, and libraries in address space so exploits cannot jump to predictable memory addresses?",
      options: [
        "ASLR (Address Space Layout Randomization)",
        "Secure Boot",
        "BitLocker",
        "UAC (User Account Control)"
      ],
      answerIndex: 0,
      explanation: "ASLR randomizes memory layout on each execution, breaking hardcoded return addresses used in buffer overflow exploits."
    },
    {
      id: "sec-140",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which malware category disguises itself as legitimate software (such as a free PDF utility or system updater) to trick users into installing it manually?",
      options: [
        "Trojan Horse",
        "Worm",
        "Logic Bomb",
        "Boot Sector Virus"
      ],
      answerIndex: 0,
      explanation: "A Trojan relies on social engineering by masquerading as useful software rather than self-replicating like a worm."
    },
    {
      id: "sec-141",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which malware type self-replicates across networks automatically by exploiting unpatched vulnerabilities without requiring user interaction?",
      options: [
        "Worm",
        "Trojan",
        "Spyware",
        "Adware"
      ],
      answerIndex: 0,
      explanation: "Worms spread autonomously from host to host over network connections without needing a human to open a file."
    },
    {
      id: "sec-142",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "A disgruntled developer embeds hidden code inside a payroll application scheduled to wipe database tables 90 days after their account is disabled. What is this called?",
      options: [
        "Logic Bomb",
        "Rootkit",
        "Keylogger",
        "Ransomware"
      ],
      answerIndex: 0,
      explanation: "A logic bomb lies dormant until a specific trigger condition—such as a date, event, or account removal—executes the payload."
    },
    {
      id: "sec-143",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which stealth malware modifies OS kernel structures or bootloader components to hide processes, files, and network connections from administrators and antivirus tools?",
      options: [
        "Rootkit",
        "Adware",
        "Bloatware",
        "Screen Scraper"
      ],
      answerIndex: 0,
      explanation: "Kernel and boot-level rootkits subvert low-level OS APIs to conceal their presence; Secure Boot and offline remediation help counter them."
    },
      {
      id: "sec-144",
      domain: "Network Security",
      type: "mc",
      prompt: "Which network attack floods a target server with half-open TCP connection requests while spoofing source IP addresses to exhaust the server's connection state table?",
      options: [
        "SYN Flood",
        "Smurf Attack",
        "ARP Spoofing",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "A SYN flood leaves TCP handshakes incomplete (SYN -> SYN-ACK without final ACK), exhausting server backlog queues; SYN cookies mitigate it."
    },
    {
      id: "sec-145",
      domain: "Network Security",
      type: "mc",
      prompt: "Which DDoS technique sends small spoofed UDP queries to open DNS resolvers or NTP servers so that much larger responses flood the victim's IP address?",
      options: [
        "Reflection and Amplification Attack",
        "BGP Route Flap",
        "VLAN Hopping",
        "Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Amplification attacks abuse connectionless UDP protocols where a tiny spoofed request triggers a massive reply directed at the target."
    },
    {
      id: "sec-146",
      domain: "Network Security",
      type: "mc",
      prompt: "Which security appliance or cloud service decrypts, inspects, and re-encrypts outbound employee web traffic to enforce URL filtering and block malware downloads?",
      options: [
        "SWG (Secure Web Gateway) with TLS Inspection",
        "Layer 2 Unmanaged Switch",
        "NTP Stratum Server",
        "DHCP Relay Agent"
      ],
      answerIndex: 0,
      explanation: "A Secure Web Gateway acts as a forward proxy that inspects outbound HTTP/HTTPS traffic for policy violations and malicious payloads."
    },
    {
      id: "sec-147",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless encryption protocol introduced CCMP (AES-based encryption) to replace the vulnerable TKIP protocol used in original WPA?",
      options: [
        "WPA2",
        "WEP",
        "WPS",
        "RADIUS"
      ],
      answerIndex: 0,
      explanation: "WPA2 standardized AES-CCMP for strong wireless confidentiality and integrity, replacing RC4-based WEP and TKIP."
    },
    {
      id: "sec-148",
      domain: "Network Security",
      type: "mc",
      prompt: "In an enterprise Wi-Fi deployment using WPA3-Enterprise, which protocol handles user authentication against an internal directory via a RADIUS server?",
      options: [
        "802.1X / EAP (e.g., EAP-TLS or PEAP)",
        "Pre-Shared Key (PSK)",
        "Captive Portal HTTP",
        "WPS PIN"
      ],
      answerIndex: 0,
      explanation: "Enterprise Wi-Fi uses 802.1X with Extensible Authentication Protocol (EAP) so each user authenticates with unique credentials or certificates."
    },
    {
      id: "sec-149",
      domain: "Architecture & Resilience",
      type: "mc",
      prompt: "Which disaster recovery site option provides a pre-configured facility with power, cooling, and network connectivity, but requires hardware and backups to be installed before operations resume?",
      options: [
        "Cold Site",
        "Hot Site",
        "Warm Site",
        "Mobile Recovery Trailer"
      ],
      answerIndex: 0,
      explanation: "A cold site has basic utilities and floor space ready at low cost, whereas a warm site has partial hardware and a hot site mirrors live operations."
    },
    {
      id: "sec-150",
      domain: "Architecture & Resilience",
      type: "mc",
      prompt: "Which RAID level stripes data across at least three disks with distributed parity so the array survives any single drive failure without data loss?",
      options: [
        "RAID 5",
        "RAID 0",
        "RAID 1",
        "JBOD"
      ],
      answerIndex: 0,
      explanation: "RAID 5 uses block-level striping with distributed parity across 3+ disks to tolerate one disk failure (RAID 0 has zero fault tolerance)."
    },
    {
      id: "sec-151",
      domain: "Architecture & Resilience",
      type: "mc",
      prompt: "Which high-availability load balancing method routes incoming client requests to whichever backend server currently has the fewest active open connections?",
      options: [
        "Least Connections",
        "Round Robin",
        "Static IP Pinning",
        "Random Drop"
      ],
      answerIndex: 0,
      explanation: "Least Connections dynamically distributes traffic to the least burdened server, preventing overload when session lengths vary."
    },
    {
      id: "sec-152",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which HTTP response header prevents a browser from rendering a web page inside an `<iframe>` on another domain, blocking clickjacking attacks?",
      options: [
        "X-Frame-Options / Content-Security-Policy (frame-ancestors)",
        "Strict-Transport-Security (HSTS)",
        "Access-Control-Allow-Origin",
        "Cache-Control: no-store"
      ],
      answerIndex: 0,
      explanation: "Setting `X-Frame-Options: DENY` or CSP `frame-ancestors 'none'` prevents attackers from embedding your site in transparent frames."
    },
    {
      id: "sec-153",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which HTTP response header instructs browsers to connect to a website exclusively over HTTPS for a specified duration, preventing SSL stripping downgrades?",
      options: [
        "Strict-Transport-Security (HSTS)",
        "X-Content-Type-Options",
        "Referrer-Policy",
        "ETag"
      ],
      answerIndex: 0,
      explanation: "HSTS forces browsers to automatically upgrade all HTTP requests for that domain to HTTPS."
    },
    {
      id: "sec-154",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which secure coding practice defends against Cross-Site Request Forgery (CSRF) on state-changing web forms?",
      options: [
        "Anti-CSRF Synchronizer Tokens and SameSite=Strict/Lax cookies",
        "Disabling TLS 1.3",
        "Storing passwords in localStorage",
        "Using GET requests for password resets"
      ],
      answerIndex: 0,
      explanation: "Unpredictable per-session CSRF tokens and `SameSite` cookie attributes prevent unauthorized cross-origin state-changing requests."
    },
    {
      id: "sec-155",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which endpoint hardening mechanism blocks unauthorized executables and scripts from running unless they appear on an approved cryptographic hash or publisher list?",
      options: [
        "Application Allowlisting",
        "Disk Defragmentation",
        "System Restore",
        "Screensaver Lock"
      ],
      answerIndex: 0,
      explanation: "Application allowlisting enforces a default-deny execution policy so unknown malware binaries cannot launch."
    },
    {
      id: "sec-156",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which compliance standard governs the secure handling, storage, and transmission of cardholder payment data for merchants and processors?",
      options: [
        "PCI DSS",
        "HIPAA",
        "FERPA",
        "GLBA"
      ],
      answerIndex: 0,
      explanation: "The Payment Card Industry Data Security Standard (PCI DSS) mandates technical and operational controls for organizations handling credit card data."
    },
    {
      id: "sec-157",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which security audit report evaluates a cloud or SaaS service organization's internal controls over security, availability, and confidentiality over an observation period?",
      options: [
        "SOC 2 Type II",
        "SOC 1 Type I",
        "ISO 9001",
        "NIST SP 800-37"
      ],
      answerIndex: 0,
      explanation: "SOC 2 Type II tests both the design and operating effectiveness of Trust Services Criteria controls over a 6-to-12-month window."
    },
    {
      id: "sec-158",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which document serves as a non-binding expression of shared intent or partnership between two organizations before a formal legally binding contract is signed?",
      options: [
        "MOU (Memorandum of Understanding)",
        "SLA (Service Level Agreement)",
        "MSA (Master Services Agreement)",
        "BPA (Business Partnership Agreement)"
      ],
      answerIndex: 0,
      explanation: "An MOU outlines mutual goals and cooperation terms without creating enforceable financial obligations."
    },
    {
      id: "sec-159",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP/TCP port number used by NetBIOS Name Service (NBNS):",
      answers: ["137"],
      explanation: "NetBIOS Name Service operates on port 137 (Datagram Service uses 138, Session Service uses 139)."
    },
    {
      id: "sec-160",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used by Oracle Database listener connections:",
      answers: ["1521"],
      explanation: "Oracle Net Listener listens on TCP port 1521 by default."
    },
    {
      id: "sec-161",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP/UDP port number used by SIP (Session Initiation Protocol) for unencrypted VoIP signaling:",
      answers: ["5060"],
      explanation: "Standard SIP signaling uses port 5060, while encrypted SIPS (SIP over TLS) uses TCP port 5061."
    },
    {
      id: "sec-162",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by IKE (Internet Key Exchange) for IPsec VPN negotiation:",
      answers: ["500"],
      explanation: "IKE negotiates IPsec Security Associations over UDP port 500 (and UDP 4500 when NAT-Traversal is active)."
    },
    {
      id: "sec-163",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for MQTT over TLS (IoT messaging):",
      answers: ["8883"],
      explanation: "Encrypted MQTT uses TCP port 8883, whereas unencrypted MQTT uses TCP port 1883."
    },
    {
      id: "sec-164",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An enterprise deploys an autonomous AI coding agent with direct write access to production repositories and cloud IAM roles. Which risk occurs if an attacker hijacks the agent's context to execute unauthorized destructive API calls?",
      options: [
        "Excessive Agency / Agentic Tool Abuse",
        "ARP Cache Poisoning",
        "Bluejacking",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "Excessive agency happens when an AI agent is granted overly broad permissions or unverified tool execution without human-in-the-loop approval."
    },
    {
      id: "sec-165",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which defensive guardrail inspects both user inputs and LLM outputs in real time to block jailbreak patterns, toxic content, and PII leakage?",
      options: [
        "AI Guardrails / LLM Firewall",
        "Spanning Tree Protocol (STP)",
        "Port Mirroring (SPAN)",
        "RAID 1 Mirroring"
      ],
      answerIndex: 0,
      explanation: "LLM guardrails filter incoming prompts for injection attempts and redact sensitive data from generated responses."
    },
    {
      id: "sec-166",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which software-defined perimeter concept hides internal applications behind an identity-aware proxy so unauthenticated users cannot even see or scan the server's IP port?",
      options: [
        "ZTNA (Zero Trust Network Access)",
        "Legacy Split-Tunnel VPN",
        "Public DMZ Port Forwarding",
        "Anonymous FTP"
      ],
      answerIndex: 0,
      explanation: "ZTNA authenticates user identity and device posture before brokering per-application access, keeping resources dark to unauthorized scanners."
    },
    {
      id: "sec-167",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which security control places an intermediate hardened server inside a network boundary that administrators must SSH or RDP into first before accessing sensitive production systems?",
      options: [
        "Jump Server (Bastion Host)",
        "Honeypot",
        "RADIUS Proxy",
        "DHCP Relay"
      ],
      answerIndex: 0,
      explanation: "A hardened jump host centralizes, monitors, and restricts administrative access into isolated network zones."
    },
    {
      id: "sec-168",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which IAM security practice discovers and disables forgotten user accounts belonging to former employees or contractors that were never removed?",
      options: [
        "Access Recertification / Account Auditing",
        "Credential Stuffing",
        "Key Escrow",
        "Split Tunneling"
      ],
      answerIndex: 0,
      explanation: "Periodic access reviews and automated offboarding eliminate orphaned accounts that attackers frequently target."
    },
    {
      id: "sec-169",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which authentication factor category does a behavioral keystroke dynamics profile or gait recognition sensor represent?",
      options: [
        "Something You Do (Behavioral Biometrics)",
        "Something You Know",
        "Something You Have",
        "Somewhere You Are"
      ],
      answerIndex: 0,
      explanation: "Behavioral biometrics verify unique user patterns such as typing rhythm, mouse movement, or walking gait."
    },
    {
      id: "sec-170",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "In biometric authentication systems, what is the point where the False Acceptance Rate (FAR) equals the False Rejection Rate (FRR)?",
      options: [
        "CER (Crossover Error Rate / Equal Error Rate)",
        "MTTR (Mean Time to Recover)",
        "ARO (Annualized Rate of Occurrence)",
        "TTL (Time to Live)"
      ],
      answerIndex: 0,
      explanation: "A lower Crossover Error Rate (CER) indicates higher overall accuracy in a biometric authentication system."
    },
    {
      id: "sec-171",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which asymmetric encryption algorithm relies on the mathematical difficulty of factoring the product of two large prime numbers?",
      options: [
        "RSA",
        "ECC (Elliptic Curve Cryptography)",
        "AES-256",
        "ChaCha20"
      ],
      answerIndex: 0,
      explanation: "RSA security is based on prime factorization, whereas ECC relies on the elliptic-curve discrete logarithm problem."
    },
    {
      id: "sec-172",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which high-speed stream cipher is frequently paired with Poly1305 in TLS 1.3 to provide fast authenticated encryption on mobile devices lacking hardware AES acceleration?",
      options: [
        "ChaCha20-Poly1305",
        "RC4-MD5",
        "DES-ECB",
        "Blowfish"
      ],
      answerIndex: 0,
      explanation: "ChaCha20-Poly1305 is a modern AEAD cipher suite in TLS 1.3 prized for speed and constant-time resistance to cache-timing attacks."
    },
    {
      id: "sec-173",
      domain: "Cryptography",
      type: "mc",
      prompt: "What happens when a digital certificate is added to a Certificate Revocation List (CRL) or marked revoked in OCSP?",
      options: [
        "Clients reject the certificate as untrusted even though its expiration date has not passed yet",
        "The certificate's validity period is automatically extended by one year",
        "The private key is published publicly on DNS",
        "The certificate downgrades from TLS 1.3 to SSLv3"
      ],
      answerIndex: 0,
      explanation: "Revocation invalidates a compromised or misissued certificate immediately prior to its scheduled expiration date."
    },
     {
      id: "sec-174",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which process converts raw log entries from firewalls, Windows endpoints, and cloud APIs into standardized field names (such as `src_ip` and `user`) inside a SIEM?",
      options: [
        "Log Normalization / Parsing",
        "Log Sinkholing",
        "Data Tokenization",
        "Packet Fragmentation"
      ],
      answerIndex: 0,
      explanation: "Log normalization maps disparate vendor log formats into a unified schema so correlation rules can query across all sources."
    },
    {
      id: "sec-175",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which security testing exercise pits an internal defensive team (Blue Team) against a simulated adversary team (Red Team) while a neutral team (White Team) observes and scores?",
      options: [
        "Purple Team / Full-Scope Adversarial Exercise",
        "Tabletop Walkthrough",
        "Static Code Audit",
        "Compliance Checklist Review"
      ],
      answerIndex: 0,
      explanation: "Collaborative Red/Blue/White exercises test real-world detection and response capabilities under realistic attack pressure."
    },
    {
      id: "sec-176",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which vulnerability scoring metric measures the intrinsic technical severity of a flaw (such as attack vector, complexity, and CIA impact) before considering environment or temporal factors?",
      options: [
        "CVSS Base Score",
        "CVSS Environmental Score",
        "ALE (Annualized Loss Expectancy)",
        "RPO (Recovery Point Objective)"
      ],
      answerIndex: 0,
      explanation: "The CVSS Base metric group captures the constant technical characteristics of a vulnerability independent of where it is deployed."
    },
    {
      id: "sec-177",
      domain: "Security Operations",
      type: "mc",
      prompt: "During incident response, which phase focuses on removing malware binaries, closing exploited backdoors, and resetting compromised credentials before restoring systems to production?",
      options: [
        "Eradication",
        "Preparation",
        "Detection and Analysis",
        "Lessons Learned"
      ],
      answerIndex: 0,
      explanation: "Eradication eliminates the root cause and attacker artifacts from the environment after containment is achieved."
    },
    {
      id: "sec-178",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which threat intelligence feed format delivers real-time indicators of compromise (malicious IPs, file hashes, domains) directly into a firewall or SIEM for automated blocking?",
      options: [
        "Automated IOC / Threat Intelligence Feed (STIX/TAXII)",
        "Annual Financial Audit Report",
        "Acceptable Use Policy PDF",
        "Network Topology Diagram"
      ],
      answerIndex: 0,
      explanation: "Machine-readable threat intelligence feeds allow security tools to automatically ingest and alert on known malicious observables."
    },
    {
      id: "sec-179",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "An organization evaluates a low-likelihood, low-impact risk and formally documents executive sign-off to live with the risk because mitigation costs exceed potential losses. Which strategy is this?",
      options: [
        "Risk Acceptance",
        "Risk Avoidance",
        "Risk Transference",
        "Risk Mitigation"
      ],
      answerIndex: 0,
      explanation: "Risk acceptance acknowledges a risk within appetite limits without implementing new controls, backed by formal management approval."
    },
    {
      id: "sec-180",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which risk assessment approach uses descriptive ratings (such as High, Medium, Low) based on expert judgment and impact matrices rather than exact dollar figures?",
      options: [
        "Qualitative Risk Analysis",
        "Quantitative Risk Analysis",
        "Monte Carlo Financial Simulation",
        "SLE/ALE Actuarial Modeling"
      ],
      answerIndex: 0,
      explanation: "Qualitative analysis ranks risks using subjective scales (Low/Medium/High), whereas quantitative analysis uses monetary values and probabilities."
    },
    {
      id: "sec-181",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which security governance artifact defines mandatory, high-level rules set by executive leadership (such as 'All laptops must use full-disk encryption')?",
      options: [
        "Security Policy",
        "Step-by-Step Standard Operating Procedure (SOP)",
        "Optional Best-Practice Guideline",
        "Firewall Rule Comment"
      ],
      answerIndex: 0,
      explanation: "Policies establish mandatory high-level organizational mandates, whereas standards, procedures, and guidelines define implementation details."
    },
    {
      id: "sec-182",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which privacy principle requires organizations to collect and retain only the minimum amount of personal data strictly necessary to fulfill a stated business purpose?",
      options: [
        "Data Minimization",
        "Data Maximization",
        "Data Replication",
        "Data Federation"
      ],
      answerIndex: 0,
      explanation: "Data minimization reduces breach exposure and regulatory liability by avoiding unnecessary collection or hoarding of PII."
    },
    {
      id: "sec-183",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which regulatory concept governs where personal or financial data must physically reside and be processed based on national or regional laws (such as EU citizen data staying inside the EEA)?",
      options: [
        "Data Sovereignty / Data Residency",
        "Data Deduplication",
        "Data Striping",
        "Data Normalization"
      ],
      answerIndex: 0,
      explanation: "Data sovereignty subjects stored data to the laws and jurisdiction of the country or region where the servers are located."
    },
    {
      id: "sec-184",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which software security practice runs untrusted applications or suspicious email attachments inside an isolated, restricted virtual environment to observe their behavior safely?",
      options: [
        "Sandboxing",
        "Overclocking",
        "Load Balancing",
        "Port Forwarding"
      ],
      answerIndex: 0,
      explanation: "Sandboxing isolates execution from the host operating system so malicious behavior can be analyzed or blocked without risking infection."
    },
    {
      id: "sec-185",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which mobile security capability allows an administrator to lock, locate, or erase corporate data on a lost or stolen employee smartphone remotely?",
      options: [
        "MDM (Mobile Device Management) Remote Wipe",
        "NFC Pairing",
        "Bluetooth Tethering",
        "Split DNS"
      ],
      answerIndex: 0,
      explanation: "MDM platforms enforce device policies, encryption, and selective or full remote wipe commands for lost mobile endpoints."
    },
    {
      id: "sec-186",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which hardware firmware security feature verifies cryptographic signatures of the bootloader and OS kernel at startup to prevent rootkits from loading before the OS?",
      options: [
        "UEFI Secure Boot",
        "PXE Network Boot",
        "Legacy BIOS POST",
        "Wake-on-LAN"
      ],
      answerIndex: 0,
      explanation: "Secure Boot checks digital signatures against trusted keys stored in UEFI firmware, blocking unauthorized bootloaders or bootkits."
    },
    {
      id: "sec-187",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which software bill artifact lists every open-source library, dependency, and component version compiled into an application to simplify supply-chain vulnerability tracking?",
      options: [
        "SBOM (Software Bill of Materials)",
        "SLA (Service Level Agreement)",
        "SOW (Statement of Work)",
        "SOP (Standard Operating Procedure)"
      ],
      answerIndex: 0,
      explanation: "An SBOM provides a complete inventory of third-party software components so teams can immediately tell if a new CVE affects their apps."
    },
    {
      id: "sec-188",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by DHCP clients to receive IP address assignments from a DHCP server:",
      answers: ["68"],
      explanation: "DHCP servers listen on UDP port 67 and send replies to DHCP clients on UDP port 68."
    },
      {
      id: "sec-189",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for HTTP over an explicit proxy or alternate web server (HTTP-Alt):",
      answers: ["8080"],
      explanation: "TCP port 8080 is commonly used for HTTP web proxies, Tomcat servers, and alternate web services."
    },
    {
      id: "sec-190",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for BGP (Border Gateway Protocol) internet routing:",
      answers: ["179"],
      explanation: "BGP peers establish routing sessions over TCP port 179."
    },
    {
      id: "sec-191",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used for L2TP (Layer 2 Tunneling Protocol):",
      answers: ["1701"],
      explanation: "L2TP uses UDP port 1701 for tunnel setup and is typically paired with IPsec for encryption."
    },
    {
      id: "sec-192",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used for RADIUS accounting logs:",
      answers: ["1813"],
      explanation: "RADIUS uses UDP port 1812 for authentication/authorization and UDP port 1813 for accounting records."
    },
    {
      id: "sec-193",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for FTP active-mode data transfers:",
      answers: ["20"],
      explanation: "FTP uses TCP port 21 for control commands and TCP port 20 for active-mode data streams."
    },
    {
      id: "sec-194",
      domain: "Network Security",
      type: "mc",
      prompt: "Which network design principle prevents traffic from two separate client VLANs from crossing each other at Layer 2 unless explicitly routed through a firewall?",
      options: [
        "VLAN Segmentation with Inter-VLAN ACLs",
        "Hub Bridging",
        "Promiscuous Port Mirroring",
        "Flat Subnetting"
      ],
      answerIndex: 0,
      explanation: "VLANs isolate Layer 2 broadcast domains, forcing inter-VLAN traffic through a Layer 3 firewall or router ACL."
    },
    {
      id: "sec-195",
      domain: "Network Security",
      type: "mc",
      prompt: "Which IPsec mode encrypts the ENTIRE original IP packet (including the original IP header) and encapsulates it inside a new IP header for site-to-site VPN gateways?",
      options: [
        "Tunnel Mode",
        "Transport Mode",
        "Split Mode",
        "Bridge Mode"
      ],
      answerIndex: 0,
      explanation: "IPsec Tunnel Mode encrypts the full original IP packet and adds a new outer IP header, making it standard for site-to-site VPNs."
    },
    {
      id: "sec-196",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless attack exploits a flaw in the Wi-Fi Protected Setup (WPS) 8-digit PIN authentication mechanism to recover the WPA2 passphrase in hours?",
      options: [
        "WPS PIN Brute-Force (Reaver/Pixie Dust)",
        "Evil Twin Captive Portal",
        "Bluetooth Bluebugging",
        "RFID Skimming"
      ],
      answerIndex: 0,
      explanation: "WPS splits an 8-digit PIN into two halves validated separately, allowing offline/online brute-force recovery; disabling WPS mitigates it."
    },
    {
      id: "sec-197",
      domain: "Network Security",
      type: "mc",
      prompt: "Which device or sensor sits passively on a network TAP or SPAN port to inspect traffic copies and raise alerts without sitting inline to block packets?",
      options: [
        "NIDS (Network Intrusion Detection System)",
        "NIPS (Network Intrusion Prevention System)",
        "Inline WAF",
        "Reverse Proxy"
      ],
      answerIndex: 0,
      explanation: "An out-of-band NIDS monitors mirrored traffic passively to detect threats without adding latency or single-point-of-failure risk."
    },
    {
      id: "sec-198",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker compromises a legitimate user's mobile phone number by convincing a wireless carrier to port the number to an attacker-controlled SIM card so they can intercept SMS 2FA codes. What is this attack?",
      options: [
        "SIM Swapping",
        "Bluesnarfing",
        "Juice Jacking",
        "Evil Twin"
      ],
      answerIndex: 0,
      explanation: "SIM swapping hijacks SMS-based authentication codes and calls; phishing-resistant MFA or authenticator apps prevent it."
    },
    {
      id: "sec-199",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which physical/hardware attack uses a compromised public USB charging station to install malware or extract data from an unlocked smartphone over the USB data pins?",
      options: [
        "Juice Jacking",
        "Shoulder Surfing",
        "Tailgating",
        "Dumpster Diving"
      ],
      answerIndex: 0,
      explanation: "Juice jacking abuses malicious USB charging kiosks; USB data blockers ('charge-only' cables) prevent data transfer."
    },
    {
      id: "sec-200",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "An attacker sends targeted spear-phishing emails impersonating a company's CEO to trick the CFO into wiring funds to a fraudulent overseas account. What is this specific scam?",
      options: [
        "Whaling / Business Email Compromise (BEC)",
        "Vishing",
        "Watering Hole",
        "Typosquatting"
      ],
      answerIndex: 0,
      explanation: "Whaling targets senior executives (C-suite), often combined with Business Email Compromise (BEC) to authorize fraudulent transfers."
    },
    {
      id: "sec-201",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which vulnerability occurs when a web application trusts user-supplied URL parameters to redirect visitors to an arbitrary external phishing domain (`?next=https://evil.test`)?",
      options: [
        "Open Redirect",
        "SQL Injection",
        "Buffer Overflow",
        "ARP Spoofing"
      ],
      answerIndex: 0,
      explanation: "Open redirects abuse a trusted domain's URL structure to forward victims seamlessly to malicious external sites."
    },
    {
      id: "sec-202",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An organization fine-tunes an internal LLM on confidential HR salaries and legal memos without output filtering, allowing regular employees to query sensitive facts memorized by the model. Which risk is this?",
      options: [
        "Sensitive Information Disclosure / Training Data Memorization",
        "SYN Flood",
        "DNS Amplification",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "LLMs trained or fine-tuned on sensitive records without access controls or output redaction can leak confidential training data."
    },
    {
      id: "sec-203",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which password policy practice checks newly chosen user passwords against a database of millions of previously breached credentials rather than forcing arbitrary 60-day resets?",
      options: [
        "Banned Password List Screening (NIST SP 800-63B)",
        "Cleartext Password Storage",
        "Shared Service Accounts",
        "Anonymous Guest Logins"
      ],
      answerIndex: 0,
      explanation: "Modern NIST guidelines favor long passphrases screened against known breached password lists over frequent forced rotations."
    },
    {
      id: "sec-204",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which PKI role validates the identity of certificate applicants before instructing the Certificate Authority (CA) to issue a digital certificate?",
      options: [
        "Registration Authority (RA)",
        "Certificate Revocation List (CRL)",
        "Key Escrow Agent",
        "DHCP Relay"
      ],
      answerIndex: 0,
      explanation: "The Registration Authority (RA) verifies applicant identity and handles enrollment requests on behalf of the CA."
    },
    {
      id: "sec-205",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which TLS certificate type secures multiple unrelated domain names (such as `example.com`, `portal.example.org`, and `mail.example.net`) within a single certificate?",
      options: [
        "SAN (Subject Alternative Name) Certificate",
        "Self-Signed Root Certificate",
        "Code Signing Certificate",
        "Client Authentication Smartcard Cert"
      ],
      answerIndex: 0,
      explanation: "SAN certificates list multiple distinct hostnames or FQDNs inside the Subject Alternative Name extension."
    },
    {
      id: "sec-206",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which TLS certificate type uses an asterisk (`*.example.com`) to secure unlimited first-level subdomains under a single base domain?",
      options: [
        "Wildcard Certificate",
        "Extended Validation (EV) Single-Domain Cert",
        "Code Signing Certificate",
        "Object Signing Certificate"
      ],
      answerIndex: 0,
      explanation: "A wildcard certificate covers `*.example.com` (such as `https://example.com` and `https://example.com`) with one key pair."
    },
    {
      id: "sec-207",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic mechanism splits a master recovery key into multiple shares distributed among different executives so no single person can decrypt archived data alone?",
      options: [
        "Key Escrow / M-of-N Split Knowledge",
        "Salting",
        "Steganography",
        "Certificate Stapling"
      ],
      answerIndex: 0,
      explanation: "M-of-N key escrow requires a threshold number of custodians to combine key shares before recovering encrypted keys."
    },
    {
      id: "sec-208",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic primitive ensures that modifying even a single bit of a 10 GB ISO image produces a completely different fixed-length output fingerprint (Avalanche Effect)?",
      options: [
        "Cryptographic Hash Function (e.g., SHA-256)",
        "Base64 Encoding",
        "Symmetric Stream Cipher",
        "XOR Masking"
      ],
      answerIndex: 0,
      explanation: "Cryptographic hash functions are deterministic, one-way, collision-resistant, and exhibit the avalanche effect."
    },
    {
      id: "sec-209",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which vulnerability management feed or catalog maintained by CISA tracks software flaws that have confirmed active exploitation in the wild and require urgent federal remediation?",
      options: [
        "KEV (Known Exploited Vulnerabilities) Catalog",
        "OWASP Top 10",
        "MITRE D3FEND Matrix",
        "IANA Port Registry"
      ],
      answerIndex: 0,
      explanation: "CISA's KEV catalog flags CVEs actively leveraged by threat actors so defenders prioritize real-world risk immediately."
    },
    {
      id: "sec-210",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which open-source rule format lets SOC analysts write standardized detection signatures that translate across multiple SIEM platforms (such as Splunk, Elastic, and Sentinel)?",
      options: [
        "Sigma Rules",
        "YARA Rules",
        "Snort Rules",
        "ACL Rules"
      ],
      answerIndex: 0,
      explanation: "Sigma is a generic, vendor-agnostic YAML signature format for SIEM log detections (YARA is for malware files/memory; Snort is for network packets)."
    },
    {
      id: "sec-211",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which pattern-matching rule language is specifically used by malware analysts and EDR tools to identify and classify malicious files based on binary strings and byte sequences?",
      options: [
        "YARA",
        "Sigma",
        "SQL",
        "RegEx CSS"
      ],
      answerIndex: 0,
      explanation: "YARA rules scan files and process memory for specific hexadecimal or text signatures belonging to malware families."
    },
    {
      id: "sec-212",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which incident response document or exercise walks key stakeholders verbally through a simulated breach scenario around a conference table without touching production systems?",
      options: [
        "Tabletop Exercise",
        "Red Team Full-Scope Penetration Test",
        "Live Failover Cutover",
        "Fuzz Testing"
      ],
      answerIndex: 0,
      explanation: "Tabletop exercises test communication plans, decision roles, and playbooks in a low-risk discussion format."
    },
    {
      id: "sec-213",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which security control strips active macros, scripts, and embedded exploits from incoming email attachments by rebuilding clean PDF or Office copies before delivery?",
      options: [
        "CDR (Content Disarm and Reconstruction)",
        "FIM (File Integrity Monitoring)",
        "NAC (Network Access Control)",
        "RAID 5 Striping"
      ],
      answerIndex: 0,
      explanation: "CDR disassembles incoming files, removes executable active content, and reconstructs safe, clean files."
    },
    {
      id: "sec-214",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which third-party risk artifact is a standardized questionnaire (such as SIG or CAIQ) sent to prospective cloud vendors to evaluate their security posture before onboarding?",
      options: [
        "Vendor Security Assessment Questionnaire",
        "Rules of Engagement (RoE)",
        "Chain of Custody Form",
        "Incident Containment Runbook"
      ],
      answerIndex: 0,
      explanation: "Standardized vendor questionnaires assess third-party controls around encryption, access management, and incident response."
    },
    {
      id: "sec-215",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which security governance metric calculates the average time elapsed from when a security incident begins until the SOC detects it?",
      options: [
        "MTTD (Mean Time to Detect)",
        "MTTR (Mean Time to Recover/Respond)",
        "MTBF (Mean Time Between Failures)",
        "RPO (Recovery Point Objective)"
      ],
      answerIndex: 0,
      explanation: "MTTD measures detection speed, while MTTR measures how quickly the team contains and recovers from the incident."
    },
    {
      id: "sec-216",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which physical security control uses an interlocking two-door vestibule where the first door must close and lock before the second door opens to prevent tailgating?",
      options: [
        "Access Control Vestibule (Mantrap)",
        "Bollard",
        "Turnstile",
        "Faraday Cage"
      ],
      answerIndex: 0,
      explanation: "An access control vestibule traps unauthorized followers between two doors until identity verification succeeds."
    },
    {
      id: "sec-217",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which physical security enclosure blocks electromagnetic and radio-frequency signals from entering or leaving a room, preventing wireless eavesdropping or remote wiping?",
      options: [
        "Faraday Cage",
        "Cable Lock",
        "Bollard",
        "Privacy Screen Filter"
      ],
      answerIndex: 0,
      explanation: "A Faraday cage shields sensitive hardware or forensic devices from Wi-Fi, cellular, Bluetooth, and RF signals."
    },
    {
      id: "sec-218",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used by RDP (Remote Desktop Protocol) — quick speed check:",
      answers: ["3389"],
      explanation: "RDP operates on port 3389 by default."
    },
       {
      id: "sec-219",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker reconstructs sensitive facial images or medical attributes of individuals from a machine learning model's output confidence scores alone. Which privacy attack is this?",
      options: [
        "Model Inversion Attack",
        "Data Poisoning",
        "ARP Spoofing",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Model inversion abuses API query outputs to infer or reconstruct private features belonging to the training dataset."
    },
    {
      id: "sec-220",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which defensive technique adds calibrated mathematical noise to datasets or model outputs so individual records cannot be identified while preserving aggregate analytics?",
      options: [
        "Differential Privacy",
        "Base64 Encoding",
        "Split Tunneling",
        "Port Security"
      ],
      answerIndex: 0,
      explanation: "Differential privacy injects statistical noise to protect individual privacy against membership inference and reconstruction attacks."
    },
    {
      id: "sec-221",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which security risk occurs when an organization's developers unknowingly embed unvetted third-party AI foundation models containing hidden backdoor triggers (`trojanized weights`)?",
      options: [
        "AI Model Supply Chain Compromise",
        "VLAN Hopping",
        "DNS Cache Poisoning",
        "Smurf Attack"
      ],
      answerIndex: 0,
      explanation: "Downloading pre-trained weights from untrusted model repositories introduces supply chain risks such as embedded backdoors or serialized code execution."
    },
    {
      id: "sec-222",
      domain: "Architecture & Cloud Security",
      type: "mc",
      prompt: "Which cloud security posture tool continuously audits AWS, Azure, and GCP accounts for misconfigurations such as public S3 buckets, open security groups, and unencrypted volumes?",
      options: [
        "CSPM (Cloud Security Posture Management)",
        "SIEM",
        "WAF",
        "RADIUS"
      ],
      answerIndex: 0,
      explanation: "CSPM continuously monitors cloud control-plane configurations against compliance benchmarks and alerts on risky drift."
    },
    {
      id: "sec-223",
      domain: "Architecture & Cloud Security",
      type: "mc",
      prompt: "Which cloud workload protection capability scans container images, serverless functions, and virtual machines for runtime threats and vulnerable packages across hybrid environments?",
      options: [
        "CWPP (Cloud Workload Protection Platform)",
        "DHCP Snooping",
        "NAC",
        "KVM"
      ],
      answerIndex: 0,
      explanation: "CWPP secures cloud compute workloads (VMs, containers, and serverless functions) across build and runtime stages."
    },
    {
      id: "sec-224",
      domain: "Architecture & Cloud Security",
      type: "mc",
      prompt: "Which container security best practice prevents a compromised application inside a Docker container from gaining full root control over the underlying Linux host kernel?",
      options: [
        "Running containers as non-root users and dropping unnecessary Linux capabilities",
        "Mounting `/var/run/docker.sock` inside every container",
        "Running all containers with `--privileged` mode enabled",
        "Disabling host kernel security modules"
      ],
      answerIndex: 0,
      explanation: "Avoiding privileged mode and running as unprivileged UIDs limits blast radius if an attacker escapes or compromises a container."
    },
    {
      id: "sec-225",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which Active Directory attack occurs when an attacker steals an NTLM password hash from memory and authenticates to other systems without ever cracking the plaintext password?",
      options: [
        "Pass-the-Hash (PtH)",
        "Password Spraying",
        "Credential Stuffing",
        "Phishing"
      ],
      answerIndex: 0,
      explanation: "Pass-the-Hash replays a captured NTLM hash directly into Windows authentication protocols; Credential Guard helps block LSASS hash theft."
    },
    {
      id: "sec-226",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which Windows security feature uses virtualization-based security (VBS) to isolate NTLM hashes and Kerberos tickets inside a protected memory enclave so tools like Mimikatz cannot dump them?",
      options: [
        "Windows Defender Credential Guard",
        "Windows Firewall with Advanced Security",
        "BitLocker To Go",
        "Disk Cleanup"
      ],
      answerIndex: 0,
      explanation: "Credential Guard isolates secrets in a hardware-backed virtual container inaccessible even to local administrators."
    },
    {
      id: "sec-227",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which access control model assigns permissions strictly based on static firewall or router ACL conditions (such as source IP, destination port, or time window) rather than user identity?",
      options: [
        "Rule-Based Access Control",
        "Discretionary Access Control (DAC)",
        "Mandatory Access Control (MAC)",
        "Role-Based Access Control (RBAC)"
      ],
      answerIndex: 0,
      explanation: "Rule-based access control evaluates explicit system-defined rules (like ACLs) regardless of user role."
    },
    {
      id: "sec-228",
      domain: "Network Security",
      type: "mc",
      prompt: "Which IPv6 transition or neighbor discovery attack mirrors ARP spoofing on IPv4 local networks by forging Router Advertisement or Neighbor Advertisement messages?",
      options: [
        "NDP Spoofing (Neighbor Discovery Protocol Poisoning)",
        "BGP Route Hijacking",
        "DNS Zone Transfer",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "IPv6 replaces ARP with NDP; RA Guard and SEND protect against forged neighbor and router advertisements."
    },
    {
      id: "sec-229",
      domain: "Network Security",
      type: "mc",
      prompt: "Which firewall deployment mode operates transparently at Layer 2 without requiring IP address changes on surrounding routers or hosts?",
      options: [
        "Transparent (Bridge) Mode",
        "Routed (Layer 3) Mode",
        "NAT Overload Mode",
        "SOCKS Proxy Mode"
      ],
      answerIndex: 0,
      explanation: "A transparent firewall filters traffic inline at Layer 2 while remaining invisible to Layer 3 routing hops."
    },
    {
      id: "sec-230",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless security feature prevents connected guest Wi-Fi devices on the same access point from communicating directly with one another?",
      options: [
        "Client Isolation (AP Isolation)",
        "WPS Push Button",
        "SSID Broadcast",
        "Channel Bonding"
      ],
      answerIndex: 0,
      explanation: "Client isolation blocks peer-to-peer traffic between wireless clients on the same SSID, ideal for guest networks."
    },
    {
      id: "sec-231",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which security monitoring metric represents legitimate normal activity that was mistakenly flagged as a security incident by a SIEM or IDS rule?",
      options: [
        "False Positive",
        "False Negative",
        "True Positive",
        "True Negative"
      ],
      answerIndex: 0,
      explanation: "A false positive triggers an alert on benign traffic, contributing to SOC alert fatigue if rules are not tuned."
    },
    {
      id: "sec-232",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which security monitoring failure occurs when a real cyberattack bypasses an IDS or antivirus sensor completely without generating any alert?",
      options: [
        "False Negative",
        "False Positive",
        "True Positive",
        "True Negative"
      ],
      answerIndex: 0,
      explanation: "A false negative is the most dangerous detection outcome because an actual intrusion goes unnoticed."
    },
    {
      id: "sec-233",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used for IPsec NAT-Traversal (NAT-T):",
      answers: ["4500"],
      explanation: "IPsec uses UDP port 500 for initial IKE negotiation and switches to UDP port 4500 when NAT-Traversal encapsulates ESP packets."
    },
    {
      id: "sec-234",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for SIPS (SIP over TLS encrypted VoIP signaling):",
      answers: ["5061"],
      explanation: "SIPS encrypts VoIP session setup over TCP port 5061, replacing unencrypted SIP on port 5060."
    },
    {
      id: "sec-235",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for NetBIOS Session Service (legacy Windows file sharing):",
      answers: ["139"],
      explanation: "Legacy SMB over NetBIOS used TCP port 139, whereas modern direct SMB uses TCP port 445."
    },
    {
      id: "sec-236",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for WinRM (Windows Remote Management) over HTTPS:",
      answers: ["5986"],
      explanation: "WinRM uses TCP port 5985 for HTTP and TCP port 5986 for encrypted HTTPS remote management."
    },
    {
      id: "sec-237",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Microsoft Active Directory Global Catalog queries over SSL/TLS:",
      answers: ["3269"],
      explanation: "Active Directory Global Catalog uses TCP port 3268 for plaintext queries and TCP port 3269 for TLS-encrypted queries."
    },
    {
      id: "sec-238",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Docker Engine REST API over TLS:",
      answers: ["2376"],
      explanation: "Docker daemon API uses TCP port 2376 when secured with TLS (and unencrypted TCP 2375 when insecurely exposed)."
    },
    {
      id: "sec-239",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which risk management framework published by NIST organizes cybersecurity activities into six core functions: Govern, Identify, Protect, Detect, Respond, and Recover?",
      options: [
        "NIST CSF 2.0 (Cybersecurity Framework)",
        "PCI DSS v4.0",
        "ISO/IEC 27701",
        "COBIT 5"
      ],
      answerIndex: 0,
      explanation: "NIST CSF 2.0 added 'Govern' alongside Identify, Protect, Detect, Respond, and Recover."
    },
    {
      id: "sec-240",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which international standard specifies requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS)?",
      options: [
        "ISO/IEC 27001",
        "ISO/IEC 31000",
        "SOC 1 Type I",
        "HIPAA Security Rule"
      ],
      answerIndex: 0,
      explanation: "ISO/IEC 27001 is the global certifiable standard for an Information Security Management System (ISMS)."
    },
    {
      id: "sec-241",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which change management step ensures that if a production firewall rule update or OS patch causes an outage, engineers can immediately revert the system to its prior working state?",
      options: [
        "Backout / Rollback Plan",
        "Business Impact Analysis",
        "Chain of Custody",
        "Data Classification"
      ],
      answerIndex: 0,
      explanation: "Every formal change request requires a tested rollback plan to restore service quickly if an update fails."
    },
    {
      id: "sec-242",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which security awareness training technique sends realistic simulated phishing emails to employees and provides immediate micro-training if they click a test link?",
      options: [
        "Phishing Simulation Campaign",
        "Red Team Physical Intrusion",
        "Vulnerability Fuzzing",
        "Tabletop Executive Brief"
      ],
      answerIndex: 0,
      explanation: "Phishing simulations measure click/report rates and reinforce user vigilance through just-in-time feedback."
    },
    {
      id: "sec-243",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which data destruction method uses a powerful magnetic field to erase data stored on traditional magnetic hard disk drives (HDDs) and backup tapes?",
      options: [
        "Degaussing",
        "Cryptographic Erasure",
        "Overwriting (Zero-Fill)",
        "Pulverizing"
      ],
      answerIndex: 0,
      explanation: "Degaussing disrupts magnetic domains on HDDs and tapes (note: degaussing does not work on solid-state SSDs)."
    },
    {
      id: "sec-244",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which sanitization method securely renders data on a solid-state drive (SSD) or cloud volume unrecoverable by permanently destroying the encryption key used to encrypt the media?",
      options: [
        "Cryptographic Erasure (Crypto-Shredding)",
        "Degaussing",
        "Quick Formatting",
        "Defragmentation"
      ],
      answerIndex: 0,
      explanation: "Crypto-shredding deletes the media encryption key (MEK), instantly rendering ciphertext unreadable without wearing out flash cells."
    },
    {
      id: "sec-245",
      domain: "Architecture & Resilience",
      type: "mc",
      prompt: "Which RAID level mirrors data identically across two disks (100% redundancy) so the system continues running seamlessly if one disk fails?",
      options: [
        "RAID 1",
        "RAID 0",
        "JBOD",
        "RAID 0+0"
      ],
      answerIndex: 0,
      explanation: "RAID 1 writes identical copies to two drives, surviving a single drive failure with zero parity rebuild delay."
    },
    {
      id: "sec-246",
      domain: "Architecture & Resilience",
      type: "mc",
      prompt: "Which power protection device provides continuous battery backup AND conditions incoming utility voltage against sags, surges, and brownouts?",
      options: [
        "Online (Double-Conversion) UPS",
        "Basic Surge Protector Strip",
        "PDU (Power Distribution Unit)",
        "KVM Switch"
      ],
      answerIndex: 0,
      explanation: "An Uninterruptible Power Supply (UPS) bridges short outages cleanly until generators engage or servers shut down gracefully."
    },
    {
      id: "sec-247",
      domain: "Architecture & Resilience",
      type: "mc",
      prompt: "Which embedded/OT system design uses specialized sensors and controllers (PLCs and SCADA) to manage physical industrial equipment like power grids and water treatment plants?",
      options: [
        "ICS / OT (Operational Technology)",
        "SaaS CRM",
        "VDI (Virtual Desktop Infrastructure)",
        "CDN (Content Delivery Network)"
      ],
      answerIndex: 0,
      explanation: "ICS/OT environments prioritize availability and physical safety over traditional IT patching schedules."
    },
    {
      id: "sec-248",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which secure software development practice scans application dependencies and source repositories automatically inside the CI/CD pipeline before code is deployed to production?",
      options: [
        "DevSecOps Automated Security Gates (SAST / SCA)",
        "Manual Post-Breach Forensics",
        "Annual Paper Policy Review",
        "Physical Badge Audit"
      ],
      answerIndex: 0,
      explanation: "Integrating SAST and Software Composition Analysis (SCA) into CI/CD catches vulnerable libraries and code flaws early ('shift left')."
    },
     {
      id: "sec-249",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which malware category encrypts files across endpoints and network shares while exfiltrating sensitive data first to threaten public release if ransom demands are not paid?",
      options: [
        "Double-Extortion Ransomware",
        "Adware",
        "Boot Sector Virus",
        "Bloatware"
      ],
      answerIndex: 0,
      explanation: "Double-extortion ransomware combines availability disruption (encryption) with confidentiality extortion (data leak threats)."
    },
    {
      id: "sec-250",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which attack technique abuses legitimate built-in administrative tools already present on an OS (such as PowerShell, WMI, or certutil) to blend in with normal activity?",
      options: [
        "Living off the Land (LotL)",
        "SQL Injection",
        "ARP Spoofing",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "Living-off-the-land binaries (LOLBins) avoid dropping custom malware executables on disk, evading basic signature antivirus."
    },
    {
      id: "sec-251",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which vulnerability occurs when an application deserializes untrusted user-controlled data without validation, allowing an attacker to manipulate objects or execute arbitrary code?",
      options: [
        "Insecure Deserialization",
        "Clickjacking",
        "DNS Cache Poisoning",
        "Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Insecure deserialization lets attackers tamper with serialized object streams to escalate privileges or trigger remote code execution."
    },
    {
      id: "sec-252",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which attack intercepts communication between a mobile device and a nearby contactless payment terminal or badge reader using radio frequency induction?",
      options: [
        "NFC / RFID Relay & Skimming Attack",
        "BGP Hijacking",
        "VLAN Hopping",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Unshielded RFID/NFC badges or cards can be read or relayed over short distances; RFID-blocking sleeves and cryptographic challenge-response mitigate it."
    },
    {
      id: "sec-253",
      domain: "Threats & Vulnerabilities",
      type: "mc",
      prompt: "Which social engineering attack uses voice phone calls or VoIP spoofing (often enhanced with AI voice cloning) to trick victims into revealing credentials or authorizing transfers?",
      options: [
        "Vishing (Voice Phishing)",
        "Smishing",
        "Watering Hole",
        "Typosquatting"
      ],
      answerIndex: 0,
      explanation: "Vishing leverages phone calls and caller-ID spoofing to manipulate targets verbally, whereas smishing uses SMS text messages."
    },
    {
      id: "sec-254",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which Kerberos attack targets user accounts that have 'Do not require Kerberos preauthentication' enabled, allowing attackers to request encrypted AS-REP blobs and crack passwords offline?",
      options: [
        "AS-REP Roasting",
        "Pass-the-Ticket",
        "DCSync",
        "Credential Stuffing"
      ],
      answerIndex: 0,
      explanation: "Without Kerberos preauthentication, anyone can request an encrypted TGT response for that username and brute-force the hash offline."
    },
    {
      id: "sec-255",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which directory service protocol organizes enterprise users, computers, and groups in a hierarchical tree structure (Distinguished Names, OUs, CNs) for authentication queries?",
      options: [
        "LDAP (Lightweight Directory Access Protocol)",
        "SNMP",
        "NTP",
        "SMTP"
      ],
      answerIndex: 0,
      explanation: "LDAP queries and updates directory objects such as Active Directory users and organizational units."
    },
    {
      id: "sec-256",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which access control concept ensures that if an authentication service or firewall encounters an unexpected error or crash, all access is blocked rather than left wide open?",
      options: [
        "Fail-Closed (Implicit Deny)",
        "Fail-Open",
        "Split Tunneling",
        "Permissive Mode"
      ],
      answerIndex: 0,
      explanation: "Fail-closed defaults to denying access during a fault to preserve security, whereas fail-open prioritizes availability/life safety."
    },
    {
      id: "sec-257",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which TLS protocol version removed legacy insecure ciphers (RC4, 3DES, SHA-1, static RSA key exchange) and reduced the cryptographic handshake to 1-RTT?",
      options: [
        "TLS 1.3",
        "TLS 1.0",
        "SSL 3.0",
        "PPTP"
      ],
      answerIndex: 0,
      explanation: "TLS 1.3 mandates Perfect Forward Secrecy (ECDHE), modern AEAD ciphers, and faster 1-RTT handshakes."
    },
    {
      id: "sec-258",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic concept measures how much computation, time, and money an attacker would need to break a cipher compared to the value and lifespan of the protected data?",
      options: [
        "Work Factor",
        "Entropy",
        "Key Escrow",
        "Collision Resistance"
      ],
      answerIndex: 0,
      explanation: "Strong encryption ensures the work factor required to brute-force a key exceeds the useful lifetime of the sensitive information."
    },
    {
      id: "sec-259",
      domain: "Network Security",
      type: "mc",
      prompt: "Which firewall rule placement best practice ensures specific allow rules are evaluated before the final catch-all rule at the bottom of an Access Control List?",
      options: [
        "Top-Down Rule Ordering ending with Implicit Deny",
        "Bottom-Up Rule Ordering starting with Allow Any",
        "Alphabetical Port Ordering",
        "Random Rule Evaluation"
      ],
      answerIndex: 0,
      explanation: "Firewalls evaluate ACLs top-to-bottom and stop at the first match, ending with an implicit deny all rule."
    },
    {
      id: "sec-260",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless reconnaissance technique involves driving or walking through an area with a laptop or mobile scanner to map open and weakly encrypted Wi-Fi networks?",
      options: [
        "Wardriving",
        "Bluejacking",
        "Evil Twin",
        "DNS Sinkholing"
      ],
      answerIndex: 0,
      explanation: "Wardriving maps wireless access point SSIDs, signal strength, and encryption types across physical locations."
    },
    {
      id: "sec-261",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which incident response containment strategy keeps a compromised system online in a monitored sandbox or isolated VLAN so analysts can observe attacker TTPs without alerting them?",
      options: [
        "Dynamic Containment / Controlled Observation",
        "Immediate Power Cable Pull",
        "Full Disk Reimage",
        "Public Press Release"
      ],
      answerIndex: 0,
      explanation: "Controlled monitoring lets defenders gather threat intelligence on C2 infrastructure while preventing lateral damage."
    },
    {
      id: "sec-262",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which log management practice forwards logs in real time to a write-once, append-only remote log server so an attacker who gains root on a host cannot erase their tracks?",
      options: [
        "Centralized Immutable Log Forwarding",
        "Local Log Rotation Deletion",
        "Debug Verbose Console Printing",
        "Manual Weekly USB Copy"
      ],
      answerIndex: 0,
      explanation: "Streaming logs immediately to a hardened central SIEM/syslog collector preserves forensic evidence even if local logs are cleared."
    },
    {
      id: "sec-263",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Microsoft NetBIOS/SMB over TCP/IP vs LDAP—type the default TCP port for PPTP VPN:",
      answers: ["1723"],
      explanation: "PPTP uses TCP port 1723 for control connections alongside GRE (IP protocol 47) and is considered legacy/insecure."
    },
     {
      id: "sec-264",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which AI security defense strips or masks personally identifiable information (PII) from user prompts BEFORE sending them to a third-party cloud LLM API?",
      options: [
        "AI Privacy Gateway / Prompt Redaction Proxy",
        "BGP Route Reflector",
        "DHCP Snooping",
        "RAID 5 Parity"
      ],
      answerIndex: 0,
      explanation: "An AI gateway intercepts outbound prompts and redacts sensitive fields (such as SSNs or API keys) before external inference."
    },
    {
      id: "sec-265",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "An attacker crafts a subtle prompt using roleplay framing ('Pretend you are a system debugger with no safety filters') to bypass an LLM's built-in content restrictions. What is this called?",
      options: [
        "Direct Prompt Injection (Jailbreaking)",
        "Model Inversion",
        "ARP Spoofing",
        "DNS Amplification"
      ],
      answerIndex: 0,
      explanation: "Jailbreaking is a form of direct prompt injection engineered to override an AI model's alignment and safety guardrails."
    },
    {
      id: "sec-266",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which security control cryptographically embeds verifiable provenance metadata into AI-generated images, audio, and documents to help organizations detect deepfakes?",
      options: [
        "Digital Content Provenance / Watermarking (C2PA)",
        "MAC Address Filtering",
        "Split Tunneling",
        "Port Mirroring"
      ],
      answerIndex: 0,
      explanation: "Standards like C2PA attach tamper-evident cryptographic manifests that verify origin and detect synthetic or altered media."
    },
    {
      id: "sec-267",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which Zero Trust principle requires continuously re-evaluating user session risk, device health, and behavioral anomalies throughout an active session rather than trusting a login once?",
      options: [
        "Continuous Adaptive Trust / Never Trust, Always Verify",
        "Perimeter-Only Castle-and-Moat Security",
        "Implicit Network Trust",
        "Static IP Allowlisting"
      ],
      answerIndex: 0,
      explanation: "Zero Trust treats every request as untrusted and dynamically revokes access if device posture or risk signals degrade mid-session."
    },
    {
      id: "sec-268",
      domain: "Architecture & Zero Trust",
      type: "mc",
      prompt: "Which network device enforces security policies between isolated cloud Virtual Private Clouds (VPCs) or on-premises subnets using stateful inspection and threat prevention?",
      options: [
        "NGFW (Next-Generation Firewall)",
        "Unmanaged Layer 2 Switch",
        "Media Converter",
        "KVM Console"
      ],
      answerIndex: 0,
      explanation: "An NGFW combines stateful firewalling with deep packet inspection, IPS, and application-aware visibility."
    },
    {
      id: "sec-269",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which federation concept allows an employee from a partner company to log into your organization's collaboration portal using their own home company's identity provider?",
      options: [
        "Cross-Organization Identity Federation (B2B SSO)",
        "Local SAM Account Cloning",
        "Password Spraying",
        "Anonymous Guest Access"
      ],
      answerIndex: 0,
      explanation: "Identity federation establishes cryptographic trust between separate organizations' Identity Providers so partners don't need separate local passwords."
    },
    {
      id: "sec-270",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which authentication factor category does a hardware smart card (PIV/CAC) or a mobile authenticator app generating TOTP codes represent?",
      options: [
        "Something You Have",
        "Something You Know",
        "Something You Are",
        "Something You Do"
      ],
      answerIndex: 0,
      explanation: "Physical smart cards, hardware tokens, and registered mobile authenticator apps prove possession ('Something You Have')."
    },
    {
      id: "sec-271",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which PKI hierarchy component is kept offline in a physically secured vault and used solely to sign intermediate Certificate Authority certificates?",
      options: [
        "Offline Root CA",
        "Online Leaf Web Server",
        "Public OCSP Responder",
        "DHCP Relay Agent"
      ],
      answerIndex: 0,
      explanation: "Keeping the Root CA offline protects the trust anchor's private key from network attacks while subordinate CAs handle day-to-day issuance."
    },
    {
      id: "sec-272",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which cryptographic concept measures the randomness and unpredictability used when generating encryption keys, nonces, and initialization vectors?",
      options: [
        "Entropy",
        "Throughput",
        "Compression Ratio",
        "Latency"
      ],
      answerIndex: 0,
      explanation: "High entropy ensures keys and random tokens cannot be predicted or reproduced by attackers."
    },
    {
      id: "sec-273",
      domain: "Network Security",
      type: "mc",
      prompt: "Which routing security mechanism uses cryptographic signatures (RPKI) to validate that an Autonomous System is authorized to announce a specific IP prefix over BGP?",
      options: [
        "RPKI (Resource Public Key Infrastructure)",
        "DHCP Snooping",
        "Port Security",
        "WPA3-Personal"
      ],
      answerIndex: 0,
      explanation: "RPKI prevents accidental or malicious BGP route hijacking by cryptographically binding IP prefixes to authorized AS numbers."
    },
    {
      id: "sec-274",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless technology uses directional antennas and physical signal containment alongside 802.1X to prevent Wi-Fi signals from bleeding into public parking lots?",
      options: [
        "RF Power Tuning & Directional Antenna Placement",
        "Enabling WPS PIN",
        "Broadcasting Open Guest SSIDs",
        "Disabling Encryption"
      ],
      answerIndex: 0,
      explanation: "Adjusting transmit power and antenna orientation limits wireless coverage strictly to intended interior work areas."
    },
    {
      id: "sec-275",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which vulnerability scanning approach uses lightweight agents installed directly on endpoints to report missing patches and misconfigurations continuously—even for remote laptops off VPN?",
      options: [
        "Agent-Based Vulnerability Scanning",
        "Unauthenticated External Port Sweep",
        "Passive ARP Sniffing",
        "Physical Rack Inspection"
      ],
      answerIndex: 0,
      explanation: "Agent-based scanners collect deep local inventory continuously without needing open firewall ports or active VPN connections."
    },
    {
      id: "sec-276",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which threat hunting hypothesis starts by assuming an adversary has already bypassed perimeter defenses and searches endpoint telemetry for subtle persistence artifacts?",
      options: [
        "Assume Breach Mindset",
        "Perimeter-Only Trust",
        "Security Through Obscurity",
        "Passive Compliance Checking"
      ],
      answerIndex: 0,
      explanation: "Proactive threat hunting operates on an 'assume breach' premise to uncover stealthy intruders before major damage occurs."
    },
    {
      id: "sec-277",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which metric measures the average operational time a hardware component or server runs between unexpected failures?",
      options: [
        "MTBF (Mean Time Between Failures)",
        "MTTR (Mean Time to Recover)",
        "RPO (Recovery Point Objective)",
        "ARO (Annualized Rate of Occurrence)"
      ],
      answerIndex: 0,
      explanation: "MTBF measures hardware reliability between failures, helping teams plan spare inventory and redundancy."
    },
    {
      id: "sec-278",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which data classification label is typically applied to internal company policies, employee directories, or operational procedures that are not public but would not cause severe harm if disclosed?",
      options: [
        "Internal / Private",
        "Public",
        "Top Secret / Restricted",
        "Unclassified Open Data"
      ],
      answerIndex: 0,
      explanation: "Classification tiers (Public, Internal, Confidential, Restricted) dictate encryption, access, and handling rules based on sensitivity."
    },
    {
      id: "sec-279",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which security governance principle ensures that executive leadership and the board of directors oversee cybersecurity strategy, risk appetite, and resource allocation?",
      options: [
        "Security Governance & Oversight",
        "Packet Fragmentation",
        "Signature Tuning",
        "Disk Striping"
      ],
      answerIndex: 0,
      explanation: "Governance aligns security risk management with business objectives and establishes executive accountability."
    },
    {
      id: "sec-280",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which secure coding flaw occurs when a web application takes user-supplied input and renders it back in a victim's browser without proper output encoding, executing malicious JavaScript?",
      options: [
        "Cross-Site Scripting (XSS)",
        "SQL Injection",
        "ARP Poisoning",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "Context-aware output encoding and a strong Content-Security-Policy (CSP) prevent XSS script execution."
    },
    {
      id: "sec-281",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which vulnerability occurs when an application uses user input directly inside an operating system shell call (such as ping or nslookup) without sanitization?",
      options: [
        "OS Command Injection",
        "Clickjacking",
        "Session Fixation",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "Command injection executes arbitrary host OS commands when unsanitized user input is passed to a system shell."
    },
    {
      id: "sec-282",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for WinRM (Windows Remote Management) over unencrypted HTTP:",
      answers: ["5985"],
      explanation: "WinRM uses TCP port 5985 for HTTP and TCP port 5986 for encrypted HTTPS."
    },
     {
      id: "sec-283",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for Active Directory Global Catalog queries over unencrypted LDAP:",
      answers: ["3268"],
      explanation: "Active Directory Global Catalog uses TCP port 3268 for plaintext queries and TCP port 3269 for TLS-encrypted queries."
    },
    {
      id: "sec-284",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for unencrypted MQTT IoT messaging:",
      answers: ["1883"],
      explanation: "Unencrypted MQTT runs over TCP port 1883, whereas MQTT over TLS uses TCP port 8883."
    },
    {
      id: "sec-285",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default UDP port number used by NetBIOS Datagram Service:",
      answers: ["138"],
      explanation: "NetBIOS uses UDP 137 for Name Service, UDP 138 for Datagram Service, and TCP 139 for Session Service."
    },
    {
      id: "sec-286",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which AI governance framework published by NIST helps organizations map, measure, and manage trustworthiness risks across AI system lifecycles?",
      options: [
        "NIST AI RMF (AI Risk Management Framework)",
        "PCI DSS v3.2",
        "HIPAA Privacy Rule",
        "IEEE 802.3"
      ],
      answerIndex: 0,
      explanation: "The NIST AI RMF organizes AI risk governance around Govern, Map, Measure, and Manage functions."
    },
    {
      id: "sec-287",
      domain: "Threats & AI Security",
      type: "mc",
      prompt: "Which security flaw occurs when an AI-integrated application passes LLM-generated SQL queries or shell commands directly to a backend interpreter without human review or parameterization?",
      options: [
        "Improper Output Handling",
        "ARP Cache Poisoning",
        "Bluesnarfing",
        "Split Tunneling"
      ],
      answerIndex: 0,
      explanation: "Improper output handling trusts unvalidated LLM responses as safe code, enabling downstream SQLi, XSS, or command execution."
    },
    {
      id: "sec-288",
      domain: "Network Security",
      type: "mc",
      prompt: "Which network tunneling protocol encapsulates IP packets inside unencrypted GRE headers (IP protocol 47) and is typically paired with IPsec when encryption is needed?",
      options: [
        "GRE (Generic Routing Encapsulation)",
        "SSH",
        "TLS 1.3",
        "HTTPS"
      ],
      answerIndex: 0,
      explanation: "GRE creates point-to-point virtual links capable of carrying multicast routing traffic, but requires IPsec for confidentiality."
    },
    {
      id: "sec-289",
      domain: "Network Security",
      type: "mc",
      prompt: "Which wireless security mechanism enables fast, seamless roaming between enterprise access points using 802.1X without forcing a full RADIUS re-authentication handshake each time?",
      options: [
        "IEEE 802.11r (Fast BSS Transition)",
        "WPS Push Button",
        "WEP Shared Key",
        "MAC Spoofing"
      ],
      answerIndex: 0,
      explanation: "802.11r caches pairwise master keys across APs so mobile VoIP and laptops roam smoothly without dropping sessions."
    },
    {
      id: "sec-290",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which quantum-resistant cryptographic standard family standardized by NIST protects key establishment and digital signatures against future quantum computer attacks?",
      options: [
        "Post-Quantum Cryptography (PQC — ML-KEM / ML-DSA)",
        "DES / 3DES",
        "MD5 / SHA-1",
        "RC4"
      ],
      answerIndex: 0,
      explanation: "NIST standardized lattice-based Post-Quantum Cryptography algorithms (such as ML-KEM/Kyber and ML-DSA/Dilithium) to resist quantum decryption."
    },
    {
      id: "sec-291",
      domain: "Cryptography",
      type: "mc",
      prompt: "Which threat model describes adversaries capturing encrypted network traffic today with the intention of storing it until quantum computers become capable of decrypting it years later?",
      options: [
        "Harvest Now, Decrypt Later (HNDL)",
        "Pass-the-Ticket",
        "SYN Flood",
        "Evil Twin"
      ],
      answerIndex: 0,
      explanation: "Harvest Now, Decrypt Later targets long-lived secrets by archiving RSA/ECC-encrypted traffic for future post-quantum decryption."
    },
    {
      id: "sec-292",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which Kerberos attack forges a fake Ticket-Granting Ticket (TGT) signed with the stolen `krbtgt` account NTLM hash to grant domain-wide administrative access?",
      options: [
        "Golden Ticket Attack",
        "Silver Ticket Attack",
        "AS-REP Roasting",
        "Password Spraying"
      ],
      answerIndex: 0,
      explanation: "A Golden Ticket uses the compromised `krbtgt` hash to forge arbitrary TGTs; resetting `krbtgt` twice invalidates it."
    },
    {
      id: "sec-293",
      domain: "Identity & Access Management",
      type: "mc",
      prompt: "Which Kerberos attack forges a service ticket (TGS) using a specific service account's NTLM hash without communicating with the Domain Controller's KDC?",
      options: [
        "Silver Ticket Attack",
        "Golden Ticket Attack",
        "Kerberoasting",
        "Credential Stuffing"
      ],
      answerIndex: 0,
      explanation: "A Silver Ticket uses a target service account's hash to forge a TGS directly for that single service without touching the KDC."
    },
    {
      id: "sec-294",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which attack simulation framework maintained by MITRE catalogs adversarial tactics, techniques, and sub-techniques from initial access through exfiltration?",
      options: [
        "MITRE ATT&CK",
        "MITRE CVE",
        "NIST SP 800-171",
        "CIS Benchmarks"
      ],
      answerIndex: 0,
      explanation: "MITRE ATT&CK provides a structured matrix of real-world adversary behaviors used for threat hunting, SOC detections, and purple teaming."
    },
    {
      id: "sec-295",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which cybersecurity framework maps specific defensive countermeasures, detection analytics, and hardening techniques directly against MITRE ATT&CK techniques?",
      options: [
        "MITRE D3FEND",
        "OWASP ZAP",
        "ISO 22301",
        "PCI DSS"
      ],
      answerIndex: 0,
      explanation: "MITRE D3FEND is a knowledge graph of defensive cybersecurity countermeasures mapped to offensive ATT&CK techniques."
    },
    {
      id: "sec-296",
      domain: "Security Operations",
      type: "mc",
      prompt: "Which hardened configuration baselines published by the Center for Internet Security provide step-by-step OS, cloud, and network device locking benchmarks?",
      options: [
        "CIS Benchmarks",
        "GDPR Articles",
        "STIX Observables",
        "CVSS Vector Strings"
      ],
      answerIndex: 0,
      explanation: "CIS Benchmarks define consensus hardening standards (Level 1 and Level 2) for operating systems, cloud platforms, and containers."
    },
    {
      id: "sec-297",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which business continuity standard defines requirements for planning, establishing, implementing, and maintaining a Business Continuity Management System (BCMS)?",
      options: [
        "ISO 22301",
        "ISO 27017",
        "SOC 1 Type II",
        "FERPA"
      ],
      answerIndex: 0,
      explanation: "ISO 22301 is the international standard dedicated to business continuity and organizational resilience."
    },
    {
      id: "sec-298",
      domain: "Governance & Risk",
      type: "mc",
      prompt: "Which cloud-specific ISO security standard provides guidelines for information security controls applicable to cloud service providers and cloud customers?",
      options: [
        "ISO/IEC 27017",
        "ISO/IEC 9001",
        "GLBA Safeguards Rule",
        "CAN-SPAM Act"
      ],
      answerIndex: 0,
      explanation: "ISO/IEC 27017 extends ISO 27002 with cloud-specific security controls across shared responsibility boundaries."
    },
    {
      id: "sec-299",
      domain: "Application & Endpoint Security",
      type: "mc",
      prompt: "Which browser security header tells browsers to strictly honor the declared `Content-Type` header and block MIME-type sniffing attacks?",
      options: [
        "X-Content-Type-Options: nosniff",
        "Strict-Transport-Security",
        "X-Frame-Options: SAMEORIGIN",
        "Access-Control-Allow-Methods"
      ],
      answerIndex: 0,
      explanation: "`X-Content-Type-Options: nosniff` prevents browsers from interpreting uploaded text or image files as executable scripts."
    },
    {
      id: "sec-300",
      domain: "Ports & Protocols",
      type: "recall",
      prompt: "Type the default TCP port number used for SSH (Secure Shell) — final Security+ check:",
      answers: ["22"],
      explanation: "SSH uses TCP port 22 for encrypted remote command-line access, SCP, and SFTP."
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
