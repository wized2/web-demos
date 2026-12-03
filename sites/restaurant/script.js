(function () {
  'use strict';
  var TZ = 'Asia/Karachi';
  // Demo hours, minutes from midnight. Close past 1440 runs into the next morning.
  var HOURS = { 0: [720, 1500], 1: [720, 1440], 2: [720, 1440], 3: [720, 1440], 4: [720, 1440], 5: [720, 1500], 6: [720, 1500] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function nowKarachi() {
    try {
      var p = {};
      new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var d = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
      return { iso: p.year + '-' + p.month + '-' + p.day, dow: d.getUTCDay(), min: +p.hour * 60 + +p.minute };
    } catch (e) {
      var n = new Date(), m = n.getMonth() + 1, dd = n.getDate();
      return { iso: n.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd, dow: n.getDay(), min: n.getHours() * 60 + n.getMinutes() };
    }
  }
  function fmt(min) {
    min = min % 1440;
    var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? 'pm' : 'am', h12 = h % 12 || 12;
    return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }

  /* open-now indicator */
  function status() {
    var n = nowKarachi(), prev = (n.dow + 6) % 7, today = HOURS[n.dow], yest = HOURS[prev], text, open = false, openDay = n.dow;
    if (yest[1] > 1440 && n.min < yest[1] - 1440) { open = true; text = 'Open now, until ' + fmt(yest[1]); openDay = prev; }
    else if (n.min >= today[0] && n.min < today[1]) { open = true; text = 'Open now, until ' + fmt(today[1]); }
    else if (n.min < today[0]) { text = 'Closed now. Opens today at ' + fmt(today[0]); }
    else { text = 'Closed now. Opens tomorrow at ' + fmt(HOURS[(n.dow + 1) % 7][0]); }
    $$('[data-open-status]').forEach(function (el) { el.textContent = text; });
    $$('#hours tr').forEach(function (tr) { if (+tr.dataset.day === (open ? openDay : n.dow)) tr.setAttribute('aria-current', 'true'); else tr.removeAttribute('aria-current'); });
  }
  status();
  setInterval(status, 60000);

  /* menu filters */
  var items = $$('#menu-list li'), total = items.length;
  var HN = ['mild', 'medium', 'hot', 'fire'];
  function filter() {
    var heat = +$('input[name=heat]:checked').value, cat = $('input[name=cat]:checked').value, veg = $('#veg').checked, shown = 0;
    items.forEach(function (li) {
      var ok = +li.dataset.heat <= heat && (cat === 'all' || li.dataset.cat === cat) && (!veg || li.dataset.veg === '1');
      li.hidden = !ok;
      if (ok) shown++;
    });
    var bits = [];
    if (heat < 3) bits.push('up to ' + HN[heat]);
    if (veg) bits.push('vegetarian');
    $('#tally').textContent = (shown === total ? 'Showing all ' + total + ' dishes' : 'Showing ' + shown + ' of ' + total + ' dishes') + (bits.length ? ', ' + bits.join(', ') : '') + '.';
    $('#empty').hidden = shown !== 0;
  }
  $('#dial').addEventListener('change', filter);
  filter();

  /* reservation */
  var form = $('#res-form'), date = $('#r-date'), party = $('#r-party'), slots = $('#slots');
  var SLOT_MIN = [];
  for (var t = 720; t <= 1380; t += 60) SLOT_MIN.push(t);
  for (var i = 1; i <= 10; i++) { var o = document.createElement('option'); o.value = i; o.textContent = i === 1 ? '1 guest' : i + ' guests'; if (i === 2) o.selected = true; party.appendChild(o); }
  var o2 = document.createElement('option'); o2.value = '11'; o2.textContent = '11 or more, call us'; party.appendChild(o2);

  var today = nowKarachi();
  date.min = today.iso; date.value = today.iso;

  function buildSlots() {
    var chosen = ($('input[name=time]:checked') || {}).value, isToday = date.value === today.iso, now = nowKarachi().min, keep = false;
    slots.innerHTML = '';
    SLOT_MIN.forEach(function (m) {
      var id = 't' + m, off = isToday && m < now + 30;
      var inp = document.createElement('input'); inp.type = 'radio'; inp.name = 'time'; inp.id = id; inp.value = m; inp.disabled = off;
      if (!off && chosen === String(m)) { inp.checked = true; keep = true; }
      var lab = document.createElement('label'); lab.htmlFor = id; lab.textContent = fmt(m);
      slots.appendChild(inp); slots.appendChild(lab);
    });
    if (!keep) { var first = $('input[name=time]:not(:disabled)', slots); if (first && date.value) { /* leave unset until chosen */ } }
  }
  buildSlots();
  date.addEventListener('change', buildSlots);

  function setErr(id, msg, input) {
    $('#e-' + id).textContent = msg || '';
    if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    return !msg;
  }
  function validate() {
    var bad = [];
    var d = date.value, msg = '';
    if (!d) msg = 'Pick a date.'; else if (d < today.iso) msg = 'That date has passed.';
    else { var dt = new Date(d + 'T00:00:00Z'); if (dt - new Date(today.iso + 'T00:00:00Z') > 90 * 864e5) msg = 'We take bookings up to 90 days ahead.'; }
    if (!setErr('date', msg, date)) bad.push(date);
    if (!setErr('party', party.value === '11' ? 'For 11 or more, please call us.' : '', party)) bad.push(party);
    var tm = $('input[name=time]:checked');
    if (!setErr('time', tm ? '' : 'Choose a time.')) bad.push($('input[name=time]:not(:disabled)', slots) || date);
    var nm = $('#r-name'), nv = nm.value.trim();
    if (!setErr('name', nv.length < 2 ? 'Tell us your name.' : '', nm)) bad.push(nm);
    var ph = $('#r-phone'), digits = ph.value.replace(/[\s\-()]/g, '');
    var okPhone = /^(\+92|0092|0)?3\d{9}$/.test(digits) || /^(\+92|0)?[1-9]\d{8,9}$/.test(digits);
    if (!setErr('phone', okPhone ? '' : 'Enter a Pakistani number, like 0300 1234567.', ph)) bad.push(ph);
    return bad;
  }
  ['r-name', 'r-phone'].forEach(function (id) { $('#' + id).addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) validate(); }); });
  slots.addEventListener('change', function () { setErr('time', ''); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = validate();
    if (bad.length) { bad[0].focus(); return; }
    var dt = new Date(date.value + 'T00:00:00Z'), tm = +$('input[name=time]:checked').value;
    $('#done-dl').innerHTML = '';
    [['When', DAYS[dt.getUTCDay()] + ' ' + dt.getUTCDate() + ' ' + MONTHS[dt.getUTCMonth()] + ', ' + fmt(tm)],
     ['Party', party.options[party.selectedIndex].textContent],
     ['Name', $('#r-name').value.trim()],
     ['Mobile', $('#r-phone').value.trim()]].forEach(function (r) {
      var a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = r[0]; b.textContent = r[1];
      $('#done-dl').appendChild(a); $('#done-dl').appendChild(b);
    });
    form.hidden = true; $('#done').hidden = false; $('#done').focus();
  });
  $('#again').addEventListener('click', function () { $('#done').hidden = true; form.hidden = false; buildSlots(); date.focus(); });

  /* sticky booking bar hides while the form is on screen */
  var bar = $('#bar');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { bar.classList.toggle('is-away', en[0].isIntersecting); }, { threshold: 0.2 }).observe($('#reserve'));
  }
})();
