(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var rs = function (n) { return 'Rs ' + n.toLocaleString('en-PK'); };
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var DAYLONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  /* timetable */
  var WEEKDAY = [
    ['5:00 am', 'Barbell basics', 'Squat, press and pull with a coach on every set.', 'Strength', 'Imran'],
    ['7:00 am', 'Strength 101', 'Learn the main lifts at a pace that sticks.', 'Strength', 'Saad'],
    ['12:30 pm', 'Express circuit', 'Forty minutes, six stations, no waiting.', 'Conditioning', 'Dani'],
    ['5:30 pm', 'Lifting club', 'Heavy sets with spotters and a plan.', 'Strength', 'Imran'],
    ['7:00 pm', 'Engine room', 'Intervals on rower, bike and sled.', 'Conditioning', 'Maya'],
    ['8:00 pm', 'Mobility reset', 'Hips, shoulders and spine, slowly.', 'Mobility', 'Dani']
  ];
  var WEEKEND = [
    ['8:00 am', 'Long lift', 'One full-body session, plenty of rest between sets.', 'Strength', 'Saad'],
    ['10:00 am', 'Sled and carry', 'Pushing, pulling and carrying outdoors.', 'Conditioning', 'Maya'],
    ['12:00 pm', 'Mobility reset', 'Unwind the week on the mats.', 'Mobility', 'Dani']
  ];
  var TYPES = ['All', 'Strength', 'Conditioning', 'Mobility'];
  var today = (new Date().getDay() + 6) % 7;
  var tt = { day: Math.min(today, 6), type: 'All' };

  function tab(label, selected, attrs, handler) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    Object.keys(attrs).forEach(function (k) { b.setAttribute(k, attrs[k]); });
    b.addEventListener('click', handler);
    return b;
  }
  function renderTT() {
    var dt = $('dayTabs'); dt.innerHTML = '';
    DAYS.forEach(function (d, i) {
      dt.appendChild(tab(d, i === tt.day, { role: 'tab', 'aria-selected': i === tt.day ? 'true' : 'false', 'aria-label': DAYLONG[i] }, function () { tt.day = i; renderTT(); }));
    });
    var ty = $('typeTabs'); ty.innerHTML = '';
    TYPES.forEach(function (t) {
      ty.appendChild(tab(t, t === tt.type, { 'aria-pressed': t === tt.type ? 'true' : 'false' }, function () { tt.type = t; renderTT(); }));
    });
    var list = tt.day >= 5 ? WEEKEND : WEEKDAY, ul = $('classes'); ul.innerHTML = '';
    var shown = list.filter(function (c) { return tt.type === 'All' || c[3] === tt.type; });
    if (!shown.length) {
      var e = document.createElement('li'); e.className = 'empty'; e.style.display = 'block';
      e.textContent = 'No ' + tt.type.toLowerCase() + ' class on ' + DAYLONG[tt.day] + '. Try another type or day.';
      ul.appendChild(e); return;
    }
    shown.forEach(function (c) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="time"></span><div><h3></h3><p></p></div><span class="meta muted"></span><a class="link" href="#join">Reserve a spot</a>';
      li.querySelector('.time').textContent = c[0];
      li.querySelector('h3').textContent = c[1];
      li.querySelector('p').textContent = c[2];
      li.querySelector('.meta').textContent = c[3] + ' with ' + c[4];
      ul.appendChild(li);
    });
  }

  /* plans */
  var PLANS = [
    { id: 'floor', name: 'Floor', note: 'Open gym, any hour we are open.', perks: ['Full floor access', 'Locker and showers'], price: 6500 },
    { id: 'lifter', name: 'Lifter', note: 'Floor plus unlimited classes.', perks: ['Everything in Floor', 'Unlimited coached classes'], price: 9500, feat: true },
    { id: 'coached', name: 'Coached', note: 'A named coach and a written plan.', perks: ['Everything in Lifter', 'Two one-to-one sessions a month'], price: 18000 }
  ];
  var billing = 'm';
  function renderPlans() {
    var box = $('planList'); box.innerHTML = '';
    PLANS.forEach(function (p) {
      var per = billing === 'y' ? Math.round(p.price * 10 / 12) : p.price;
      var d = document.createElement('div');
      d.className = 'plan' + (p.feat ? ' plan--feat' : '');
      d.innerHTML = '<div><h3></h3><p></p></div><ul></ul><div class="price"></div><a class="btn btn--primary" href="#join"></a>';
      d.querySelector('h3').textContent = p.name;
      d.querySelector('p').textContent = p.note;
      p.perks.forEach(function (x) { var li = document.createElement('li'); li.textContent = x; d.querySelector('ul').appendChild(li); });
      d.querySelector('.price').innerHTML = '<span></span><small></small>';
      d.querySelector('.price span').textContent = rs(per);
      d.querySelector('.price small').textContent = billing === 'y' ? 'a month, billed yearly (' + rs(p.price * 10) + ')' : 'a month, cancel any time';
      var a = d.querySelector('.btn'); a.textContent = 'Choose ' + p.name;
      a.addEventListener('click', function () { $('jp').value = p.id; });
      box.appendChild(d);
    });
  }
  document.querySelectorAll('#billing button').forEach(function (b) {
    b.addEventListener('click', function () {
      billing = b.getAttribute('data-b');
      document.querySelectorAll('#billing button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      renderPlans();
    });
  });

  /* starter week */
  var calc = { goal: 'strength', days: 3, exp: 'new' };
  var GOALS = [['strength', 'Get stronger'], ['fat', 'Lose fat'], ['fit', 'Feel fitter']];
  var EXPS = [['new', 'New to lifting'], ['some', 'Some experience']];
  var PATTERN = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4] };
  var SESSIONS = {
    strength: ['Squat day', 'Press day', 'Deadlift day', 'Pull day', 'Full body'],
    fat: ['Full-body lift', 'Intervals', 'Full-body lift', 'Long walk or bike', 'Circuit'],
    fit: ['Full-body lift', 'Engine room', 'Mobility reset', 'Full-body lift', 'Easy cardio']
  };
  function radioGroup(boxId, name, options, current, onPick) {
    var box = $(boxId); box.innerHTML = '';
    options.forEach(function (o) {
      var id = name + '-' + o[0];
      var inp = document.createElement('input');
      inp.type = 'radio'; inp.name = name; inp.id = id; inp.value = o[0]; inp.checked = String(o[0]) === String(current);
      var lab = document.createElement('label'); lab.htmlFor = id; lab.textContent = o[1];
      inp.addEventListener('change', function () { onPick(o[0]); });
      box.appendChild(inp); box.appendChild(lab);
    });
  }
  function renderCalc() {
    radioGroup('goalSeg', 'goal', GOALS, calc.goal, function (v) { calc.goal = v; renderCalc(); });
    radioGroup('daysSeg', 'days', [[2, '2'], [3, '3'], [4, '4'], [5, '5']], calc.days, function (v) { calc.days = +v; renderCalc(); });
    radioGroup('expSeg', 'exp', EXPS, calc.exp, function (v) { calc.exp = v; renderCalc(); });
    var mins = calc.exp === 'new' ? 45 : 60, n = calc.days;
    $('resFigure').textContent = n + ' sessions a week';
    $('resMin').textContent = mins;
    $('resTotal').textContent = mins * n;
    $('resPlan').textContent = n <= 3 ? 'Floor' : (n === 4 ? 'Lifter' : 'Coached');
    var wk = $('week'); wk.innerHTML = '';
    var on = PATTERN[n], k = 0;
    DAYS.forEach(function (d, i) {
      var li = document.createElement('li'), isOn = on.indexOf(i) !== -1;
      if (isOn) li.className = 'is-on';
      li.innerHTML = '<b></b><span></span>';
      li.querySelector('b').textContent = d;
      li.querySelector('span').textContent = isOn ? SESSIONS[calc.goal][k++ % 5] : 'Rest';
      wk.appendChild(li);
    });
  }

  /* join form */
  PLANS.forEach(function (p) { var o = document.createElement('option'); o.value = p.id; o.textContent = p.name + ', from ' + rs(p.price) + ' a month'; $('jp').appendChild(o); });
  $('joinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('jn'), c = $('jc'), ok = true;
    [[n, 'jnE', 'Enter your name.'], [c, 'jcE', 'Enter a phone number or email so we can reply.']].forEach(function (x) {
      var bad = !x[0].value.trim();
      x[0].setAttribute('aria-invalid', bad ? 'true' : 'false');
      $(x[1]).textContent = bad ? x[2] : '';
      if (bad) ok = false;
    });
    if (!ok) { (n.value.trim() ? c : n).focus(); return; }
    var plan = PLANS.filter(function (p) { return p.id === $('jp').value; })[0];
    var w = $('joinWrap');
    w.innerHTML = '<div class="form done" tabindex="-1" id="doneBox"><h3></h3><p></p><p class="muted">This is a demo, so nothing was sent.</p></div>';
    w.querySelector('h3').textContent = 'You are in, ' + n.value.trim().split(' ')[0] + '.';
    w.querySelector('p').textContent = 'We will reach out about your free first week on the ' + plan.name + ' plan.';
    $('doneBox').focus();
  });

  renderTT(); renderPlans(); renderCalc();
})();
