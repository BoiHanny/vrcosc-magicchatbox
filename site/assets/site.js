/* MagicChatbox site v5. Vanilla. Everything is readable with JS off; JS only switches what is shown. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var still = root.classList.contains('rm') || root.classList.contains('paused');
  var live = $('#live');
  function say(t) { if (live) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); } }

  /* header turns solid after scroll */
  var hdr = $('.site-header');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* pause motion: hidden when the system already asks for reduced motion */
  if (root.classList.contains('rm')) { $$('[data-pause-all]').forEach(function (b) { b.style.display = 'none'; }); }
  $$('[data-pause-all]').forEach(function (b) {
    var on = root.classList.contains('paused');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.addEventListener('click', function () {
      var p = root.classList.toggle('paused');
      try { localStorage.setItem('mcb-pause', p ? '1' : '0'); } catch (e) { }
      b.setAttribute('aria-pressed', p ? 'true' : 'false');
      b.querySelector('.lbl').textContent = p ? 'Resume motion' : 'Pause motion';
      $$('video[data-loop]').forEach(function (v) { if (p) v.pause(); else if (v.getAttribute('data-vis') === '1') v.play().catch(function () { }); });
    });
    if (on) b.querySelector('.lbl').textContent = 'Resume motion';
  });

  /* generic switcher: [data-group] > .sw buttons[data-t] + [data-p=value] panels */
  $$('[data-group]').forEach(function (g) {
    var btns = $$('.sw button[data-t]', g), panels = $$('[data-p]', g).filter(function (p) { return p.closest('[data-group]') === g; });
    if (!btns.length) return;
    function show(t, announce) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === t ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-p') !== t; });
      if (announce) { var b = btns.filter(function (x) { return x.getAttribute('data-t') === t; })[0]; say('Showing ' + b.textContent.trim()); }
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-t'), true); }); });
    var first = btns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || btns[0];
    show(first.getAttribute('data-t'), false);
  });

  /* hash-addressed sections: features tabs and the integrations spotlight */
  function sectionPicker(nav, label) {
    if (!nav) return;
    var links = $$('a[href^="#"]', nav);
    var bar = d.createElement('div');
    bar.className = 'section-picker';
    bar.innerHTML = '<button type="button" aria-label="Previous '+label+'">‹</button><label>'+label+'<select></select></label><button type="button" aria-label="Next '+label+'">›</button>';
    var select = bar.querySelector('select'), group = select;
    nav.querySelectorAll('h3,a[href^="#"]').forEach(function (item) {
      if (item.tagName === 'H3') {
        group = d.createElement('optgroup');
        group.label = item.textContent;
        select.appendChild(group);
      } else group.appendChild(new Option(item.textContent.trim(), item.hash));
    });
    function go(index) {
      var link = links[(index + links.length) % links.length];
      select.value = link.hash;
      link.click();
      if (nav.classList.contains('rail')) {
        var top = nav.closest('.spot-wrap').getBoundingClientRect().top;
        if (top < 56) window.scrollBy(0, top - 56);
      }
    }
    select.onchange = function () { go(select.selectedIndex); };
    bar.firstChild.onclick = function () { go(select.selectedIndex - 1); };
    bar.lastChild.onclick = function () { go(select.selectedIndex + 1); };
    nav.before(bar);
    nav.classList.add('has-picker');
    function sync() {
      var active = nav.querySelector('a[aria-current]');
      if (!active) return;
      select.value = active.hash;
      if (!nav.classList.contains('rail')) return;
      var label = select.parentElement, icon = active.querySelector('img');
      var old = label.querySelector('img');
      if (old) old.remove();
      label.classList.toggle('with-icon', !!icon);
      if (icon) label.appendChild(icon.cloneNode(false));
    }
    new MutationObserver(sync).observe(nav, {subtree:true, attributes:true, attributeFilter:['aria-current']});
    sync();
  }
  sectionPicker($('.rail'), 'Integration');
  sectionPicker($('.jump'), 'Feature');
  var ALIAS = { counters: 'reactions', away: 'chatbox', look: 'chatbox' };
  function hashSections(sel, links, markCurrent, def) {
    var secs = $$(sel); if (!secs.length) return;
    var ids = secs.map(function (s) { return s.id; });
    function show(id, announce, scroll) {
      var want = id; if (ids.indexOf(id) < 0 && ALIAS[id] && ids.indexOf(ALIAS[id]) >= 0) id = ALIAS[id];
      if (ids.indexOf(id) < 0) id = def || ids[0];
      secs.forEach(function (s) { s.hidden = s.id !== id; });
      $$(links).forEach(function (a) { var on = a.getAttribute('href') === '#' + id; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (announce) { var t = $('[data-name]', $('#' + id)); say('Showing ' + (t ? t.getAttribute('data-name') : id)); }
      var rl = links === '.rail a' ? $('.rail') : null, cur = rl && $(links + '[aria-current]');
      if (rl && cur && rl.clientHeight) { var r = rl.getBoundingClientRect(), c = cur.getBoundingClientRect();
        if (c.bottom > r.bottom - 36) rl.scrollTop += c.bottom - r.bottom + 44; else if (c.top < r.top) rl.scrollTop -= r.top - c.top + 8;
        if (c.right > r.right - 24) rl.scrollLeft += c.right - r.right + 32; else if (c.left < r.left) rl.scrollLeft -= r.left - c.left + 8; }
      if (want !== id && d.getElementById(want)) { var el = d.getElementById(want); var dt = el.closest && el.closest('details'); if (dt) dt.open = true; setTimeout(function () { el.scrollIntoView(); }, 0); }
      else if (scroll) {
        var sw = $('.spot-wrap'), ph = $('.page-head');
        if (sw) { if (sw.getBoundingClientRect().top < 0) window.scrollTo({ top: sw.getBoundingClientRect().top + window.scrollY - 70 }); }
        else if (ph) { var y = ph.getBoundingClientRect().bottom + window.scrollY - 56; if (window.scrollY > y) window.scrollTo({ top: y }); }
      }
    }
    $$(links).forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href').slice(1); e.preventDefault();
        if (location.hash !== '#' + id) history.pushState(null, '', '#' + id); show(id, true, true);
      });
    });
    window.addEventListener('hashchange', function () { show(location.hash.slice(1), true, true); });
    show(location.hash.slice(1), false, false);
  }
  hashSections('.ftab:not([data-keep])', '.jump a', true);
  hashSections('.spot-sec', '.rail a', true, 'heart-rate');

  /* heart-rate zones (defaults of the app: max 187, starts at 50/60/70/80/90 %) */
  var STARTS = [94, 112, 131, 150, 168], LO = 62, HI = 197, MAX = 187;
  var ZN = ['Resting', 'Warm-up', 'Easy', 'Cardio', 'Hard', 'Peak'];
  function zoneOf(b) { var z = 0; for (var i = 0; i < STARTS.length; i++) if (b >= STARTS[i]) z = i + 1; return z; }
  function heart(g, bpm, trend, instant) {
    var z = zoneOf(bpm), pct = Math.round(bpm / MAX * 100);
    var n = $('[data-bpm]', g);
    if (n) {
      var from = +n.firstChild.nodeValue || bpm;
      if (root.classList.contains('rm') || root.classList.contains('paused') || !window.requestAnimationFrame || instant || from === bpm) n.firstChild.nodeValue = String(bpm);
      else { var t0 = null, run = function (t) { if (t0 === null) t0 = t; var k = Math.min(1, (t - t0) / 300); n.firstChild.nodeValue = String(Math.round(from + (bpm - from) * k)); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }
    }
    var zw = $('[data-zone]', g); if (zw) { zw.textContent = ZN[z]; zw.style.color = 'var(--z' + z + ')'; }
    var pc = $('[data-pct]', g); if (pc) pc.textContent = pct + '% of your max';
    var nd = $('.zneedle', g); if (nd) nd.style.left = ((bpm - LO) / (HI - LO) * 100) + '%';
    var set = function (k, v) { var e = $('[data-v="' + k + '"]', g); if (e) e.textContent = v; };
    set('HR', bpm); set('HRPercent', (bpm / 255).toFixed(2)); set('FullHRPercent', (bpm / 255 * 2 - 1).toFixed(2));
    set('Hot', z >= 5 ? 'true' : 'false'); set('Sleepy', 'false');
    set('TrendUp', trend === 'up' ? 'true' : 'false'); set('TrendDown', trend === 'down' ? 'true' : 'false');
    set('Max', Math.max(178, bpm));
    $$('.hb', g).forEach(function (h) { h.style.animationDuration = (60 / bpm) + 's'; });
    var tiles = $$('[data-tile]', g); tiles.forEach(function (t) { t.hidden = t.getAttribute('data-tile') !== String(bpm); });
    return z;
  }
  $$('[data-heart]').forEach(function (g) {
    var btns = $$('.sw button[data-b]', g);
    function pick(b, ann) {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      heart(g, +b.getAttribute('data-b'), b.getAttribute('data-trend'));
      root.style.setProperty('--beat', (60 / +b.getAttribute('data-b')) + 's');
      if (ann) say('Showing ' + b.textContent.trim());
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b, true); }); });
    var cur = btns.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })[0] || btns[1];
    pick(cur, false);
  });

  /* live link curve */
  $$('[data-curve]').forEach(function (g) {
    var scope = g.closest('[data-curvegroup]') || d;
    var path = $('path.ln', g), dot = $('circle.now', g), g2 = $('.guide', g), out = $('[data-out]', scope);
    var W = 300, H = 170, X0 = 40, Y0 = 20, shape = 'linear', x = 0.675;
    var F = {
      linear: function (t) { return t; },
      slow: function (t) { return t * t; },
      fast: function (t) { return 1 - (1 - t) * (1 - t); },
      s: function (t) { return t * t * (3 - 2 * t); }
    };
    function P(t, v) { return [X0 + t * W, Y0 + H - v * H]; }
    function draw() {
      var pts = [], i; for (i = 0; i <= 28; i++) { var t = i / 28, p = P(t, F[shape](t)); pts.push((i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)); }
      path.setAttribute('d', pts.join(''));
      var v = F[shape](x), p2 = P(x, v);
      dot.setAttribute('cx', p2[0]); dot.setAttribute('cy', p2[1]);
      g2.setAttribute('x1', p2[0]); g2.setAttribute('x2', p2[0]); g2.setAttribute('y1', Y0 + H); g2.setAttribute('y2', p2[1]);
      if (out) out.textContent = v.toFixed(3);
      var lk = $('[data-llink]', scope);
      if (lk) {
        $('.mv', lk).style.left = (x * 100) + '%'; $('[data-lv]', lk).textContent = v.toFixed(2);
        var lo = parseFloat($('[data-tlo]', g).textContent), hi = parseFloat($('[data-thi]', g).textContent), li = $('[data-lin]', lk);
        li.textContent = isNaN(lo) || isNaN(hi) ? (x < .34 ? $('[data-tlo]', g).textContent : x > .66 ? $('[data-thi]', g).textContent : 'in between') : String(Math.round(lo + x * (hi - lo)));
      }
    }
    $$('[data-shape] button', scope).forEach(function (b) {
      b.addEventListener('click', function () {
        shape = b.getAttribute('data-s');
        $$('[data-shape] button', scope).forEach(function (x2) { x2.setAttribute('aria-pressed', x2 === b ? 'true' : 'false'); });
        draw(); say('Showing ' + b.textContent.trim());
      });
    });
    scope.addEventListener('mcb-recipe', function (e) {
      var r = e.detail;
      $('[data-tlo]', g).textContent = r.lo; $('[data-thi]', g).textContent = r.hi;
      $('[data-in]', scope).textContent = r.watch; $('[data-outname]', scope).textContent = r.set; x = r.x;
      var lw = $('[data-lw]', scope), ls = $('[data-ls]', scope); if (lw) lw.textContent = r.watch; if (ls) ls.textContent = r.set; draw();
    });
    draw();
    /* the dot drifts along the curve like a live heart rate, only while visible and when motion is allowed */
    if (!still && 'IntersectionObserver' in window) {
      var tm = null, t0 = 0;
      var tick = function () { t0 += 0.07; x = Math.min(0.97, Math.max(0.03, base + 0.3 * Math.sin(t0) + 0.06 * Math.sin(t0 * 2.7))); draw(); };
      var base = 0.5;
      scope.addEventListener('mcb-recipe', function (e) { base = e.detail.x; });
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting && !tm) tm = setInterval(tick, 110); else if (!en.isIntersecting && tm) { clearInterval(tm); tm = null; } });
      }).observe(g);
    }
  });
  $$('[data-recipe]').forEach(function (b) {
    b.addEventListener('click', function () {
      var scope = b.closest('[data-curvegroup]'); if (!scope) return;
      $$('[data-recipe]', scope).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      scope.dispatchEvent(new CustomEvent('mcb-recipe', { detail: { lo: b.getAttribute('data-lo'), hi: b.getAttribute('data-hi'), watch: b.getAttribute('data-watch'), set: b.getAttribute('data-set'), x: parseFloat(b.getAttribute('data-x')) } }));
      say('Showing ' + b.textContent.trim());
    });
  });

  /* hero: four moments; each one lights its sources and types its lines into the chatbox */
  var mx = $('[data-mx]');
  if (mx) {
    var M = [
      [['time', '05:42 PM'], ['status', 'Come say hi, I don\u2019t bite'], ['music', '\u266a Afterglow - MagicChatbox']],
      [['heart', '\u2665 152 bpm Cardio \u00b7 212 kcal'], ['music', '\u266a Midnight Bloom - Luna Bay'], ['time', '06:10 PM']],
      [['stream', '\u25cf Live on Twitch \u00b7 38 watching'], ['game', 'osu! \u00b7 98.4% \u00b7 412x combo'], ['pc', 'CPU 31% \u00b7 GPU 64%']],
      [['status', 'AFK, grabbing water'], ['time', 'Away for 4 min'], ['weather', '\u2601 7\u00b0C, light rain']]
    ];
    var box = $('[data-mxlines]', mx), bub = $('[data-mxbub]', mx), tabs = $$('.mxtabs button', mx), cur = 0, typ = null;
    var label = function () { var u = $('[data-user]'); var parts = (u && !u.hidden ? [u.textContent] : []).concat(M[cur].map(function (x) { return x[1]; })); bub.setAttribute('aria-label', 'VRChat chatbox: ' + parts.join(', ')); };
    var show = function (i, animate) {
      cur = i; if (typ) cancelAnimationFrame(typ);
      tabs.forEach(function (t, j) { t.setAttribute('aria-pressed', String(j === i)); });
      $$('.mxsrc li', mx).forEach(function (li) { li.classList.toggle('on', M[i].some(function (x) { return x[0] === li.getAttribute('data-src'); })); });
      box.innerHTML = ''; var spans = M[i].map(function (x) { var s = d.createElement('span'); s.className = 'ln'; s.setAttribute('data-k', x[0]); box.appendChild(s); return s; });
      label();
      if (!animate) { spans.forEach(function (s, j) { s.textContent = M[i][j][1]; }); return; }
      mx.classList.remove('pulse'); void mx.offsetWidth; mx.classList.add('pulse');
      var texts = M[i].map(function (x) { return x[1]; }), total = texts.join('').length, t0 = null;
      var step = function (t) { if (t0 === null) t0 = t; var n = Math.floor(Math.min(1, (t - t0) / 900) * total), used = 0;
        spans.forEach(function (s, j) { s.textContent = texts[j].slice(0, Math.max(0, n - used)); used += texts[j].length; });
        if (n < total) typ = requestAnimationFrame(step); else typ = null; };
      typ = requestAnimationFrame(step);
    };
    var momentTimer, visible = false;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    function canPlay() {
      return visible && !mx.hidden && !d.hidden && !reduced.matches && !root.classList.contains('paused');
    }
    function scheduleMoment() {
      clearTimeout(momentTimer);
      if (!canPlay()) {
        if (typ) { cancelAnimationFrame(typ); typ = null; show(cur, false); }
        mx.classList.remove('pulse');
        return;
      }
      momentTimer = setTimeout(function () {
        if (canPlay()) show((cur + 1) % M.length, true);
        scheduleMoment();
      }, 5200);
    }
    tabs.forEach(function (t, j) {
      t.addEventListener('click', function () {
        show(j, canPlay());
        scheduleMoment();
        say(t.textContent + ': ' + M[j].map(function (x) { return x[1]; }).join(', '));
      });
    });
    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      scheduleMoment();
    }).observe(mx);
    new MutationObserver(scheduleMoment).observe(root, { attributes:true, attributeFilter:['class'] });
    new MutationObserver(scheduleMoment).observe(mx, { attributes:true, attributeFilter:['hidden'] });
    d.addEventListener('visibilitychange', scheduleMoment);
    reduced.addEventListener('change', scheduleMoment);
    mx.addEventListener('mcb-user', label);

  }


  $$('[data-heart]').forEach(function (g) {
    var rb = $('[data-run]', g); if (!rb) return;
    var lbl = $('.lbl', rb), kc = $('[data-kcal]', g), kw = $('[data-kcalw]', g), raf = null, lastZ = -1;
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; rb.setAttribute('aria-pressed', 'false'); lbl.textContent = 'Go for a dance'; }
    function frame(bpm, kcal) {
      var z = heart(g, bpm, 'up', true); kc.textContent = String(Math.round(kcal)); if (kw) kw.hidden = false;
      root.style.setProperty('--beat', (60 / bpm) + 's');
      if (z !== lastZ) { lastZ = z; say('Zone: ' + ZN[z]); }
      $$('.sw button[data-b]', g).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    }
    $$('.sw button[data-b]', g).forEach(function (x) { x.addEventListener('click', function () { if (raf) stop(); if (kw) kw.hidden = true; }); });
    rb.addEventListener('click', function () {
      if (raf) { stop(); return; }
      if (still) { frame(172, 84); return; }
      rb.setAttribute('aria-pressed', 'true'); lbl.textContent = 'Stop'; lastZ = -1;
      var T = 7000, t0 = null, tl = 0, kcal = 0, bpm = 72;
      frame(72, 0);
      var step = function (t) {
        if (t0 === null) { t0 = t; tl = t; }
        var k = Math.min(1, (t - t0) / T); bpm = Math.round(72 + 100 * k * k * (3 - 2 * k));
        kcal += Math.max(0, bpm - 60) * 0.14 * (t - tl) / 1000; tl = t;
        frame(bpm, kcal);
        if (k < 1) raf = requestAnimationFrame(step); else stop();
      };
      raf = requestAnimationFrame(step);
    });
  });

  /* hero try-it: your line joins the bubble; the closing bubble echoes it */
  var tf = $('[data-try]');
  if (tf) {
    var inp = $('input', tf), cnt = $('[data-tcount]', tf), ub = $('[data-user]'), hb = $('[data-hbub]'), cb = $('[data-cbub]'), echo = $('[data-echo]');
    var restTxt = echo ? echo.textContent : '', hbLabel = hb ? hb.getAttribute('aria-label') : '', cbLabel = cb ? cb.getAttribute('aria-label') : '';
    var apply = function () {
      var ch = Array.prototype.slice.call(inp.value), t;
      if (ch.length > 144) { ch = ch.slice(0, 144); inp.value = ch.join(''); }
      t = inp.value.replace(/\s+/g, ' ').trim();
      cnt.textContent = ch.length + '/144'; cnt.classList.toggle('full', ch.length >= 130);
      if (ub) { ub.textContent = t; ub.hidden = !t; if (mx) mx.dispatchEvent(new CustomEvent('mcb-user')); }
      if (echo) echo.textContent = t || restTxt;
      if (cb) cb.setAttribute('aria-label', t ? 'VRChat chatbox: ' + t + ', heart 124 bpm Easy, song Afterglow - MagicChatbox' : cbLabel);
      try { sessionStorage.setItem('mcb-try', inp.value); } catch (e) { }
    };
    tf.addEventListener('submit', function (e) { e.preventDefault(); });
    inp.addEventListener('input', apply);
    try { var sv = sessionStorage.getItem('mcb-try'); if (sv) { inp.value = sv; apply(); } } catch (e) { }
  }

  /* reactions sentence builder: every slot cycles real triggers, conditions and actions */
  $$('[data-build]').forEach(function (b) {
    var L = {
      when: ['my heart rate enters Cardio', 'a hotkey is pressed', 'somebody boops me', 'a raid arrives', 'the app starts'],
      cond: ['Live is on', 'I’m in VR', 'my heart rate is more than 120', 'nothing else'],
      a1: ['say a line', 'flip Blush', 'set a parameter', 'add to a counter'],
      a2: ['play a sound', 'post a Twitch announcement', 'switch an OBS scene', 'lower one app’s volume'],
      rate: ['every 10 s', 'every 30 s', '5 times a minute', 'once per instance']
    };
    var NAME = { when: 'When', cond: 'Only if', a1: 'Then', a2: 'And then', rate: 'At most' }, idx = { when: 0, cond: 0, a1: 0, a2: 0, rate: 1 };
    var slots = $$('[data-slot]', b);
    function paint(s, flip) {
      var k = s.getAttribute('data-slot'), v = L[k][idx[k]];
      s.textContent = v; s.setAttribute('aria-label', NAME[k] + ': ' + v + '. Press to change.');
      if (flip) { s.classList.remove('flip'); void s.offsetWidth; s.classList.add('flip'); }
      sum();
    }
    function sum() {
      var rs = $('[data-rsum]'); if (!rs) return;
      var t = { when: L.when[idx.when], cond: idx.cond === 3 ? 'Nothing extra' : L.cond[idx.cond], act: L.a1[idx.a1] + ' and ' + L.a2[idx.a2], rate: 'at most ' + L.rate[idx.rate] };
      Object.keys(t).forEach(function (k) { var e = $('[data-r="' + k + '"]', rs); if (e) e.textContent = t[k]; });
    }
    slots.forEach(function (s) {
      paint(s, false);
      s.addEventListener('click', function () { var k = s.getAttribute('data-slot'); idx[k] = (idx[k] + 1) % L[k].length; paint(s, !still); say(NAME[k] + ': ' + L[k][idx[k]]); });
    });
  });

  /* step progress: dots fill as each step is read */
  $$('[data-steps]').forEach(function (ol) {
    var items = $$(':scope > li', ol), n = items.length; if (!n) return;
    var p = d.createElement('div'), dots = [], lab = d.createElement('span'), seen = 1;
    p.className = 'prog'; p.setAttribute('aria-hidden', 'true');
    items.forEach(function () { var i = d.createElement('i'); dots.push(i); p.appendChild(i); });
    p.appendChild(lab); ol.parentNode.insertBefore(p, ol);
    function paint() { dots.forEach(function (x, i) { x.classList.toggle('on', i < seen); }); lab.textContent = seen >= n ? 'All ' + n + ' steps' : 'Step ' + Math.max(1, seen) + ' of ' + n; }
    if (still || !('IntersectionObserver' in window)) { seen = n; paint(); return; }
    paint();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var i = items.indexOf(e.target); if (i + 1 > seen) { seen = i + 1; paint(); } io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -30% 0px' });
    items.forEach(function (it) { io.observe(it); });
  });

  /* looped media only plays when visible, and never under reduced motion */
  $$('video[data-loop]').forEach(function (v) {
    if (still) { v.removeAttribute('autoplay'); v.pause(); return; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { v.setAttribute('data-vis', e.isIntersecting ? '1' : '0'); if (e.isIntersecting && !root.classList.contains('paused')) v.play().catch(function () { }); else v.pause(); }); }).observe(v);
    }
  });
})();

