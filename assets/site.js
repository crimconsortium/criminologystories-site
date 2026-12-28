// Scholar name filter on the home page. Plain script, no storage, no network.
(function () {
  var input = document.getElementById('scholar-filter');
  var grid = document.getElementById('scholar-grid');
  var status = document.getElementById('filter-status');
  if (!input || !grid) return;
  var items = Array.prototype.slice.call(grid.children);
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  input.addEventListener('input', function () {
    var q = norm(input.value.trim());
    var shown = 0;
    items.forEach(function (li) {
      var name = norm(li.firstElementChild.getAttribute('data-name') || '');
      var ok = !q || name.indexOf(q) !== -1;
      li.hidden = !ok;
      if (ok) shown++;
    });
    if (!q) { status.hidden = true; status.textContent = ''; return; }
    status.hidden = false;
    status.textContent = shown === 0 ? 'No scholar matches that name.' :
      shown + (shown === 1 ? ' scholar matches.' : ' scholars match.');
  });
})();
