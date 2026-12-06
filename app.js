const STORAGE_KEY = "comptia_drill_state_v1";

const defaultExamState = () => ({
  correct: 0,
  total: 0,
  streak: 0,
  missedIds: []
});

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  "SY0-801": defaultExamState(),
  "CS0-004": defaultExamState(),
  "PT0-003": defaultExamState()
};

let currentExam = "SY0-801";
let currentMode = "all";
let currentQuestion = null;
let awaitingNext = false;
let lastQuestionId = null;

// DOM Elements
const tabBtns = document.querySelectorAll(".tab-btn");
const pillBtns = document.querySelectorAll(".pill-btn");
const resetBtn = document.getElementById("reset-btn");

const readinessScoreEl = document.getElementById("readiness-score");
const meterFillEl = document.getElementById("meter-fill");
const accuracyValEl = document.getElementById("accuracy-val");
const streakValEl = document.getElementById("streak-val");
const countValEl = document.getElementById("count-val");
const missedCountEl = document.getElementById("missed-count");

const domainBadgeEl = document.getElementById("domain-badge");
const typeBadgeEl = document.getElementById("type-badge");
const promptTextEl = document.getElementById("prompt-text");
const codeSnippetEl = document.getElementById("code-snippet");
const optionsGridEl = document.getElementById("options-grid");
const recallFormEl = document.getElementById("recall-form");
const recallInputEl = document.getElementById("recall-input");
const feedbackBoxEl = document.getElementById("feedback-box");
const feedbackStatusEl = document.getElementById("feedback-status");
const feedbackExplanationEl = document.getElementById("feedback-explanation");
const nextBtnEl = document.getElementById("next-btn");

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateStatsUI() {
  const s = state[currentExam];
  const acc = s.total === 0 ? 0 : Math.round((s.correct / s.total) * 100);

  const simScore = s.total === 0 ? 500 : Math.round(100 + (acc / 100) * 800);
  const pctFill = ((simScore - 100) / 800) * 100;

  readinessScoreEl.textContent = simScore;
  meterFillEl.style.width = `${Math.min(100, Math.max(0, pctFill))}%`;
  meterFillEl.classList.toggle("passing", simScore >= 750);

  accuracyValEl.textContent = `${acc}%`;
  streakValEl.textContent = s.streak;
  countValEl.textContent = s.total;
  missedCountEl.textContent = s.missedIds.length;
}

function getPool() {
  let bank = QUESTION_BANK[currentExam] || [];
  if (currentDomainFilter !== "all") {
    bank = bank.filter(q => formatDomain(currentExam, q.domain, q.prompt) === currentDomainFilter);
  }
  const missedSet = new Set(state[currentExam].missedIds);

  if (currentMode === "missed") {
    return bank.filter((q) => missedSet.has(q.id));
  }
  if (currentMode === "recall") {
    return bank.filter((q) => q.type === "recall");
  }
  if (currentMode === "scenario") {
    return bank.filter((q) => q.type === "mc");
  }
  return bank;
}
const OFFICIAL_DOMAINS = {
  "SY0-801": {
    "General Security Concepts": "1.0 General Security Concepts",
    "Cryptography": "1.0 General Security Concepts",
    "Threats & AI Security": "2.0 Threats, Vulnerabilities, & Attacks",
    "Threats & Vulnerabilities": "2.0 Threats, Vulnerabilities, & Attacks",
    "Architecture & Zero Trust": "3.0 Security Architecture",
    "Network Security": "3.0 Security Architecture",
    "Cloud & Virtualization": "3.0 Security Architecture",
    "Architecture & Resilience": "3.0 Security Architecture",
    "Architecture & Cloud Security": "3.0 Security Architecture",
    "Ports & Protocols": "4.0 Security Operations",
    "Identity & Access Management": "4.0 Security Operations",
    "Security Operations": "4.0 Security Operations",
    "Application & Endpoint Security": "4.0 Security Operations",
    "Governance & Risk": "5.0 Security Program Management & Oversight"
  },
  "CS0-004": {
    "Security Operations & Logs": "1.0 Security Operations",
    "Windows Event Triage": "1.0 Security Operations",
    "Threat Hunting & IOCs": "1.0 Security Operations",
    "Vulnerability Management": "2.0 Vulnerability Management",
    "Application Security": "2.0 Vulnerability Management",
    "Incident Response": "3.0 Incident Response Management"
  },
  "PT0-003": {
    "Engagement Management": "1.0 Engagement Management",
    "Reporting & Cleanup": "1.0 Engagement Management",
    "Reconnaissance & Enumeration": "2.0 Reconnaissance & Enumeration",
    "Network Scanning": "3.0 Vulnerability Discovery & Analysis",
    "Tools & Command Recognition": "3.0 Vulnerability Discovery & Analysis",
    "Attacks & Exploits": "4.0 Attacks & Exploits",
    "Network & Active Directory Attacks": "4.0 Attacks & Exploits",
    "Web Application Exploitation": "4.0 Attacks & Exploits",
    "Wireless & Mobile Attacks": "4.0 Attacks & Exploits",
    "Cloud & Container Security": "4.0 Attacks & Exploits",
    "Post-Exploitation & Privilege Escalation": "5.0 Post-exploitation & Lateral Movement",
    "Post-Exploitation & Pivoting": "5.0 Post-exploitation & Lateral Movement"
  }
};

