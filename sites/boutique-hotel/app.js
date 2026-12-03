(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var rs = function (n) { return 'Rs ' + Math.round(n).toLocaleString('en-PK'); };

  var ROOMS = [
    { id: 'loft', name: 'The Loft', beds: 'King bed', max: 2, rate: 22000, sky: 0, desc: 'Under the roof beams, with a window seat that looks down the rows of trees.', items: ['King bed and a reading chair', 'Rain shower and a deep bath', 'Kettle, cups and local tea'] },
    { id: 'garden', name: 'Garden Room', beds: 'Queen bed', max: 2, rate: 16500, sky: 1, desc: 'On the ground floor with its own door onto the lawn.', items: ['Queen bed, sliding doors to the lawn', 'Walk-in shower', 'Outdoor chairs and a small table'] },
    { id: 'barn', name: 'Barn Suite', beds: 'King bed and sofa bed', max: 4, rate: 31000, sky: 2, desc: 'A converted barn with a sitting room, made for families or two couples.', items: ['King bed plus a sofa bed', 'Sitting room with a wood stove', 'Kitchenette and a private terrace'] },
    { id: 'cider', name: 'Cider House Room', beds: 'Twin beds', max: 2, rate: 14000, sky: 3, desc: 'A quiet twin room beside the old press, with stone walls that stay cool.', items: ['Two single beds, can be joined', 'Shower room', 'Garden views from both windows'] }
  ];

  /* built scene: sky, sun, hills and rows of trees, colours from tokens */
  var SKIES = [
    ['var(--color-paper)', 'var(--color-gold-2)'],
    ['var(--color-paper-2)', 'var(--color-paper-3)'],
    ['var(--color-gold-2)', 'var(--color-accent)'],
    ['var(--color-paper-3)', 'var(--color-ink-2)']
  ];
  var n = 0;
  function scene(el, sky) {
    var id = 'sk' + (n++), c = SKIES[sky % 4];
    var trees = '';
    for (var row = 0; row < 3; row++) {
      for (var i = 0; i < 7; i++) {
        var x = 30 + i * 62 + (row % 2) * 31 + row * 4, y = 168 + row * 22, r = 15 + row * 4;
        trees += '<g><rect x="' + (x - 2) + '" y="' + y + '" width="4" height="' + (12 + row * 3) + '" style="fill:var(--color-ink)"/><circle cx="' + x + '" cy="' + (y - 4) + '" r="' + r + '" style="fill:var(--color-ink-2)"/>' + (i % 2 ? '<circle cx="' + (x + 5) + '" cy="' + (y - 7) + '" r="3" style="fill:var(--color-accent)"/>' : '') + '</g>';
      }
    }
    el.innerHTML = '<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + c[0] + '"/><stop offset="1" style="stop-color:' + c[1] + '"/></linearGradient></defs>' +
      '<rect width="400" height="260" fill="url(#' + id + ')"/>' +
      '<circle cx="' + (sky === 3 ? 300 : 110 + sky * 60) + '" cy="' + (sky === 2 ? 130 : 70) + '" r="26" style="fill:' + (sky === 3 ? 'var(--color-paper-2)' : 'var(--color-gold)') + '"/>' +
      '<path d="M0 160 Q100 120 200 150 T400 140 V260 H0Z" style="fill:var(--color-ink-2);opacity:.55"/>' + trees + '</svg>';
  }
  scene($('heroScene'), 2);

  /* rooms */
  var dlg = $('dlg'), picked = ROOMS[0];
  var list = $('roomList');
  ROOMS.forEach(function (r) {
    var a = document.createElement('article');
    a.className = 'well room';
    a.innerHTML = '<div class="scene"></div><h3></h3><p class="meta"></p><p class="rate"></p><button type="button" class="btn btn--outline">See the room</button>';
    scene(a.querySelector('.scene'), r.sky);
    a.querySelector('h3').textContent = r.name;
    a.querySelector('.meta').textContent = r.beds + ', sleeps ' + r.max;
    a.querySelector('.rate').textContent = rs(r.rate) + ' a night';
    a.querySelector('button').addEventListener('click', function () { openRoom(r); });
    list.appendChild(a);
    var o = document.createElement('option'); o.value = r.id; o.textContent = r.name + ', ' + rs(r.rate) + ' a night'; $('room').appendChild(o);
  });
  function openRoom(r) {
    picked = r;
    scene($('dScene'), r.sky);
    $('dName').textContent = r.name; $('dDesc').textContent = r.desc;
    $('dRate').textContent = rs(r.rate) + ' a night, sleeps ' + r.max;
    var ul = $('dList'); ul.innerHTML = '';
    r.items.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('dClose').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('dPick').addEventListener('click', function () { $('room').value = picked.id; dlg.close(); update(); $('book').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });

  /* tabs */
  var TABS = [
    ['Rest', ['Linen washed and line-dried', 'Blackout curtains and quiet after 9 pm', 'No televisions. A shelf of books instead']],
    ['Eat', ['Breakfast from 8 until 10:30, eggs from our own hens', 'Apple juice pressed on the estate', 'Picnic baskets packed on request']],
    ['Do', ['Walk the orchard rows or the canal path', 'Borrow bicycles at no charge', 'Cider pressing weekends in autumn']]
  ];
  var tabs = $('tabs'), panel = $('tabPanel'), cur = 0;
  function drawTabs() {
    tabs.innerHTML = '';
    TABS.forEach(function (t, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab' + i; b.textContent = t[0];
      b.setAttribute('aria-selected', i === cur ? 'true' : 'false'); b.tabIndex = i === cur ? 0 : -1;
      b.addEventListener('click', function () { cur = i; drawTabs(); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { cur = (cur + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length; drawTabs(); $('tab' + cur).focus(); }
      });
      tabs.appendChild(b);
    });
    panel.setAttribute('aria-labelledby', 'tab' + cur);
    panel.innerHTML = '<ul class="ticks"></ul>';
    TABS[cur][1].forEach(function (x) { var li = document.createElement('li'); li.textContent = x; panel.firstChild.appendChild(li); });
  }
  drawTabs();

  /* booking */
  var guests = 2, DAY = 86400000;
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var t = new Date(); t.setHours(0, 0, 0, 0);
  $('cin').min = iso(t); $('cout').min = iso(new Date(+t + DAY));
  $('cin').value = iso(new Date(+t + 7 * DAY)); $('cout').value = iso(new Date(+t + 10 * DAY));

  function room() { return ROOMS.filter(function (r) { return r.id === $('room').value; })[0]; }
  function update() {
    var r = room(), err = '', nights = 0;
    var a = $('cin').valueAsDate, b = $('cout').valueAsDate;
    if (guests > r.max) { guests = r.max; }
    $('gCount').textContent = guests;
    $('gMinus').disabled = guests <= 1; $('gPlus').disabled = guests >= r.max;
    if (a && b) { nights = Math.round((b - a) / DAY); if (nights < 1) { err = 'Leave must be at least one night after you arrive.'; nights = 0; } }
    else err = 'Choose both dates.';
    $('bookErr').textContent = err;
    var rows = [];
    if (nights) {
      var room$ = nights * r.rate, bf = $('bfast').checked ? nights * guests * 1800 : 0;
      rows = [[r.name + ', ' + nights + (nights === 1 ? ' night' : ' nights'), rs(room$)], ['Breakfast', bf ? rs(bf) : 'Not added'], ['Guests', guests]];
      $('bookBtn').textContent = 'Book ' + nights + (nights === 1 ? ' night' : ' nights') + ', ' + rs(room$ + bf);
      $('bookBtn').disabled = false;
      $('bookBtn').dataset.total = room$ + bf; $('bookBtn').dataset.nights = nights;
    } else { $('bookBtn').textContent = 'Choose dates'; $('bookBtn').disabled = true; }
    var dl = $('sum'); dl.innerHTML = '';
    rows.forEach(function (x) { var d = document.createElement('div'); d.innerHTML = '<dt></dt><dd></dd>'; d.querySelector('dt').textContent = x[0]; d.querySelector('dd').textContent = x[1]; dl.appendChild(d); });
    $('bookDone').hidden = true;
  }
  ['cin', 'cout', 'room', 'bfast'].forEach(function (id) { $(id).addEventListener('change', function () {
    if (id === 'cin' && $('cin').value && $('cout').value <= $('cin').value) { var d = $('cin').valueAsDate; $('cout').value = iso(new Date(+d + DAY)); }
    update(); }); });
  $('gMinus').addEventListener('click', function () { guests = Math.max(1, guests - 1); update(); });
  $('gPlus').addEventListener('click', function () { guests = Math.min(room().max, guests + 1); update(); });
  $('bookForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var b = $('bookBtn'); if (b.disabled) return;
    var d = $('bookDone');
    d.textContent = 'Held: ' + room().name + ', ' + b.dataset.nights + ' nights, ' + guests + ' guests, ' + rs(+b.dataset.total) + ' in total. This is a demo, so nothing was booked.';
    d.hidden = false; d.focus();
  });
  update();
})();
