// node tools/validate.mjs  — checks every question before you ship
import fs from 'node:fs'; import vm from 'node:vm';
const ctx = {}; vm.createContext(ctx);
for (const f of ['data/units.js', 'data/past-sets.js'])
  vm.runInContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\b(const|let) (UNITS|PAST_SETS)/, 'globalThis.$2'), ctx);
let bad = 0, n = 0; const seen = new Map();
const fail = (w, m) => { bad++; console.error(`✗ ${w}: ${m}`); };
const check = (where, qs) => qs.forEach((q, i) => {
  const w = `${where} #${i + 1}`; n++;
  if (!q.q?.trim()) fail(w, 'empty question');
  if (!Array.isArray(q.opts) || q.opts.length !== 4) fail(w, 'needs exactly 4 options');
  else if (new Set(q.opts).size !== 4) fail(w, 'duplicate options');
  if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans > 3) fail(w, 'ans must be 0-3');
  if (!q.exp?.trim()) fail(w, 'missing explanation');
  if (seen.has(q.q)) fail(w, `duplicate of ${seen.get(q.q)}`); else seen.set(q.q, w);
});
ctx.UNITS.forEach(u => check(`Unit ${u.id}`, u.questions));
ctx.PAST_SETS.forEach(p => check(p.title, p.questions));
console.log(`${n} questions checked, ${bad} problem(s).`); process.exit(bad ? 1 : 0);
