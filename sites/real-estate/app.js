(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  var HOMES = [
    { code: 'LL-101', name: 'Garden House, Sector 4', type: 'house', mode: 'buy', beds: 4, area: 3200, price: 68000000, floors: 2, roof: 'gable', note: 'Corner plot with a walled garden and a covered carport.' },
    { code: 'LL-102', name: 'Courtyard Townhouse', type: 'townhouse', mode: 'buy', beds: 3, area: 2100, price: 34500000, floors: 2, roof: 'flat', note: 'Terrace on the first floor, laundry room, quiet lane.' },
    { code: 'LL-103', name: 'Canal View Apartment, 6th floor', type: 'apartment', mode: 'buy', beds: 2, area: 1250, price: 19800000, floors: 6, roof: 'flat', note: 'Open living room, balcony facing the water, one parking bay.' },
    { code: 'LL-104', name: 'Studio near the Metro', type: 'apartment', mode: 'buy', beds: 1, area: 620, price: 9400000, floors: 5, roof: 'flat', note: 'Compact and bright. Five minutes on foot to the station.' },
    { code: 'LL-105', name: 'Family Villa, Phase 2', type: 'house', mode: 'buy', beds: 5, area: 4500, price: 79000000, floors: 3, roof: 'gable', note: 'Five bedrooms, staff quarter, double-height entrance hall.' },
    { code: 'LL-201', name: 'Two-bed Apartment, Park Side', type: 'apartment', mode: 'rent', beds: 2, area: 1100, price: 145000, floors: 4, roof: 'flat', note: 'Furnished option available. Lift, generator, security desk.' },
    { code: 'LL-202', name: 'Terrace Row Townhouse', type: 'townhouse', mode: 'rent', beds: 3, area: 1900, price: 210000, floors: 2, roof: 'gable', note: 'Small yard, two parking spots, ten minutes from the school.' },
    { code: 'LL-203', name: 'Garden Flat, Ground Floor', type: 'apartment', mode: 'rent', beds: 1, area: 700, price: 78000, floors: 3, roof: 'flat', note: 'Private patio with its own entrance.' },
    { code: 'LL-204', name: 'Detached House, Greenfield', type: 'house', mode: 'rent', beds: 4, area: 2800, price: 320000, floors: 2, roof: 'gable', note: 'Lawn, boundary wall, space for two cars.' }
  ];

  var rs = function (n) { return 'Rs ' + Math.round(n).toLocaleString('en-PK'); };
  var short = function (n) { return n >= 1e7 ? 'Rs ' + (n / 1e7).toFixed(n % 1e7 ? 2 : 0).replace(/\.?0+$/, '') + ' crore' : n >= 1e5 ? 'Rs ' + (n / 1e5).toFixed(n % 1e5 ? 1 : 0).replace(/\.0$/, '') + ' lakh' : rs(n); };
  var money = function (l) { return l.mode === 'rent' ? rs(l.price) + ' a month' : short(l.price); };

  /* generated elevation drawing, drawn with currentColor so it follows the theme */
  function elevation(l) {
    var W = 400, H = 260, g = 226, s = [];
    var tall = l.type === 'apartment';
    var w = tall ? 150 + l.beds * 6 : 190 + l.beds * 14;
    var floors = tall ? Math.min(l.floors, 6) : l.floors;
    var fh = tall ? 24 : 54;
    var h = floors * fh;
    var x = (W - w) / 2, y = g - h;
    s.push('<line x1="20" y1="' + g + '" x2="380" y2="' + g + '"/>');
    s.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>');
    if (l.roof === 'gable') s.push('<path d="M' + (x - 10) + ' ' + y + ' L' + (W / 2) + ' ' + (y - 40) + ' L' + (x + w + 10) + ' ' + y + '"/>');
    else s.push('<line x1="' + (x - 6) + '" y1="' + y + '" x2="' + (x + w + 6) + '" y2="' + y + '"/><line x1="' + (x - 6) + '" y1="' + (y - 5) + '" x2="' + (x + w + 6) + '" y2="' + (y - 5) + '"/>');
    var cols = tall ? 5 : Math.max(2, Math.min(4, l.beds));
    var cw = w / cols;
    for (var f = 0; f < floors; f++) {
      for (var c = 0; c < cols; c++) {
        var wx = x + c * cw + cw / 2 - (tall ? 8 : 13), wy = y + f * fh + (tall ? 6 : 12);
        var isDoor = f === floors - 1 && c === Math.floor(cols / 2) && !tall;
        if (isDoor) s.push('<rect x="' + (wx - 2) + '" y="' + (g - 40) + '" width="30" height="40"/>');
        else s.push('<rect x="' + wx + '" y="' + wy + '" width="' + (tall ? 16 : 26) + '" height="' + (tall ? 12 : 26) + '"/>');
      }
    }
    if (l.type === 'house') s.push('<path d="M30 ' + g + 'v-30M44 ' + g + 'v-44M58 ' + g + 'v-26M30 ' + (g - 20) + 'h28" opacity=".55"/>');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Elevation drawing of ' + l.name.replace(/"/g, '') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + s.join('') + '</svg>';
  }
  function plate(el, l) { el.innerHTML = elevation(l); }

  /* hero */
  var feat = HOMES[0];
  plate($('heroPlate'), feat);
  $('heroCap').textContent = feat.code + '  ' + feat.name + ', ' + short(feat.price);
  $('heroCard').addEventListener('click', function (e) { e.preventDefault(); openDlg(feat); });

  /* filters */
  var F = { mode: 'buy', beds: 0 };
  function cells(boxId, name, opts, cur, pick) {
    var box = $(boxId); box.innerHTML = '';
    opts.forEach(function (o) {
      var id = name + o[0], i = document.createElement('input');
      i.type = 'radio'; i.name = name; i.id = id; i.checked = o[0] === cur;
      i.addEventListener('change', function () { pick(o[0]); });
      var l = document.createElement('label'); l.htmlFor = id; l.textContent = o[1];
      box.appendChild(i); box.appendChild(l);
    });
  }
  function range() { return F.mode === 'buy' ? { min: 5000000, max: 80000000, step: 500000 } : { min: 50000, max: 350000, step: 5000 }; }
  function setRange(reset) {
    var r = range(), el = $('fPrice');
    el.min = r.min; el.max = r.max; el.step = r.step;
    if (reset) el.value = r.max;
    $('fPriceOut').textContent = F.mode === 'rent' ? rs(+el.value) : short(+el.value);
  }
  function drawCells() {
    cells('modeCells', 'mode', [['buy', 'Buy'], ['rent', 'Rent']], F.mode, function (v) { F.mode = v; setRange(true); render(); });
    cells('bedCells', 'beds', [[0, 'Any'], [1, '1'], [2, '2'], [3, '3'], [4, '4+']], F.beds, function (v) { F.beds = +v; render(); });
  }

  function render() {
    setRange(false);
    var max = +$('fPrice').value, type = $('fType').value, sort = $('fSort').value;
    var list = HOMES.filter(function (h) {
      return h.mode === F.mode && h.price <= max && (type === 'any' || h.type === type) && (!F.beds || (F.beds === 4 ? h.beds >= 4 : h.beds === F.beds));
    });
    list.sort(function (a, b) {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      if (sort === 'area') return b.area - a.area;
      return b.code.localeCompare(a.code);
    });
    var ul = $('spec'); ul.innerHTML = '';
    list.forEach(function (h) {
      var li = document.createElement('li');
      li.innerHTML = '<button type="button" class="row"><span class="mono code"></span><span class="nm"><b></b><small></small></span><span class="mono sz"></span><span class="pr"></span></button>';
      li.querySelector('.code').textContent = h.code;
      li.querySelector('b').textContent = h.name;
      li.querySelector('small').textContent = h.type[0].toUpperCase() + h.type.slice(1) + ', ' + h.beds + (h.beds === 1 ? ' bedroom' : ' bedrooms');
      li.querySelector('.sz').textContent = h.area.toLocaleString('en-PK') + ' sq ft';
      li.querySelector('.pr').textContent = money(h);
      li.querySelector('button').addEventListener('click', function () { openDlg(h); });
      ul.appendChild(li);
    });
    $('count').textContent = list.length + (list.length === 1 ? ' home' : ' homes');
    $('empty').hidden = list.length !== 0;
  }
  ['fType', 'fSort'].forEach(function (id) { $(id).addEventListener('change', render); });
  $('fPrice').addEventListener('input', render);

  /* dialog */
  var dlg = $('dlg'), current = null;
  function openDlg(h) {
    current = h;
    plate($('dPlate'), h);
    $('dCode').textContent = h.code;
    $('dTitle').textContent = h.name;
    $('dDesc').textContent = h.note;
    var facts = [['Price', money(h)], ['Type', h.type[0].toUpperCase() + h.type.slice(1)], ['Bedrooms', h.beds], ['Area', h.area.toLocaleString('en-PK') + ' sq ft'], ['Floors', h.floors]];
    var dl = $('dFacts'); dl.innerHTML = '';
    facts.forEach(function (f) { var d = document.createElement('div'); d.innerHTML = '<dt></dt><dd></dd>'; d.querySelector('dt').textContent = f[0]; d.querySelector('dd').textContent = f[1]; dl.appendChild(d); });
    var sel = $('eDay'); sel.innerHTML = '';
    var d = new Date(), n = 0;
    while (n < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) { var o = document.createElement('option'); o.value = o.textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }); sel.appendChild(o); n++; } }
    resetForm();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function resetForm() {
    var w = $('dFormWrap');
    if (!$('enq')) w.innerHTML = '';
  }
  $('dClose').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('enq').addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    [['eName', 'eNameE', 'Enter your name.'], ['ePhone', 'ePhoneE', 'Enter a phone number we can call.']].forEach(function (x) {
      var bad = !$(x[0]).value.trim(); $(x[1]).textContent = bad ? x[2] : ''; $(x[0]).setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    if (!ok) return;
    var w = $('dFormWrap');
    var keep = $('enq'); keep.hidden = true;
    var p = document.getElementById('enqDone') || document.createElement('p');
    p.id = 'enqDone'; p.className = 'done'; p.tabIndex = -1;
    p.textContent = 'Request noted for ' + current.code + ' on ' + $('eDay').value + '. This is a demo, so nothing was sent.';
    w.appendChild(p); p.focus();
  });
  dlg.addEventListener('close', function () { var p = document.getElementById('enqDone'); if (p) p.remove(); $('enq').hidden = false; $('enq').reset(); });

  /* payment calculator */
  function calc() {
    var P = +$('cPrice').value, dp = +$('cDown').value / 100, yrs = +$('cYears').value, r = +$('cRate').value / 100 / 12;
    var loan = P * (1 - dp), n = yrs * 12;
    var m = r === 0 ? loan / n : loan * r / (1 - Math.pow(1 + r, -n));
    $('cPriceO').textContent = short(P); $('cDownO').textContent = Math.round(dp * 100) + '%'; $('cYearsO').textContent = yrs + ' years'; $('cRateO').textContent = (+$('cRate').value).toFixed(1) + '%';
    $('pay').textContent = rs(m);
    var rows = [['Loan amount', rs(loan)], ['Down payment', rs(P * dp)], ['Total interest', rs(m * n - loan)]];
    var ul = $('ledger'); ul.innerHTML = '';
    rows.forEach(function (x) { var li = document.createElement('li'); li.innerHTML = '<span></span><b class="mono"></b>'; li.querySelector('span').textContent = x[0]; li.querySelector('b').textContent = x[1]; ul.appendChild(li); });
  }
  $('calcForm').addEventListener('input', calc);

  drawCells(); setRange(true); render(); calc();
})();