function formatDomain(exam, rawDomain, promptText) {
  if (exam === "CS0-004" && /report|executive|stakeholder|metrics|lessons learned/i.test(promptText || "")) {
    return "4.0 Reporting & Communication";
  }
  return (OFFICIAL_DOMAINS[exam] && OFFICIAL_DOMAINS[exam][rawDomain]) || rawDomain;
}
let currentDomainFilter = "all";

function updateDomainDropdown() {
  const select = document.getElementById("domain-filter");
  if (!select) return;

  const questions = QUESTION_BANK[currentExam] || [];
  const examState = state[currentExam] || { total: 0, missedIds: [] };
  const missedSet = new Set(examState.missedIds || []);
  const domainCounts = {};

  questions.forEach(q => {
    const d = formatDomain(currentExam, q.domain, q.prompt);
    if (!domainCounts[d]) domainCounts[d] = { total: 0, missed: 0 };
    domainCounts[d].total++;
    if (missedSet.has(q.id)) domainCounts[d].missed++;
  });

  const sortedDomains = Object.keys(domainCounts).sort();
  let weakestDomain = null;
  let mostMissed = 0;

  sortedDomains.forEach(d => {
    if (domainCounts[d].missed > mostMissed) {
      mostMissed = domainCounts[d].missed;
      weakestDomain = d;
    }
  });

  const prevValue = currentDomainFilter;
  select.innerHTML = `<option value="all">Domain: All Domains${weakestDomain ? ` (Needs Work: ${weakestDomain.split(" ")[0]} — ${mostMissed} missed)` : ""}</option>` +
    sortedDomains.map(d => {
      const missed = domainCounts[d].missed;
      const missText = missed > 0 ? ` — ${missed} missed ⚠️` : "";
      return `<option value="${d}">${d}${missText}</option>`;
    }).join("");

  select.value = sortedDomains.includes(prevValue) ? prevValue : "all";
  currentDomainFilter = select.value;
}
const BLITZ_CARDS = [
  { port: "Port 20 / 21", proto: "FTP (File Transfer)" },
  { port: "Port 22", proto: "SSH / SFTP / SCP" },
  { port: "Port 23", proto: "Telnet (Unencrypted)" },
  { port: "Port 25", proto: "SMTP (Mail Sending)" },
  { port: "Port 53", proto: "DNS (Domain Name)" },
  { port: "Port 67 / 68", proto: "DHCP (IP Assignment)" },
  { port: "Port 69", proto: "TFTP (Trivial FTP)" },
  { port: "Port 80", proto: "HTTP (Unencrypted Web)" },
  { port: "Port 88", proto: "Kerberos (Auth)" },
  { port: "Port 110", proto: "POP3 (Mail Retrieval)" },
  { port: "Port 123", proto: "NTP (Time Sync)" },
  { port: "Port 137–139", proto: "NetBIOS" },
  { port: "Port 143", proto: "IMAP (Mail Retrieval)" },
  { port: "Port 161 / 162", proto: "SNMP (Monitoring)" },
  { port: "Port 389", proto: "LDAP (Directory)" },
  { port: "Port 443", proto: "HTTPS (TLS Web)" },
  { port: "Port 445", proto: "SMB / CIFS (File Share)" },
  { port: "Port 514", proto: "Syslog (Logging)" },
  { port: "Port 587", proto: "SMTP Secure (TLS)" },
  { port: "Port 636", proto: "LDAPS (Secure LDAP)" },
  { port: "Port 993", proto: "IMAPS (Secure IMAP)" },
  { port: "Port 995", proto: "POP3S (Secure POP3)" },
  { port: "Port 1433", proto: "MS SQL Server" },
  { port: "Port 3306", proto: "MySQL Database" },
  { port: "Port 3389", proto: "RDP (Remote Desktop)" },
  { port: "Port 5060 / 5061", proto: "SIP (VoIP)" }
];

