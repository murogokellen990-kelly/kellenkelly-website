// visits.js — counts visits to the site with Google Analytics.
// 1. Visitors in the UK and Europe are asked first. Nothing loads until they say yes.
// 2. Anyone can switch counting off on the Privacy page.
// 3. Opening kellenkelly.com/?notme=1 stops this phone or laptop from being counted (?notme=0 undoes it).
(function () {
  var ID = 'G-305NHQE6S8';
  var KEY = 'kk-visits'; // 'yes' or 'no'
  var chosen = null;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return chosen; } }
  function save(v) {
    chosen = v;
    window['ga-disable-' + ID] = v === 'no';
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  var loaded = false;
  function load() {
    if (loaded || location.hostname !== 'kellenkelly.com') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // Visit counting only: no advertising features.
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function needsAsking() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (!tz) return true;
    return /^(Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|GB|Eire|Portugal|Poland|Iceland|UTC|Etc\/)/.test(tz);
  }

  function ask() {
    var box = document.createElement('div');
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Visit counting');
    box.style.cssText = 'position:fixed;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:90;max-width:440px;margin:0 auto;padding:16px 18px;box-sizing:border-box;border-radius:14px;background:var(--surface);color:var(--fg);border:1px solid var(--line);box-shadow:0 14px 34px -12px rgba(0,0,0,.35);font:400 .95rem/1.45 var(--body)';
    box.innerHTML = '<p style="margin:0 0 12px">May I use cookies to count visits? It helps me see which pages people like. No ads. <a href="privacy.html" style="color:inherit;text-decoration:underline">Privacy</a></p><div style="display:flex;gap:10px"></div>';
    var row = box.lastChild;
    [['Yes, that\u2019s fine', 'yes'], ['No thanks', 'no']].forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = o[0];
      b.style.cssText = 'flex:1;min-height:44px;padding:10px 14px;border-radius:999px;cursor:pointer;font:500 .95rem/1 var(--body);border:1px solid var(--fg);background:var(--surface);color:var(--fg)';
      b.addEventListener('click', function () { save(o[1]); box.remove(); if (o[1] === 'yes') load(); });
      row.appendChild(b);
    });
    document.body.appendChild(box);
  }

  var m = location.search.match(/[?&]notme=([01])/);
  if (m) save(m[1] === '1' ? 'no' : 'yes');

  // The switch on the Privacy page.
  var sw = document.getElementById('visits-switch');
  if (sw) {
    var label = function () { sw.textContent = read() === 'no' ? 'Turn visit counting on' : 'Turn visit counting off'; };
    label();
    sw.hidden = false;
    sw.addEventListener('click', function () {
      var on = read() === 'no';
      save(on ? 'yes' : 'no');
      if (on) load();
      label();
    });
  }

  var v = read();
  if (v === 'no') return;
  if (v === 'yes' || !needsAsking()) load(); else ask();
})();
