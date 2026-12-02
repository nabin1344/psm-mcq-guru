// ========================================================
//  V4: BOOKMARKS, MISTAKE NOTEBOOK, DAILY CHALLENGE, INSIGHTS
// ========================================================
const LS = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const SV = (k, v) => localStorage.setItem(k, JSON.stringify(v));
let _qIndex = null;
function allQ() {
  if (_qIndex) return _qIndex.list;
  const list = [], byText = new Map();
  const add = (q, cat) => { const e = { q, cat }; list.push(e); byText.set(q.q, e); };
  UNITS.forEach(u => u.questions.forEach(q => add(q, u.name)));
  PAST_SETS.forEach(p => p.questions.forEach(q => add(q, 'Past papers')));
  _qIndex = { list, byText };
  return list;
}
const catOf = t => (allQ(), _qIndex.byText.get(t) || {}).cat || 'Other';
const qByText = t => (allQ(), _qIndex.byText.get(t) || {}).q;

// Record per-unit stats + mistake notebook on every answer
const _oa = onAnswered;
onAnswered = function (ok) {
  _oa(ok);
  const q = state.questions[state.current]; if (!q) return;
  const st = LS('psm_stats', {}), c = catOf(q.q);
  st[c] = st[c] || [0, 0]; st[c][0]++; if (ok) st[c][1]++;
  SV('psm_stats', st);
  let wr = LS('psm_wrong', []);
  if (!ok) { if (!wr.includes(q.q)) wr.push(q.q); } else wr = wr.filter(t => t !== q.q);
  SV('psm_wrong', wr);
  updateQuick();
};

// Bookmark button on each question
function addBookmarkBtn() {
  const card = document.querySelector('.question-card'), q = state.questions[state.current];
  if (!card || !q) return;
  const on = LS('psm_bm', []).includes(q.q);
  card.insertAdjacentHTML('beforeend', `<button class="bm-btn ${on ? 'on' : ''}" onclick="toggleBookmark()" aria-label="Bookmark this question" title="Bookmark">${on ? '★' : '☆'}</button>`);
}
function toggleBookmark() {
  const t = state.questions[state.current].q, b = LS('psm_bm', []), i = b.indexOf(t);
  if (i >= 0) b.splice(i, 1); else b.push(t);
  SV('psm_bm', b);
  showToast(i >= 0 ? 'Bookmark removed' : '★ Saved to Bookmarks');
  document.querySelector('.bm-btn')?.remove(); addBookmarkBtn(); updateQuick();
}

