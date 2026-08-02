/* Sanitär Marquardt — Interaktion
   Signature: die Wasserlinie. Mikro-Ebene: alles unter 300 ms. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navigation: Zustand über Hero / gestickt ---------- */
  var nav = document.querySelector('.nav');
  /* Dunkler Seitenanfang = helle Nav. Das gilt für den Foto-Hero genauso wie
     für die Unterseiten, die mit einem dunklen Typo-Kopf beginnen. */
  var main = document.querySelector('main');
  var first = main && main.firstElementChild;
  var hero = document.querySelector('.hero');
  if (!hero && first && first.classList.contains('on-deep')) hero = first;

  if (nav) {
    var overHero = !!hero;
    if (overHero) nav.classList.add('nav--over-hero');

    var onScroll = function () {
      var y = window.scrollY;
      nav.classList.toggle('is-stuck', y > 40);
      if (overHero) {
        var h = hero.offsetHeight - 90;
        nav.classList.toggle('nav--over-hero', y < h);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile-Menü (Transition, keine Keyframes) ---------- */
  var burger = document.querySelector('.burger');
  var mobilenav = document.querySelector('.mobilenav');

  if (burger && mobilenav) {
    var setMenu = function (open) {
      burger.classList.toggle('is-open', open);
      mobilenav.classList.toggle('is-open', open);
      /* Über dem Hero ist die Nav weiß — auf hellem Menühintergrund wäre sie unsichtbar */
      if (nav) nav.classList.toggle('is-menuopen', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () {
      setMenu(!mobilenav.classList.contains('is-open'));
    });
    mobilenav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobilenav.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Reveals ---------- */
  var revealables = document.querySelectorAll('.reveal, .reveal-img');
  if (revealables.length) {
    if (!('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
          if (reduce || delay === 0) {
            el.classList.add('is-in');
          } else {
            setTimeout(function () { el.classList.add('is-in'); }, delay);
          }
          io.unobserve(el);
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
      revealables.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Aktiver Nav-Punkt ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (a) {
          a.classList.toggle('is-current', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Hero: sanfte Parallaxe (nur Desktop, nur mit Motion) ---------- */
  var heroImg = document.querySelector('.hero__media img');
  if (heroImg && !reduce && window.matchMedia('(min-width: 900px)').matches) {
    var ticking = false;
    var park = function () {
      var y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        heroImg.style.transform = 'scale(1.06) translate3d(0,' + (y * 0.14) + 'px,0)';
      }
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(park); ticking = true; }
    }, { passive: true });
  }

  /* ---------- Kontaktformular: baut eine vorbereitete E-Mail ---------- */
  var form = document.querySelector('.form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      /* Honeypot */
      var trap = form.querySelector('.hp input');
      if (trap && trap.value) return;

      var val = function (n) {
        var el = form.querySelector('[name="' + n + '"]');
        return el ? el.value.trim() : '';
      };

      var betreff = 'Anfrage über die Website — ' + (val('anliegen') || 'Allgemein');
      var body = [
        'Name: ' + val('name'),
        'Telefon: ' + val('telefon'),
        'E-Mail: ' + val('email'),
        'Anliegen: ' + val('anliegen'),
        '',
        val('nachricht'),
        '',
        '— gesendet über sanitaer-marquardt.de'
      ].join('\n');

      window.location.href =
        'mailto:info@sanitaer-marquardt.de'
        + '?subject=' + encodeURIComponent(betreff)
        + '&body=' + encodeURIComponent(body);

      var hint = form.querySelector('.form__status');
      if (hint) hint.textContent = 'Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Klappt das nicht, rufen Sie uns einfach an: 0711 90138-0.';
    });
  }

  /* ---------- Jahr im Footer ---------- */
  var jahr = document.querySelector('[data-jahr]');
  if (jahr) jahr.textContent = new Date().getFullYear();
})();
