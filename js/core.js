let state = {
  mode: null, // 'unit' | 'mock' | 'past'
  unitId: null,
  pastSetId: null,
  questions: [],
  current: 0,
  answers: [],
  totalAttempted: parseInt(localStorage.getItem('psm_attempted') || '0'),
  totalCorrect: parseInt(localStorage.getItem('psm_correct') || '0'),
  bestScore: parseFloat(localStorage.getItem('psm_best') || '0'),
  timerInterval: null,
  timerSec: 0,
  mockTotalSec: 0,
  answered: false
};

// ========================================================
//  INIT
// ========================================================
document.addEventListener('DOMContentLoaded', () => {
  buildUnitGrid();
  buildPastGrid();
  updateHeaderStats();
});

function updateHeaderStats() {
  document.getElementById('hdr-attempted').textContent = state.totalAttempted;
  const acc = state.totalAttempted > 0 ? Math.round((state.totalCorrect / state.totalAttempted) * 100) : 0;
  document.getElementById('hdr-accuracy').textContent = acc + '%';
  document.getElementById('total-q-count').textContent = state.totalAttempted;
  document.getElementById('total-correct').textContent = state.totalCorrect;
  document.getElementById('best-score').textContent = state.bestScore > 0 ? state.bestScore + '%' : '—';
}

function buildUnitGrid() {
  const grid = document.getElementById('units-grid');
  grid.innerHTML = '';
  UNITS.forEach(u => {
    const done = parseInt(localStorage.getItem(`psm_unit_${u.id}_done`) || '0');
    const pct = Math.round((done / u.questions.length) * 100);
    const colors = {
      teal: '#0EA5E9', amber: '#F59E0B', pink: '#F43F5E', lime: '#84CC16',
      purple: '#8B5CF6', emerald: '#10B981', orange: '#F97316', navy: '#0F172A'
    };
    grid.innerHTML += `
      <div class="unit-card" data-color="${u.color}" onclick="startUnit(${u.id})">
        <div class="unit-emoji">${u.emoji}</div>
        <div class="unit-name">Unit ${u.id}: ${u.name}</div>
        <div class="unit-meta">${u.questions.length} questions</div>
        <div class="unit-progress-bar">
          <div class="unit-progress-fill" style="width:${pct}%;background:${colors[u.color]}"></div>
        </div>
      </div>`;
  });
}

// ========================================================
//  NAVIGATION
// ========================================================
function showScreen(id) {
  clearInterval(state.timerInterval);
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  if (id === 'home') updateHeaderStats();
  if (id === 'unit-picker') buildUnitGrid();
  if (id === 'past-picker') buildPastGrid();
}

function buildPastGrid() {
  const grid = document.getElementById('past-grid');
  if (!grid) return;
  grid.innerHTML = '';
  PAST_SETS.forEach(ps => {
    const done = parseInt(localStorage.getItem(`psm_past_${ps.id}_done`) || '0');
    const pct = Math.round((done / ps.questions.length) * 100);
    const tagHtml = ps.tags.map(t => `<span class="past-tag">${t}</span>`).join('');
    grid.innerHTML += `
      <div class="past-card" onclick="startPastSet('${ps.id}')">
        <div class="past-year-badge">${ps.year}</div>
        <div class="past-card-title">${ps.title}</div>
        <div class="past-card-meta">${ps.questions.length} questions · Timed</div>
        <div class="past-card-tags">${tagHtml}</div>
        <div class="past-progress-bar">
          <div class="past-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>`;
  });
}

function startPastSet(setId) {
  const ps = PAST_SETS.find(s => s.id === setId);
  if (!ps) return;
  state.mode = 'past';
  state.pastSetId = setId;
  state.questions = [...ps.questions];
  initQuiz(true);
}

function startUnit(unitId) {
  const unit = UNITS.find(u => u.id === unitId);
  state.mode = 'unit';
  state.unitId = unitId;
  state.questions = [...unit.questions];
  initQuiz(false);
}

function startMockTest() {
  state.mode = 'mock';
  state.unitId = null;
  let qs = [];
  UNITS.forEach(u => qs.push(...u.questions.map(q => ({...q, unitName: u.name}))));
  // Shuffle
  for (let i = qs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [qs[i], qs[j]] = [qs[j], qs[i]];
  }
  state.questions = qs;
  initQuiz(true);
}

