// Hawthorn Lane demo: open-now indicator, menu tab filter, order-ahead summary.
// Edit HOURS to match the client. Days: 0 = Sunday. Times are 24h [open, close].
(function () {
  document.documentElement.classList.add('js');
  var HOURS = { 0: [9, 15], 1: [7.5, 17], 2: [7.5, 17], 3: [7.5, 17], 4: [7.5, 17], 5: [7.5, 17], 6: [8, 17] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function fmt(h) {
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    var ap = hh >= 12 ? 'pm' : 'am', h12 = hh % 12 || 12;
    return h12 + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '') + ' ' + ap;
  }
  function money(n) { return n.toFixed(2); }

  /* ---- open now ---- */
  function openState(now) {
    var d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, t = HOURS[d];
    if (t && h >= t[0] && h < t[1]) return { open: true, text: 'Open now, until ' + fmt(t[1]) };
    for (var i = 0; i < 8; i++) {
      var nd = (d + i) % 7, nt = HOURS[nd];
      if (!nt) continue;
      if (i === 0 && h < nt[0]) return { open: false, text: 'Closed, opens at ' + fmt(nt[0]) };
      if (i > 0) return { open: false, text: 'Closed, opens ' + (i === 1 ? 'tomorrow' : DAYS[nd]) + ' at ' + fmt(nt[0]) };
    }
    return { open: false, text: 'Closed' };
  }
  function paintOpen() {
    var s = openState(new Date());
    var badge = $('[data-open-now]'), status = $('[data-open-status]');
    var html = s.open ? '<strong>Open now</strong>' + s.text.slice(8) : s.text;
    if (badge) badge.innerHTML = html;
    if (status) status.innerHTML = html;
    var today = new Date().getDay();
    $$('[data-hours] tr').forEach(function (tr) { tr.classList.toggle('is-today', +tr.dataset.day === today); });
  }
  paintOpen(); setInterval(paintOpen, 60000);

  /* ---- retracting nav ---- */
  var nav = $('[data-nav]'), lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    nav.classList.toggle('is-hidden', y > lastY && y > 240);
    lastY = y;
  }, { passive: true });
  nav.addEventListener('focusin', function () { nav.classList.remove('is-hidden'); });

  /* ---- menu tabs ---- */
  var tabs = $$('[data-tabs] [role=tab]'), items = $$('[data-menu] > li');
  function filter(f) {
    tabs.forEach(function (t) { var on = t.dataset.filter === f; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    items.forEach(function (li) { li.hidden = f !== 'all' && li.dataset.cat !== f; });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { filter(t.dataset.filter); });
    t.addEventListener('keydown', function (e) {
      var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!k) return;
      var n = tabs[(i + k + tabs.length) % tabs.length];
      n.focus(); filter(n.dataset.filter); e.preventDefault();
    });
  });

  /* ---- order ---- */
  var cart = {}; // id -> {name, price, qty}
  var linesEl = $('[data-lines]'), emptyEl = $('[data-empty]'), totalEl = $('[data-total]');
  var nameIn = $('#name'), whenSel = $('[data-when]'), help = $('[data-help]');

  items.forEach(function (li) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'add'; b.textContent = 'Add';
    b.setAttribute('aria-label', 'Add ' + li.dataset.name + ' to your order');
    b.addEventListener('click', function () {
      var id = li.dataset.id;
      cart[id] = cart[id] || { name: li.dataset.name, price: parseFloat(li.dataset.price), qty: 0 };
      cart[id].qty++;
      render();
      b.textContent = 'Added';
      setTimeout(function () { b.textContent = 'Add'; }, 900);
    });
    li.appendChild(b);
  });

  function buildTimes() {
    var now = new Date(), d = now.getDay(), t = HOURS[d], opts = [];
    var cur = now.getHours() + now.getMinutes() / 60 + 0.25; // 15 min lead
    var start = Math.ceil(cur * 4) / 4, day = 0;
    if (!t || start > t[1] - 0.25) { // roll to the next open day
      do { day++; t = HOURS[(d + day) % 7]; } while (!t && day < 8);
      start = t[0];
    } else if (start < t[0]) { start = t[0]; }
    var label = day === 0 ? 'Today' : day === 1 ? 'Tomorrow' : DAYS[(d + day) % 7];
    for (var h = start; h <= t[1] - 0.25 && opts.length < 24; h += 0.25) opts.push([label + ', ' + fmt(h), label + ', ' + fmt(h)]);
    whenSel.innerHTML = '';
    opts.forEach(function (o) { var e = document.createElement('option'); e.value = o[0]; e.textContent = o[1]; whenSel.appendChild(e); });
  }
  buildTimes();

  function render() {
    var ids = Object.keys(cart).filter(function (k) { return cart[k].qty > 0; }), total = 0;
    linesEl.innerHTML = '';
    ids.forEach(function (id) {
      var c = cart[id]; total += c.price * c.qty;
      var li = document.createElement('li');
      li.innerHTML = '<span></span><span class="qty"><button type="button" aria-label="One fewer">-</button><span aria-live="polite"></span><button type="button" aria-label="One more">+</button></span><span class="num"></span>';
      li.children[0].textContent = c.name;
      li.querySelector('.qty span').textContent = c.qty;
      li.children[2].textContent = money(c.price * c.qty);
      var bs = li.querySelectorAll('button');
      bs[0].onclick = function () { c.qty--; render(); };
      bs[1].onclick = function () { c.qty++; render(); };
      linesEl.appendChild(li);
    });
    emptyEl.hidden = ids.length > 0;
    totalEl.textContent = money(total);
    $('[data-sum-name]').textContent = nameIn.value.trim() || 'Your name';
    $('[data-sum-when]').textContent = whenSel.value || 'Choose a time';
  }
  nameIn.addEventListener('input', render);
  whenSel.addEventListener('change', render);

  $('[data-order]').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = Object.keys(cart).filter(function (k) { return cart[k].qty > 0; }).length;
    if (!n) { help.textContent = 'Add something from the menu first.'; return; }
    if (!nameIn.value.trim()) {
      nameIn.setAttribute('aria-invalid', 'true'); help.textContent = 'Tell us the name for the cup.'; nameIn.focus(); return;
    }
    nameIn.removeAttribute('aria-invalid');
    help.textContent = 'Nothing was sent: this demo is not connected to a till yet. Your slip is ready above.';
  });
  render();
})();
