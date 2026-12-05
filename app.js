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
const MOCK_SPECS = {
  "SY0-801": { minutes: 90, totalQuestions: 90 },
  "CS0-004": { minutes: 165, totalQuestions: 85 },
  "PT0-003": { minutes: 165, totalQuestions: 85 }
};

let mockSession = null;
let mockTimerInterval = null;

function stopMockTimer() {
  if (mockTimerInterval) {
    clearInterval(mockTimerInterval);
    mockTimerInterval = null;
  }
}

function startMockExam() {
  const spec = MOCK_SPECS[currentExam] || { minutes: 90, totalQuestions: 90 };
  const bank = [...(QUESTION_BANK[currentExam] || [])];
  for (let i = bank.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bank[i], bank[j]] = [bank[j], bank[i]];
  }

  mockSession = {
    queue: bank.slice(0, spec.totalQuestions),
    index: 0,
    correct: 0,
    domainStats: {},
    secondsLeft: spec.minutes * 60,
    finished: false
  };

  stopMockTimer();
  mockTimerInterval = setInterval(() => {
    if (!mockSession || mockSession.finished) return;
    mockSession.secondsLeft--;
    updateMockBarUI();
    if (mockSession.secondsLeft <= 0) finishMockExam();
  }, 1000);
}

function updateMockBarUI() {
  const bar = document.getElementById("mock-bar");
  const prog = document.getElementById("mock-progress");
  const timer = document.getElementById("mock-timer");
  if (!bar || !mockSession) return;

  bar.classList.remove("hidden");
  prog.textContent = `Question ${Math.min(mockSession.index + 1, mockSession.queue.length)} / ${mockSession.queue.length}`;
  const mins = Math.floor(Math.max(0, mockSession.secondsLeft) / 60);
  const secs = String(Math.max(0, mockSession.secondsLeft) % 60).padStart(2, "0");
  timer.textContent = `${mins}:${secs}`;
}

function finishMockExam() {
  if (!mockSession) return;
  mockSession.finished = true;
  stopMockTimer();

  const bar = document.getElementById("mock-bar");
  const panel = document.getElementById("guide-panel");
  if (bar) bar.classList.add("hidden");

  document.querySelectorAll(".card-meta, #prompt-text, #code-snippet, #options-grid, #recall-form, #feedback-box").forEach(el => el.classList.add("hidden"));
  if (!panel) return;
  panel.classList.remove("hidden");

  const answeredCount = Math.max(1, mockSession.index);
  const pct = mockSession.correct / mockSession.queue.length;
  const scaledScore = Math.round(100 + pct * 800);
  const passed = scaledScore >= 750;

  const domainRows = Object.entries(mockSession.domainStats).sort().map(([dom, st]) => {
    const dPct = Math.round((st.correct / st.total) * 100);
    return `<div class="mock-domain-row"><span>${dom}</span><span>${st.correct}/${st.total} (${dPct}%)</span></div>`;
  }).join("");

  panel.innerHTML = `
    <div class="mock-report">
      <span class="guide-badge">${currentExam} OFFICIAL SIMULATION</span>
      <div class="mock-score-big ${passed ? "mock-pass" : "mock-fail"}">${scaledScore} / 900 — ${passed ? "PASS" : "NOT PASSED"}</div>
      <p class="guide-body">Passing Score: 750 • Answered: ${mockSession.correct} / ${mockSession.queue.length} (${Math.round(pct * 100)}%)</p>
      <div class="mock-domain-list">${domainRows || "<p class='guide-body'>No questions answered before submission.</p>"}</div>
      <button class="mock-finish-btn" style="margin-top:16px;" onclick="mockSession=null; loadNextQuestion();">Retake Mock Exam</button>
    </div>
  `;
}
function loadNextQuestion() {
   updateDomainDropdown();
   const guidePanel = document.getElementById("guide-panel");
   const mockBar = document.getElementById("mock-bar");
  if (currentMode === "mock") {
    if (!mockSession || mockSession.finished) startMockExam();
    if (mockSession.index >= mockSession.queue.length) {
      finishMockExam();
      return;
    }
    if (guidePanel) guidePanel.classList.add("hidden");
    document.querySelectorAll(".card-meta, #prompt-text, #options-grid").forEach(el => el.classList.remove("hidden"));
    awaitingNext = false;
    feedbackBoxEl.classList.add("hidden");
    updateMockBarUI();

    let picked = { ...mockSession.queue[mockSession.index] };
    if (picked.type === "mc") {
      const tagged = picked.options.map((text, idx) => ({ text, isCorrect: idx === picked.answerIndex }));
      for (let i = tagged.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
      }
      picked.options = tagged.map(item => item.text);
      picked.answerIndex = tagged.findIndex(item => item.isCorrect);
    }
    currentQuestion = picked;
    domainBadgeEl.textContent = formatDomain(currentExam, currentQuestion.domain, currentQuestion.prompt);
    typeBadgeEl.textContent = currentQuestion.type === "recall" ? "MOCK RECALL" : "MOCK SCENARIO";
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
    return;
  }
  if (mockBar) mockBar.classList.add("hidden");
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
  loadNextQuestion();
});
document.getElementById("mock-finish-btn")?.addEventListener("click", finishMockExam);
   mockSession = null;
    stopMockTimer();