function initQuiz(timed) {
  state.current = 0;
  state.answers = new Array(state.questions.length).fill(null);
  state.answered = false;
  clearInterval(state.timerInterval);

  showScreen('quiz');

  state.combo = 0;
  // Mode label
  const lbl = document.getElementById('quiz-mode-label');
  if (state.mode === 'past') {
    const ps = PAST_SETS.find(s => s.id === state.pastSetId);
    lbl.textContent = `📜 ${ps ? ps.title : 'Past Question Set'}`;
    lbl.style.color = '#92400E';
  } else if (state.mode === 'mock') {
    lbl.textContent = '🎯 Full Mock Test – All Units';
    lbl.style.color = '#6D28D9';
  } else {
    const u = UNITS.find(u => u.id === state.unitId);
    lbl.textContent = u ? `📚 Unit ${u.id}: ${u.name}` : '';
    lbl.style.color = '#1D4ED8';
  }

  if (timed) {
    state.mockTotalSec = state.questions.length * 60; // 1 min per Q
    state.timerSec = state.mockTotalSec;
    const td = document.getElementById('timer-display');
    td.style.display = 'flex';
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.timerSec--;
      if (state.timerSec <= 0) {
        clearInterval(state.timerInterval);
        showResults();
        return;
      }
      updateTimerDisplay();
    }, 1000);
  } else {
    document.getElementById('timer-display').style.display = 'none';
  }

  renderQuestion();
}

function updateTimerDisplay() {
  const m = Math.floor(state.timerSec / 60).toString().padStart(2, '0');
  const s = (state.timerSec % 60).toString().padStart(2, '0');
  const el = document.getElementById('timer-val');
  const wrap = document.getElementById('timer-display');
  if (el) el.textContent = `${m}:${s}`;
  if (wrap) wrap.className = 'timer-display' + (state.timerSec < 30 ? ' warning' : '');
}

