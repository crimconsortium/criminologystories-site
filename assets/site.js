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

// Keyword filter on the keywords page. Same idea: nothing stored, nothing sent.
(function () {
  var input = document.getElementById('kw-filter');
  var all = document.getElementById('kw-all');
  var status = document.getElementById('kw-status');
  if (!input || !all) return;
  var top = document.getElementById('kw-top');
  var letters = document.querySelector('.kw-letters');
  var groups = Array.prototype.slice.call(all.querySelectorAll('.kw-group'));
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  input.addEventListener('input', function () {
    var q = norm(input.value.trim());
    var shown = 0;
    groups.forEach(function (g) {
      var any = false;
      Array.prototype.forEach.call(g.querySelectorAll('li'), function (li) {
        var ok = !q || norm(li.getAttribute('data-name') || '').indexOf(q) !== -1;
        li.hidden = !ok;
        if (ok) { any = true; shown++; }
      });
      g.hidden = !any;
    });
    if (top) top.hidden = !!q;
    var browse = document.getElementById('kw-browse'); if (browse) browse.hidden = !!q;
    if (letters) letters.hidden = !!q;
    if (!q) { status.hidden = true; status.textContent = ''; return; }
    status.hidden = false;
    status.textContent = shown === 0 ? 'No keyword matches. Try OHCP Explorer to search the words spoken in the transcripts.' :
      shown + (shown === 1 ? ' keyword matches.' : ' keywords match.');
  });
})();
