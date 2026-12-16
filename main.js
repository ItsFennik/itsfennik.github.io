/* fennik.xyz — interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ theme */
  var themeToggle = document.getElementById('theme-toggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    var light = root.getAttribute('data-theme') === 'light';
    if (themeToggle) {
      var label = light ? 'Switch to dark theme' : 'Switch to light theme';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', light ? '#f3f7f6' : '#060e12');
    }
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('fennik-theme', next);
      } catch (e) {}
      syncThemeUI();
    });
  }

  /* -------------------------------------------------------------- mobile nav */
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    var setNavOpen = function (open) {
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    navToggle.addEventListener('click', function () {
      setNavOpen(!navLinks.classList.contains('open'));
    });

    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNavOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setNavOpen(false);
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest('.site-nav')) setNavOpen(false);
    });
  }

  /* ----------------------------------------------------------- nav on scroll */
  var siteNav = document.getElementById('site-nav');
  if (siteNav) {
    var updateNav = function () {
      siteNav.classList.toggle('scrolled', window.scrollY > 8);
    };
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  /* -------------------------------------------------------- reveal on scroll */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (revealEls.length) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('in-view');
      });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ------------------------------------------------- project card spotlight */
  Array.prototype.forEach.call(document.querySelectorAll('.project-card'), function (card) {
    card.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = card.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 100;
      var y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });

  /* ------------------------------------------------------------- copy email */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-email]'), function (button) {
    button.addEventListener('click', function () {
      var email = button.getAttribute('data-copy-email');
      var original = button.textContent;

      function done(ok) {
        if (!ok) {
          window.prompt('Copy the email address:', email);
          return;
        }
        button.textContent = 'copied!';
        button.classList.add('copied');
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove('copied');
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { done(true); },
          function () { legacyCopy(email, done); }
        );
      } else {
        legacyCopy(email, done);
      }
    });
  });

  function legacyCopy(text, done) {
    var ok = false;
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand('copy');
      document.body.removeChild(area);
    } catch (e) {
      ok = false;
    }
    done(ok);
  }

  /* ----------------------------------------------------- hero terminal typing */
  var termBody = document.getElementById('term-body');
  var termLines = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'fennik', cls: 'hl' },
    { type: 'cmd', text: 'cat about.txt' },
    { type: 'out', text: 'FOSS advocate · privacy enjoyer' },
    { type: 'out', text: 'building island & umbra on quickshell' },
    { type: 'cmd', text: 'fastfetch --os' },
    { type: 'out', text: 'Gentoo Linux (btw)' },
    { type: 'cmd', text: 'echo "hello, world"' },
    { type: 'out', text: 'hello, world' }
  ];

  function wait(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  async function typeTerminal(body, lines) {
    body.innerHTML = '';

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var row = document.createElement('p');

      if (line.type === 'cmd') {
        row.className = 'term-line';
        var prompt = document.createElement('span');
        prompt.className = 'prompt';
        prompt.textContent = '~$ ';
        var cmd = document.createElement('span');
        cmd.className = 'cmd';
        row.appendChild(prompt);
        row.appendChild(cmd);
        body.appendChild(row);

        for (var c = 0; c < line.text.length; c++) {
          cmd.textContent += line.text.charAt(c);
          await wait(26 + Math.random() * 32);
        }
        await wait(260);
      } else {
        row.className = 'term-out' + (line.cls ? ' ' + line.cls : '');
        row.textContent = line.text;
        body.appendChild(row);
        await wait(130);
      }
    }

    var last = document.createElement('p');
    last.className = 'term-line';
    var lastPrompt = document.createElement('span');
    lastPrompt.className = 'prompt';
    lastPrompt.textContent = '~$ ';
    var cursor = document.createElement('span');
    cursor.className = 'term-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    last.appendChild(lastPrompt);
    last.appendChild(cursor);
    body.appendChild(last);
  }

  if (termBody && !reducedMotion) {
    var started = false;
    var startTyping = function () {
      if (started) return;
      started = true;
      typeTerminal(termBody, termLines);
    };

    if ('IntersectionObserver' in window) {
      var termObserver = new IntersectionObserver(function (entries, observer) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          observer.disconnect();
          startTyping();
        }
      }, { threshold: 0.2 });
      termObserver.observe(termBody);
    } else {
      startTyping();
    }
  }

  /* --------------------------------------------------------- reading progress */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var doc = root;
      var max = doc.scrollHeight - doc.clientHeight;
      var ratio = max > 0 ? doc.scrollTop / max : 0;
      ratio = Math.min(1, Math.max(0, ratio));
      progress.style.width = (ratio * 100) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }
})();
