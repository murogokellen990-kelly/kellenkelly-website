// Share bar for blog posts. Builds share links from the page URL and title.
(function () {
  var bar = document.querySelector('.share');
  if (!bar) return;
  var url = location.href.split('#')[0];
  var title = document.title;
  var img = bar.getAttribute('data-pin') || (document.querySelector('article img, .plug img') || {}).src || '';
  if (img && !/^https?:/.test(img)) img = new URL(img, url).href;
  var e = encodeURIComponent;
  var links = {
    facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + e(url),
    x: 'https://x.com/intent/post?url=' + e(url) + '&text=' + e(title),
    linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + e(url),
    whatsapp: 'https://wa.me/?text=' + e(title + ' ' + url),
    pinterest: 'https://www.pinterest.com/pin/create/button/?url=' + e(url) + '&media=' + e(img) + '&description=' + e(title)
  };
  var note = bar.querySelector('.share-note');
  function say(t) { note.textContent = t; note.hidden = false; clearTimeout(say.t); say.t = setTimeout(function () { note.hidden = true; }, 3500); }
  function copy(done) {
    var ok = function () { say(done); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(ok, fallback); else fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (_) { say(url); } t.remove(); }
  }
  bar.querySelectorAll('[data-net]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.getAttribute('data-net');
      if (links[n]) { window.open(links[n], '_blank', 'noopener,width=640,height=640'); return; }
      if (n === 'copy') { copy('Link copied'); return; }
      // Instagram and TikTok have no web share link: use the phone's share menu, else copy the link
      var app = n === 'instagram' ? 'Instagram' : 'TikTok';
      if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
        navigator.share({ title: title, url: url }).catch(function () {});
      } else copy('Link copied. Paste it into your ' + app + ' bio, story or caption.');
    });
  });
})();