/* v8: grouped navigation, mobile drawer, goal chip bar. Accessible: buttons with aria-expanded, Escape, click outside, arrow keys. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var hdr = $('.site-header'); if (!hdr) return;

  /* dropdown groups (desktop) */
  var triggers = $$('.mnav-btn', hdr);
  function panelOf(b) { return d.getElementById(b.getAttribute('aria-controls')); }
  function setOpen(b, open) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); var p = panelOf(b); if (p) p.hidden = !open; }
  function closeGroups(except) { triggers.forEach(function (b) { if (b !== except && b.getAttribute('aria-expanded') === 'true') setOpen(b, false); }); }
  function items(b) { var p = panelOf(b); return p ? $$('a', p) : []; }
  triggers.forEach(function (b) {
    b.addEventListener('click', function () { var open = b.getAttribute('aria-expanded') !== 'true'; closeGroups(b); setOpen(b, open); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); closeGroups(b); setOpen(b, true); var l = items(b); if (l[0]) l[0].focus(); }
      else if (e.key === 'Escape') { setOpen(b, false); }
    });
    var p = panelOf(b);
    if (p) p.addEventListener('keydown', function (e) {
      var l = items(b), i = l.indexOf(d.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); setOpen(b, false); b.focus(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); l[(i + 1) % l.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (i <= 0 ? b : l[i - 1]).focus(); }
      else if (e.key === 'Home') { e.preventDefault(); l[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); l[l.length - 1].focus(); }
    });
  });
  d.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.mnav-group')) closeGroups(null); });
  d.addEventListener('focusin', function (e) { if (e.target.closest && !e.target.closest('.mnav-group')) closeGroups(null); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeGroups(null); });

  /* mobile drawer */
  var mb = $('.menu-btn', hdr), dr = $('.drawer', hdr);
  if (mb && dr) {
    var drawerLinks = function () { return $$('a', dr); };
    var setDrawer = function (open, focusBtn) {
      mb.setAttribute('aria-expanded', open ? 'true' : 'false'); dr.hidden = !open;
      root.classList.toggle('nav-open', open);
      if (!open && focusBtn) mb.focus();
    };
    mb.addEventListener('click', function () { setDrawer(mb.getAttribute('aria-expanded') !== 'true', false); });
    dr.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a && a.getAttribute('target') !== '_blank') setDrawer(false, false); });
    d.addEventListener('keydown', function (e) {
      if (mb.getAttribute('aria-expanded') !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); setDrawer(false, true); return; }
      if (e.key === 'Tab') {
        var l = drawerLinks(), first = mb, last = l[l.length - 1];
        if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && d.activeElement === mb) { e.preventDefault(); last.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 992 && mb.getAttribute('aria-expanded') === 'true') setDrawer(false, false); });
  }

  /* features: the goal chip bar follows the section in view */
  var chips = $$('.jump a[href^="#"]');
  if (chips.length && 'IntersectionObserver' in window) {
    var map = {}; chips.forEach(function (a) { var s = d.getElementById(a.getAttribute('href').slice(1)); if (s) map[s.id] = a; });
    var mark = function (id) {
      chips.forEach(function (a) { if (a === map[id]) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      var a = map[id], sc = a && a.closest('.wrap');
      if (sc && sc.scrollWidth > sc.clientWidth) { var r = a.getBoundingClientRect(), c = sc.getBoundingClientRect(); if (r.left < c.left || r.right > c.right) sc.scrollLeft += (r.left + r.width / 2) - (c.left + c.width / 2); }
    };
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); }); }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(d.getElementById(id)); });
    chips.forEach(function (a) { a.addEventListener('click', function () { mark(a.getAttribute('href').slice(1)); }); });
  }
})();

