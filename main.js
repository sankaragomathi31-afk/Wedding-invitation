/* ==========================================================
   main.js: core setup, opening sequence, sound, navigation
   Loaded first among the feature modules. Other modules
   register their init functions on window.Kalyanam.modules.
   ========================================================== */
(function () {
  'use strict';

  var K = (window.Kalyanam = window.Kalyanam || {});
  K.modules = K.modules || [];

  K.config = {
    // TODO: replace with your deployed Vercel URL (used by WhatsApp share and calendar UID)
    siteUrl: 'https://your-site.vercel.app',
    // Muhurtham start: 28 Jan 2027, 10:30 AM Indian Standard Time (UTC+05:30)
    weddingStartIST: '2027-01-28T10:30:00+05:30'
  };

  K.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  K.soundOn = false;
  K.isOpened = false;

  var bellEl = document.getElementById('bell-sound');
  var ambientEl = document.getElementById('ambient-sound');

  function safePlay(el) {
    if (!el) return;
    var p = el.play();
    if (p && typeof p.catch === 'function') p.catch(function () { /* missing file or blocked: fail silently */ });
  }

  /* ---------- Sound (only ever starts after a user gesture) ---------- */

  K.playBell = function () {
    if (!K.soundOn || !bellEl) return;
    try { bellEl.currentTime = 0; } catch (e) { /* ignore */ }
    safePlay(bellEl);
  };

  K.setSound = function (on) {
    K.soundOn = !!on;
    var btn = document.getElementById('sound-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(K.soundOn));
      btn.setAttribute('aria-label', K.soundOn ? 'Mute background music' : 'Play background music');
    }
    if (!ambientEl) return;
    if (K.soundOn) safePlay(ambientEl);
    else ambientEl.pause();
  };

  /* ---------- Section 01: opening sequence ---------- */

  K.openInvitation = function () {
    if (K.isOpened) return;
    K.isOpened = true;

    K.setSound(true);   // user clicked, so audio is permitted
    K.playBell();

    document.body.classList.add('is-opened');

    var opening = document.getElementById('opening');
    var finish = function () {
      if (opening) opening.hidden = true;
      document.body.classList.remove('is-opening');
      K.onOpened();
    };

    if (!window.gsap || K.reducedMotion) {
      finish();
      return;
    }

    var tl = gsap.timeline({ onComplete: finish });
    tl.to('#envelope', { scale: 1.08, duration: 0.5, ease: 'power2.out' })
      .to('#envelope .envelope__flap', { rotateX: -180, duration: 0.9, ease: 'power2.inOut' }, '-=0.1')
      .to('.opening__content', { y: -20, opacity: 0, duration: 0.8, ease: 'power2.inOut' }, '+=0.2')
      .to('#opening', { opacity: 0, duration: 1.2, ease: 'power2.inOut' }, '-=0.3');
  };

  K.onOpened = function () {
    document.body.classList.add('is-ready');

    var header = document.getElementById('site-header');
    if (header) header.classList.add('is-visible');

    if (typeof K.entrance === 'function') K.entrance();
    if (typeof K.startPetals === 'function') K.startPetals();

    var heroTitle = document.getElementById('hero-title');
    if (heroTitle) heroTitle.focus({ preventScroll: true });
  };

  /* ---------- Navigation (mobile menu) ---------- */

  function bindNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  /* ---------- Pause when the tab is hidden ---------- */

  document.addEventListener('visibilitychange', function () {
    if (!window.gsap) return;
    if (document.hidden) {
      gsap.globalTimeline.pause();
      if (ambientEl) ambientEl.pause();
    } else {
      gsap.globalTimeline.resume();
      if (K.soundOn) safePlay(ambientEl);
    }
  });

  /* ---------- Boot ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.gsap) document.body.classList.add('no-gsap');

    var openBtn = document.getElementById('open-invitation');
    if (openBtn) openBtn.addEventListener('click', K.openInvitation);

    var soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) soundBtn.addEventListener('click', function () { K.setSound(!K.soundOn); });

    bindNav();
    K.setSound(false);

    if (openBtn) openBtn.focus({ preventScroll: true });

    K.modules.forEach(function (init) {
      try { init(); } catch (err) { console.error('[Kalyanam] module failed:', err); }
    });
  });
})();
