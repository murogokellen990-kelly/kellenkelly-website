// nav.js — makes the shared site header work on every page.
// 1. Highlights the link for the page you are on (Blog on the blog and articles, Home on the homepage).
// 2. On the homepage, turns "index.html#work" links into "#work" so they scroll instead of reloading.
// 3. Opens and closes the phone menu.
(function () {
  var nav = document.getElementById('site-nav');
  var toggle = document.querySelector('.nav-toggle');
  if (!nav) return;

  // Which page are we on? "/", "/index.html" = home; "/blog", "/blog.html", "/blog-...html" = blog.
  var file = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  var section = file === 'index' ? 'home' : (file === 'blog' || file.indexOf('blog-') === 0) ? 'blog' : '';

  var links = nav.querySelectorAll('a[data-nav]');
  links.forEach(function (a) {
    if (a.getAttribute('data-nav') === section) a.setAttribute('aria-current', 'page');
    // On the homepage, same-page links scroll smoothly instead of reloading the page.
    if (section === 'home') {
      var href = a.getAttribute('href');
      if (href.indexOf('index.html#') === 0) a.setAttribute('href', href.slice('index.html'.length));
      if (href === 'index.html') a.setAttribute('href', '#top');
    }
  });
  var logo = document.querySelector('.bar .logo');
  if (logo && section === 'home') logo.setAttribute('href', '#top');

  if (!toggle) return;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  // Close after choosing a link.
  links.forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  // Close with the Escape key, and put focus back on the button.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
  // Close when tapping anywhere outside the header.
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !e.target.closest('header.bar')) setOpen(false);
  });
  // If the screen gets wide again (e.g. phone turned sideways), reset the menu.
  window.matchMedia('(min-width: 601px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
})();
