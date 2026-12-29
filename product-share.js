// Share button on each product card. Shares the product's shop link with its title and cover.
// On phones it opens the phone's share menu (WhatsApp, Instagram, TikTok, Facebook...).
// On computers it opens a small menu of networks.
(function () {
  var e = encodeURIComponent;
  var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
  var mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) && !!navigator.share;
  var menu, current;

  function info(card) {
    var img = card.querySelector('img.cover');
    return {
      url: card.href,
      title: (card.querySelector('h3') || {}).textContent || document.title,
      img: img ? new URL(img.getAttribute('src'), location.href).href : ''
    };
  }

  function copy(text, done) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (_) {} t.remove(); }
  }

  function close() { if (menu) { menu.hidden = true; current = null; } }

  function buildMenu() {
    menu = document.createElement('div');
    menu.className = 'pshare-menu';
    menu.setAttribute('role', 'menu');
    menu.hidden = true;
    var nets = [['facebook', 'Facebook'], ['x', 'X (Twitter)'], ['whatsapp', 'WhatsApp'], ['pinterest', 'Pinterest'], ['linkedin', 'LinkedIn'], ['copy', 'Copy link'], ['social', 'Instagram / TikTok']];
    menu.innerHTML = '<p class="pshare-title"></p>' + nets.map(function (n) { return '<button type="button" role="menuitem" data-net="' + n[0] + '">' + n[1] + '</button>'; }).join('') + '<p class="pshare-note" role="status" hidden></p>';
    document.body.appendChild(menu);
    menu.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-net]'); if (!b || !current) return;
      var p = current, n = b.getAttribute('data-net'), note = menu.querySelector('.pshare-note');
      var links = {
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + e(p.url),
        x: 'https://x.com/intent/post?url=' + e(p.url) + '&text=' + e(p.title),
        whatsapp: 'https://wa.me/?text=' + e(p.title + ' ' + p.url),
        pinterest: 'https://www.pinterest.com/pin/create/button/?url=' + e(p.url) + '&media=' + e(p.img) + '&description=' + e(p.title),
        linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + e(p.url)
      };
      if (links[n]) { window.open(links[n], '_blank', 'noopener,width=640,height=640'); close(); return; }
      copy(p.url, function () {
        note.textContent = n === 'copy' ? 'Link copied' : 'Link copied. Paste it into your Instagram or TikTok bio, story or caption.';
        note.hidden = false;
      });
    });
    document.addEventListener('click', function (ev) { if (menu && !menu.hidden && !menu.contains(ev.target) && !ev.target.closest('.pshare')) close(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(); });
    window.addEventListener('resize', close);
  }

  function open(btn, p) {
    if (!menu) buildMenu();
    current = p;
    menu.querySelector('.pshare-title').textContent = 'Share: ' + p.title;
    menu.querySelector('.pshare-note').hidden = true;
    menu.hidden = false;
    var r = btn.getBoundingClientRect(), w = menu.offsetWidth;
    var left = Math.min(Math.max(8, r.right - w), document.documentElement.clientWidth - w - 8);
    menu.style.left = left + window.scrollX + 'px';
    menu.style.top = r.bottom + window.scrollY + 8 + 'px';
    menu.querySelector('[data-net]').focus();
  }

  document.querySelectorAll('a.card[href*="gumroad.com/l/"], a.card[href*="payhip.com/b/"]').forEach(function (card) {
    var thumb = card.querySelector('.thumb'); if (!thumb) return;
    var btn = document.createElement('span');
    btn.className = 'pshare';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-label', 'Share ' + info(card).title);
    btn.innerHTML = icon + '<span>Share</span>';
    thumb.appendChild(btn);
    function go(ev) {
      ev.preventDefault(); ev.stopPropagation();
      var p = info(card);
      if (mobile) { navigator.share({ title: p.title, text: p.title, url: p.url }).catch(function () {}); return; }
      if (menu && !menu.hidden && current && current.url === p.url) { close(); return; }
      open(btn, p);
    }
    btn.addEventListener('click', go);
    btn.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') go(ev); });
  });
})();
