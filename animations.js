/* ==========================================================
   animations.js: GSAP entrance sequence, hanging ornaments,
   lamps, elephants, and scroll-triggered reveals.
   Easing used: power2.out, power3.inOut, sine.inOut, back.out
   ========================================================== */
(function () {
  'use strict';

  var K = (window.Kalyanam = window.Kalyanam || {});
  K.modules = K.modules || [];

  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* Called once, after the opening sequence finishes */
  K.entrance = function () {
    var reveals = document.querySelectorAll('.reveal');

    if (!hasGsap || K.reducedMotion) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
      document.querySelectorAll('.reveal-hero, .hero__text > *').forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    /* A. Page entrance: background fade, staggered text, scale, golden sweep */
    var tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.fromTo('.hero__art', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 1.8 })
      .fromTo('.art-layer', { opacity: 0 }, { opacity: 1, duration: 1.4, stagger: 0.12 }, '<0.2')
      .fromTo('.golden-sweep', { xPercent: -120 }, { xPercent: 320, duration: 2.4, ease: 'sine.inOut' }, 0.6)
      .fromTo('.hero__text > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.18 }, '-=1.2');

    /* F. Temple: slow camera zoom (container only, so it never fights the layers) */
    gsap.fromTo('.hero__art', { scale: 1 }, {
      scale: 1.025, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2
    });

    /* B. Hanging decorations: swing from the chain (transform origin set in CSS) */
    var swing = function (selector, angle, duration) {
      gsap.fromTo(selector, { rotation: -angle }, {
        rotation: angle, duration: duration, ease: 'sine.inOut', yoyo: true, repeat: -1
      });
    };
    swing('.art-hanging-lotus', 1.2, 4.2);

    /* E. Lamps: gentle swing */
    swing('.art-lamp--left', 1.4, 3.4);
    swing('.art-lamp--right', 1.4, 3.8);

    /* D. Elephants: very subtle float */
    gsap.fromTo('.art-elephants', { y: -3 }, {
      y: 3, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1
    });

    /* H. Scroll: fade-up reveals */
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.fromTo(el, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    /* H. Scroll: staggered reveal of the floral divider and the couple names */
    gsap.utils.toArray('.floral-divider span').forEach(function (line) {
      gsap.fromTo(line, { scaleX: 0 }, {
        scaleX: 1, duration: 1.2, ease: 'power3.inOut',
        scrollTrigger: { trigger: line, start: 'top 90%', once: true }
      });
    });

    gsap.utils.toArray('.couple__name').forEach(function (name, i) {
      gsap.fromTo(name, { scale: 0.92, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 1.1, delay: i * 0.12, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: name, start: 'top 90%', once: true }
      });
    });

    /* H. Scroll: background parallax on decorative halos */
    gsap.utils.toArray('[data-bg-parallax]').forEach(function (el) {
      gsap.fromTo(el, { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    /* Closing diya: flicker via CSS, glow pulse via GSAP */
    gsap.fromTo('.closing__glow', { opacity: 0.4 }, {
      opacity: 1, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1
    });
  };

  K.modules.push(function () { /* entrance is triggered by main.js after the opening */ });
})();
