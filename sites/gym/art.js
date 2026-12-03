/* Built artwork for photo slots. Shown only when the slot has no photo (the image is missing or failed to load).
   Drawn with the site's own colour tokens. To use a photograph, put an <img> inside the slot: it replaces the artwork. */
(function () {
  'use strict';
  var S = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  var A = 'style="fill:var(--color-accent)"';
  var P = 'style="fill:var(--color-paper)"';
  var ART = {
    headphones: '<path d="M92 236C92 112 308 112 308 236"/><rect x="76" y="222" width="54" height="96" rx="24" ' + A + '/><rect x="270" y="222" width="54" height="96" rx="24" ' + A + '/><path d="M100 318c0 40 36 54 100 54"/><circle cx="200" cy="372" r="7" ' + P + '/>',
    cup: '<ellipse cx="200" cy="322" rx="118" ry="18" ' + P + '/><path d="M108 196H292V240C292 292 252 320 200 320C148 320 108 292 108 240Z" ' + P + '/><ellipse cx="200" cy="196" rx="92" ry="11" ' + A + '/><path d="M292 214C338 212 338 274 284 280"/><path d="M168 166c-18-26 18-34 0-64M208 170c-18-26 18-34 0-72M246 166c-18-26 18-34 0-64"/>',
    wok: '<path d="M62 214C62 300 130 342 200 342C270 342 338 300 338 214Z" ' + A + '/><path d="M44 214H356M44 214H16M356 214H384"/><circle cx="14" cy="214" r="5" ' + P + '/><circle cx="386" cy="214" r="5" ' + P + '/><path d="M130 190c-12-20 12-28 0-52M184 188c-12-20 12-28 0-60M240 190c-12-20 12-28 0-52"/><path d="M130 372c10-16-6-24 4-40 6 14 18 14 10 40M200 380c12-18-6-30 6-48 8 16 22 18 12 48M268 372c10-16-6-24 4-40 6 14 18 14 10 40"/>',
    barbell: '<path d="M30 200H370"/><rect x="82" y="116" width="26" height="168" rx="6" ' + A + '/><rect x="116" y="138" width="20" height="124" rx="5" ' + P + '/><rect x="292" y="116" width="26" height="168" rx="6" ' + A + '/><rect x="264" y="138" width="20" height="124" rx="5" ' + P + '/><rect x="140" y="188" width="12" height="24" rx="3" ' + P + '/><rect x="248" y="188" width="12" height="24" rx="3" ' + P + '/>',
    tooth: '<path d="M128 138C128 96 170 94 200 114C230 94 272 96 272 138C272 188 246 198 242 256C238 306 224 328 212 328C198 328 206 276 200 254C194 276 202 328 188 328C176 328 162 306 158 256C154 198 128 188 128 138Z" ' + P + '/><path d="M160 130c8-14 24-14 34-6" /><path d="M320 96v32M304 112h32M92 296v24M80 308h24" /><circle cx="328" cy="250" r="10" ' + A + '/>',
    arches: '<path d="M52 330V208A52 52 0 0 1 156 208V330Z" ' + P + '/><path d="M148 330V176A52 52 0 0 1 252 176V330Z" ' + A + '/><path d="M244 330V208A52 52 0 0 1 348 208V330Z" ' + P + '/><path d="M30 330H370"/>',
    stripes: '<path d="M70 330L250 70M120 330L300 70M170 330L350 70M20 330L200 70" /><circle cx="200" cy="200" r="46" ' + A + '/>',
    wave: '<path d="M60 200v0M92 170v60M124 140v120M156 108v184M188 150v100M220 120v160M252 164v72M284 134v132M316 176v48M348 192v16"/><circle cx="200" cy="334" r="9" ' + A + '/>'
  };
  var map = window.SLOT_ART || {};
  Object.keys(map).forEach(function (slot) {
    document.querySelectorAll('[data-slot="' + slot + '"]').forEach(function (el) {
      if (el.querySelector('.art')) return;
      var d = document.createElement('div');
      d.className = 'art';
      d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<svg viewBox="0 0 400 400" ' + S + '>' + (ART[map[slot]] || ART.arches) + '</svg>';
      el.appendChild(d);
    });
  });
})();