/* v10: menu previews and footer peek. Desktop with a fine pointer only; images are fetched when a menu or footer link is first used. */
(function () {
  'use strict';
  var d = document, mq = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine) and (min-width:64rem)');
  if (!mq) return;
  var hdr = d.querySelector('.site-header'); if (!hdr) return;
  var CARD = { 'index.html': 'index', '/': 'index', 'features.html': 'features', 'integrations.html': 'integrations', 'roadmap.html': 'roadmap', 'how-we-build.html': 'how-we-build', 'trust.html': 'trust', 'community.html': 'community', 'contact.html': 'contact', 'downloads.html': 'downloads', 'privacy.html': 'privacy', 'adults.html': 'adults' };
  function img(card, peekSize) { var i = d.createElement('img'); i.alt = ''; i.decoding = 'async'; i.width = 640; i.height = 336; i.src = 'assets/og/' + card + (peekSize ? '-pk' : '-sm') + '.webp'; return i; }
  function cardOf(a) {
    var h = a.getAttribute('href') || '';
    if (CARD[h]) return CARD[h];
    if (h.indexOf('#') > 0 && CARD[h.split('#')[0]]) return CARD[h.split('#')[0]];
    if (h.indexOf('discord.gg/') >= 0) return 'discord';
    if (h.indexOf('github.com/BoiHanny/vrcosc-magicchatbox') < 0) return '';
    if (/\/issues\/?$/.test(h)) return 'report';
    if (/\/wiki\/?$/.test(h)) return 'guides';
    if (/\/License\.md$/.test(h)) return 'license';
    if (/\/Security\.md$/.test(h)) return 'terms';
    if (/\/THIRD-PARTY-NOTICES\.md$/.test(h)) return 'third-party';
    if (/vrcosc-magicchatbox\/?$/.test(h)) return 'github';
    return '';
  }
  window.__mcbCardOf = cardOf;

  /* header icon buttons: a small card popover (the title tooltip is kept for touch and assistive tools) */
  (function () {
    var pop = d.createElement('div'); pop.className = 'ibtn-pop'; pop.setAttribute('aria-hidden', 'true');
    var pimg = {}, lab = d.createElement('p'); pop.appendChild(lab); var wrap = d.createElement('div'); wrap.className = 'ibtn-frame'; pop.insertBefore(wrap, lab);
    var end = hdr.querySelector('.hdr-end'); if (!end) return; end.appendChild(pop);
    var NAMES = { github: 'GitHub: releases and issues', discord: 'Discord: chat with the community', guides: 'Guides: set up every part' };
    function show(a) {
      if (!mq.matches) return; var c = cardOf(a); if (!c) return;
      if (!pimg[c]) { pimg[c] = img(c); wrap.appendChild(pimg[c]); }
      Object.keys(pimg).forEach(function (k) { pimg[k].classList.toggle('on', k === c); });
      lab.textContent = NAMES[c] || '';
      var er = end.getBoundingClientRect(), ar = a.getBoundingClientRect();
      pop.style.left = Math.max(0, Math.min(ar.left - er.left + ar.width / 2 - 120, er.width - 240)) + 'px';
      pop.classList.add('on');
    }
    function hide() { pop.classList.remove('on'); }
    Array.prototype.forEach.call(end.querySelectorAll('a.ibtn'), function (a) {
      if (!cardOf(a)) return;
      var t = a.getAttribute('title'); if (t) { a.setAttribute('data-tip', t); if (mq.matches) a.removeAttribute('title'); }
      a.addEventListener('mouseenter', function () { show(a); }); a.addEventListener('mouseleave', hide);
      a.addEventListener('focus', function () { show(a); }); a.addEventListener('blur', hide);
    });
  })();

  /* menu previews */
  Array.prototype.forEach.call(hdr.querySelectorAll('.mnav-btn'), function (b) {
    var p = d.getElementById(b.getAttribute('aria-controls')); if (!p) return;
    var links = Array.prototype.slice.call(p.querySelectorAll('ul a')), built = false, frame, cap, imgs = {}, cur = null;
    function show(a) {
      var c = cardOf(a); if (!c || !imgs[c] || a === cur) return;
      cur = a;
      links.forEach(function (x) { x.classList.toggle('is-prev', x === a); });
      Object.keys(imgs).forEach(function (k) { imgs[k].classList.toggle('on', k === c); });
      var t = a.querySelector('span'), txt = t ? t.textContent : '';
      if (cap.textContent === txt) return;
      cap.classList.add('swap');
      setTimeout(function () { cap.textContent = txt; cap.classList.remove('swap'); }, d.documentElement.classList.contains('rm') ? 0 : 150);
    }
    function build() {
      built = true;
      var box = d.createElement('div'); box.className = 'mnav-prev'; box.setAttribute('aria-hidden', 'true');
      frame = d.createElement('div'); frame.className = 'mnav-frame';
      cap = d.createElement('p'); cap.className = 'mnav-cap';
      links.forEach(function (a) { var c = cardOf(a); if (c && !imgs[c]) { imgs[c] = img(c); frame.appendChild(imgs[c]); } });
      box.appendChild(frame); box.appendChild(cap); p.appendChild(box);
      links.forEach(function (a) {
        a.addEventListener('mouseenter', function () { show(a); });
        a.addEventListener('focus', function () { show(a); });
      });
    }
    function open() {
      if (b.getAttribute('aria-expanded') !== 'true') return;
      if (!mq.matches) { p.classList.remove('has-prev'); return; }
      if (!built) build();
      p.classList.add('has-prev'); p.style.left = '';
      cur = null; if (links[0]) show(links[0]);
      var r = p.getBoundingClientRect(), over = r.right - (window.innerWidth - 16);
      if (over > 0) p.style.left = (-over) + 'px';
    }
    new MutationObserver(open).observe(b, { attributes: true, attributeFilter: ['aria-expanded'] });
  });

  /* footer peek */
  var top = d.querySelector('.ft-top'), brand = d.querySelector('.ft-brand');
  if (!top || !brand) return;
  var peek = d.createElement('div'); peek.className = 'ft-peek'; peek.setAttribute('aria-hidden', 'true'); brand.appendChild(peek);
  var pim = {};
  function on(a) {
    if (!mq.matches) return; var c = cardOf(a); if (!c) return;
    if (!pim[c]) { pim[c] = img(c, true); peek.appendChild(pim[c]); }
    Object.keys(pim).forEach(function (k) { pim[k].classList.remove('on'); });
    void pim[c].offsetWidth; pim[c].classList.add('on'); top.classList.add('peeking');
  }
  function off() { top.classList.remove('peeking'); Object.keys(pim).forEach(function (k) { pim[k].classList.remove('on'); }); }
  Array.prototype.forEach.call(d.querySelectorAll('.ft-cols a'), function (a) {
    a.addEventListener('mouseenter', function () { on(a); }); a.addEventListener('mouseleave', off);
    a.addEventListener('focus', function () { on(a); }); a.addEventListener('blur', off);
  });
})();

