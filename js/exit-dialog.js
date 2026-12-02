// ========================================================
//  EXIT DIALOG (replaces confirm(), which is blocked in embedded/preview windows)
// ========================================================
document.body.insertAdjacentHTML('beforeend', `
  <div id="exit-modal" class="modal" hidden role="dialog" aria-modal="true" aria-labelledby="exit-title">
    <div class="modal-box">
      <h3 id="exit-title">Leave this quiz?</h3>
      <p>Your answers in this attempt will be lost. Questions you already answered are still counted in your stats.</p>
      <div class="modal-actions">
        <button class="m-stay" onclick="closeExit()">Keep going</button>
        <button class="m-leave" onclick="doExit()">Exit quiz</button>
      </div>
    </div>
  </div>`);
confirmExit = function () {
  document.getElementById('exit-modal').hidden = false;
  document.querySelector('.m-stay').focus();
};
function closeExit() { document.getElementById('exit-modal').hidden = true; }
function doExit() {
  closeExit();
  clearInterval(state.timerInterval);
  if (state.mode === 'past') showScreen('past-picker');
  else if (state.mode === 'unit') showScreen('unit-picker');
  else showScreen('home');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeExit(); });