// ========================================================
//  QUIZ RENDER
// ========================================================
function renderQuestion() {
  const q = state.questions[state.current];
  const total = state.questions.length;
  const pct = ((state.current) / total) * 100;
  const fillEl = document.getElementById('progress-fill');
  fillEl.style.width = pct + '%';
  if (state.mode === 'past') fillEl.style.background = 'linear-gradient(90deg, #F59E0B, #D97706)';
  else if (state.mode === 'mock') fillEl.style.background = 'linear-gradient(90deg, #8B5CF6, #F43F5E)';
  else fillEl.style.background = 'linear-gradient(90deg, #0EA5E9, #8B5CF6)';
  const correct = state.answers.filter((a, i) => a !== null && a === state.questions[i].ans).length;
  document.getElementById('score-badge').textContent = `${correct}/${state.current}`;
  state.answered = state.answers[state.current] !== null;

  const letters = ['A', 'B', 'C', 'D'];
  const chosenAns = state.answers[state.current];

  const qBadgeColor = state.mode === 'past' ? '#D97706' : state.mode === 'mock' ? '#8B5CF6' : '#0EA5E9';
  const qArea = document.getElementById('question-area');
  qArea.innerHTML = `
    <div class="question-card">
      <div class="q-number" style="background:${qBadgeColor}">Q${state.current + 1} of ${total}</div>
      <div class="question-text">${q.q}</div>
      <div class="options-list" id="options-list">
        ${q.opts.map((opt, i) => {
          let cls = '';
          if (state.answered) {
            if (i === q.ans) cls = 'correct';
            else if (i === chosenAns) cls = 'wrong';
            else cls = 'dimmed';
          }
          return `<button class="option-btn ${cls}" onclick="selectAnswer(${i})" ${state.answered ? 'disabled' : ''}>
            <span class="option-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="explanation-box ${state.answered ? 'show' : ''}" id="exp-box">
        <strong>💡 Explanation:</strong> ${q.exp}
      </div>
    </div>`;

  renderNav();
  renderPalette();
  updateCombo();
  addBookmarkBtn();
}

function selectAnswer(idx) {
  if (state.answered) return;
  state.answers[state.current] = idx;
  state.answered = true;

  const q = state.questions[state.current];
  const isCorrect = idx === q.ans;

  state.totalAttempted++;
  if (isCorrect) state.totalCorrect++;
  localStorage.setItem('psm_attempted', state.totalAttempted);
  localStorage.setItem('psm_correct', state.totalCorrect);
  onAnswered(isCorrect);

  if (isCorrect) {
    fireConfetti();
    showToast('✅ Correct! Well done!');
  } else {
    document.querySelector('.question-card').classList.add('shake');
    showToast('❌ Incorrect. Review the explanation.');
    setTimeout(() => document.querySelector('.question-card')?.classList.remove('shake'), 500);
  }

  renderQuestion();
}

function renderNav() {
  const nav = document.getElementById('quiz-nav');
  const total = state.questions.length;
  const isLast = state.current === total - 1;

  nav.innerHTML = `
    ${state.current > 0 ? `<button class="nav-btn skip" onclick="prevQ()">← Prev</button>` : '<div></div>'}
    ${!state.answered ? `<button class="nav-btn skip" onclick="skipQ()">Skip →</button>` : ''}
    ${state.answered ? (isLast
      ? `<button class="nav-btn" onclick="showResults()">See Results 🏆</button>`
      : `<button class="nav-btn" onclick="nextQ()">Next →</button>`) 
      : (isLast ? `<button class="nav-btn skip" onclick="showResults()">Finish</button>` : '')}
  `;
}

function nextQ() {
  if (state.current < state.questions.length - 1) {
    state.current++;
    state.answered = state.answers[state.current] !== null;
    renderQuestion();
  }
}
function prevQ() {
  if (state.current > 0) {
    state.current--;
    state.answered = state.answers[state.current] !== null;
    renderQuestion();
  }
}
function skipQ() {
  nextQ();
}
function confirmExit() {
  if (confirm('Exit quiz? Your current progress will be lost.')) {
    clearInterval(state.timerInterval);
    if (state.mode === 'mock') showScreen('home');
    else if (state.mode === 'past') showScreen('past-picker');
    else showScreen('unit-picker');
  }
}

// ========================================================
//  RESULTS
// ========================================================
function showResults() {
  clearInterval(state.timerInterval);
  const qs = state.questions;
  const total = qs.length;
  const correct = state.answers.filter((a, i) => a !== null && a === qs[i].ans).length;
  const wrong = state.answers.filter((a, i) => a !== null && a !== qs[i].ans).length;
  const skipped = state.answers.filter(a => a === null).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  if (pct > state.bestScore) {
    state.bestScore = pct;
    localStorage.setItem('psm_best', pct);
  }

  // Update unit/past progress
  if (state.mode === 'unit') {
    const answered = total - skipped;
    localStorage.setItem(`psm_unit_${state.unitId}_done`, answered);
  }
  if (state.mode === 'past') {
    const answered = total - skipped;
    localStorage.setItem(`psm_past_${state.pastSetId}_done`, answered);
  }

  let emoji = '😐', title = 'Keep Practicing!', subtitle = 'Every attempt makes you stronger.';
  if (pct >= 90) { emoji = '🏆'; title = 'Outstanding!'; subtitle = 'You are exam-ready!'; }
  else if (pct >= 75) { emoji = '🎉'; title = 'Great Work!'; subtitle = 'Almost there — polish the weak spots!'; }
  else if (pct >= 50) { emoji = '📚'; title = 'Good Effort!'; subtitle = 'Review explanations and try again.'; }
  else { emoji = '💪'; title = 'Keep Going!'; subtitle = 'Consistency is key. Revise and retry!'; }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-subtitle').textContent = subtitle;
  document.getElementById('res-correct').textContent = correct;
  document.getElementById('res-wrong').textContent = wrong;
  document.getElementById('res-skip').textContent = skipped;
  document.getElementById('ring-pct').textContent = pct + '%';
  document.getElementById('ring-lbl').textContent = `${correct}/${total}`;

  const ringColor = pct >= 75 ? '#10B981' : pct >= 50 ? '#F59E0B' : '#F43F5E';
  const rf = document.getElementById('ring-fill');
  rf.setAttribute('stroke', ringColor);
  const circumference = 339.3;
  setTimeout(() => {
    rf.style.strokeDashoffset = circumference - (pct / 100) * circumference;
  }, 100);

  showScreen('results');
  updateHeaderStats();
  if (pct >= 75) bigConfetti();
}

function retryQuiz() {
  if (state.mode === 'unit') startUnit(state.unitId);
  else if (state.mode === 'past') startPastSet(state.pastSetId);
  else startMockTest();
}

function toggleReview() {
  const panel = document.getElementById('review-panel');
  if (panel.style.display === 'none') {
    buildReview();
    panel.style.display = 'block';
  } else {
    panel.style.display = 'none';
  }
}

function buildReview() {
  const panel = document.getElementById('review-panel');
  const letters = ['A', 'B', 'C', 'D'];
  panel.innerHTML = '<h3 style="font-family:Fraunces,serif;margin-bottom:1rem;font-size:1rem;">📋 Answer Review</h3>' +
    state.questions.map((q, i) => {
      const ua = state.answers[i];
      const isCorrect = ua === q.ans;
      const cls = ua === null ? '' : (isCorrect ? 'correct-item' : 'wrong-item');
      return `<div class="review-item ${cls}">
        <div class="review-q">Q${i+1}. ${q.q}</div>
        <div class="review-ans">
          <span class="correct-ans">✓ Correct: ${letters[q.ans]}. ${q.opts[q.ans]}</span><br>
          ${ua !== null && !isCorrect ? `<span class="your-ans">✗ Your answer: ${letters[ua]}. ${q.opts[ua]}</span>` : ''}
          ${ua === null ? `<span style="color:var(--muted)">⊘ Skipped</span>` : ''}
        </div>
      </div>`;
    }).join('');
}

// ========================================================
//  CONFETTI
// ========================================================
function fireConfetti() {
  const colors = ['#0EA5E9','#F59E0B','#F43F5E','#84CC16','#8B5CF6','#10B981'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 40 + 20}vh;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      --tx: ${(Math.random() - 0.5) * 120}px;
      animation-delay: ${Math.random() * 0.3}s;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
}

// ========================================================
//  TOAST
// ========================================================
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

