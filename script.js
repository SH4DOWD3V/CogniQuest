// ─── State ────────────────────────────────────────────────────────────────────
let currentCourse     = null;
let allQuestions      = [];
let quizQuestions     = [];
let currentIndex      = 0;
let userAnswers       = [];
let timerInterval     = null;
let timeLeft          = 0;
let totalTimeSpent    = 0;
let quizStartTime     = null;
let savedState        = null;

// Study mode state
let studyQuestions    = [];
let studyIndex        = 0;
let studyKnew         = 0;
let studyDidnt        = 0;

// Config
let selectedChapters   = [];
let selectedDifficulty = 'all';
let selectedCount      = 20;
let sessionTimerEnabled = true;   // true = show countdown, false = no timer
let shuffleEnabled     = true;

// Session time map (seconds) per question count
const SESSION_TIME = { 10: 180, 20: 420, 30: 780, 50: 1320, 100: 2400, all: 3600 };

// Session timer state
let sessionTimeLeft   = 0;
let sessionTimerInterval = null;

// Leaderboard navigation origin
let leaderboardReturnScreen = 'resultsScreen';

// ─── Course Selection Screen ──────────────────────────────────────────────────

async function renderCourseCards() {
  const grid = document.getElementById('courseGrid');
  if (!grid) return;
  const username = getCurrentUser();
  grid.innerHTML = '';

  // Greeting
  const greetingEl = document.getElementById('welcomeGreeting');
  if (greetingEl && username) {
    const hour = new Date().getHours();
    const timeOfDay = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    greetingEl.innerHTML = `${timeOfDay}, <span>${username}</span> 👋`;
  }

  for (const course of COURSES) {
    const best     = username ? await getPersonalBest(username, course.id) : null;
    const bestText = best
      ? `<span class="card-best">Best: ${best.score}% &nbsp;(${best.correct}/${best.total})</span>`
      : `<span class="card-best no-score">No attempts yet</span>`;

    const card = document.createElement('div');
    card.className = 'course-card';
    card.style.setProperty('--course-color', course.color);
    card.innerHTML = `
      <div class="course-card-accent"></div>
      <div class="course-card-body">
        <div class="course-code">${course.code}</div>
        <div class="course-title">${course.title}</div>
        <div class="course-desc">${course.description}</div>
        <div class="course-meta">
          <span>${course.totalQuestions} Questions &nbsp;·&nbsp; ${course.chapters.length} Chapters</span>
          ${bestText}
        </div>
        <button class="btn-primary select-course-btn">Start Quiz →</button>
      </div>`;
    card.querySelector('.select-course-btn').addEventListener('click', () => selectCourse(course.id));
    grid.appendChild(card);
  }
}

// ─── Course Selection Screen (UPDATED) ──────────────────────────────────────────

async function selectCourse(courseId) {
  currentCourse = getCourseById(courseId);
  if (!currentCourse) return;

  try {
    // Force the application to wait until the questions are completely loaded
    allQuestions = await getCourseQuestions(courseId);
  } catch (error) {
    console.error("Failed loading questions:", error);
    allQuestions = [];
  }

  // Ensure allQuestions exists and contains items
  if (!allQuestions || !allQuestions.length) {
    alert('Questions not loaded for this course. Check that the questions file is included.');
    return;
  }

  setupHomeScreen();
  showScreen('homeScreen');
}


// ─── Home Screen Setup ────────────────────────────────────────────────────────