(function () {
  var sample = document.getElementById('caption-sample');
  if (!sample) return;
  sample.addEventListener('input', function () {
    document.querySelectorAll('.stream-themes .cs').forEach(function (caption) {
      caption.textContent = sample.value || sample.defaultValue;
    });
  });
})();

(function () {
  document.querySelectorAll('.bubble-tour').forEach(tour => {
    const image = tour.querySelector('img');
    const status = tour.querySelector('[role=status]');
    const gestures = tour.querySelectorAll('[data-bubble]');
    const notes = {
      floating: status.textContent,
      hover: 'Hover to see your current line and the two messages before it.',
      talk: 'Hold the Orb to speak. In this example, release to send or slide off to cancel.',
      voice: status.textContent,
      mediaVR: status.textContent,
      lockVR: 'Press the padlock to hide the handle and prevent accidental moves. Press it again to unlock.',
      placeVR: 'Choose On my head to keep the Orb in view. For a corner shortcut, choose Pin bottom left in Options → Wrist panel on your PC.',
      roomVR: 'Choose In the world, then turn on Open when I come close under Visibility. Step away to fold the panel.',
      talkVR: 'Select Voice to speak, replay a line or type with the SteamVR keyboard. Choose Control and move either stick sideways over the card row to browse.',
      panel: 'Choose Control, then Media to change tracks. Select Playing now to jump to another page.',
      all: 'Choose All to browse the cards. Open a card once or choose Add to keep it on the bar.',
      wrist: 'On your wrist, select the gear and then the page title. Choose Placement to adjust the angle or Look and size to change the glass.'
    };
    gestures.forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.bubble;
      gestures.forEach(item => item.setAttribute('aria-pressed',String(item === button)));
      const file = {voice:'voice-orb',panel:'orb-media',wrist:'watch-jump',mediaVR:'watch-orb-media',lockVR:'watch-lock',placeVR:'watch-placement',roomVR:'watch-room',talkVR:'watch-voice-orb'}[key] || 'orb-' + key;
      image.src = 'assets/img/' + file + '.png';
      tour.classList.toggle('show-panel',key === 'panel');
      image.parentElement.href = image.src;
      image.alt = {
        mediaVR: 'Media controls above the VR grip, lock and close buttons',
        lockVR: 'Locked panel with the grip handle hidden',
        placeVR: 'Placement choices for wrist, room or head, with Reset Orb position',
        roomVR: 'Room visibility with Open when I come close enabled',
        talkVR: 'Wrist Voice controls with keyboard, sounds and recent lines',
        floating: 'Floating Orb above the Windows clock',
        hover: 'The current line and two recent messages beside the Orb',
        talk: 'Hold to talk with a live transcript and slide-off instruction',
        voice: 'Voice selected below the microphone, recent lines and soundboard',
        panel: 'Control selected below Media playback buttons and the pinned cards',
        all: 'All cards with Open, Add and Remove actions',
        wrist: 'Nine wrist settings pages including Placement, Look and size and Eye alignment'
      }[key];
      status.textContent = notes[key];
    }));
  });
})();
