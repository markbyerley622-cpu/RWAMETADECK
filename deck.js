/* --------------------------------------------------------------------------
   DRK × Metaplanet — deck runtime
   Slides are authored at a fixed 1600x900 stage and scaled to the viewport,
   so typography is identical to the PDF masters at any window size.
   -------------------------------------------------------------------------- */

(function () {
  'use strict';

  var STAGE_W = 1600;
  var STAGE_H = 900;

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var progress = document.getElementById('progress');
  var counter = document.getElementById('counter');
  var prevBtn = document.getElementById('prev');
  var nextBtn = document.getElementById('next');

  var index = 0;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function fit() {
    var scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
    document.documentElement.style.setProperty('--s', scale);
  }

  function render() {
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === index); });
    progress.style.width = ((index + 1) / slides.length * 100) + '%';
    counter.innerHTML = '<b>' + pad(index + 1) + '</b> / ' + pad(slides.length);
    if (location.hash !== '#' + (index + 1)) {
      history.replaceState(null, '', '#' + (index + 1));
    }
  }

  function go(n) {
    index = Math.max(0, Math.min(slides.length - 1, n));
    render();
  }

  /* --- keyboard: arrows, space, home/end, and direct number entry --- */
  var numBuffer = '';
  var numTimer = null;

  document.addEventListener('keydown', function (e) {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case 'PageDown':
      case ' ':
        e.preventDefault(); go(index + 1); break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault(); go(index - 1); break;
      case 'Home':
        e.preventDefault(); go(0); break;
      case 'End':
        e.preventDefault(); go(slides.length - 1); break;
      default:
        if (/^[0-9]$/.test(e.key)) {
          numBuffer += e.key;
          clearTimeout(numTimer);
          numTimer = setTimeout(function () {
            var n = parseInt(numBuffer, 10);
            if (n >= 1 && n <= slides.length) go(n - 1);
            numBuffer = '';
          }, 420);
        }
    }
  });

  prevBtn.addEventListener('click', function () { go(index - 1); });
  nextBtn.addEventListener('click', function () { go(index + 1); });

  /* --- click anywhere to advance; right half forward, left half back --- */
  document.getElementById('deck').addEventListener('click', function (e) {
    if (e.target.closest('#nav')) return;
    go(e.clientX > window.innerWidth * 0.5 ? index + 1 : index - 1);
  });

  /* --- touch swipe --- */
  var touchX = null;
  document.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) go(dx < 0 ? index + 1 : index - 1);
    touchX = null;
  }, { passive: true });

  /* --- trackpad / wheel, throttled so one gesture is one slide --- */
  var wheelLock = false;
  document.addEventListener('wheel', function (e) {
    if (wheelLock) return;
    if (Math.abs(e.deltaY) < 24) return;
    wheelLock = true;
    go(e.deltaY > 0 ? index + 1 : index - 1);
    setTimeout(function () { wheelLock = false; }, 620);
  }, { passive: true });

  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', function () {
    var n = parseInt(location.hash.slice(1), 10);
    if (n >= 1 && n <= slides.length && n - 1 !== index) go(n - 1);
  });

  /* --- boot --- */
  fit();
  var start = parseInt(location.hash.slice(1), 10);
  go(start >= 1 && start <= slides.length ? start - 1 : 0);
})();