let blitzTimer = null;
let blitzState = null;

function stopBlitz() {
  if (blitzTimer) {
    clearInterval(blitzTimer);
    blitzTimer = null;
  }
}

function renderBlitzIntro() {
  const panel = document.getElementById("guide-panel");
  if (!panel) return;
  document.querySelectorAll(".card-meta, #prompt-text, #code-snippet, #options-grid, #recall-form, #feedback-box").forEach(el => el.classList.add("hidden"));
  panel.classList.remove("hidden");
  const best = Number(localStorage.getItem("comptia_blitz_best") || 0);
  panel.innerHTML = `
    <div class="blitz-box">
      <span class="guide-badge">ARCADE DRILL • 60 SECONDS</span>
      <div class="blitz-prompt">Port & Protocol Speed Blitz</div>
      <p class="blitz-sub">Match as many CompTIA ports and protocols as you can in 60 seconds. Streak multipliers boost your score • High Score: <strong>${best}</strong></p>
      <button class="blitz-start-btn" type="button" onclick="startBlitzGame()">Start 60s Blitz</button>
    </div>
  `;
}

function startBlitzGame() {
  stopBlitz();
  blitzState = { score: 0, streak: 0, timeLeft: 60, current: null, lock: false };
  nextBlitzRound();
  blitzTimer = setInterval(() => {
    if (!blitzState) return;
    blitzState.timeLeft--;
    const tEl = document.getElementById("blitz-time");
    if (tEl) tEl.textContent = `${blitzState.timeLeft}s`;
    if (blitzState.timeLeft <= 0) endBlitzGame();
  }, 1000);
}

function nextBlitzRound() {
  const panel = document.getElementById("guide-panel");
  if (!panel || !blitzState) return;
  blitzState.lock = false;

  const shuffled = [...BLITZ_CARDS].sort(() => Math.random() - 0.5);
  const target = shuffled[0];
  const choices = shuffled.slice(0, 4).sort(() => Math.random() - 0.5);
  const askPort = Math.random() > 0.5;
  blitzState.current = target;

  const best = Number(localStorage.getItem("comptia_blitz_best") || 0);
  panel.innerHTML = `
    <div class="blitz-box">
      <div class="blitz-hud">
        <span>Score: ${blitzState.score} (x${Math.min(4, 1 + Math.floor(blitzState.streak / 3))})</span>
        <span class="blitz-timer" id="blitz-time">${blitzState.timeLeft}s</span>
        <span>Best: ${best}</span>
      </div>
      <div class="blitz-prompt">${askPort ? target.port : target.proto}</div>
      <div class="blitz-sub">${askPort ? "Select the matching protocol/service" : "Select the matching port number"}</div>
      <div class="blitz-grid">
        ${choices.map((c) => `<button class="blitz-choice" type="button" onclick="pickBlitzChoice(this, ${c.port === target.port})">${askPort ? c.proto : c.port}</button>`).join("")}
      </div>
    </div>
  `;
}

function pickBlitzChoice(btn, isHit) {
  if (!blitzState || blitzState.lock) return;
  blitzState.lock = true;
  if (isHit) {
    blitzState.streak++;
    const mult = Math.min(4, 1 + Math.floor(blitzState.streak / 3));
    blitzState.score += 100 * mult;
    btn.classList.add("hit");
  } else {
    blitzState.streak = 0;
    btn.classList.add("miss");
  }
  setTimeout(nextBlitzRound, 220);
}

