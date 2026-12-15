/* Product category navigation — progressive enhancement.
   All products remain visible if JavaScript is unavailable. */
(function () {
  'use strict';
  var section = document.getElementById('work');
  if (!section) return;
  var controls = section.querySelector('.collection-filters');
  var cards = Array.prototype.slice.call(section.querySelectorAll('.projects > a.card'));
  var status = document.getElementById('collection-status');
  if (!controls || !cards.length || !status) return;

  function applyFilter(value) {
    var visible = 0;
    cards.forEach(function (card) {
      var groups = (card.getAttribute('data-category') || '').split(/\s+/);
      var show = value === 'all' || groups.indexOf(value) !== -1;
      card.hidden = !show;
      if (show) visible++;
    });
    controls.querySelectorAll('button[data-filter]').forEach(function (button) {
      var selected = button.getAttribute('data-filter') === value;
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    status.textContent = visible + (visible === 1 ? ' product' : ' products') + ' shown';
  }

  controls.hidden = false;
  controls.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-filter]');
    if (!button || !controls.contains(button)) return;
    applyFilter(button.getAttribute('data-filter'));
  });
  applyFilter('all');
})();
