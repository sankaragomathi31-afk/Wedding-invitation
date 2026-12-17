/* ==========================================================
   interactions.js: floating petals, diyas, temple bell,
   calendar download, WhatsApp share, back-to-top button.
   ========================================================== */
(function () {
  'use strict';

  var K = (window.Kalyanam = window.Kalyanam || {});
  K.modules = K.modules || [];
  K.modules.push(init);
  K.startPetals = startPetals;

  var petalsStarted = false;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function init() {
    bindDiyas();
    bindBell();
    bindCalendar();
    bindShare();
    bindBackToTop();
  }

  /* G. Lotus petals: continuous slow fall, random sway, varied sizes and speeds */
  function startPetals() {
    if (K.reducedMotion || !window.gsap || petalsStarted) return;
    petalsStarted = true;

    var layer = document.getElementById('petals');
    if (!layer) return;

    var count = window.innerWidth < 768 ? 10 : 18;
    var height = window.innerHeight;

    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      var size = rand(10, 22);
      p.style.width = size + 'px';
      p.style.height = (size * 1.3) + 'px';
      p.style.left = rand(0, 100) + '%';
      p.style.opacity = String(rand(0.45, 0.9).toFixed(2));
      layer.appendChild(p);
      fallPetal(p, height);
    }
  }

  function fallPetal(p, height) {
    var duration = rand(14, 26);

    gsap.set(p, { y: -60, rotation: rand(0, 360) });

    gsap.to(p, {
      y: height + 80,
      duration: duration,
      delay: rand(0, duration),
      ease: 'none',
      repeat: -1
    });

    gsap.to(p, {
      x: rand(-40, 40),
      duration: rand(3, 6),
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    gsap.to(p, {
      rotation: '+=' + rand(120, 260),
      duration: duration,
      ease: 'none',
      repeat: -1
    });
  }

  /* Interactive golden diyas: tap or click to light */
  function bindDiyas() {
    document.querySelectorAll('.diya:not(.diya--static)').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lit = btn.classList.toggle('is-lit');
        btn.setAttribute('aria-pressed', String(lit));
      });
    });
  }

  /* Temple bell: visual swing always, sound only when sound is on */
  function bindBell() {
    var bell = document.getElementById('ring-bell');
    if (!bell) return;

    bell.addEventListener('click', function () {
      bell.classList.remove('is-ringing');
      void bell.offsetWidth; // restart the CSS animation
      bell.classList.add('is-ringing');
      K.playBell();
    });

    bell.addEventListener('animationend', function () {
      bell.classList.remove('is-ringing');
    });
  }

  /* Add to Calendar: generates a standard .ics file (10:30 AM IST = 05:00 UTC) */
  function bindCalendar() {
    var btn = document.getElementById('add-calendar');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var blob = new Blob([buildIcs()], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'wedding-kalyanam-2027-01-28.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  function icsStamp(d) {
    return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }

  function buildIcs() {
    var host = K.config.siteUrl.replace(/^https?:\/\//, '');
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sri Srinivasa Kalyanam Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:kalyanam-2027-01-28@' + host,
      'DTSTAMP:' + icsStamp(new Date()),
      'DTSTART:20270128T050000Z',
      'DTEND:20270128T060000Z',
      'SUMMARY:Wedding of Dr. Mukesh Ganesan & Tr. Vasumitha',
      'DESCRIPTION:Wedding Muhurtham 10:30 AM - 11:30 AM. Celebrations at Radhal Mahal A/C\\, Reddiarpatti Main Road\\, Palayamkottai from 11:30 AM onwards.',
      'LOCATION:Sri Venkatachalapathy Temple\\, NGO A Colony\\, Tirunelveli',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return lines.join('\r\n');
  }

  /* WhatsApp share with the real wedding details and the deployed URL */
  function bindShare() {
    var link = document.getElementById('whatsapp-share');
    if (!link) return;

    var message = [
      'Dear Friends and Family,',
      '',
      'With the divine blessings of Lord Srinivasa, we joyfully invite you to the wedding of',
      'Dr. Mukesh Ganesan & Tr. Vasumitha',
      '',
      'Date: 28 January 2027 (Thursday)',
      'Muhurtham: 10:30 AM - 11:30 AM',
      'Venue: Sri Venkatachalapathy Temple, NGO A Colony, Tirunelveli',
      'Celebrations: Radhal Mahal A/C, Reddiarpatti Main Road, Palayamkottai (11:30 AM onwards)',
      '',
      'View the invitation: ' + K.config.siteUrl
    ].join('\n');

    link.href = 'https://wa.me/?text=' + encodeURIComponent(message);
  }

  /* Floating back-to-top button, shown after scrolling past the hero */
  function bindBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    var ticking = false;

    function update() {
      btn.classList.toggle('is-visible', window.scrollY > 600);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: K.reducedMotion ? 'auto' : 'smooth' });
    });

    update();
  }
})();
