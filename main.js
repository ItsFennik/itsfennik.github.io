(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');
  var metaTheme = document.getElementById('meta-theme-color');

  function applyTheme(theme) {
    var dark = theme === 'dark';

    if (dark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeLabel) {
      themeLabel.textContent = dark ? 'light' : 'dark';
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }

    if (metaTheme) {
      metaTheme.setAttribute('content', dark ? '#0f0f0f' : '#f7f7f7');
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('fennik-theme', next);
      } catch (e) {}
    });
  }

  var copyStatus = document.getElementById('copy-status');

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();

    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }

    document.body.removeChild(area);
    return ok;
  }

  function showCopyResult(button, ok, email) {
    if (!ok) {
      window.prompt('Copy the email address:', email);
      return;
    }

    var original = button.textContent;
    button.textContent = 'Copied';
    button.classList.add('copied');
    if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard';

    window.setTimeout(function () {
      button.textContent = original;
      button.classList.remove('copied');
      if (copyStatus) copyStatus.textContent = '';
    }, 1600);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-email]'), function (button) {
    button.addEventListener('click', function () {
      var email = button.getAttribute('data-copy-email');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { showCopyResult(button, true, email); },
          function () { showCopyResult(button, legacyCopy(email), email); }
        );
      } else {
        showCopyResult(button, legacyCopy(email), email);
      }
    });
  });

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveals() {
    if (reduceMotion || !('IntersectionObserver' in window) || typeof Element.prototype.animate !== 'function') {
      return;
    }

    var targets = document.querySelectorAll(
      '.section-head, .about-text, .setup, .section-note, .project-list, ' +
      '.post-list, .section-foot, .contact .section-body > p, ' +
      '.contact-line, .contact-links, .page-head .wrap, .article-inner > *, ' +
      '.notfound .wrap'
    );

    if (!targets.length) return;

    var observer = new IntersectionObserver(function (entries) {
      var order = 0;

      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var el = entry.target;
        observer.unobserve(el);
        el.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          {
            duration: 560,
            delay: Math.min(order * 70, 210),
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'backwards'
          }
        );
        order += 1;
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -6% 0px'
    });

    Array.prototype.forEach.call(targets, function (el) {
      observer.observe(el);
    });
  }

  initReveals();
})();
