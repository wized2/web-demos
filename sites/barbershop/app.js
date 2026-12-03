(function () {
  'use strict';

  var SERVICES = [
    { id: 'cut', name: 'Classic cut', note: 'Scissor or clipper, finished with a neck shave', min: 40, price: 3000 },
    { id: 'fade', name: 'Skin fade', note: 'Tight blend, hot towel finish', min: 45, price: 3500 },
    { id: 'beard', name: 'Beard trim and line-up', note: 'Shaped to your jaw, razor edges', min: 25, price: 2000 },
    { id: 'shave', name: 'Hot towel shave', note: 'Straight razor, two towels', min: 35, price: 2800 },
    { id: 'combo', name: 'Cut and beard', note: 'Our most booked pair', min: 60, price: 4800 },
    { id: 'kids', name: 'Junior cut', note: 'Under 12, clippers or scissors', min: 30, price: 2200 }
  ];
  var BARBERS = [
    { id: 'imran', name: 'Imran', role: 'Fades and skin work' },
    { id: 'saad', name: 'Saad', role: 'Scissor cuts and beards' },
    { id: 'dani', name: 'Dani', role: 'Shaves and line-ups' }
  ];
  // 0 = Sunday. Monday closed.
  var HOURS = { 0: [11, 18], 1: null, 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 21], 6: [10, 21] };
  var DAYNAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var STEP = 30; // minutes

  var state = { svc: null, barber: null, day: null, slot: null };

  function $(id) { return document.getElementById(id); }
  function rs(n) { return 'Rs ' + n.toLocaleString('en-PK'); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function fmtTime(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? 'pm' : 'am', h12 = h % 12 || 12;
    return h12 + ':' + pad(m) + ' ' + ap;
  }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function isBooked(dayStr, barberId, mins) {
    // Stable pseudo-random "already booked" rule so the demo never changes between reloads.
    var s = dayStr + barberId + mins, h = 7;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % 100 < 38;
  }
  function slotsFor(date, barberId) {
    var hrs = HOURS[date.getDay()];
    if (!hrs) return [];
    var out = [], now = new Date(), isToday = dayKey(date) === dayKey(now);
    var nowMin = now.getHours() * 60 + now.getMinutes();
    for (var m = hrs[0] * 60; m <= hrs[1] * 60 - 30; m += STEP) {
      var past = isToday && m <= nowMin + 15;
      out.push({ mins: m, ok: !past && !isBooked(dayKey(date), barberId, m) });
    }
    return out;
  }
  function upcomingDays(n) {
    var out = [], d = startOfDay(new Date());
    while (out.length < n) { if (HOURS[d.getDay()]) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
    return out;
  }
  var DAYS = upcomingDays(7);

  /* services list with filter */
  function renderServices() {
    var q = $('svcFilter').value.trim().toLowerCase(), ul = $('svcList'), shown = 0;
    ul.innerHTML = '';
    SERVICES.forEach(function (s) {
      if (q && (s.name + ' ' + s.note).toLowerCase().indexOf(q) === -1) return;
      shown++;
      var li = document.createElement('li');
      li.className = 'svc';
      li.innerHTML = '<div><h3 class="svc__name"></h3><p class="svc__note"></p></div><span class="svc__time"></span><span class="svc__price"></span>';
      li.querySelector('.svc__name').textContent = s.name;
      li.querySelector('.svc__note').textContent = s.note;
      li.querySelector('.svc__time').textContent = s.min + ' min';
      li.querySelector('.svc__price').textContent = rs(s.price);
      ul.appendChild(li);
    });
    $('svcEmpty').hidden = shown !== 0;
  }

  /* generic chip group */
  function chip(label, sub, checked, disabled, onPick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', checked ? 'true' : 'false');
    b.disabled = !!disabled;
    b.textContent = label;
    if (sub) { var s = document.createElement('small'); s.textContent = sub; b.appendChild(s); }
    b.addEventListener('click', onPick);
    return b;
  }

  function renderPickers() {
    var cs = $('chooseSvc'); cs.innerHTML = '';
    SERVICES.forEach(function (s) {
      cs.appendChild(chip(s.name, rs(s.price) + ', ' + s.min + ' min', state.svc === s.id, false, function () { state.svc = s.id; renderPickers(); }));
    });
    var cb = $('chooseBarber'); cb.innerHTML = '';
    BARBERS.forEach(function (b) {
      cb.appendChild(chip(b.name, b.role, state.barber === b.id, false, function () { state.barber = b.id; state.slot = null; renderPickers(); }));
    });
    var cd = $('chooseDay'); cd.innerHTML = '';
    DAYS.forEach(function (d, i) {
      var label = i === 0 ? 'Today' : DAYNAMES[d.getDay()].slice(0, 3) + ' ' + d.getDate();
      cd.appendChild(chip(label, null, state.day === dayKey(d), false, function () { state.day = dayKey(d); state.slot = null; renderPickers(); }));
    });
    var sl = $('slots'); sl.innerHTML = '';
    if (state.barber && state.day) {
      var date = DAYS.filter(function (d) { return dayKey(d) === state.day; })[0];
      slotsFor(date, state.barber).forEach(function (s) {
        sl.appendChild(chip(fmtTime(s.mins), null, state.slot === s.mins, !s.ok, function () { state.slot = s.mins; renderPickers(); }));
      });
    } else {
      var p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Choose a barber and a day to see free times.';
      sl.appendChild(p);
    }
    renderSummary();
  }

  function renderSummary() {
    var svc = SERVICES.filter(function (s) { return s.id === state.svc; })[0];
    var bar = BARBERS.filter(function (b) { return b.id === state.barber; })[0];
    var date = DAYS.filter(function (d) { return dayKey(d) === state.day; })[0];
    var rows = [
      ['Service', svc ? svc.name : 'Not chosen'],
      ['Barber', bar ? bar.name : 'Not chosen'],
      ['When', date && state.slot != null ? DAYNAMES[date.getDay()] + ' ' + date.getDate() + ', ' + fmtTime(state.slot) : 'Not chosen'],
      ['Price', svc ? rs(svc.price) : 'Not chosen']
    ];
    var dl = $('sumList'); dl.innerHTML = '';
    rows.forEach(function (r) {
      var d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd');
      t.textContent = r[0]; v.textContent = r[1]; d.appendChild(t); d.appendChild(v); dl.appendChild(d);
    });
    $('confirmBtn').disabled = !(svc && bar && date && state.slot != null);
    $('done').hidden = true;
  }

  $('confirmForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var nm = $('nm').value.trim();
    $('nmErr').hidden = !!nm;
    if (!nm) { $('nm').focus(); return; }
    var svc = SERVICES.filter(function (s) { return s.id === state.svc; })[0];
    var bar = BARBERS.filter(function (b) { return b.id === state.barber; })[0];
    var date = DAYS.filter(function (d) { return dayKey(d) === state.day; })[0];
    var d = $('done');
    d.textContent = 'Held: ' + nm + ', ' + svc.name + ' with ' + bar.name + ', ' + DAYNAMES[date.getDay()] + ' ' + date.getDate() + ' at ' + fmtTime(state.slot) + '. Pay in the chair.';
    d.hidden = false;
    $('confirmBtn').disabled = true;
  });

  /* hours */
  function renderHours() {
    var ul = $('hoursList'); ul.innerHTML = '';
    var today = new Date().getDay();
    for (var i = 0; i < 7; i++) {
      var dow = (1 + i) % 7; // Monday first
      var h = HOURS[dow], li = document.createElement('li');
      li.className = 'hrow' + (dow === today ? ' hrow--today' : '');
      li.innerHTML = '<span class="hrow__day"></span><span class="hrow__time"></span>';
      li.querySelector('.hrow__day').textContent = DAYNAMES[dow] + (dow === today ? ', today' : '');
      li.querySelector('.hrow__time').textContent = h ? fmtTime(h[0] * 60) + ' to ' + fmtTime(h[1] * 60) : 'Closed';
      ul.appendChild(li);
    }
  }

  /* hero: next free chair */
  var next = null;
  function findNext() {
    for (var i = 0; i < DAYS.length; i++) {
      for (var m = 0; m < BARBERS.length; m++) {
        var slots = slotsFor(DAYS[i], BARBERS[m].id).filter(function (s) { return s.ok; });
        if (slots.length && (!next || i < next.i || (i === next.i && slots[0].mins < next.mins))) next = { i: i, mins: slots[0].mins, barber: BARBERS[m] };
      }
      if (next) break;
    }
    var t = $('nextTime'), w = $('nextWho');
    if (!next) { t.textContent = 'Fully booked'; w.textContent = 'Try again tomorrow.'; $('nextBook').hidden = true; return; }
    t.textContent = (next.i === 0 ? 'Today ' : DAYNAMES[DAYS[next.i].getDay()] + ' ') + fmtTime(next.mins);
    w.textContent = 'with ' + next.barber.name + ', ' + next.barber.role.toLowerCase();
  }
  $('nextBook').addEventListener('click', function () {
    if (!next) return;
    state.barber = next.barber.id; state.day = dayKey(DAYS[next.i]); state.slot = next.mins;
    if (!state.svc) state.svc = 'cut';
    renderPickers();
    $('book').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  $('svcFilter').addEventListener('input', renderServices);
  renderServices();
  renderHours();
  findNext();
  renderPickers();
})();
