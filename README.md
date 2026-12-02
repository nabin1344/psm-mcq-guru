# PSM MCQ Guru

```
index.html          markup only (screens, header, modals)
css/styles.css      all styling, light + dark theme
data/units.js       unit-wise question bank      ← edit to add questions
data/past-sets.js   past exam papers             ← edit to add papers
js/core.js          state, navigation, quiz engine, results
js/gamification.js  XP, streak, combo, palette, theme, sound, shortcuts
js/features.js      bookmarks, mistake notebook, daily challenge, insights
js/exit-dialog.js   exit modal
js/main.js          boot
tools/validate.mjs  question-bank linter
```

Run: open `index.html` (no build step) or `npx serve .`
Check data before shipping: `node tools/validate.mjs`
Scripts load in order with `defer`; later files extend earlier ones.
