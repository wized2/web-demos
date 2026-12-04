(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var rs = function (n) { return 'Rs ' + Math.round(n).toLocaleString('en-PK'); };
  var icons = function () { if (window.lucide) window.lucide.createIcons(); };
  var V = function (c) { return 'style="fill:var(--color-' + c + ')"'; };
  var K = function (c, w) { return 'style="fill:none;stroke:var(--color-' + c + ');stroke-width:' + (w || 3) + ';stroke-linecap:round"'; };

  /* drawn bakes, colours from tokens */
  var ART = {
    loaf: function () {
      return '<ellipse cx="100" cy="168" rx="70" ry="8" ' + V('cocoa') + ' opacity=".15"/>' +
        '<path d="M26 118C26 70 74 48 100 48C130 48 176 68 174 118C172 154 142 166 100 166C58 166 28 154 26 118Z" ' + V('crust') + '/>' +
        '<path d="M34 124C36 150 62 160 100 160C138 160 164 150 168 124" ' + K('crust-deep', 5) + ' opacity=".5"/>' +
        '<path d="M66 78L88 128M96 70L116 130M126 78L142 124" ' + K('cream', 9) + '/>' +
        '<path d="M44 108C46 80 74 62 100 62" ' + K('cream', 5) + ' opacity=".35"/><path d="M36 132C42 154 66 162 100 162C134 162 158 154 164 132C150 150 126 156 100 156C74 156 50 150 36 132Z" ' + V('cocoa') + ' opacity=".18"/>' +
        '<circle cx="62" cy="96" r="2.5" ' + V('cream') + '/><circle cx="148" cy="100" r="2" ' + V('cream') + '/><circle cx="110" cy="146" r="2" ' + V('cream') + '/>';
    },
    baguette: function () {
      var cuts = '';
      for (var i = 0; i < 4; i++) cuts += '<path d="M' + (50 + i * 28) + ' 96L' + (66 + i * 28) + ' 122" ' + K('cream', 8) + '/>';
      return '<ellipse cx="100" cy="168" rx="72" ry="7" ' + V('cocoa') + ' opacity=".15"/>' +
        '<g transform="rotate(-24 100 100)"><rect x="10" y="82" width="180" height="40" rx="20" ' + V('crust') + '/>' +
        '<rect x="10" y="108" width="180" height="14" rx="7" ' + V('crust-deep') + ' opacity=".45"/>' +
        '<g transform="translate(-4 -6)">' + cuts + '</g></g>';
    },
    croissant: function () {
      var E = function (cx, cy, rx, ry, rot, c) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')" ' + V(c) + ' stroke="var(--color-crust-deep)" stroke-width="2.5"/>'; };
      return '<ellipse cx="100" cy="168" rx="72" ry="7" ' + V('cocoa') + ' opacity=".15"/>' +
        E(30, 132, 19, 32, 62, 'crust') + E(170, 132, 19, 32, -62, 'crust') +
        E(56, 112, 27, 42, 34, 'gold') + E(144, 112, 27, 42, -34, 'gold') +
        E(100, 98, 33, 50, 0, 'crust') +
        '<path d="M82 62C92 54 108 54 118 62M76 92C90 84 110 84 124 92" ' + K('cream', 4) + ' opacity=".45"/>' +
        '<ellipse cx="90" cy="74" rx="8" ry="16" ' + V('cream') + ' opacity=".28"/>';
    },
    pain: function () {
      return '<ellipse cx="100" cy="166" rx="66" ry="7" ' + V('cocoa') + ' opacity=".15"/>' +
        '<g transform="rotate(-12 100 100)"><rect x="34" y="62" width="132" height="86" rx="34" ' + V('crust') + '/>' +
        '<path d="M70 66V144M100 62V148M130 66V144" ' + K('crust-deep', 3) + ' opacity=".55"/>' +
        '<rect x="62" y="96" width="76" height="14" rx="7" ' + V('cocoa') + '/><rect x="64" y="84" width="72" height="6" rx="3" ' + V('gold') + ' opacity=".7"/></g>';
    },
    bun: function () {
      return '<ellipse cx="100" cy="170" rx="62" ry="7" ' + V('cocoa') + ' opacity=".15"/>' +
        '<circle cx="100" cy="104" r="66" ' + V('crust') + '/><circle cx="100" cy="104" r="54" ' + V('dough') + '/>' +
        '<path d="M100 104a6 6 0 0 1 12 0a14 14 0 0 1-28 0a22 22 0 0 1 44 0a30 30 0 0 1-60 0a38 38 0 0 1 76 0" ' + K('crust-deep', 5) + '/>' +
        '<circle cx="70" cy="62" r="4" ' + V('cream') + '/><circle cx="138" cy="146" r="4" ' + V('cream') + '/><circle cx="52" cy="112" r="3" ' + V('cream') + '/><circle cx="148" cy="70" r="3" ' + V('cream') + '/>';
    },
    tart: function () {
      var b = '';
      [[100, 84], [80, 104], [120, 104], [100, 118], [74, 128], [126, 128], [100, 140]].forEach(function (p, i) {
        b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 2 ? 11 : 13) + '" ' + V('berry') + '/><circle cx="' + (p[0] - 4) + '" cy="' + (p[1] - 4) + '" r="3" ' + V('cream') + ' opacity=".7"/>';
      });
      return '<ellipse cx="100" cy="172" rx="70" ry="7" ' + V('cocoa') + ' opacity=".15"/>' +
        '<circle cx="100" cy="110" r="70" ' + V('crust') + '/><circle cx="100" cy="110" r="70" fill="none" stroke="var(--color-crust-deep)" stroke-width="6" stroke-dasharray="3 9" stroke-linecap="round"/>' +
        '<circle cx="100" cy="110" r="56" ' + V('cream') + '/>' + b +
        '<path d="M100 66c10-14 24-14 30-6-10 10-22 12-30 6z" ' + V('pistachio-deep') + '/>';
    },
    cookie: function () {
      var c = '';
      [[78, 84], [122, 78], [100, 112], [70, 130], [132, 124], [104, 150], [92, 66]].forEach(function (p, i) {
        c += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + (i % 2 ? 16 : 20) + '" height="13" rx="4" transform="rotate(' + (i * 37) + ' ' + p[0] + ' ' + p[1] + ')" ' + V('cocoa') + '/>';
      });
      return '<ellipse cx="100" cy="168" rx="62" ry="7" ' + V('cocoa') + ' opacity=".15"/>' +
        '<path d="M100 40c34 0 62 24 62 62s-26 62-62 62-62-24-62-62 28-62 62-62z" ' + V('crust') + '/>' +
        '<path d="M100 48c28 0 52 20 54 52" ' + K('gold', 4) + ' opacity=".6"/>' + c;
    },
    cake: function () {
      return '<ellipse cx="100" cy="172" rx="76" ry="8" ' + V('cocoa') + ' opacity=".15"/>' +
        '<path d="M30 112L170 112L170 160L30 160Z" ' + V('pistachio') + '/>' +
        '<rect x="30" y="134" width="140" height="10" ' + V('cream') + '/>' +
        '<path d="M30 112h140v-8H30z" ' + V('cream') + '/>' +
        '<path d="M30 104C30 70 170 70 170 104c-10 12-20-4-30 8-10-14-20 6-30-4-10 12-20-6-30 4-10-12-20 6-30-8z" ' + V('pistachio-deep') + '/>' +
        '<circle cx="100" cy="66" r="14" ' + V('berry') + '/><circle cx="95" cy="61" r="3.5" ' + V('cream') + ' opacity=".8"/>' +
        '<path d="M100 54c2-8 8-12 14-12" ' + K('pistachio-deep', 3) + '/>';
    }
  };
  function steam(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" class="steam"><path d="M0 0c-8-14 8-22 0-38" ' + K('cream', 5) + ' opacity=".7"/><path d="M22 6c-8-14 8-22 0-38" ' + K('cream', 5) + ' opacity=".5"/><path d="M-22 6c-8-14 8-22 0-38" ' + K('cream', 5) + ' opacity=".5"/></g>';
  }
  function svg(kind, vb) { return '<svg viewBox="' + (vb || '0 0 200 200') + '" aria-hidden="true">' + ART[kind]() + '</svg>'; }

  /* hero: oven-window scene */
  var rays = '';
  for (var r = 0; r < 14; r++) rays += '<path d="M200 330L' + (200 + Math.cos((r * 13 + 200) * Math.PI / 180) * 460).toFixed(0) + ' ' + (330 + Math.sin((r * 13 + 200) * Math.PI / 180) * 460).toFixed(0) + '" ' + K('gold', 16) + ' opacity=".3"/>';
  var specks = '';
  [[60, 80], [330, 120], [90, 190], [310, 220], [150, 60], [260, 70], [40, 260], [352, 290]].forEach(function (p, i) { specks += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (2 + i % 3) + '" ' + V('cream') + ' opacity=".8"/>'; });
  $('heroArt').innerHTML = '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs><radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--color-cream)"/><stop offset=".55" style="stop-color:var(--color-gold)"/><stop offset="1" style="stop-color:var(--color-gold);stop-opacity:0"/></radialGradient>' +
    '<linearGradient id="shelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--color-crust-deep)"/><stop offset="1" style="stop-color:var(--color-cocoa)"/></linearGradient></defs>' +
    '<circle cx="200" cy="250" r="150" fill="url(#sun)"/>' + rays + specks +
    '<rect x="0" y="380" width="400" height="120" fill="url(#shelf)"/><rect x="0" y="380" width="400" height="6" ' + V('gold') + ' opacity=".5"/>' +
    '<g transform="translate(4 236) scale(1.15)">' + ART.loaf() + '</g>' +
    '<g transform="translate(196 262) scale(.95)">' + ART.croissant() + '</g>' +
    '<g transform="translate(150 330) scale(.6)">' + ART.bun() + '</g>' + steam(110, 250, 1) + steam(290, 260, .8) + '</svg>';

  var PRODUCTS = [
    { id: 'loaf', name: 'Country sourdough', cat: 'Bread', price: 900, art: 'loaf', t: 0, out: '6:40', desc: 'Blistered crust, open crumb, a slow tang.' },
    { id: 'bag', name: 'Stone baguette', cat: 'Bread', price: 450, art: 'baguette', t: 3, out: '6:40', desc: 'Crackles when you tear it.' },
    { id: 'crois', name: 'Butter croissant', cat: 'Pastry', price: 550, art: 'croissant', t: 0, out: '7:15', desc: 'Eighty-one layers of cultured butter.' },
    { id: 'pain', name: 'Pain au chocolat', cat: 'Pastry', price: 650, art: 'pain', t: 1, out: '7:15', desc: 'Two bars of dark chocolate inside.' },
    { id: 'bun', name: 'Cardamom bun', cat: 'Pastry', price: 500, art: 'bun', t: 3, out: '8:00', desc: 'Sticky, spiced and still warm at ten.' },
    { id: 'tart', name: 'Berry tart', cat: 'Cakes', price: 1400, art: 'tart', t: 1, out: '9:30', desc: 'Vanilla cream in a short buttery shell.' },
    { id: 'cake', name: 'Pistachio slice', cat: 'Cakes', price: 950, art: 'cake', t: 2, out: '9:30', desc: 'Moist crumb, pistachio cream and a berry on top.' },
    { id: 'cookie', name: 'Brown butter cookie', cat: 'Cookies', price: 380, art: 'cookie', t: 3, out: '8:30', desc: 'Chewy middle, chopped dark chocolate.' }
  ];
  var CATS = [['All', 'layout-grid'], ['Bread', 'wheat'], ['Pastry', 'croissant'], ['Cakes', 'cake-slice'], ['Cookies', 'cookie']];
  var cat = 'All', cart = {};

  /* filters */
  var cats = $('cats');
  function drawCats() {
    cats.innerHTML = '';
    CATS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', c[0] === cat ? 'true' : 'false');
      b.innerHTML = '<i data-lucide="' + c[1] + '" aria-hidden="true"></i><span></span>';
      b.querySelector('span').textContent = c[0];
      b.addEventListener('click', function () { cat = c[0]; drawCats(); drawGrid(); });
      cats.appendChild(b);
    });
    icons();
  }

  /* grid */
  function drawGrid() {
    var g = $('grid'); g.innerHTML = '';
    PRODUCTS.filter(function (p) { return cat === 'All' || p.cat === cat; }).forEach(function (p) {
      var li = document.createElement('li'); li.className = 'prod';
      li.innerHTML = '<div class="prod__art t' + p.t + '">' + svg(p.art) + '</div><h3></h3><p class="d"></p><p class="out"><i data-lucide="clock-3" aria-hidden="true"></i><span></span></p>' +
        '<div class="prod__foot"><span class="price"></span><button type="button" class="add"><i data-lucide="plus" aria-hidden="true"></i>Add</button></div>';
      li.querySelector('h3').textContent = p.name;
      li.querySelector('.d').textContent = p.desc;
      li.querySelector('.out span').textContent = 'Out of the oven ' + p.out + ' am';
      li.querySelector('.price').textContent = rs(p.price);
      var btn = li.querySelector('.add');
      btn.setAttribute('aria-label', 'Add ' + p.name + ' to your order');
      btn.addEventListener('click', function () { cart[p.id] = (cart[p.id] || 0) + 1; drawCart(); });
      g.appendChild(li);
    });
    icons();
  }

  /* order slip */
  function prod(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function drawCart() {
    var ids = Object.keys(cart).filter(function (k) { return cart[k] > 0; });
    var ul = $('lines'); ul.innerHTML = '';
    var total = 0, count = 0;
    ids.forEach(function (id) {
      var p = prod(id), q = cart[id]; total += p.price * q; count += q;
      var li = document.createElement('li');
      li.innerHTML = '<span class="n"></span><span class="stepper"><button type="button" class="m"><i data-lucide="minus" aria-hidden="true"></i></button><output></output><button type="button" class="a"><i data-lucide="plus" aria-hidden="true"></i></button></span><span class="p"></span>';
      li.querySelector('.n').textContent = p.name;
      li.querySelector('output').textContent = q;
      li.querySelector('.p').textContent = rs(p.price * q);
      li.querySelector('.m').setAttribute('aria-label', 'Remove one ' + p.name);
      li.querySelector('.a').setAttribute('aria-label', 'Add one ' + p.name);
      li.querySelector('.m').addEventListener('click', function () { cart[id] = Math.max(0, q - 1); drawCart(); });
      li.querySelector('.a').addEventListener('click', function () { cart[id] = q + 1; drawCart(); });
      ul.appendChild(li);
    });
    $('empty').hidden = ids.length > 0;
    $('total').textContent = rs(total);
    $('bagCount').textContent = count;
    $('placeBtn').disabled = !count;
    $('done').hidden = true;
    icons();
  }

  /* pickup slots: tomorrow, every 30 minutes, 7:00 to 12:00 */
  var slot = $('slot'), tm = new Date(); tm.setDate(tm.getDate() + 1);
  var day = tm.toLocaleDateString('en-GB', { weekday: 'long' });
  for (var m = 420; m <= 720; m += 30) {
    var o = document.createElement('option'), h = Math.floor(m / 60), mm = m % 60;
    o.textContent = day + ', ' + (h > 12 ? h - 12 : h) + ':' + (mm ? mm : '00') + (h >= 12 ? ' pm' : ' am');
    slot.appendChild(o);
  }

  $('orderForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var who = $('who').value.trim();
    $('whoE').textContent = who ? '' : 'Add a name so we can label the bag.';
    if (!who || $('placeBtn').disabled) { if (!who) $('who').focus(); return; }
    var d = $('done');
    d.textContent = 'Reserved for ' + who + ', ' + slot.value + ', ' + $('total').textContent + ' to pay at the counter. This is a demo, so nothing was ordered.';
    d.hidden = false; d.focus();
  });

  /* celebration cake enquiry */
  var min = new Date(); min.setDate(min.getDate() + 3);
  $('cd').min = min.toISOString().slice(0, 10);
  $('cakeForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('cn').value.trim(), dt = $('cd').value;
    $('cnE').textContent = n ? '' : 'Add your name.';
    $('cdE').textContent = dt && dt >= $('cd').min ? '' : 'Pick a date at least three days away.';
    if (!n || !dt || dt < $('cd').min) return;
    var d = $('cakeDone');
    d.textContent = 'Thanks ' + n + '. We would reply about a ' + $('cs').value + ' cake for ' + dt + '. This is a demo, so nothing was sent.';
    d.hidden = false; d.focus();
  });

  /* a photo placed in the hero slot replaces the drawing */
  document.querySelectorAll('[data-slot] img').forEach(function (i) { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', function () { i.remove(); }, { once: true }); });

  /* spotlight: the next bake out of the oven, from the local clock */
  function nextOut() {
    var now = new Date(), mins = now.getHours() * 60 + now.getMinutes(), best = null, tomorrow = false;
    PRODUCTS.forEach(function (p) {
      var t = p.out.split(':'), m = +t[0] * 60 + +t[1];
      if (m > mins && (!best || m < best.m)) best = { p: p, m: m };
    });
    if (!best) { tomorrow = true; PRODUCTS.forEach(function (p) { var t = p.out.split(':'), m = +t[0] * 60 + +t[1]; if (!best || m < best.m) best = { p: p, m: m }; }); }
    var diff = tomorrow ? best.m + 1440 - mins : best.m - mins;
    return { p: best.p, label: diff >= 60 ? Math.floor(diff / 60) + ' h ' + (diff % 60) + ' min' : diff + ' min', tomorrow: tomorrow, at: best.p.out };
  }
  var nx = nextOut();
  $('spArt').innerHTML = svg(nx.p.art);
  $('spName').textContent = nx.p.name;
  $('spDesc').textContent = nx.p.desc;
  $('spTime').textContent = (nx.tomorrow ? 'Tomorrow at ' : 'Today at ') + nx.at + ' am, in about ' + nx.label;
  $('spPrice').textContent = rs(nx.p.price);
  $('spAdd').addEventListener('click', function () { cart[nx.p.id] = (cart[nx.p.id] || 0) + 1; drawCart(); $('order').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); });

  drawCats(); drawGrid(); drawCart(); icons();
})();
