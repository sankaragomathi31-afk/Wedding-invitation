/* ==========================================================
   countdown.js: live countdown to 28 Jan 2027, 10:30 AM IST
   ========================================================== */
(function () {
  'use strict';

  var K = (window.Kalyanam = window.Kalyanam || {});
  K.modules = K.modules || [];
  K.modules.push(init);

  function pad(n) { return String(n).padStart(2, '0'); }

  function init() {
    var box = document.getElementById('countdown');
    var done = document.getElementById('countdown-done');
    var els = {
      days: document.getElementById('cd-days'),
      hours: document.getElementById('cd-hours'),
      minutes: document.getElementById('cd-minutes'),
      seconds: document.getElementById('cd-seconds')
    };
    if (!box || !els.days) return;

    var target = new Date(K.config.weddingStartIST).getTime();
    var timer = null;

    function update() {
      var diff = target - Date.now();

      if (diff <= 0) {
        if (timer) clearInterval(timer);
        box.hidden = true;
        done.hidden = false;
        if (window.gsap && !K.reducedMotion) {
          gsap.fromTo(done, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' });
        }
        return;
      }

      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var minutes = Math.floor((diff % 3600000) / 60000);
      var seconds = Math.floor((diff % 60000) / 1000);

      setText(els.days, String(days));
      setText(els.hours, pad(hours));
      setText(els.minutes, pad(minutes));
      setText(els.seconds, pad(seconds));
    }

    // Only write to the DOM when a value changes
    function setText(el, value) {
      if (el.textContent !== value) el.textContent = value;
    }

    update();
    timer = setInterval(update, 1000);

    // Catch up immediately when the tab becomes visible again
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) update();
    });
  }
})();
