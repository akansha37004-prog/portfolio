/* Akansha — Portfolio interactions (no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- Theme ---------- */
  var themeBtn = $('#theme-toggle');
  var metaTheme = $('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafaf8');
  }
  applyTheme(root.getAttribute('data-theme') || 'dark');
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------- Mobile menu ---------- */
  var nav = $('.nav');
  var menu = $('.nav__menu');
  var toggle = $('#nav-toggle');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });

  /* ---------- Sliding nav indicator ---------- */
  var indicator = $('.nav__indicator');
  var links = $$('.nav__links a[href^="#"]');
  var activeLink = null;
  function moveIndicator(link) {
    if (!indicator) return;
    if (!link || window.innerWidth <= 960) { indicator.style.opacity = '0'; return; }
    var menuBox = menu.getBoundingClientRect();
    var box = link.getBoundingClientRect();
    indicator.style.width = box.width + 'px';
    indicator.style.transform = 'translateX(' + (box.left - menuBox.left) + 'px)';
    indicator.style.opacity = '1';
  }
  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) { a.setAttribute('aria-current', 'true'); activeLink = a; } else { a.removeAttribute('aria-current'); }
    });
    if (!links.some(function (a) { return a.getAttribute('href') === '#' + id; })) activeLink = null;
    moveIndicator(activeLink);
  }
  links.forEach(function (a) {
    a.addEventListener('mouseenter', function () { moveIndicator(a); });
  });
  menu.addEventListener('mouseleave', function () { moveIndicator(activeLink); });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 960) setMenu(false);
    moveIndicator(activeLink);
  });

  if (hasIO) {
    var sectionIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('main section[id]').forEach(function (s) { sectionIO.observe(s); });
  }

  /* ---------- Scroll: nav state + progress ---------- */
  var progress = $('.scroll-progress');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 8);
    var max = root.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if (!hasIO || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealIO.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) {
      var group = $$(':scope > .reveal', el.parentElement);
      var i = group.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i * 80, 320) + 'ms';
      revealIO.observe(el);
    });
  }

  /* ---------- Hero terminal: type the command, then stream the response ---------- */
  var terminal = $('.terminal');
  var typed = $('#t-typed');
  if (terminal && typed && !reduceMotion) {
    var command = typed.textContent;
    var outLines = $$('.t-out', terminal);
    terminal.classList.add('is-animating');
    typed.textContent = '';
    var i = 0;
    var typeNext = function () {
      typed.textContent = command.slice(0, ++i);
      if (i < command.length) { setTimeout(typeNext, 38 + Math.random() * 40); return; }
      outLines.forEach(function (line, n) {
        setTimeout(function () { line.classList.add('is-shown'); }, 260 + n * 90);
      });
    };
    setTimeout(typeNext, 700);
  }

  /* ---------- Count-up numbers ---------- */
  var counters = $$('[data-count]');
  if (counters.length && hasIO && !reduceMotion) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, target = parseInt(el.getAttribute('data-count'), 10), start = null;
        var step = function (ts) {
          if (start === null) start = ts;
          var t = Math.min((ts - start) / 1100, 1);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        countIO.unobserve(el);
      });
    }, { threshold: 0.8 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ---------- Screenshot gallery (accessible tabs) ---------- */
  $$('[data-gallery]').forEach(function (gallery) {
    var img = $('.gallery__img', gallery);
    var panel = $('[role="tabpanel"]', gallery);
    var tabs = $$('[role="tab"]', gallery);
    var setSources = function (name, alt) {
      img.srcset = 'assets/img/' + name + '-960.jpg 960w, assets/img/' + name + '-1600.jpg 1600w';
      img.src = 'assets/img/' + name + '-960.jpg';
      img.alt = alt;
    };
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tab.id);
      if (img.src.indexOf(tab.dataset.img + '-') !== -1) return;
      img.classList.add('is-fading');
      setTimeout(function () { setSources(tab.dataset.img, tab.dataset.alt); }, 180);
    }
    img.addEventListener('load', function () { img.classList.remove('is-fading'); });
    tabs.forEach(function (tab, idx) {
      tab.tabIndex = idx === 0 ? 0 : -1;
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = tabs[(idx + d + tabs.length) % tabs.length];
        next.focus();
        select(next);
      });
    });
  });

  /* ---------- Lightbox (full-resolution image) ---------- */
  var lightbox = $('#lightbox');
  var fullSrc = function (img) {
    var m = (img.currentSrc || img.src).match(/img\/(\w+)-\d+\.jpg/);
    return m ? 'assets/img/' + m[1] + '-1600.jpg' : img.src;
  };
  function openLightbox(src, alt, caption, portrait) {
    if (!lightbox || typeof lightbox.showModal !== 'function') {
      window.open(src, '_blank', 'noopener');
      return;
    }
    var lbImg = $('img', lightbox);
    lbImg.src = src;
    lbImg.alt = alt || '';
    $('.lightbox__caption', lightbox).textContent = caption || '';
    lightbox.classList.toggle('lightbox--portrait', !!portrait);
    lightbox.setAttribute('aria-label', caption ? caption + ' (photo)' : 'Screenshot preview');
    lightbox.showModal();
  }
  $$('.gallery__open').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = $('img', btn);
      openLightbox(fullSrc(img), img.alt, '', false);
    });
  });
  $$('[data-lightbox]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(btn.dataset.lightbox, btn.dataset.lightboxAlt, btn.dataset.lightboxCaption, true);
    });
  });
  if (lightbox) {
    $('.lightbox__close', lightbox).addEventListener('click', function () { lightbox.close(); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
  }

  /* ---------- Copy email ---------- */
  var copyBtn = $('#copy-email');
  var copyStatus = $('#copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      var done = function (ok) {
        copyStatus.textContent = ok ? 'Email address copied' : 'Copy failed. The address is ' + email;
        if (!ok) return;
        copyBtn.classList.add('is-copied');
        copyBtn.setAttribute('aria-label', 'Email address copied');
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          copyBtn.setAttribute('aria-label', 'Copy email address');
        }, 1800);
      };
      // Older or embedded browsers may block the Clipboard API, so fall back to execCommand.
      var legacyCopy = function () {
        var ta = document.createElement('textarea');
        ta.value = email; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        copyBtn.focus();
        return ok;
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(legacyCopy()); });
      } else {
        done(legacyCopy());
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
