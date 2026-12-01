// Site sound is switched off (no background music, no sound button).
// Kept as a silent stub so pages that call window.TFSound.play() keep working.
(function () {
  window.TFSound = { play: function () {}, stop: function () {}, on: false };
  try { localStorage.removeItem('tf-sound-pos'); } catch (e) {}
})();