function endBlitzGame() {
  stopBlitz();
  const panel = document.getElementById("guide-panel");
  if (!panel || !blitzState) return;
  const prevBest = Number(localStorage.getItem("comptia_blitz_best") || 0);
  const newBest = Math.max(prevBest, blitzState.score);
  localStorage.setItem("comptia_blitz_best", String(newBest));

  panel.innerHTML = `
    <div class="blitz-box">
      <span class="guide-badge">TIME'S UP</span>
      <div class="blitz-prompt">Final Score: ${blitzState.score}</div>
      <p class="blitz-sub">${blitzState.score > prevBest && blitzState.score > 0 ? "🔥 New Personal Best!" : `All-Time Best: ${newBest}`}</p>
      <button class="blitz-start-btn" type="button" onclick="startBlitzGame()">Play Again</button>
    </div>
  `;
}

function loadNextQuestion() {
   updateDomainDropdown();
   const guidePanel = document.getElementById("guide-panel");
 if (currentMode === "blitz") {
    renderBlitzIntro();
    return;
  }
  stopBlitz();
  if (currentMode === "tips" || currentMode === "resources") {
    renderGuidePanel(currentMode);
    return;
  }
  if (guidePanel) guidePanel.classList.add("hidden");
  document.querySelectorAll(".card-meta, #prompt-text, #options-grid").forEach(el => el.classList.remove("hidden"));
  awaitingNext = false;
  feedbackBoxEl.classList.add("hidden");
  feedbackBoxEl.classList.remove("correct", "wrong");

  const pool = getPool();

  if (pool.length === 0) {
    domainBadgeEl.textContent = currentExam;
    typeBadgeEl.textContent = "QUEUE CLEAR";
    promptTextEl.textContent =
      currentMode === "missed"
        ? "Zero missed items left in this track. Switch back to All Drills to keep going."
        : "No prompts found in this filter yet. Add more items to questions.js!";
    codeSnippetEl.classList.add("hidden");
    optionsGridEl.innerHTML = "";
    recallFormEl.classList.add("hidden");
    return;
  }

  let candidates = pool.filter((q) => q.id !== lastQuestionId);
  if (candidates.length === 0) candidates = pool;

  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  lastQuestionId = picked.id;

  if (picked.type === "mc") {
    const tagged = picked.options.map((text, idx) => ({
      text,
      isCorrect: idx === picked.answerIndex
    }));
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }
    currentQuestion = {
      ...picked,
      options: tagged.map((item) => item.text),
      answerIndex: tagged.findIndex((item) => item.isCorrect)
    };
  } else {
    currentQuestion = picked;
  }

   domainBadgeEl.textContent = formatDomain(currentExam, currentQuestion.domain, currentQuestion.prompt);
  typeBadgeEl.textContent = currentQuestion.type === "recall" ? "TYPED RECALL" : "CONCEPT / LOG";
  promptTextEl.textContent = currentQuestion.prompt;

  if (currentQuestion.snippet) {
    codeSnippetEl.textContent = currentQuestion.snippet;
    codeSnippetEl.classList.remove("hidden");
  } else {
    codeSnippetEl.classList.add("hidden");
  }

  if (currentQuestion.type === "recall") {
    optionsGridEl.classList.add("hidden");
    recallFormEl.classList.remove("hidden");
    recallInputEl.value = "";
    recallInputEl.disabled = false;
    setTimeout(() => recallInputEl.focus(), 20);
  } else {
    recallFormEl.classList.add("hidden");
    optionsGridEl.classList.remove("hidden");
    renderOptions(currentQuestion.options);
  }
}

function renderOptions(options) {
  optionsGridEl.innerHTML = "";
  options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.dataset.index = idx;
    btn.innerHTML = `<span class="option-key">${idx + 1}</span><span>${optText}</span>`;
    btn.addEventListener("click", () => handleMultipleChoice(idx));
    optionsGridEl.appendChild(btn);
  });
}

