/* ==========================================================
   parallax.js: 3D mouse parallax (desktop) and gentle tilt
   (mobile). Perspective 1200px, maximum movement 8px.
   ========================================================== */
(function () {
  'use strict';

  var K = (window.Kalyanam = window.Kalyanam || {});
  K.modules = K.modules || [];
  K.modules.push(init);

  var MAX_SHIFT = 8;              // px, per spec maximum
  var clamp = function (v) { return Math.max(-1, Math.min(1, v)); };

  function init() {
    if (K.reducedMotion || !window.gsap) return;

    var stage = document.querySelector('[data-parallax]');
    if (!stage) return;

    var layers = Array.prototype.slice.call(stage.querySelectorAll('[data-depth]'));
    var setters = layers.map(function (el) {
      var depth = parseFloat(el.getAttribute('data-depth')) || 0.5;
      return {
        depth: depth,
        x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' })
      };
    });

    // nx, ny are in the range -1 to 1. Deeper layers move more, but never past 8px.
    function move(nx, ny) {
      setters.forEach(function (s) {
        s.x(Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, nx * MAX_SHIFT * s.depth)));
        s.y(Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, ny * MAX_SHIFT * s.depth)));
      });
    }

    // Desktop: mouse parallax
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        move(clamp(nx), clamp(ny));
      });
      stage.addEventListener('pointerleave', function () { move(0, 0); });
      return;
    }

    // Mobile: subtle device tilt. iOS requires a permission prompt, so tilt is
    // skipped there and the page remains static, which is still fully usable.
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', function (e) {
        if (e.gamma == null || e.beta == null) return;
        move(clamp(e.gamma / 20), clamp((e.beta - 45) / 25));
      }, { passive: true });
    }
  }
})();
