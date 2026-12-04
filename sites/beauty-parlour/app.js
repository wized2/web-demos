(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var rs = function (n) { return 'Rs ' + Math.round(n).toLocaleString('en-PK'); };
  var icons = function () { if (window.lucide) window.lucide.createIcons(); };
  var V = function (c) { return 'style="fill:var(--color-' + c + ')"'; };
  var K = function (c, w) { return 'style="fill:none;stroke:var(--color-' + c + ');stroke-width:' + (w || 3) + ';stroke-linecap:round;stroke-linejoin:round"'; };
  var mins = function (m) { return m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min'; };

  /* hero: hand mirror scene, colours from tokens */
  function flower(cx, cy, s, a, b) {
    var out = '';
    for (var i = 0; i < 8; i++) out += '<ellipse cx="' + cx + '" cy="' + (cy - 30 * s) + '" rx="' + 15 * s + '" ry="' + 30 * s + '" transform="rotate(' + i * 45 + ' ' + cx + ' ' + cy + ')" ' + V(i % 2 ? a : b) + ' opacity=".92"/>';
    return out + '<circle cx="' + cx + '" cy="' + cy + '" r="' + 13 * s + '" ' + V('gold') + '/><circle cx="' + cx + '" cy="' + cy + '" r="' + 6 * s + '" ' + V('gold-deep') + '/>';
  }
  function star(x, y, s, d) {
    return '<path class="sparkle" style="animation-delay:' + d + 's;fill:var(--color-cream)" d="M' + x + ' ' + (y - 14 * s) + 'Q' + x + ' ' + y + ' ' + (x + 14 * s) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + 14 * s) + 'Q' + x + ' ' + y + ' ' + (x - 14 * s) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - 14 * s) + 'Z"/>';
  }
  function lipstick(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-22" y="0" width="44" height="64" rx="6" ' + V('plum') + '/><rect x="-22" y="0" width="44" height="14" ' + V('gold') + '/><rect x="-17" y="-30" width="34" height="32" ' + V('gold-deep') + '/><path d="M-15 -30C-15 -64 15 -70 15 -30Z" ' + V('accent') + '/><path d="M-9 -34C-9 -52 -2 -58 2 -58" ' + K('cream', 3) + ' opacity=".6"/></g>';
  }
  function polish(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-8" y="-62" width="16" height="48" rx="4" ' + V('plum') + '/><rect x="-34" y="-20" width="68" height="64" rx="20" ' + V('rose') + '/><rect x="-26" y="-12" width="14" height="40" rx="7" ' + V('cream') + ' opacity=".5"/><rect x="-34" y="26" width="68" height="18" rx="9" ' + V('accent') + ' opacity=".35"/></g>';
  }
  $('heroArt').innerHTML = '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs><radialGradient id="glass" cx=".4" cy=".35" r=".8"><stop offset="0" style="stop-color:var(--color-cream)"/><stop offset=".6" style="stop-color:var(--color-petal)"/><stop offset="1" style="stop-color:var(--color-rose)"/></radialGradient>' +
    '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--color-gold)"/><stop offset="1" style="stop-color:var(--color-gold-deep)"/></linearGradient></defs>' +
    '<rect x="186" y="318" width="28" height="140" rx="14" fill="url(#gold)"/>' +
    '<circle cx="200" cy="200" r="132" fill="url(#gold)"/><circle cx="200" cy="200" r="116" fill="url(#glass)"/>' +
    '<path d="M110 150C124 108 160 84 196 82" ' + K('cream', 8) + ' opacity=".7"/>' +
    flower(200, 206, 1.35, 'rose', 'accent') + star(112, 250, 1, 0) + star(290, 130, .9, 1.2) + star(300, 262, .7, 2.4) +
    lipstick(78, 404, 1) + polish(322, 424, 1) + '</svg>';

  var SERVICES = [
    { id: 'cut', name: 'Cut and blow-dry', cat: 'Hair', mins: 60, price: 3500, icon: 'scissors', desc: 'Consultation, wash, cut and a polished finish.' },
    { id: 'colour', name: 'Colour and gloss', cat: 'Hair', mins: 150, price: 9500, icon: 'palette', desc: 'Custom shade, toner and a shine treatment.' },
    { id: 'keratin', name: 'Keratin smoothing', cat: 'Hair', mins: 180, price: 14000, icon: 'wand-sparkles', desc: 'Frizz-free, glossy hair that lasts for months.' },
    { id: 'facial', name: 'Signature facial', cat: 'Skin', mins: 60, price: 5500, icon: 'sparkles', desc: 'Cleanse, exfoliate, massage and a calming mask.' },
    { id: 'hydra', name: 'Hydra glow', cat: 'Skin', mins: 75, price: 7500, icon: 'droplets', desc: 'Deep hydration for tired, dull skin.' },
    { id: 'brows', name: 'Threading and brows', cat: 'Skin', mins: 20, price: 800, icon: 'eye', desc: 'Clean shaping for brows and face.' },
    { id: 'mani', name: 'Classic manicure', cat: 'Nails', mins: 45, price: 2200, icon: 'hand', desc: 'Shape, cuticle care, hand massage and polish.' },
    { id: 'pedi', name: 'Gel pedicure', cat: 'Nails', mins: 60, price: 3200, icon: 'footprints', desc: 'A soak, scrub and long-wear gel colour.' },
    { id: 'bridal', name: 'Bridal makeup trial', cat: 'Bridal', mins: 90, price: 12000, icon: 'crown', desc: 'Plan your look with your stylist before the day.' },
    { id: 'henna', name: 'Henna for hands', cat: 'Bridal', mins: 60, price: 4500, icon: 'flower-2', desc: 'Detailed, dark-staining henna in your chosen design.' }
  ];
  var CATS = [['All', 'layout-grid'], ['Hair', 'scissors'], ['Skin', 'sparkles'], ['Nails', 'hand'], ['Bridal', 'crown']];
  var cat = 'All', picked = {};

  var cats = $('cats');
  function drawCats() {
    cats.innerHTML = '';
    CATS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', c[0] === cat ? 'true' : 'false');
      b.innerHTML = '<i data-lucide="' + c[1] + '" aria-hidden="true"></i><span></span>';
      b.querySelector('span').textContent = c[0];
      b.addEventListener('click', function () { cat = c[0]; drawCats(); drawMenu(); });
      cats.appendChild(b);
    });
    icons();
  }

  function drawMenu() {
    var ul = $('menu'); ul.innerHTML = '';
    SERVICES.filter(function (s) { return cat === 'All' || s.cat === cat; }).forEach(function (s) {
      var li = document.createElement('li');
      li.className = 'svc' + (picked[s.id] ? ' on' : '');
      li.innerHTML = '<span class="svc__ico"><i data-lucide="' + s.icon + '" aria-hidden="true"></i></span><div><h3></h3><p class="d"></p></div><span class="price"></span><button type="button" class="tog"><i data-lucide="' + (picked[s.id] ? 'check' : 'plus') + '" aria-hidden="true"></i></button>';
      li.querySelector('h3').textContent = s.name;
      li.querySelector('.d').textContent = s.desc;
      li.querySelector('.price').innerHTML = '<span></span><small></small>';
      li.querySelector('.price span').textContent = rs(s.price);
      li.querySelector('.price small').textContent = mins(s.mins);
      var t = li.querySelector('.tog');
      t.setAttribute('aria-pressed', picked[s.id] ? 'true' : 'false');
      t.setAttribute('aria-label', (picked[s.id] ? 'Remove ' : 'Add ') + s.name);
      t.addEventListener('click', function () { if (picked[s.id]) delete picked[s.id]; else picked[s.id] = true; drawMenu(); drawVisit(); });
      ul.appendChild(li);
    });
    icons();
  }

  function drawVisit() {
    var ids = SERVICES.filter(function (s) { return picked[s.id]; });
    var ul = $('picked'); ul.innerHTML = '';
    var t = 0, p = 0;
    ids.forEach(function (s) {
      t += s.mins; p += s.price;
      var li = document.createElement('li');
      li.innerHTML = '<span></span><span></span>';
      li.children[0].textContent = s.name; li.children[1].textContent = mins(s.mins);
      ul.appendChild(li);
    });
    $('empty').hidden = ids.length > 0;
    $('sumTime').textContent = mins(t);
    $('sumTotal').textContent = rs(p);
    $('goBtn').disabled = !ids.length;
    $('done').hidden = true;
  }

  /* days: the next six */
  var chosen = 0, DAYS = [], daysEl = $('days'), now = new Date();
  for (var i = 1; i <= 6; i++) { var d = new Date(now); d.setDate(now.getDate() + i); DAYS.push(d); }
  function drawDays() {
    daysEl.innerHTML = '';
    DAYS.forEach(function (d, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', i === chosen ? 'true' : 'false'); b.tabIndex = i === chosen ? 0 : -1;
      b.textContent = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' });
      b.addEventListener('click', function () { chosen = i; drawDays(); drawVisit(); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { chosen = (chosen + (e.key === 'ArrowRight' ? 1 : DAYS.length - 1)) % DAYS.length; drawDays(); daysEl.children[chosen].focus(); }
      });
      daysEl.appendChild(b);
    });
  }
  var time = $('time');
  for (var m = 600; m <= 1170; m += 30) {
    var o = document.createElement('option'), h = Math.floor(m / 60), mm = m % 60;
    o.textContent = (h > 12 ? h - 12 : h) + ':' + (mm ? mm : '00') + (h >= 12 ? ' pm' : ' am');
    time.appendChild(o);
  }

  var TEAM = [
    { n: 'Amna', role: 'Hair and colour', icon: 'scissors', bio: 'Twelve years of cuts, colour and bridal hair. Starts every visit with a conversation.', bg: 'rose' },
    { n: 'Sana', role: 'Skin and bridal makeup', icon: 'sparkles', bio: 'Trained in skin first, so makeup always sits on a healthy base.', bg: 'gold' },
    { n: 'Mehr', role: 'Nails and henna', icon: 'hand', bio: 'Neat, long-wearing manicures and henna that stains deep.', bg: 'lilac' }
  ];
  var tl = $('teamList'), who = $('who');
  TEAM.forEach(function (t) {
    var li = document.createElement('li');
    li.innerHTML = '<span class="avatar" aria-hidden="true"></span><h3></h3><p class="role"><i data-lucide="' + t.icon + '" aria-hidden="true"></i><span></span></p><p class="bio"></p>';
    li.querySelector('.avatar').textContent = t.n.charAt(0);
    li.querySelector('.avatar').style.background = 'var(--color-' + t.bg + ')';
    li.querySelector('h3').textContent = t.n;
    li.querySelector('.role span').textContent = t.role;
    li.querySelector('.bio').textContent = t.bio;
    tl.appendChild(li);
    var op = document.createElement('option'); op.textContent = t.n; who.appendChild(op);
  });

  $('bookForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('name').value.trim();
    $('nameE').textContent = n ? '' : 'Add a name for the booking.';
    if (!n) { $('name').focus(); return; }
    if ($('goBtn').disabled) return;
    var d = $('done');
    d.textContent = 'Reserved for ' + n + ', ' + DAYS[chosen].toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + ' at ' + time.value + ', ' + $('sumTime').textContent + ' with ' + who.value.toLowerCase() + ', ' + $('sumTotal').textContent + '. This is a demo, so nothing was booked.';
    d.hidden = false; d.focus();
  });

  document.querySelectorAll('[data-slot] img').forEach(function (i) { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', function () { i.remove(); }, { once: true }); });
  drawCats(); drawMenu(); drawDays(); drawVisit(); icons();
})();
