/* MagicChatbox site: live release data. Dependency-free.
   The HTML already holds the correct download details as a static fallback, so the page works with JS off, offline or rate limited.
   When the GitHub API answers, elements marked with data attributes are refreshed to the newest release, without editing the site:
     data-rel   = latest | prerelease | stable
                  latest     newest release (any channel) that has the Windows EXE
                  prerelease newest pre-release that has the Windows EXE
                  stable     newest full release that has the classic ZIP (MagicChatbox-<ver>.zip)
     data-asset = exe | setup | upgrade | zip
                  exe     MagicChatbox-<ver>-win-x64.exe
                  setup   MagicChatbox.Desktop-<ver>-win-x64-Setup.exe
                  upgrade MagicChatbox-<ver>-win-x64.zip
                  zip     MagicChatbox-<ver>.zip
     data-field = version | url | file | date | size | sha256 | sha256url | notes
   Assets are searched across all releases by file name, because the EXE and Setup live under native-v<ver> tags and the upgrade ZIP under v<ver>. */
(function () {
  'use strict';
  var API = 'https://api.github.com/repos/BoiHanny/vrcosc-magicchatbox/releases?per_page=30';
  var KEY = 'mcb-releases-v1', FAIL = 'mcb-releases-fail-v1';
  var TTL = 10 * 60 * 1000, FAIL_TTL = 5 * 60 * 1000;
  var EXE_RE = /^MagicChatbox-(\d[\w.+\-]*?)-win-x64\.exe$/;
  var ZIP_RE = /^MagicChatbox-(\d+(?:\.\d+)*)\.zip$/;
  var els = [].slice.call(document.querySelectorAll('[data-rel]'));
  if (!els.length || !window.fetch) return;

  function store(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function load(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }

  /* keep only what the page needs, newest first */
  function slim(list) {
    return list.filter(function (r) { return r && !r.draft; }).map(function (r) {
      return {
        pre: !!r.prerelease, at: r.published_at || r.created_at, page: r.html_url,
        assets: (r.assets || []).map(function (a) {
          return { name: a.name, size: a.size, digest: a.digest || '', url: a.browser_download_url };
        })
      };
    }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
  }

  /* first asset (newest release first) for which test(release, asset) returns a version string */
  function find(rels, test) {
    for (var i = 0; i < rels.length; i++) {
      for (var j = 0; j < rels[i].assets.length; j++) {
        var v = test(rels[i], rels[i].assets[j]);
        if (v) return { rel: rels[i], asset: rels[i].assets[j], ver: v };
      }
    }
    return null;
  }

  function entry(rels, hit) {
    if (!hit) return null;
    var want = hit.asset.name + '.sha256';
    var sha = find(rels, function (r, a) { return a.name === want ? 'x' : null; });
    var d = /^sha256:([0-9a-f]{64})$/i.exec(hit.asset.digest);
    return {
      ver: hit.ver, file: hit.asset.name, url: hit.asset.url, size: hit.asset.size, date: hit.rel.at,
      sha: d ? d[1].toLowerCase() : '', shaUrl: sha ? sha.asset.url : '', notes: hit.rel.page
    };
  }
  function named(rels, name, ver) {
    return entry(rels, find(rels, function (r, a) { return a.name === name ? ver : null; }));
  }

  function resolve(rels) {
    var out = { latest: {}, prerelease: {}, stable: {} };
    ['latest', 'prerelease'].forEach(function (ch) {
      var exe = find(rels, function (r, a) {
        if (ch === 'prerelease' && !r.pre) return null;
        var m = EXE_RE.exec(a.name); return m ? m[1] : null;
      });
      if (!exe) return;
      var v = exe.ver;
      out[ch].exe = entry(rels, exe);
      out[ch].setup = named(rels, 'MagicChatbox.Desktop-' + v + '-win-x64-Setup.exe', v);
      out[ch].upgrade = named(rels, 'MagicChatbox-' + v + '-win-x64.zip', v);
    });
    var zip = find(rels, function (r, a) {
      if (r.pre) return null;
      var m = ZIP_RE.exec(a.name); return m ? m[1] : null;
    });
    out.stable.zip = entry(rels, zip);
    return out;
  }

  function fmtDate(iso) {
    try { return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); } catch (e) { return ''; }
  }
  function fmtSize(n) {
    return (n / 1048576).toFixed(1) + ' MiB (' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' bytes)';
  }

  function apply(data) {
    els.forEach(function (el) {
      var ch = data[el.getAttribute('data-rel')];
      var e = ch && ch[el.getAttribute('data-asset')];
      var f = el.getAttribute('data-field');
      if (!e) return;
      if (f === 'version') el.textContent = e.ver;
      else if (f === 'file') el.textContent = e.file;
      else if (f === 'url') el.setAttribute('href', e.url);
      else if (f === 'notes') { el.setAttribute('href', e.notes); el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer'); }
      else if (f === 'date') { var t = fmtDate(e.date); if (t) el.textContent = t; }
      else if (f === 'size') el.textContent = fmtSize(e.size);
      else if (f === 'sha256') {
        if (e.sha) el.textContent = e.sha;
        else { /* no digest from the API: link the .sha256 asset, or the release page */
          el.textContent = '';
          var a = document.createElement('a');
          a.href = e.shaUrl || e.notes; a.target = '_blank'; a.rel = 'noopener noreferrer';
          a.textContent = e.shaUrl ? 'See the SHA-256 checksum file (.sha256)' : 'See the release page for the SHA-256';
          el.appendChild(a);
        }
      } else if (f === 'sha256url') {
        if (e.shaUrl) { el.setAttribute('href', e.shaUrl); el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer'); }
        else { /* newer release without a .sha256 asset: hide the stale row */
          var dd = el.closest('dd'), dt = dd && dd.previousElementSibling;
          if (dd) dd.hidden = true;
          if (dt && dt.tagName === 'DT') dt.hidden = true;
        }
      }
    });
    document.documentElement.setAttribute('data-releases', 'live');
  }

  function show(rels) { try { apply(resolve(rels)); } catch (e) { } }

  var cached = load(KEY), now = Date.now(), failed = load(FAIL);
  if (cached && cached.rels && now - cached.t < TTL) { show(cached.rels); return; }
  if (failed && now - failed.t < FAIL_TTL) { if (cached && cached.rels) show(cached.rels); return; }
  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(function (list) {
      var rels = slim(list);
      store(KEY, { t: Date.now(), rels: rels });
      show(rels);
    })
    .catch(function () {
      store(FAIL, { t: Date.now() }); /* rate limited or offline: keep the static HTML, retry in 5 minutes */
      if (cached && cached.rels) show(cached.rels);
    });
})();