function setupHomeScreen() {
  if (!currentCourse) return;

  // Course info banner
  const banner = document.getElementById('homeCourseInfo');
  if (banner) {
    banner.innerHTML = `
      <span class="home-course-code" style="color:${currentCourse.color}">${currentCourse.code}</span>
      <span class="home-course-title">${currentCourse.title}</span>`;
  }

  // Chapter buttons — dynamic per course
  const chapWrap = document.getElementById('chapterButtons');
  if (chapWrap) {
    chapWrap.innerHTML = '';
    currentCourse.chapters.forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'chapter-btn active';
      btn.dataset.chapter = ch.number;
      btn.textContent = `Ch ${ch.number}`;
      btn.title = ch.title;
      btn.addEventListener('click', () => toggleChapter(btn, ch.number));
      chapWrap.appendChild(btn);
    });
    selectedChapters = currentCourse.chapters.map(c => c.number);
  }

  // All / None chapter controls
  const selectAllBtn   = document.getElementById('selectAllChaptersBtn');
  const deselectAllBtn = document.getElementById('deselectAllChaptersBtn');
  if (selectAllBtn) {
    selectAllBtn.onclick = () => {
      selectedChapters = currentCourse.chapters.map(c => c.number);
      document.querySelectorAll('.chapter-btn').forEach(b => b.classList.add('active'));
    };
  }
  if (deselectAllBtn) {
    deselectAllBtn.onclick = () => {
      selectedChapters = [];
      document.querySelectorAll('.chapter-btn').forEach(b => b.classList.remove('active'));
    };
  }

  // Difficulty
  document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.diff === 'all');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDifficulty = btn.dataset.diff;
    });
  });

  // Quiz length
  document.querySelectorAll('.count-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.count === '20');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedCount = btn.dataset.count === 'all' ? 'all' : parseInt(btn.dataset.count);
      updateTimerNote();
    });
  });

  // Session timer toggle
  sessionTimerEnabled = true;
  document.querySelectorAll('.timer-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.timer === 'on');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.timer-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      sessionTimerEnabled = btn.dataset.timer === 'on';
      updateTimerNote();
    });
  });
  updateTimerNote();

  // Shuffle toggle
  shuffleEnabled = true;
  document.querySelectorAll('.shuffle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.shuffle === 'on');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.shuffle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      shuffleEnabled = btn.dataset.shuffle === 'on';
    });
  });

  // Saved state check
  checkSavedState();

  // Reset defaults
  selectedDifficulty  = 'all';
  selectedCount       = 20;
  sessionTimerEnabled = true;
  shuffleEnabled      = true;
}

function toggleChapter(btn, num) {
  btn.classList.toggle('active');
  if (btn.classList.contains('active')) {
    if (!selectedChapters.includes(num)) selectedChapters.push(num);
  } else {
    selectedChapters = selectedChapters.filter(c => c !== num);
  }
}

function updateTimerNote() {
  const note = document.getElementById('timerNote');
  if (!note) return;
  if (!sessionTimerEnabled) {
    note.textContent = 'No timer will be shown during the quiz.';
    return;
  }
  const map = { 10: '3 min', 20: '7 min', 30: '13 min', 50: '22 min', 100: '40 min', all: '60 min' };
  const label = map[selectedCount] || map[20];
  note.textContent = `Session time: ${label} for ${selectedCount === 'all' ? 'all' : selectedCount} questions`;
}

// ─── Quiz Start ───────────────────────────────────────────────────────────────

function startQuiz(resuming = false) {
  if (!currentCourse) return;

  if (!resuming) {
    // Filter questions
    let pool = allQuestions.filter(q => selectedChapters.includes(q.chapter));
    if (selectedDifficulty !== 'all') pool = pool.filter(q => q.difficulty === selectedDifficulty);

    if (pool.length === 0) {
      alert('No questions match your filters. Try different chapters or difficulty.');
      return;
    }

    // Shuffle questions
    if (shuffleEnabled) pool = shuffleArray([...pool]);

    // Slice to count
    if (selectedCount !== 'all') {
      pool = pool.slice(0, Math.min(selectedCount, pool.length));
    }

    quizQuestions = pool.map(q => {
      const shuffledOptions = (q.type === 'mcq' && shuffleEnabled)
        ? shuffleArray([...q.options])
        : [...(q.options || [])];
      return { ...q, shuffledOptions };
    });

    currentIndex   = 0;
    userAnswers    = new Array(quizQuestions.length).fill(null);
    totalTimeSpent = 0;
    quizStartTime  = Date.now();
  }

  // Reset end-quiz confirm
  const confirm = document.getElementById('endQuizConfirm');
  if (confirm) confirm.classList.remove('visible');

  showScreen('quizScreen');
  renderQuestion();
  startSessionTimer();
}

// ─── Question Rendering ───────────────────────────────────────────────────────

