// ========================================================
//  V2: XP, STREAK, COMBO, PALETTE, THEME, SOUND, KEYS
// ========================================================
let xp = parseInt(localStorage.getItem('psm_xp') || '0');
let streak = parseInt(localStorage.getItem('psm_streak') || '0');
let soundOn = localStorage.getItem('psm_sound') !== 'off';
state.combo = 0;

function updateChips() {
  const dc = dailyCount(), gf = document.getElementById('goal-fill');
  if (gf) { gf.style.strokeDashoffset = 213.6 * (1 - Math.min(dc / 20, 1)); document.getElementById('goal-text').textContent = dc >= 20 ? '🎉 Goal complete!' : dc + ' / 20 questions'; }
  const lvl = Math.floor(xp / 100) + 1;
  document.getElementById('chip-streak').textContent = `🔥 ${streak} day${streak === 1 ? '' : 's'}`;
  document.getElementById('chip-xp').textContent = `⭐ Lv ${lvl} · ${xp % 100}/100 XP`;
  document.getElementById('btn-sound').textContent = soundOn ? '🔊' : '🔇';
  document.getElementById('btn-theme').textContent =
    document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
}

// keep header chips in sync whenever stats refresh
const _origUpdateHeaderStats = updateHeaderStats;
updateHeaderStats = function () { _origUpdateHeaderStats(); updateChips(); };

const dayKey = () => 'psm_day_' + new Date().toDateString();
const dailyCount = () => parseInt(localStorage.getItem(dayKey()) || '0');
function touchStreak() {
  localStorage.setItem(dayKey(), dailyCount() + 1);
  const today = new Date().toDateString();
  const last = localStorage.getItem('psm_last_day');
  if (last === today) return;
  const yesterday = new Date(Date.now() - 864e5).toDateString();
  streak = last === yesterday ? streak + 1 : 1;
  localStorage.setItem('psm_last_day', today);
  localStorage.setItem('psm_streak', streak);
}

function onAnswered(isCorrect) {
  touchStreak();
  if (isCorrect) {
    state.combo++;
    xp += 10 + Math.min(state.combo, 5) * 2;
    if (state.combo > 0 && state.combo % 3 === 0) showToast(`🔥 ${state.combo} in a row! Bonus XP!`);
  } else {
    state.combo = 0;
  }
  localStorage.setItem('psm_xp', xp);
  beep(isCorrect);
  updateChips();
}

function updateCombo() {
  const el = document.getElementById('combo-chip');
  if (!el) return;
  el.innerHTML = state.combo >= 2 ? `<b>🔥 ${state.combo} correct in a row</b>` : '';
}

function renderPalette() {
  const el = document.getElementById('q-palette');
  if (!el) return;
  el.innerHTML = state.questions.map((q, i) => {
    const a = state.answers[i];
    let c = 'pal-dot';
    if (a !== null) c += a === q.ans ? ' ok' : ' bad';
    if (i === state.current) c += ' cur';
    return `<button class="${c}" onclick="jumpQ(${i})">${i + 1}</button>`;
  }).join('');
}

function jumpQ(i) {
  state.current = i;
  state.answered = state.answers[i] !== null;
  renderQuestion();
}

// Sound (tiny WebAudio beeps, no files needed)
let audioCtx;
function beep(ok) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    o.type = ok ? 'sine' : 'sawtooth';
    o.frequency.setValueAtTime(ok ? 660 : 180, audioCtx.currentTime);
    if (ok) o.frequency.linearRampToValueAtTime(990, audioCtx.currentTime + 0.12);
    g.gain.setValueAtTime(0.08, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
    o.start(); o.stop(audioCtx.currentTime + 0.25);
  } catch (e) {}
  if (!ok && navigator.vibrate) navigator.vibrate(80);
}
function toggleSound() {
  soundOn = !soundOn;
  localStorage.setItem('psm_sound', soundOn ? 'on' : 'off');
  updateChips();
}

// Dark mode
function toggleTheme() {
  const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  localStorage.setItem('psm_theme', dark ? 'dark' : 'light');
  updateChips();
}
if (localStorage.getItem('psm_theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

// Search filter for unit / past pickers
function filterGrid(q, gridId) {
  q = q.toLowerCase().trim();
  document.querySelectorAll('#' + gridId + ' > div').forEach(c => {
    c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

// Bigger celebration for good scores
function bigConfetti() {
  for (let i = 0; i < 5; i++) setTimeout(fireConfetti, i * 250);
}

// Keyboard shortcuts inside the quiz
document.addEventListener('keydown', e => {
  if (!document.getElementById('screen-quiz').classList.contains('active')) return;
  const xm = document.getElementById('exit-modal'); if (xm && !xm.hidden) return;
  if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey) return;
  const k = e.key.toLowerCase();
  const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
  if (k in map && !state.answered) { selectAnswer(map[k]); return; }
  if (k === 'enter' || k === 'arrowright') {
    if (state.current < state.questions.length - 1) nextQ();
    else if (state.answered) showResults();
  } else if (k === 'arrowleft') prevQ();
});

