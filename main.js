(function () {
  'use strict';

  var docEl = document.documentElement;
  var systemReduce = false;
  try {
    systemReduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) {}

  var motionPaused = false;
  try {
    motionPaused = localStorage.getItem('fennik-motion') === 'paused';
  } catch (e) {}

  function motionOff() {
    return systemReduce || motionPaused;
  }

  var metaTheme = document.getElementById('meta-theme-color');
  var themeToggle = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');

  function currentTheme() {
    return docEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    var dark = theme === 'dark';

    if (dark) {
      docEl.setAttribute('data-theme', 'dark');
    } else {
      docEl.removeAttribute('data-theme');
    }

    if (themeLabel) themeLabel.textContent = dark ? 'light' : 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#15181d' : '#faf3e3');

    if (persist) {
      try {
        localStorage.setItem('fennik-theme', theme);
      } catch (e) {}
    }

    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  }

  applyTheme(currentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  if (window.matchMedia) {
    var scheme = window.matchMedia('(prefers-color-scheme: dark)');
    var onSchemeChange = function (event) {
      var saved = null;
      try {
        saved = localStorage.getItem('fennik-theme');
      } catch (e) {}
      if (saved !== 'light' && saved !== 'dark') {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (scheme.addEventListener) scheme.addEventListener('change', onSchemeChange);
    else if (scheme.addListener) scheme.addListener(onSchemeChange);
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
    button.textContent = 'copied';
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

  var motionToggle = document.getElementById('motion-toggle');

  function applyMotion(paused, persist) {
    motionPaused = paused;
    if (persist) {
      try {
        localStorage.setItem('fennik-motion', paused ? 'paused' : 'playing');
      } catch (e) {}
    }
    if (motionToggle) {
      motionToggle.textContent = paused ? 'play motion' : 'pause motion';
      motionToggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }
    window.dispatchEvent(new CustomEvent('motionchange'));
  }

  applyMotion(motionPaused, false);

  if (motionToggle) {
    motionToggle.addEventListener('click', function () {
      applyMotion(!motionPaused, true);
    });
  }

  function initReveals() {
    if (motionOff() || !('IntersectionObserver' in window) || typeof Element.prototype.animate !== 'function') {
      return;
    }

    var targets = document.querySelectorAll(
      '.section-head, .about-text, .setup, .section-note, .project-list, .campaign, ' +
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

  function initThicket() {
    var canvas = document.querySelector('.thicket');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var SW = 27;
    var SH = 22;
    var FOX_ROWS = [
      '......kk........kk.........',
      '.....kook......kook........',
      '.....kodok....kodok........',
      '.....koddok..koddok........',
      '.....kooooooooooook........',
      '......kooooooooook.........',
      '.....kooooooooooook........',
      '.....kokkooooookkok........',
      '.....kokkooooookkok........',
      '.....kocccoooocccok........',
      '.....koccccooccccok..kkkk..',
      '.....kocccckkccccok.kwwck..',
      '......koccccccccok..kccck..',
      '.......kkcccccckk...kcck...',
      '........kkcccckk....kook...',
      '........kokkkkook..koook...',
      '........koccccook..kook....',
      '.......kooccccoookkdddk....',
      '.......kdoccccododddddk....',
      '.......koccccccodddddk.....',
      '.......kddccccdddddddk.....',
      '.......kdccddccdkkkkk......'
    ];
    var FOX_BASE = FOX_ROWS.map(function (row, y) {
      return row.split('').map(function (ch, x) {
        if ((y === 7 || y === 8) && (x === 7 || x === 8 || x === 15 || x === 16)) return 'o';
        return ch;
      });
    });

    var W = 0;
    var H = 0;
    var vw = 0;
    var vh = 0;
    var cell = 4;
    var palette = {};
    var ground = null;
    var foxes = [];
    var fireflies = [];
    var hearts = [];
    var mouse = { x: 0, y: 0, active: false };
    var overFox = false;
    var running = false;
    var raf = 0;
    var lastPaint = 0;
    var resizeTimer = 0;

    function css(name) {
      return window.getComputedStyle(docEl).getPropertyValue(name).trim();
    }

    function now() {
      return window.performance && performance.now ? performance.now() : Date.now();
    }

    function readPalette() {
      palette = {
        ground: css('--thicket-ground'),
        bush: css('--thicket-bush'),
        grass: css('--thicket-grass'),
        fern: css('--thicket-fern'),
        k: css('--thicket-fox-dark'),
        o: css('--thicket-fox'),
        d: css('--thicket-fox-shade'),
        c: css('--thicket-fox-cream'),
        w: css('--thicket-fox-light'),
        firefly: css('--thicket-firefly'),
        fireflyAlt: css('--thicket-firefly-alt'),
        accent: css('--accent')
      };
    }

    function seeded(seed) {
      var s = seed >>> 0;
      return function () {
        s = (s + 0x6D2B79F5) | 0;
        var t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function baseHeight() {
      return Math.max(3, Math.round(H * 0.014));
    }

    function grassColor(rand, allowBush) {
      var r = rand();
      if (r < 0.45) return palette.grass;
      if (r < 0.78) return palette.fern;
      return allowBush ? palette.bush : palette.grass;
    }

    function buildGround() {
      ground = document.createElement('canvas');
      ground.width = W;
      ground.height = H;
      var g = ground.getContext('2d');
      g.clearRect(0, 0, W, H);

      var rand = seeded(1337 + W * 31 + H * 17);
      var bh = baseHeight();
      var baseY = H - bh;

      g.fillStyle = palette.ground;
      g.fillRect(0, baseY, W, bh);

      g.fillStyle = palette.bush;
      for (var x = 0; x < W; x++) {
        if (rand() < 0.55) g.fillRect(x, baseY - 1, 1, 1);
      }

      var bushCount = Math.max(2, Math.round(W / 44));
      for (var i = 0; i < bushCount; i++) {
        var bw = 10 + Math.floor(rand() * 14);
        var h = 2 + Math.floor(rand() * 4);
        var bx = Math.floor(rand() * (W + 8)) - 8;
        var tone = rand() < 0.55 ? palette.bush : palette.grass;
        for (var row = 0; row < h; row++) {
          var t = (row + 1) / h;
          var wRow = Math.max(1, Math.round(bw * Math.sqrt(1 - (1 - t) * (1 - t))));
          var x0 = bx + Math.round((bw - wRow) / 2);
          g.fillStyle = tone;
          g.fillRect(x0, baseY - h + row + 1, wRow, 1);
        }
        g.fillStyle = palette.fern;
        if (rand() < 0.6) g.fillRect(bx + Math.round(bw * 0.35), baseY - h, 1, 1);
        if (rand() < 0.6) g.fillRect(bx + Math.round(bw * 0.6), baseY - h + 1, 1, 1);
      }

      var clumps = Math.max(2, Math.round(W / 32));
      for (i = 0; i < clumps; i++) {
        var cx = Math.floor(rand() * W);
        var spread = 2 + Math.floor(rand() * 3);
        var tall = 5 + Math.floor(rand() * 7);
        for (var k = -spread; k <= spread; k++) {
          var px = cx + k;
          if (px < 0 || px >= W) continue;
          var gh = Math.max(2, Math.round(tall * (1 - Math.abs(k) / (spread + 1))) + Math.floor(rand() * 2));
          g.fillStyle = grassColor(rand, false);
          g.fillRect(px, baseY - gh + 1, 1, gh);
        }
      }

      for (x = 0; x < W; x++) {
        if (rand() < 0.7) {
          var sh = 1 + Math.floor(rand() * 4);
          g.fillStyle = grassColor(rand, true);
          g.fillRect(x, baseY - sh + 1, 1, sh + 1);
        }
      }

      var shrooms = Math.max(1, Math.round(W / 150));
      for (i = 0; i < shrooms; i++) {
        var sx = Math.round(W * (0.18 + rand() * 0.64));
        sx = Math.max(3, Math.min(W - 4, sx));
        var sy = baseY - 1;
        g.fillStyle = palette.accent;
        g.fillRect(sx - 1, sy - 3, 3, 1);
        g.fillRect(sx - 2, sy - 2, 5, 1);
        g.fillStyle = palette.c;
        g.fillRect(sx, sy - 2, 1, 1);
        g.fillRect(sx, sy - 1, 1, 2);
      }
    }

    function makeFox(x, y, flip) {
      return {
        x: Math.round(x),
        y: Math.round(y),
        flip: flip,
        hopStart: -1,
        blinkUntil: 0,
        nextBlink: 1500 + Math.random() * 2600
      };
    }

    function placeScene() {
      foxes = [];
      hearts = [];

      var top = Math.max(2, H - SH - 1);

      if (vw >= 1024) {
        var railCells = Math.round(220 / cell);
        foxes.push(makeFox(Math.max(1, Math.round((railCells - SW) / 2)), top, false));

        var colW = vw - 220;
        var wrapW = Math.min(980, colW - 20);
        var marginPx = (colW - wrapW) / 2;
        if (marginPx >= SW * cell + 8) {
          var rx = Math.round((vw - marginPx / 2) / cell - SW / 2);
          if (rx + SW <= W) foxes.push(makeFox(rx, top, false));
        }
      } else {
        var wrapW = Math.min(1180, vw - 20);
        var sidePx = Math.max(0, (vw - wrapW) / 2);
        var marginCells = Math.floor(sidePx / cell);
        if (marginCells >= SW + 3 && W >= 2 * (SW + 3)) {
          foxes.push(makeFox(Math.max(1, marginCells - SW - 2), top, true));
          foxes.push(makeFox(W - marginCells + 2, top, false));
        } else {
          foxes.push(makeFox(Math.max(1, W - SW - 1), top, false));
        }
      }

      var rand = seeded(90210 + W * 7 + H * 13);
      fireflies = [];
      var count = Math.max(6, Math.min(14, Math.round(W * H / 6000)));
      for (var i = 0; i < count; i++) {
        fireflies.push({
          x: 3 + rand() * Math.max(1, W - 6),
          y: 4 + rand() * Math.max(1, H - 40),
          ax: 4 + rand() * 10,
          ay: 2 + rand() * 5,
          ph: rand() * 6.28,
          speed: 0.5 + rand() * 0.8,
          blink: 1.2 + rand() * 1.8,
          alt: rand() < 0.28
        });
      }
    }

    function drawPixel(ox, oy, flip, x, y, color) {
      ctx.fillStyle = color;
      ctx.fillRect(ox + (flip ? SW - 1 - x : x), oy + y, 1, 1);
    }

    function drawFox(f, t, calm) {
      var hopY = 0;
      if (!calm && f.hopStart >= 0) {
        var p = (t - f.hopStart) / 520;
        if (p >= 1) {
          f.hopStart = -1;
        } else {
          hopY = -Math.round(Math.sin(Math.PI * p) * 3);
        }
      }

      var ox = f.x;
      var oy = f.y + hopY;
      for (var y = 0; y < SH; y++) {
        for (var x = 0; x < SW; x++) {
          var ch = FOX_BASE[y][x];
          if (ch === '.') continue;
          drawPixel(ox, oy, f.flip, x, y, palette[ch]);
        }
      }

      var dark = palette.k;
      var blink = !calm && f.blinkUntil && t < f.blinkUntil;
      var look = 0;

      if (!calm && mouse.active) {
        var centreX = (ox + (f.flip ? SW - 1 - 12 : 12)) * cell;
        var dx = mouse.x - centreX;
        if (dx > cell * 5) look = 1;
        else if (dx < -cell * 5) look = -1;
      }

      if (blink) {
        drawPixel(ox, oy, f.flip, 7, 8, dark);
        drawPixel(ox, oy, f.flip, 8, 8, dark);
        drawPixel(ox, oy, f.flip, 15, 8, dark);
        drawPixel(ox, oy, f.flip, 16, 8, dark);
      } else {
        for (y = 7; y <= 8; y++) {
          for (x = 0; x < 2; x++) {
            drawPixel(ox, oy, f.flip, 7 + look + x, y, dark);
            drawPixel(ox, oy, f.flip, 15 + look + x, y, dark);
          }
        }
      }
    }

    function drawFireflies(t, calm) {
      for (var i = 0; i < fireflies.length; i++) {
        var f = fireflies[i];
        var x = f.x + Math.sin(t / 1000 * f.speed + f.ph) * f.ax;
        var y = f.y + Math.cos(t / 1000 * f.speed * 0.7 + f.ph * 1.7) * f.ay;
        var pulse = calm ? 0.85 : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t / 1000 * f.blink + f.ph));
        ctx.globalAlpha = pulse;
        ctx.fillStyle = f.alt ? palette.fireflyAlt : palette.firefly;
        ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
      }
      ctx.globalAlpha = 1;
    }

    function spawnHearts(f) {
      var t0 = now();
      var cx = f.x + (f.flip ? SW - 1 - 12 : 12);
      var top = f.y - 4;
      for (var i = 0; i < 3; i++) {
        hearts.push({
          gx: cx + (i - 1) * 5 + (Math.random() * 2 - 1),
          gy: top,
          vx: (i - 1) * 2 + (Math.random() - 0.5),
          t0: t0 + i * 40,
          life: 760 + i * 80,
          tone: i === 1 ? palette.fireflyAlt : palette.firefly
        });
      }
    }

    function drawHearts(t) {
      if (!hearts.length) return;
      hearts = hearts.filter(function (h) {
        return t - h.t0 < h.life;
      });
      for (var i = 0; i < hearts.length; i++) {
        var h = hearts[i];
        var p = (t - h.t0) / h.life;
        if (p < 0) continue;
        var hx = Math.round(h.gx + h.vx * p * 3);
        var hy = Math.round(h.gy - p * 7);
        ctx.globalAlpha = Math.max(0, 1 - p * p);
        ctx.fillStyle = h.tone;
        ctx.fillRect(hx, hy, 1, 1);
        ctx.fillRect(hx + 2, hy, 1, 1);
        ctx.fillRect(hx, hy + 1, 3, 1);
        ctx.fillRect(hx + 1, hy + 2, 1, 1);
      }
      ctx.globalAlpha = 1;
    }

    function updateFoxes(t) {
      for (var i = 0; i < foxes.length; i++) {
        var f = foxes[i];
        if (f.blinkUntil) {
          if (t > f.blinkUntil) {
            f.blinkUntil = 0;
            f.nextBlink = t + 2400 + Math.random() * 3200;
          }
        } else if (t > f.nextBlink) {
          f.blinkUntil = t + 130;
        }
        if (f.hopStart >= 0 && t - f.hopStart > 520) f.hopStart = -1;
      }
    }

    function drawStatic() {
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      drawFireflies(0, true);
      if (ground) ctx.drawImage(ground, 0, 0);
      for (var i = 0; i < foxes.length; i++) drawFox(foxes[i], 0, true);
      ctx.globalAlpha = 1;
    }

    function frame(t) {
      raf = window.requestAnimationFrame(frame);
      if (t - lastPaint < 33) return;
      lastPaint = t;

      updateFoxes(t);
      ctx.clearRect(0, 0, W, H);
      drawFireflies(t, false);
      if (ground) ctx.drawImage(ground, 0, 0);
      for (var i = 0; i < foxes.length; i++) drawFox(foxes[i], t, false);
      drawHearts(t);
    }

    function start() {
      if (running || motionOff() || !W) return;
      running = true;
      lastPaint = 0;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    function foxAt(clientX, clientY) {
      if (!W) return null;
      var gx = clientX * W / vw;
      var gy = clientY * H / vh;
      for (var i = 0; i < foxes.length; i++) {
        var f = foxes[i];
        if (gx >= f.x && gx <= f.x + SW && gy >= f.y - 1 && gy <= f.y + SH) return f;
      }
      return null;
    }

    function isControl(target) {
      return !!(target && target.closest && target.closest('a,button,input,textarea,select,label,summary'));
    }

    function clearHover() {
      if (overFox) {
        overFox = false;
        docEl.style.cursor = '';
      }
    }

    function resize() {
      vw = docEl.clientWidth || window.innerWidth || 1;
      vh = window.innerHeight || docEl.clientHeight || 1;
      cell = vw >= 960 ? 4 : 3;
      W = Math.max(1, Math.ceil(vw / cell));
      H = Math.max(1, Math.ceil(vh / cell));

      canvas.width = W;
      canvas.height = H;
      canvas.style.width = vw + 'px';
      canvas.style.height = vh + 'px';

      readPalette();
      buildGround();
      placeScene();

      if (motionOff()) {
        stop();
        drawStatic();
      } else {
        start();
      }
    }

    window.addEventListener('pointermove', function (event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
      if (motionOff()) return;
      var over = !isControl(event.target) && !!foxAt(event.clientX, event.clientY);
      if (over !== overFox) {
        overFox = over;
        docEl.style.cursor = over ? 'pointer' : '';
      }
    }, { passive: true });

    window.addEventListener('blur', function () {
      mouse.active = false;
      clearHover();
    });

    document.addEventListener('pointerout', function (event) {
      if (!event.relatedTarget) clearHover();
    });

    docEl.addEventListener('click', function (event) {
      if (motionOff() || event.defaultPrevented || event.button !== 0 || isControl(event.target)) return;
      var f = foxAt(event.clientX, event.clientY);
      if (!f) return;
      f.hopStart = now();
      spawnHearts(f);
    });

    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    });

    window.addEventListener('themechange', function () {
      readPalette();
      buildGround();
      if (motionOff()) drawStatic();
    });

    function syncMotion() {
      clearHover();
      if (motionOff()) {
        stop();
        drawStatic();
      } else {
        start();
      }
    }

    window.addEventListener('motionchange', syncMotion);

    if (window.matchMedia) {
      var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      var onMotionChange = function () {
        systemReduce = motion.matches;
        syncMotion();
      };
      if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
      else if (motion.addListener) motion.addListener(onMotionChange);
    }

    resize();
  }

  initReveals();
  initThicket();
})();