function recordResult(isCorrect, correctLabel) {
  awaitingNext = true;
  const s = state[currentExam];
  s.total += 1;

  if (isCorrect) {
    s.correct += 1;
    s.streak += 1;
    s.missedIds = s.missedIds.filter((id) => id !== currentQuestion.id);
    feedbackBoxEl.classList.add("correct");
    feedbackStatusEl.textContent = "CORRECT";
  } else {
    s.streak = 0;
    if (!s.missedIds.includes(currentQuestion.id)) {
      s.missedIds.push(currentQuestion.id);
    }
    feedbackBoxEl.classList.add("wrong");
    feedbackStatusEl.textContent = `INCORRECT — Expected: ${correctLabel}`;
  }

  feedbackExplanationEl.textContent = currentQuestion.explanation;
  feedbackBoxEl.classList.remove("hidden");
  saveState();
  updateStatsUI();
}

function handleMultipleChoice(selectedIndex) {
  if (awaitingNext || !currentQuestion) return;

  const buttons = optionsGridEl.querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === currentQuestion.answerIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("wrong");
    }
  });

  const isCorrect = selectedIndex === currentQuestion.answerIndex;
  const correctLabel = currentQuestion.options[currentQuestion.answerIndex];
  recordResult(isCorrect, correctLabel);
}

recallFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  if (awaitingNext) {
    loadNextQuestion();
    return;
  }
  const userVal = recallInputEl.value.trim().toLowerCase();
  if (!userVal) return;

  recallInputEl.disabled = true;
  const accepted = currentQuestion.answers.map((a) => a.toLowerCase());
  const isCorrect = accepted.includes(userVal);
  recordResult(isCorrect, currentQuestion.answers[0]);
});

nextBtnEl.addEventListener("click", loadNextQuestion);

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentExam = btn.dataset.exam;
    lastQuestionId = null;
    updateStatsUI();
    loadNextQuestion();
  });
});

pillBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    pillBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
    if (currentMode === "recall") currentDomainFilter = "all";
    lastQuestionId = null;
    loadNextQuestion();
  });
});

resetBtn.addEventListener("click", () => {
  state[currentExam] = defaultExamState();
  saveState();
  updateStatsUI();
  loadNextQuestion();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && awaitingNext) {
    e.preventDefault();
    loadNextQuestion();
    return;
  }

  if (!awaitingNext && currentQuestion && currentQuestion.type === "mc") {
    const num = parseInt(e.key, 10);
    if (num >= 1 && num <= currentQuestion.options.length) {
      handleMultipleChoice(num - 1);
    }
  }
});

// Initialize
updateStatsUI();
loadNextQuestion();
function renderGuidePanel(mode) {
  const panel = document.getElementById("guide-panel");
  if (!panel) return;

  const quizElements = document.querySelectorAll(".card-meta, #prompt-text, #code-snippet, #options-grid, #recall-form, #feedback-box");
  quizElements.forEach(el => el.classList.add("hidden"));
  panel.classList.remove("hidden");

  if (mode === "tips") {
    const tips = EXAM_TIPS[currentExam] || [];
    panel.innerHTML = tips.map((tip, i) => `
      <div class="guide-card">
        <div class="guide-card-header">
          <span class="guide-title">${i + 1}. ${tip.title}</span>
          <span class="guide-badge">${currentExam} TIP</span>
        </div>
        <p class="guide-body">${tip.body}</p>
      </div>
    `).join("");
  } else if (mode === "resources") {
    panel.innerHTML = STUDY_RESOURCES.map((res, i) => `
      <div class="guide-card">
        <div class="guide-card-header">
          <span class="guide-title">${i + 1}. ${res.title}</span>
          <span class="guide-badge">${res.category}</span>
        </div>
        <p class="guide-body">${res.desc}</p>
        <a class="guide-link" href="${res.url}" target="_blank" rel="noopener noreferrer">Open Resource ↗</a>
      </div>
    `).join("");
  }
}
document.getElementById("domain-filter")?.addEventListener("change", (e) => {
  currentDomainFilter = e.target.value;
  if (currentMode === "recall" && currentDomainFilter !== "all") {
    currentMode = "all";
    pillBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === "all"));
  }
  loadNextQuestion();
});