function renderQuestion() {
  const q = quizQuestions[currentIndex];
  if (!q) return;

  // Header info
  document.getElementById('questionCounter').textContent =
    `Question ${currentIndex + 1} of ${quizQuestions.length}`;
  document.getElementById('chapterLabel').textContent =
    `Chapter ${q.chapter} · ${q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}`;

  // Progress bar
  const pct = ((currentIndex) / quizQuestions.length) * 100;
  document.getElementById('progressFill').style.width = pct + '%';

  // Question text
  document.getElementById('questionText').textContent = q.question;

  // Type badge
  const typeBadge = document.getElementById('questionType');
  const typeMap = { mcq: 'Multiple Choice', truefalse: 'True / False', shortanswer: 'Short Answer' };
  typeBadge.textContent = typeMap[q.type] || q.type;

  // Options
  const optionsWrap = document.getElementById('optionsContainer');
  const shortWrap   = document.getElementById('shortAnswerContainer');
  const reviewWrap  = document.getElementById('reviewContainer');

  optionsWrap.innerHTML  = '';
  shortWrap.style.display  = 'none';
  reviewWrap.style.display = 'none';

  const saved = userAnswers[currentIndex];

  if (q.type === 'shortanswer') {
    shortWrap.style.display = 'block';
    const ta = document.getElementById('shortAnswerInput');
    ta.value   = saved ? saved.answer : '';
    ta.disabled = saved ? true : false;

    const submitBtn = document.getElementById('shortAnswerSubmit');
    submitBtn.style.display = saved ? 'none' : 'inline-block';

    if (saved) showReview(q, saved.answer);
  } else {
    const opts = q.shuffledOptions || q.options;
    opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;

      if (saved) {
        btn.disabled = true;
        if (opt === q.answer) btn.classList.add('correct');
        if (opt === saved.answer && opt !== q.answer) btn.classList.add('wrong');
        showReview(q, saved.answer);
      } else {
        btn.addEventListener('click', () => selectAnswer(opt));
      }
      optionsWrap.appendChild(btn);
    });
  }

  // Navigation buttons
  document.getElementById('prevBtn').disabled    = currentIndex === 0;
  document.getElementById('nextBtn').textContent =
    currentIndex === quizQuestions.length - 1 ? 'Submit Quiz' : 'Next →';
}

function selectAnswer(answer) {
  const q = quizQuestions[currentIndex];
  const isCorrect = answer.trim().toLowerCase() === q.answer.trim().toLowerCase();
  userAnswers[currentIndex] = { answer, correct: isCorrect };

  // Highlight options
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === q.answer) btn.classList.add('correct');
    if (btn.textContent === answer && !isCorrect) btn.classList.add('wrong');
  });

  showReview(q, answer);
  saveQuizState();
}

function submitShortAnswer() {
  const ta  = document.getElementById('shortAnswerInput');
  const val = ta.value.trim();
  if (!val) return;

  const q = quizQuestions[currentIndex];
  userAnswers[currentIndex] = { answer: val, correct: true, timeSpent: 0 };
  ta.disabled = true;
  document.getElementById('shortAnswerSubmit').style.display = 'none';
  showReview(q, val);
  saveQuizState();
}

function showReview(q, userAnswer) {
  const wrap = document.getElementById('reviewContainer');
  wrap.style.display = 'block';
  document.getElementById('correctAnswerText').textContent = q.answer;
  document.getElementById('explanationText').textContent   = q.explanation;
}