// Custom practice sets (bookmarks, mistakes, daily challenge, retry-wrong)
function startCustom(list, title) {
  state.mode = 'custom'; state.unitId = null;
  state.customList = list; state.customTitle = title;
  state.questions = list.map(q => ({ ...q }));
  initQuiz(false);
  const l = document.getElementById('quiz-mode-label'); l.textContent = title; l.style.color = '#4338CA';
}
function openBookmarks() {
  const l = LS('psm_bm', []).map(qByText).filter(Boolean);
  l.length ? startCustom(l, '★ My Bookmarks') : showToast('No bookmarks yet — tap ☆ on any question');
}
function openMistakes() {
  const l = LS('psm_wrong', []).map(qByText).filter(Boolean);
  l.length ? startCustom(l, '🧠 Mistake Notebook') : showToast('No mistakes saved yet — great job! 🎉');
}
function dailyChallenge() {
  let h = 0; for (const c of new Date().toDateString()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { h = (h + 0x6D2B79F5) >>> 0; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pool = allQ().map(x => x.q);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  startCustom(pool.slice(0, 5), '⚡ Daily Challenge — same 5 for everyone today');
}
function retryWrong() {
  const l = state.questions.filter((q, i) => state.answers[i] !== null && state.answers[i] !== q.ans);
  l.length ? startCustom(l, '🎯 Retrying your wrong answers') : showToast('Nothing wrong to retry 👏');
}

// Make custom mode work with exit / retry / navigation
const _ce = confirmExit;
confirmExit = function () {
  if (state.mode !== 'custom') return _ce();
  if (confirm('Exit quiz? Your current progress will be lost.')) { clearInterval(state.timerInterval); showScreen('home'); }
};
const _rq = retryQuiz;
retryQuiz = function () { state.mode === 'custom' ? startCustom(state.customList, state.customTitle) : _rq(); };

// Home quick-tools row + results button + insights screen
document.querySelector('.mode-grid').insertAdjacentHTML('afterend', `
  <div class="quick-row">
    <div class="quick" role="button" tabindex="0" onclick="dailyChallenge()"><b>⚡</b>Daily Challenge<small>5 new Qs today</small></div>
    <div class="quick" role="button" tabindex="0" onclick="openBookmarks()"><b>★</b>Bookmarks<small id="qk-bm">0 saved</small></div>
    <div class="quick" role="button" tabindex="0" onclick="openMistakes()"><b>🧠</b>Mistake Notebook<small id="qk-wr">0 to fix</small></div>
    <div class="quick" role="button" tabindex="0" onclick="showScreen('insights')"><b>📊</b>My Insights<small>Progress &amp; badges</small></div>
  </div>`);
document.querySelector('.action-row').insertAdjacentHTML('afterbegin', '<button class="action-btn secondary" onclick="retryWrong()">🎯 Retry wrong</button>');
document.body.insertAdjacentHTML('beforeend', `<div id="screen-insights" class="screen"><div class="section-header"><button class="back-btn" onclick="showScreen('home')">← Back</button><div class="section-title">📊 My Insights</div></div><div class="ins-wrap" id="ins-body"></div></div>`);
document.querySelectorAll('.quick').forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter') el.click(); }));

function updateQuick() {
  const a = document.getElementById('qk-bm'), b = document.getElementById('qk-wr');
  if (a) a.textContent = LS('psm_bm', []).length + ' saved';
  if (b) b.textContent = LS('psm_wrong', []).length + ' to fix';
}
const _ss = showScreen;
showScreen = function (id) { _ss(id); if (id === 'insights') renderInsights(); if (id === 'home') updateQuick(); };

function renderInsights() {
  const st = LS('psm_stats', {}), att = state.totalAttempted, cor = state.totalCorrect;
  const acc = att ? Math.round(cor / att * 100) : 0, lvl = Math.floor(xp / 100) + 1;
  const col = p => p >= 75 ? '#10B981' : p >= 50 ? '#F59E0B' : '#F43F5E';
  let weak = null;
  const rows = UNITS.map(u => {
    const [a, c] = st[u.name] || [0, 0], p = a ? Math.round(c / a * 100) : 0;
    if (a >= 1 && (!weak || p < weak.p)) weak = { u, p };
    return `<div class="bar-row"><div class="bar-lbl"><span>${u.emoji} ${u.name}</span><span>${a ? p + '% · ' + c + '/' + a : 'Not tried'}</span></div><div class="bar-track"><div class="bar-fill" style="width:${p}%;background:${col(p)}"></div></div></div>`;
  }).join('');
  const badges = [
    ['🌱', 'First 10 answers', att >= 10], ['🎯', '50 correct', cor >= 50], ['🔥', '3-day streak', streak >= 3],
    ['⭐', 'Level 3', lvl >= 3], ['🏆', '80%+ accuracy (20+ Qs)', att >= 20 && acc >= 80], ['★', '5 bookmarks', LS('psm_bm', []).length >= 5]
  ].map(b => `<div class="badge ${b[2] ? 'on' : ''}"><span>${b[0]}</span>${b[1]}</div>`).join('');
  document.getElementById('ins-body').innerHTML = `
    <div class="ins-card"><h3>Overview</h3><div class="bar-lbl"><span>Overall accuracy</span><span>${acc}% · ${cor}/${att}</span></div><div class="bar-track"><div class="bar-fill" style="width:${acc}%;background:${col(acc)}"></div></div><p style="font-size:.8rem;color:var(--muted);margin-top:.6rem">Level ${lvl} · ${xp} XP · 🔥 ${streak}-day streak</p></div>
    ${weak && weak.p < 75 ? `<div class="ins-card"><div class="focus-box"><span>🎯 <b>Focus next:</b> ${weak.u.name} (${weak.p}%)</span><button class="action-btn primary" onclick="startUnit(${weak.u.id})">Practice now</button></div></div>` : ''}
    <div class="ins-card"><h3>Unit-wise accuracy</h3>${rows}</div>
    <div class="ins-card"><h3>Badges</h3><div class="badges">${badges}</div></div>`;
}
