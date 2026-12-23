/* Stages, the tour and the picture viewer. Everything hangs on the markup; without this file every picture link opens the file. */
(() => {
  'use strict';
  const d = document, root = d.documentElement;
  const all = (s, c) => Array.from((c || d).querySelectorAll(s));
  const calm = () => root.matches('.rm,.paused') || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const narrow = matchMedia('(max-width:62rem)'), small = matchMedia('(max-width:40rem),(max-width:62rem) and (min-height:36.01rem)');
  const near = (el, name) => { const h = el.closest('[' + name + ']'); return h ? h.getAttribute(name) : ''; };
  const fade = el => { if (el && el.animate && !calm()) el.animate([{ opacity: 0 }, { opacity: 1 }], 160); };
  const able = typeof HTMLDialogElement === 'function' && !!HTMLDialogElement.prototype.showModal;
  const warmed = new Set();
  const warm = link => {
    if (!link || warmed.has(link.href) || (navigator.connection && navigator.connection.saveData)) return;
    warmed.add(link.href); new Image().src = link.href;
  };

  /* ---------- stage: one open item, its picture beside it ---------- */
  function setItem(item, on) {
    const btn = item.querySelector('.deck-btn'), body = item.querySelector('.deck-body');
    item.classList.toggle('is-open', on);
    if (btn) btn.setAttribute('aria-expanded', String(on));
    if (body) body.hidden = !on;
  }
  function openItem(item, keepPlace) {
    if (item.classList.contains('is-open')) return;
    const btn = item.querySelector('.deck-btn'), before = btn.getBoundingClientRect().top;
    all('.deck-item', item.closest('.deck')).forEach(i => setItem(i, i === item));
    fade(item.querySelector('.deck-pics'));
    if (keepPlace && narrow.matches) scrollBy({ top: btn.getBoundingClientRect().top - before, behavior: 'instant' });
  }
  all('.deck').forEach(deck => {
    const items = all('.deck-item', deck), first = items.find(i => i.classList.contains('is-open')) || items[0];
    items.forEach(i => {
      setItem(i, i === first);
      const btn = i.querySelector('.deck-btn'); if (!btn) return;
      btn.addEventListener('click', () => openItem(i, true));
      ['pointerenter', 'focus'].forEach(n => btn.addEventListener(n, () => warm(i.querySelector('a[data-pic]'))));
    });
  });

  /* two or three pictures in one place: text buttons under the picture */
  function showView(box, pic) {
    const pics = all(':scope > .pic', box), btns = all(':scope > .views button', box);
    pics.forEach((p, i) => { p.hidden = p !== pic; if (btns[i]) btns[i].setAttribute('aria-pressed', String(p === pic)); });
  }
  all('.deck-pics').forEach(box => {
    const pics = all(':scope > .pic', box);
    if (pics.length > 1) {
      const row = d.createElement('div');
      row.className = 'views'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Pictures');
      pics.forEach((p, i) => {
        const b = d.createElement('button');
        b.type = 'button'; b.textContent = p.dataset.view || 'Picture ' + (i + 1);
        b.addEventListener('click', () => { showView(box, p); fade(p); });
        ['pointerenter', 'focus'].forEach(n => b.addEventListener(n, () => warm(p.querySelector('a[data-pic]'))));
        row.append(b);
      });
      box.append(row); showView(box, pics[0]);
    }
    box.classList.add('is-ready');
  });

  /* ---------- tour: one big picture per topic, small ones under it ---------- */
  function showShot(li) {
    const row = li.parentElement, lis = all(':scope > li', row), i = lis.indexOf(li), sec = row.closest('section');
    lis.forEach(l => l.classList.toggle('is-on', l === li));
    all('.gal-pick button', sec).forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const n = sec.querySelector('.gal-nav span'); if (n) n.textContent = (i + 1) + ' of ' + lis.length;
    [lis[i + 1], lis[i - 1]].forEach(l => l && row.dataset.used && warm(l.querySelector('a[data-pic]')));
  }
  all('[data-gal-nav]').forEach(nav => {
    const row = nav.closest('section').querySelector('.gal'); if (!row) return;
    const lis = all(':scope > li', row), pick = d.createElement('ul');
    const show = li => { row.dataset.used = '1'; showShot(li); fade(li); };
    pick.className = 'gal-pick'; pick.setAttribute('aria-label', row.getAttribute('aria-label'));
    lis.forEach((li, i) => {
      const t = d.createElement('li'), b = d.createElement('button'), im = d.createElement('img'), cap = li.querySelector('figcaption').textContent;
      b.type = 'button'; b.title = cap; b.setAttribute('aria-label', (i + 1) + '. ' + cap);
      im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.src = li.querySelector('a[data-pic]').getAttribute('href');
      b.addEventListener('click', () => show(li)); b.append(im); t.append(b); pick.append(t);
    });
    [['Previous', -1], ['Next', 1]].forEach(([text, way]) => {
      const b = d.createElement('button');
      b.type = 'button'; b.className = 'btn btn-quiet btn-sm'; b.textContent = text;
      b.addEventListener('click', () => { const at = lis.findIndex(l => l.classList.contains('is-on')); show(lis[(at + way + lis.length) % lis.length]); });
      nav.append(b);
    });
    row.after(pick); row.classList.add('is-ready'); showShot(lis[0]);
  });

  /* ---------- viewer ---------- */
  const onTour = /\/tour(\.html)?$/.test(location.pathname);
  let box, ui, list = [], at = 0, opener = null, setKey = null;
  let pushed = false, byHash = false, timer = 0;
  let pic = null, nw = 1, nh = 1, region = null, s = 1, x = 0, y = 0, shift = 0;

  function gather() {
    const seen = new Set(); list = [];
    all('a[data-pic]').forEach(link => {
      const key = link.dataset.pic; if (seen.has(key)) return; seen.add(key);
      const fig = link.closest('figure'), cap = fig && fig.querySelector('figcaption'), img = link.querySelector('img');
      list.push({ key, link, img, set: near(link, 'data-album'), name: near(link, 'data-album-name') || 'Pictures',
        guide: near(link, 'data-guide'), guideName: near(link, 'data-guide-name') || 'Guide',
        alt: img ? img.alt : '', cap: (cap ? cap.textContent : img ? img.alt : '').trim() });
    });
  }
  const setOf = i => list.filter(e => e.set === list[i].set);

  const icon = p => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + p + '"/></svg>';
  function build() {
    box = d.createElement('dialog');
    box.className = 'viewer'; box.setAttribute('aria-label', 'Pictures');
    box.innerHTML =
      '<p class="vw-set"><b></b><span></span></p>' +
      '<div class="vw-tools">' +
      '<button class="vw-btn vw-play" type="button" aria-pressed="false">' + icon('M8 5.5v13l10.5-6.5z') + icon('M7 5h3.5v14H7zM13.5 5H17v14h-3.5z') + 'Play</button>' +
      '<button class="vw-btn vw-zoom" type="button">Real size</button>' +
      '<span class="vw-share"><button class="vw-btn vw-copy" type="button">Copy link</button></span>' +
      '<button class="vw-btn vw-close" type="button" aria-label="Close">' + icon('M6 6l12 12M18 6L6 18') + '</button></div>' +
      '<div class="vw-stage"></div>' +
      '<button class="vw-btn vw-step vw-prev" type="button" aria-label="Previous picture">' + icon('M15 5l-7 7 7 7') + '</button>' +
      '<button class="vw-btn vw-step vw-next" type="button" aria-label="Next picture">' + icon('M9 5l7 7-7 7') + '</button>' +
      '<div class="vw-foot"><p class="vw-cap"></p><p class="vw-links">' +
      '<a class="vw-guide" target="_blank" rel="noopener noreferrer"></a>' + (onTour ? '' : '<a href="tour.html">See all pictures</a>') +
      '</p><ul class="vw-strip" aria-label="Pictures in this set"></ul></div>' +
      '<p class="vh" role="status"></p>';
    const q = c => box.querySelector(c);
    ui = { name: q('.vw-set b'), count: q('.vw-set span'), play: q('.vw-play'), zoom: q('.vw-zoom'), copy: q('.vw-copy'), share: q('.vw-share'),
      close: q('.vw-close'), stage: q('.vw-stage'), prev: q('.vw-prev'), next: q('.vw-next'), cap: q('.vw-cap'), guide: q('.vw-guide'), strip: q('.vw-strip'), live: q('[role=status]') };
    d.body.append(box);
    ui.close.addEventListener('click', () => box.close());
    ui.prev.addEventListener('click', () => { stop(); go(at - 1); });
    ui.next.addEventListener('click', () => { stop(); go(at + 1); });
    ui.play.addEventListener('click', () => timer ? stop() : play());
    ui.zoom.addEventListener('click', () => { stop(); toggleZoom(); });
    ui.copy.addEventListener('click', copy);
    box.addEventListener('cancel', e => { if (e.target === box && zoomed()) { e.preventDefault(); home(true); } });
    box.addEventListener('close', finish);
    stagePointers();
    new ResizeObserver(() => { if (pic && box.open) { if (atHome) home(); else place(); } }).observe(ui.stage);
  }

  function open(i, from) {
    if (!box) build();
    opener = from || null; setKey = null;
    byHash = onTour || /^#pic-/.test(location.hash);
    /* one step in the history, so Back closes the viewer; a link to a picture already has its own */
    if (!byHash || (onTour && from)) { history.scrollRestoration = 'manual'; history.pushState({ viewer: true }, '', onTour ? '#pic-' + list[i].key : undefined); pushed = true; }
    root.classList.add('viewer-open');
    box.showModal(); ui.close.focus();
    go(i, true);
  }
  function openKey(key) {
    if (!box || !box.open) gather();
    const i = list.findIndex(e => e.key === key);
    if (i < 0) return;
    if (box && box.open) { stop(); if (i !== at) go(i); } else open(i);
  }
  /* runs after every way of closing: button, Esc, click beside the picture, Back */
  function finish() {
    stop(); root.classList.remove('viewer-open');
    if (!pushed && byHash && /^#pic-/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search);
    const back = pushed; pushed = false;
    const now = list[at]; let to = opener;
    if (!to || to.dataset.pic !== now.key) {
      const item = now.link.closest('.deck-item'), views = now.link.closest('.deck-pics');
      if (item) openItem(item);
      if (views) showView(views, now.link.closest('.pic'));
      const shot = now.link.closest('.gal > li'); if (shot) showShot(shot);
      if (now.link.getClientRects().length) { to = now.link; to.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }); }
    }
    const focus = () => { if (to && !box.open) to.focus({ preventScroll: true }); };
    focus();
    /* going back to an address with a hash moves the focus to the page, so give it back once more */
    if (back) { addEventListener('popstate', () => setTimeout(focus), { once: true }); history.back(); }
  }
  addEventListener('popstate', () => {
    if (box && box.open && pushed) { pushed = false; box.close(); }
    if (!pushed) history.scrollRestoration = 'auto';
  });

  function go(i, first) {
    if (i < 0 || i >= list.length) return;
    at = i;
    const e = list[i], set = setOf(i), n = set.indexOf(e);
    ui.name.textContent = e.name; ui.count.textContent = (n + 1) + ' of ' + set.length;
    ui.cap.textContent = e.cap;
    ui.guide.hidden = !e.guide; ui.guide.href = e.guide || '#';
    ui.guide.innerHTML = '<span></span><span class="vh"> (opens in a new tab)</span>'; ui.guide.firstChild.textContent = e.guideName;
    ui.prev.setAttribute('aria-disabled', String(i === 0)); ui.next.setAttribute('aria-disabled', String(i === list.length - 1));
    if (ui.field) { ui.field.remove(); ui.field = null; }
    strip(set, n, first); picture(e);
    if (!timer) say((n + 1) + ' of ' + set.length + '. ' + e.cap);
    if (byHash) history.replaceState(history.state, '', '#pic-' + e.key);
    [1, -1].forEach(k => list[i + k] && warm(list[i + k].link));
  }
  function say(t) { ui.live.textContent = ''; setTimeout(() => { ui.live.textContent = t; }, 60); }

  function strip(set, n, first) {
    if (setKey !== set[0].set) {
      setKey = set[0].set; first = true;
      ui.strip.replaceChildren(...set.map((e, k) => {
        const li = d.createElement('li'), b = d.createElement('button'), crop = d.createElement('span'), im = d.createElement('img');
        b.type = 'button'; b.title = e.cap; b.setAttribute('aria-label', (k + 1) + '. ' + e.cap);
        crop.className = 'pic-crop';
        im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.onerror = () => im.remove(); im.src = e.link.getAttribute('href');
        crop.append(im); b.append(crop); li.append(b);
        b.addEventListener('click', () => { stop(); go(list.indexOf(e)); });
        return li;
      }));
    }
    const btns = all('button', ui.strip);
    btns.forEach((b, k) => { if (k === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const r = btns[n].getBoundingClientRect(), c = ui.strip.getBoundingClientRect();
    ui.strip.scrollBy({ left: r.left + r.width / 2 - c.left - c.width / 2, behavior: first || calm() ? 'instant' : 'smooth' });
  }

  function picture(e) {
    const cs = e.img && getComputedStyle(e.img), v = k => cs ? parseFloat(cs.getPropertyValue(k)) || 0 : 0;
    nw = +(e.img && e.img.getAttribute('width')) || 1660; nh = +(e.img && e.img.getAttribute('height')) || 990;
    const base = v('--nw') || nw;
    region = v('--mw') ? { x: v('--mx') / base, y: v('--my') / base, w: v('--mw') / base, h: v('--mh') / base } : null;
    const im = new Image();
    im.className = 'vw-img'; im.alt = e.alt; im.draggable = false; im.decoding = 'async';
    im.onload = () => { if (pic === im && (im.naturalWidth !== nw || im.naturalHeight !== nh)) { nw = im.naturalWidth; nh = im.naturalHeight; home(); } };
    im.onerror = () => {
      if (pic !== im) return;
      const p = d.createElement('p'); p.className = 'vw-fail'; p.textContent = 'This picture could not load.';
      ui.stage.replaceChildren(p); pic = null; ui.zoom.setAttribute('aria-disabled', 'true');
      if (!timer) say(p.textContent);
    };
    im.src = e.link.href;
    ui.zoom.removeAttribute('aria-disabled');
    pic = im; ui.stage.replaceChildren(im); home(); fade(im);
  }

  /* ---------- size and place. s = CSS pixels per picture pixel, x and y = top left corner in the stage ---------- */
  let atHome = true;
  const W = () => ui.stage.clientWidth, H = () => ui.stage.clientHeight;
  const pad = () => small.matches ? 0 : 76;
  const fit = () => Math.min((W() - 2 * pad()) / nw, H() / nh, 1.5);
  /* on a phone or a tablet a whole window would be a thin strip, so the part that matters fills the stage */
  function near1() {
    if (!small.matches || !region) return fit();
    const r = Math.min(W() / (region.w * nw), H() / (region.h * nw), 1.5);
    return r > fit() * 1.15 ? r : fit();
  }
  const whole = () => s <= fit() * 1.01, zoomed = () => s > near1() * 1.01;
  function big() {
    const real = 1 / (devicePixelRatio || 1), t = Math.max(real, near1());
    return t < fit() * 1.15 ? { s: fit() * 1.8, real: false } : { s: t, real: t === real };
  }
  const most = () => Math.max(big().s, fit() * 2, 2);
  function limits() {
    const w = nw * s, h = nh * s, p = pad();
    return { x0: w <= W() - 2 * p ? (W() - w) / 2 : W() - w - p, x1: w <= W() - 2 * p ? (W() - w) / 2 : p, y0: h <= H() ? (H() - h) / 2 : H() - h, y1: h <= H() ? (H() - h) / 2 : 0 };
  }
  function place(glide) {
    if (!pic) return;
    const l = limits();
    x = Math.min(l.x1, Math.max(l.x0, x)); y = Math.min(l.y1, Math.max(l.y0, y));
    pic.classList.toggle('glide', !!glide && !calm());
    pic.style.width = nw * s + 'px'; pic.style.height = nh * s + 'px';
    pic.style.transform = 'translate(' + (x + shift) + 'px,' + y + 'px)';
    ui.stage.classList.toggle('is-zoomed', !whole());
    ui.zoom.textContent = whole() ? (big().real ? 'Real size' : 'Zoom in') : 'Whole picture';
  }
  function home(glide) {
    s = near1(); shift = 0; atHome = true;
    if (region) { x = W() / 2 - (region.x + region.w / 2) * nw * s; y = H() / 2 - (region.y + region.h / 2) * nw * s; }
    place(glide);
  }
  function zoomTo(want, cx, cy, glide) {
    if (!pic) return;
    const to = Math.min(most(), Math.max(fit(), want)), px = (cx - x) / s, py = (cy - y) / s;
    s = to; x = cx - px * to; y = cy - py * to; shift = 0; atHome = false; place(glide);
  }
  function toggleZoom(cx, cy) {
    if (cx === undefined) {
      cx = W() / 2; cy = H() / 2;
      if (whole() && region) { cx = x + (region.x + region.w / 2) * nw * s; cy = y + (region.y + region.h / 2) * nw * s; }
    }
    zoomTo(whole() ? big().s : fit(), cx, cy, true);
  }
  function pan(dx, dy) { x += dx; y += dy; atHome = false; place(); }

  function stagePointers() {
    const st = ui.stage, pts = new Map(); let a = null, pinch = null, moved = false, kind = 'mouse', last = null;
    const spot = e => { const r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const grip = p => { const l = limits(); a = { p, x, y, l: x >= l.x1 - 1, r: x <= l.x0 + 1, home: atHome, t: performance.now() }; };
    st.addEventListener('pointerdown', e => {
      if (e.button) return;
      stop(); kind = e.pointerType; st.setPointerCapture(e.pointerId); pts.set(e.pointerId, spot(e));
      if (pts.size === 1) { moved = false; pinch = null; grip(spot(e)); }
      else if (pts.size === 2 && pic) { const [p, q] = [...pts.values()]; moved = true; shift = 0; pinch = { gap: Math.hypot(p.x - q.x, p.y - q.y) || 1, s }; }
    });
    st.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId) || !pic) return;
      const was = [...pts.values()]; pts.set(e.pointerId, spot(e)); const is = [...pts.values()];
      if (pinch && is.length > 1) {
        const mid = v => ({ x: (v[0].x + v[1].x) / 2, y: (v[0].y + v[1].y) / 2 }), m0 = mid(was), m = mid(is);
        x += m.x - m0.x; y += m.y - m0.y;
        zoomTo(pinch.s * Math.hypot(is[0].x - is[1].x, is[0].y - is[1].y) / pinch.gap, m.x, m.y); return;
      }
      if (pinch) return;
      const dx = is[0].x - a.p.x, dy = is[0].y - a.p.y;
      if (!moved && Math.hypot(dx, dy) < 7) return;
      moved = true; x = a.x + dx; y = a.y + dy; shift = 0;
      const l = limits(), over = x - Math.min(l.x1, Math.max(l.x0, x));
      if (Math.abs(dx) > Math.abs(dy) && (dx > 0 ? a.l : a.r)) shift = over;
      if (!whole()) atHome = false;
      place(); st.classList.add('is-held');
    });
    const up = e => {
      if (!pts.delete(e.pointerId)) return;
      st.classList.remove('is-held');
      if (pinch) { if (pts.size === 1) { pinch = null; grip([...pts.values()][0]); } return; }
      if (!moved || !pic) return;
      const p = spot(e), dx = p.x - a.p.x, dy = p.y - a.p.y, way = dx > 0 ? -1 : 1, was = at; shift = 0;
      /* a quick flick turns the page while the picture is still as it opened; a slow drag moves it */
      const flick = a.home && performance.now() - a.t < 300;
      if (e.type === 'pointerup' && Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy) && (flick || (dx > 0 ? a.l : a.r))) go(at + way);
      if (was === at) place(true);
    };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    st.addEventListener('click', e => {
      if (moved) { moved = false; return; }
      const p = spot(e), on = pic && p.x >= x && p.x <= x + nw * s && p.y >= y && p.y <= y + nh * s;
      if (!on) { box.close(); return; }
      if (kind !== 'touch') { toggleZoom(p.x, p.y); return; }
      const now = performance.now();
      if (last && now - last.t < 320 && Math.hypot(p.x - last.x, p.y - last.y) < 40) { last = null; toggleZoom(p.x, p.y); } else last = { t: now, x: p.x, y: p.y };
    });
    st.addEventListener('wheel', e => {
      if (!pic || (!e.ctrlKey && whole())) return;
      e.preventDefault(); stop();
      const p = spot(e);
      if (e.ctrlKey) zoomTo(s * Math.exp(-Math.max(-30, Math.min(30, e.deltaY)) * .01), p.x, p.y); else pan(-e.deltaX, -e.deltaY);
    }, { passive: false });
  }

  d.addEventListener('keydown', e => { if (box && box.open) keys(e); });
  function keys(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input')) return;
    const k = e.key, set = setOf(at), mid = f => zoomTo(f, W() / 2, H() / 2, true), side = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[k];
    if (k === ' ') { if (e.target.closest('button,a')) return; if (timer) stop(); else play(); }
    else if (k === 'Escape') { if (!zoomed()) return; stop(); home(true); }
    else if (side && zoomed()) { stop(); pan(side[0] * 120, side[1] * 120); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { stop(); go(at - 1); }
    else if (k === 'ArrowRight' || k === 'PageDown') { stop(); go(at + 1); }
    else if (k === 'Home') { stop(); go(list.indexOf(set[0])); }
    else if (k === 'End') { stop(); go(list.indexOf(set[set.length - 1])); }
    else if (k === '+' || k === '=') { stop(); mid(s * 1.4); }
    else if (k === '-') { stop(); mid(s / 1.4); }
    else if (k === '0') { stop(); mid(fit()); }
    else return;
    e.preventDefault();
  }

  /* the show runs only after its button (or Space) and stops at anything the visitor does */
  function play() {
    if (at === list.length - 1) go(0);
    const next = () => { timer = setTimeout(() => { go(at + 1); if (at < list.length - 1) next(); else stop(); }, 6000); };
    next(); ui.play.setAttribute('aria-pressed', 'true');
  }
  function stop() { clearTimeout(timer); timer = 0; if (ui) ui.play.setAttribute('aria-pressed', 'false'); }
  d.addEventListener('visibilitychange', () => { if (d.hidden) stop(); });

  function copy() {
    stop();
    const url = new URL('tour.html#pic-' + list[at].key, location.href).href;
    const field = () => {
      if (!ui.field) { ui.field = d.createElement('input'); ui.field.readOnly = true; ui.field.setAttribute('aria-label', 'Link to this picture'); ui.share.prepend(ui.field); }
      ui.field.value = url; ui.field.focus(); ui.field.select(); say('Copy the selected link.');
    };
    if (!navigator.clipboard) { field(); return; }
    navigator.clipboard.writeText(url).then(() => {
      say('Link copied'); ui.copy.textContent = 'Link copied'; setTimeout(() => { ui.copy.textContent = 'Copy link'; }, 1800);
    }, field);
  }

  /* ---------- links ---------- */
  function follow() {
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { }
    if (/^pic-/.test(id)) { if (able) openKey(id.slice(4)); return; }
    if (box && box.open && byHash) box.close(); /* Back after a link to a picture */
    if (!id) return;
    const el = d.getElementById(id), item = el && el.closest('.deck-item');
    if (!item) return;
    openItem(item);
    (narrow.matches ? item : item.closest('.deck')).scrollIntoView({ behavior: 'instant' });
  }
  d.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[data-pic]');
    if (link && able) {
      gather();
      const i = list.findIndex(p => p.key === link.dataset.pic);
      e.preventDefault(); open(i, link); return;
    }
    const jump = e.target.closest('a[href^="#"]');
    if (jump && jump.hash && jump.hash === location.hash) setTimeout(follow);
  });
  addEventListener('hashchange', follow);
  follow();
  /* a link to a picture: when the long page has loaded the browser moves the focus to the page once more */
  addEventListener('load', () => setTimeout(() => { if (box && box.open && !box.contains(d.activeElement)) ui.close.focus(); }, 50), { once: true });
  /* the browser moves to the hash once more when the page has loaded */
  if (location.hash && !/^#pic-/.test(location.hash)) addEventListener('load', () => setTimeout(follow), { once: true });
})();