function autoAdvance() {
  if (!userAnswers[currentIndex]) {
    userAnswers[currentIndex] = { answer: null, correct: false };
  }
  goNext();
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function goNext() {
  if (currentIndex < quizQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

// ─── Save & Exit ──────────────────────────────────────────────────────────────

function saveAndExit() {
  saveQuizState();
  showSaveToast();
  setTimeout(() => {
    clearInterval(sessionTimerInterval);
    setupHomeScreen();
    showScreen('homeScreen');
  }, 900);
}

function showSaveToast() {
  const toast = document.getElementById('saveToast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

// ─── Session Timer ────────────────────────────────────────────────────────────

function startSessionTimer() {
  clearInterval(sessionTimerInterval);
  const el = document.getElementById('timerDisplay');
  if (!el) return;

  if (!sessionTimerEnabled) {
    el.textContent = '';
    el.className   = '';
    return;
  }

  // Use saved time if resuming, otherwise set fresh
  if (!sessionTimeLeft || sessionTimeLeft <= 0) {
    const key = selectedCount === 'all' ? 'all' : selectedCount;
    sessionTimeLeft = SESSION_TIME[key] || SESSION_TIME[20];
  }

  updateSessionTimerDisplay();

  sessionTimerInterval = setInterval(() => {
    sessionTimeLeft--;
    updateSessionTimerDisplay();
    if (sessionTimeLeft <= 0) {
      clearInterval(sessionTimerInterval);
      finishQuiz();
    }
  }, 1000);
}

function updateSessionTimerDisplay() {
  const el = document.getElementById('timerDisplay');
  if (!el) return;
  const m  = Math.floor(sessionTimeLeft / 60);
  const s  = sessionTimeLeft % 60;
  el.textContent = `⏱ ${m}:${s.toString().padStart(2, '0')}`;
  el.className   = sessionTimeLeft <= 60 ? 'timer-urgent' : '';
}

// ─── Quiz Finish ──────────────────────────────────────────────────────────────

async function finishQuiz() {
  clearInterval(sessionTimerInterval);
  sessionTimeLeft = 0;
  clearSavedState();

  const total   = quizQuestions.length;
  const correct = userAnswers.filter(a => a && a.correct).length;
  const score   = Math.round((correct / total) * 100);
  const elapsed = Math.round((Date.now() - quizStartTime) / 1000);

  const username = getCurrentUser();
  if (username) {
    await saveScore(username, currentCourse.id, {
      score, correct, total,
      time: elapsed,
      date: new Date().toLocaleDateString()
    });
  }

  await renderResults(score, correct, total, elapsed);
  showScreen('resultsScreen');
}

async function renderResults(score, correct, total, elapsed) {
  document.getElementById('scorePercent').textContent = score + '%';
  document.getElementById('scoreCorrect').textContent = correct;
  document.getElementById('scoreTotal').textContent   = total;
  document.getElementById('scoreTime').textContent    = formatTime(elapsed);
  document.getElementById('resultCourseLabel').textContent =
    `${currentCourse.code} — ${currentCourse.title}`;

  // Ring animation
  const ring = document.getElementById('scoreRing');
  if (ring) {
    const circumference = 2 * Math.PI * 54;
    ring.style.strokeDasharray  = circumference;
    ring.style.strokeDashoffset = circumference;
    ring.style.stroke = score >= 70 ? 'var(--correct)' : score >= 50 ? '#f59e0b' : 'var(--wrong)';
    setTimeout(() => {
      ring.style.strokeDashoffset = circumference - (score / 100) * circumference;
    }, 100);
  }

  // Grade message
  const msg = document.getElementById('gradeMessage');
  if (msg) {
    if      (score >= 90) msg.textContent = '🏆 Excellent!';
    else if (score >= 70) msg.textContent = '✅ Good Job!';
    else if (score >= 50) msg.textContent = '📘 Keep Studying';
    else                  msg.textContent = '💪 Keep Practicing';
  }

  // Personal best — async Firestore read
  const username = getCurrentUser();
  const best     = username ? await getPersonalBest(username, currentCourse.id) : null;
  const pbEl     = document.getElementById('personalBestDisplay');
  if (pbEl) {
    pbEl.textContent = best
      ? `Personal Best: ${best.score}% (${best.correct}/${best.total})`
      : '';
  }

  // Chapter breakdown
  renderChapterBreakdown();

  // Show/hide wrong review button
  const wrongCount = userAnswers.filter(a => a && !a.correct).length;
  const rwBtn = document.getElementById('reviewWrongBtn');
  if (rwBtn) rwBtn.style.display = wrongCount > 0 ? '' : 'none';
}

function renderChapterBreakdown() {
  const list = document.getElementById('breakdownList');
  if (!list) return;

  // Group by chapter
  const chapterMap = {};
  quizQuestions.forEach((q, i) => {
    const ch = q.chapter;
    if (!chapterMap[ch]) chapterMap[ch] = { total: 0, correct: 0 };
    chapterMap[ch].total++;
    if (userAnswers[i] && userAnswers[i].correct) chapterMap[ch].correct++;
  });

  const chapters = Object.keys(chapterMap).sort((a, b) => a - b);
  if (chapters.length <= 1) {
    document.getElementById('chapterBreakdown').style.display = 'none';
    return;
  }

  document.getElementById('chapterBreakdown').style.display = '';
  list.innerHTML = '';

  chapters.forEach(ch => {
    const { total, correct } = chapterMap[ch];
    const pct = Math.round((correct / total) * 100);
    const colorClass = pct >= 70 ? '' : pct >= 50 ? 'mid' : 'low';
    const scoreClass = pct >= 70 ? 'good' : pct < 50 ? 'bad' : '';

    // Find chapter title from course
    const chInfo = currentCourse.chapters.find(c => c.number === parseInt(ch));
    const chTitle = chInfo ? `Ch ${ch}: ${chInfo.title}` : `Chapter ${ch}`;

    list.innerHTML += `
      <div class="breakdown-row">
        <div class="breakdown-meta">
          <span class="breakdown-ch-name">${chTitle}</span>
          <span class="breakdown-ch-score ${scoreClass}">${correct}/${total} &nbsp;(${pct}%)</span>
        </div>
        <div class="breakdown-bar-track">
          <div class="breakdown-bar-fill ${colorClass}" style="width:0%" data-pct="${pct}"></div>
        </div>
      </div>`;
  });

  // Animate bars after render
  setTimeout(() => {
    list.querySelectorAll('.breakdown-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 120);
}

// ─── Leaderboard ──────────────────────────────────────────────────────────────

async function renderLeaderboard() {
  if (!currentCourse) return;

  const title = document.getElementById('leaderboardCourseLabel');
  const tbody = document.getElementById('leaderboardBody');
  if (title) title.textContent = `${currentCourse.code} — ${currentCourse.title}`;
  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;opacity:.5;">Loading…</td></tr>';

  const entries     = await getCourseLeaderboard(currentCourse.id);
  const currentUser = getCurrentUser();
  tbody.innerHTML   = '';

  if (entries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;opacity:.5;">No scores yet for this course.</td></tr>';
    return;
  }

  entries.forEach((entry, i) => {
    const tr = document.createElement('tr');
    if (entry.username === currentUser) tr.classList.add('current-user-row');
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1);
    tr.innerHTML = `
      <td>${medal}</td>
      <td>${entry.username}${entry.username === currentUser ? ' <span class="you-badge">You</span>' : ''}</td>
      <td>${entry.score}%</td>
      <td>${entry.correct}/${entry.total}</td>
      <td>${formatTime(entry.time)}</td>`;
    tbody.appendChild(tr);
  });
}

// ─── Save / Resume State ──────────────────────────────────────────────────────

function saveQuizState() {
  if (!currentCourse) return;
  const state = {
    courseId: currentCourse.id,
    quizQuestions, currentIndex, userAnswers,
    sessionTimerEnabled, sessionTimeLeft, quizStartTime
  };
  localStorage.setItem('quizSavedState_' + currentCourse.id, JSON.stringify(state));
}

function loadSavedState(courseId) {
  const raw = localStorage.getItem('quizSavedState_' + courseId);
  return raw ? JSON.parse(raw) : null;
}

function clearSavedState() {
  if (currentCourse) {
    localStorage.removeItem('quizSavedState_' + currentCourse.id);
  }
}

function checkSavedState() {
  if (!currentCourse) return;
  const state = loadSavedState(currentCourse.id);
  const resumeBar = document.getElementById('resumeBar');
  if (!resumeBar) return;
  if (state && state.quizQuestions && state.quizQuestions.length) {
    const done = state.userAnswers.filter(Boolean).length;
    resumeBar.style.display = 'flex';
    document.getElementById('resumeText').textContent =
      `Resume: ${currentCourse.code} — ${done}/${state.quizQuestions.length} answered`;
  } else {
    resumeBar.style.display = 'none';
  }
}

function resumeQuiz() {
  if (!currentCourse) return;
  const state = loadSavedState(currentCourse.id);
  if (!state) return;
  quizQuestions       = state.quizQuestions;
  currentIndex        = state.currentIndex;
  userAnswers         = state.userAnswers;
  sessionTimerEnabled = state.sessionTimerEnabled ?? true;
  sessionTimeLeft     = state.sessionTimeLeft     ?? 0;
  quizStartTime       = state.quizStartTime       || Date.now();
  startQuiz(true);
}

// ─── Share Results ────────────────────────────────────────────────────────────

function shareResults() {
  const score   = document.getElementById('scorePercent').textContent;
  const correct = document.getElementById('scoreCorrect').textContent;
  const total   = document.getElementById('scoreTotal').textContent;
  const text    = `I scored ${score} (${correct}/${total}) on ${currentCourse.code} — ${currentCourse.title}! 🎯`;
  if (navigator.share) {
    navigator.share({ text });
  } else {
    navigator.clipboard.writeText(text)
      .then(() => alert('Result copied to clipboard!'))
      .catch(() => alert(text));
  }
}

// ─── Utility ──────────────────────────────────────────────────────────────────

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(seconds) {
  if (!seconds || seconds < 0) return '0s';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

// ─── Wrong Answer Review ──────────────────────────────────────────────────────

function openWrongReview() {
  const wrong = quizQuestions
    .map((q, i) => ({ q, userAns: userAnswers[i] }))
    .filter(({ userAns }) => userAns && !userAns.correct);

  const list = document.getElementById('wrongAnswerList');
  const sub  = document.getElementById('rwSubtitle');
  if (!list) return;

  if (sub) sub.textContent = `${wrong.length} question${wrong.length !== 1 ? 's' : ''} answered incorrectly`;

  if (wrong.length === 0) {
    list.innerHTML = '<div class="rw-empty">🎉 No wrong answers — perfect score!</div>';
  } else {
    list.innerHTML = '';
    wrong.forEach(({ q, userAns }, idx) => {
      const card = document.createElement('div');
      card.className = 'wrong-card';
      card.innerHTML = `
        <div class="wrong-card-num">Question ${idx + 1} · Chapter ${q.chapter}</div>
        <div class="wrong-card-question">${q.question}</div>
        <div class="wrong-card-answers">
          <div class="wrong-your-answer">✗ Your answer: ${userAns.answer || 'No answer'}</div>
          <div class="wrong-correct-answer">✓ Correct: ${q.answer}</div>
        </div>
        ${q.explanation ? `<div class="wrong-explanation">${q.explanation}</div>` : ''}`;
      list.appendChild(card);
    });
  }

  showScreen('reviewWrongScreen');
}

// ─── Study Mode ───────────────────────────────────────────────────────────────

function startStudyMode() {
  if (!currentCourse || !allQuestions.length) return;

  let pool = allQuestions.filter(q => selectedChapters.includes(q.chapter));
  if (selectedDifficulty !== 'all') pool = pool.filter(q => q.difficulty === selectedDifficulty);

  if (pool.length === 0) {
    alert('No questions match your filters.');
    return;
  }

  if (shuffleEnabled) pool = shuffleArray([...pool]);
  if (selectedCount !== 'all') pool = pool.slice(0, Math.min(selectedCount, pool.length));

  studyQuestions = pool;
  studyIndex     = 0;
  studyKnew      = 0;
  studyDidnt     = 0;

  showScreen('studyScreen');
  renderStudyCard();
}

function renderStudyCard() {
  if (studyIndex >= studyQuestions.length) {
    showStudyComplete();
    return;
  }

  const q = studyQuestions[studyIndex];

  // Progress
  const pct = (studyIndex / studyQuestions.length) * 100;
  document.getElementById('studyProgressFill').style.width = pct + '%';
  document.getElementById('studyCounter').textContent =
    `Card ${studyIndex + 1} of ${studyQuestions.length}`;
  document.getElementById('studyChapterLabel').textContent =
    `Chapter ${q.chapter} · ${q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}`;
  document.getElementById('studyScorePill').innerHTML =
    `✅ ${studyKnew} &nbsp;❌ ${studyDidnt}`;

  // Question
  document.getElementById('studyQuestion').textContent = q.question;

  // Reset card to front
  const back = document.getElementById('flashcardBack');
  back.classList.remove('visible');
  document.getElementById('revealBtn').style.display = '';

  // Answer & explanation (populated but hidden until reveal)
  let answerText = q.answer;
  if (q.type === 'mcq' || q.type === 'truefalse') {
    answerText = q.answer;
  }
  document.getElementById('studyAnswer').textContent      = answerText;
  document.getElementById('studyExplanation').textContent = q.explanation || '';
}

function revealStudyAnswer() {
  document.getElementById('flashcardBack').classList.add('visible');
  document.getElementById('revealBtn').style.display = 'none';
}

function studyRate(knew) {
  if (knew) studyKnew++; else studyDidnt++;
  studyIndex++;
  renderStudyCard();
}

function showStudyComplete() {
  const flashcard = document.getElementById('flashcard');
  const total = studyKnew + studyDidnt;
  const pct   = total > 0 ? Math.round((studyKnew / total) * 100) : 0;
  flashcard.innerHTML = `
    <div class="study-complete">
      <div class="study-complete-title">Session Complete 🎉</div>
      <div class="study-complete-score">${pct}%</div>
      <div class="study-complete-sub">${studyKnew} knew it &nbsp;·&nbsp; ${studyDidnt} didn't</div>
      <button class="btn-reveal" onclick="startStudyMode()">Study Again</button>
      <button class="btn-study" style="margin-top:4px" onclick="showScreen('homeScreen')">Back to Setup</button>
    </div>`;
  document.getElementById('studyProgressFill').style.width = '100%';
}

// ─── Theme Toggle ─────────────────────────────────────────────────────────────

function initTheme() {
  const saved = localStorage.getItem('quizTheme') || 'dark';
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : '');
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = theme === 'light' ? '☀️' : '🌙';
  localStorage.setItem('quizTheme', theme);
}

function toggleTheme() {
  const current = localStorage.getItem('quizTheme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

// ─── DOM Ready ────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ── Theme ────────────────────────────────────────────────
  initTheme();
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

  // ── Course select back from home ─────────────────────────
  const backToCoursesBtn = document.getElementById('backToCoursesBtn');
  if (backToCoursesBtn) {
    backToCoursesBtn.addEventListener('click', () => {
      clearInterval(sessionTimerInterval);
      showScreen('courseSelectScreen');
      renderCourseCards();
    });
  }

  // ── Start Quiz button ────────────────────────────────────
  const startBtn = document.getElementById('startQuizBtn');
  if (startBtn) startBtn.addEventListener('click', () => startQuiz(false));

  // ── Study Mode button ────────────────────────────────────
  const studyBtn = document.getElementById('startStudyBtn');
  if (studyBtn) studyBtn.addEventListener('click', startStudyMode);

  // ── Resume button ────────────────────────────────────────
  const resumeBtn = document.getElementById('resumeBtn');
  if (resumeBtn) resumeBtn.addEventListener('click', resumeQuiz);

  // ── Quiz navigation ──────────────────────────────────────
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (prevBtn) prevBtn.addEventListener('click', goPrev);
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (currentIndex === quizQuestions.length - 1) finishQuiz();
    else goNext();
  });

  // ── Short answer submit ──────────────────────────────────
  const saSubmit = document.getElementById('shortAnswerSubmit');
  if (saSubmit) saSubmit.addEventListener('click', submitShortAnswer);

  // ── End Quiz button ──────────────────────────────────────
  const endQuizBtn        = document.getElementById('endQuizBtn');
  const endQuizConfirm    = document.getElementById('endQuizConfirm');
  const endQuizConfirmYes = document.getElementById('endQuizConfirmYes');
  const endQuizConfirmNo  = document.getElementById('endQuizConfirmNo');

  if (endQuizBtn) {
    endQuizBtn.addEventListener('click', () => {
      endQuizConfirm.classList.toggle('visible');
    });
  }
  if (endQuizConfirmYes) {
    endQuizConfirmYes.addEventListener('click', () => {
      endQuizConfirm.classList.remove('visible');
      finishQuiz();
    });
  }
  if (endQuizConfirmNo) {
    endQuizConfirmNo.addEventListener('click', () => {
      endQuizConfirm.classList.remove('visible');
    });
  }

  // ── Save & Exit button ───────────────────────────────────
  const saveExitBtn = document.getElementById('saveExitBtn');
  if (saveExitBtn) saveExitBtn.addEventListener('click', saveAndExit);

  // ── Results screen buttons ───────────────────────────────
  const retakeBtn      = document.getElementById('retakeBtn');
  const leaderboardBtn = document.getElementById('leaderboardBtn');
  const backHomeBtn    = document.getElementById('backHomeBtn');
  const shareBtn       = document.getElementById('shareBtn');
  const reviewWrongBtn = document.getElementById('reviewWrongBtn');

  if (retakeBtn)      retakeBtn.addEventListener('click', () => startQuiz(false));
  if (reviewWrongBtn) reviewWrongBtn.addEventListener('click', openWrongReview);
  if (leaderboardBtn) leaderboardBtn.addEventListener('click', () => {
    leaderboardReturnScreen = 'resultsScreen';
    renderLeaderboard();
    showScreen('leaderboardScreen');
    document.getElementById('leaderboardBackBtn').textContent = '← Back to Results';
  });
  if (backHomeBtn) backHomeBtn.addEventListener('click', () => {
    setupHomeScreen();
    showScreen('homeScreen');
  });
  if (shareBtn) shareBtn.addEventListener('click', shareResults);

  // ── Wrong review back button ─────────────────────────────
  const rwBack = document.getElementById('reviewWrongBackBtn');
  if (rwBack) rwBack.addEventListener('click', () => showScreen('resultsScreen'));

  // ── Study mode buttons ───────────────────────────────────
  const revealBtn  = document.getElementById('revealBtn');
  const knewBtn    = document.getElementById('knewItBtn');
  const didntBtn   = document.getElementById('didntKnowBtn');
  const studyExit  = document.getElementById('studyExitBtn');

  if (revealBtn) revealBtn.addEventListener('click', revealStudyAnswer);
  if (knewBtn)   knewBtn.addEventListener('click',   () => studyRate(true));
  if (didntBtn)  didntBtn.addEventListener('click',  () => studyRate(false));
  if (studyExit) studyExit.addEventListener('click', () => {
    showScreen('homeScreen');
  });

  // ── Leaderboard back button ──────────────────────────────
  const lbBack = document.getElementById('leaderboardBackBtn');
  if (lbBack) lbBack.addEventListener('click', () => showScreen(leaderboardReturnScreen));

  // ── Home → leaderboard shortcut ─────────────────────────
  const homeLeaderboardBtn = document.getElementById('homeLeaderboardBtn');
  if (homeLeaderboardBtn) {
    homeLeaderboardBtn.addEventListener('click', () => {
      leaderboardReturnScreen = 'homeScreen';
      renderLeaderboard();
      showScreen('leaderboardScreen');
      document.getElementById('leaderboardBackBtn').textContent = '← Back to Quiz Setup';
    });
  }

  // ── Sign out buttons ─────────────────────────────────────
  document.querySelectorAll('.signOutBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      logoutUser();
      showScreen('loginScreen');
    });
  });

  // ── Keyboard navigation ──────────────────────────────────
  document.addEventListener('keydown', e => {
    const active = document.querySelector('.screen[style*="flex"]');
    if (!active) return;

    if (active.id === 'quizScreen') {
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (document.activeElement.tagName !== 'TEXTAREA') goNext();
      }
      if (e.key === 'ArrowLeft') goPrev();
    }

    if (active.id === 'studyScreen') {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        const back = document.getElementById('flashcardBack');
        if (!back.classList.contains('visible')) revealStudyAnswer();
        else studyRate(true); // Enter = knew it
      }
      if (e.key === 'ArrowRight') {
        const back = document.getElementById('flashcardBack');
        if (back.classList.contains('visible')) studyRate(true);
      }
      if (e.key === 'ArrowLeft') {
        const back = document.getElementById('flashcardBack');
        if (back.classList.contains('visible')) studyRate(false);
      }
    }
  });
});
