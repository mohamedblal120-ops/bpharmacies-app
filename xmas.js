/* موسم رأس السنة: من 24/12 لحد 7/1 لوجو 2027 وورق خفيف بينزل. بعد 7 يناير الصفحة بترجع زي ما هي لوحدها */
(function () {
  try {
    var d = new Date(), md = (d.getMonth() + 1) * 100 + d.getDate();
    if (!(md >= 1224 || md <= 107)) return;
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@800&family=Cinzel:wght@700&family=Cormorant+Garamond:wght@700&display=swap';
    document.head.appendChild(l);
    var st = document.createElement('style');
    st.textContent = '.mk27{display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px auto 8px}.mk27 .lk27{height:66px;width:auto;direction:ltr}.mk27 .wm27{font:700 17px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.14em;color:#0A5149;direction:ltr}#spl .lo.lo27{width:auto;padding:12px 18px}#spl .lo.lo27 .lk27{height:56px;width:auto;direction:ltr}.h27{display:block;position:relative;width:fit-content;line-height:0}';
    document.head.appendChild(st);
    var n = 0;
    function svg() {
      var g = 'lg27_' + (++n), teal = '#127567', pink = '#C98BB9';
      return '<span class="h27"><svg class="lk27" viewBox="0 0 172 62" role="img" aria-label="B PHARMACIES 2027"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9CF86"/><stop offset=".55" stop-color="#C9A54C"/><stop offset="1" stop-color="#A8842E"/></linearGradient></defs>' +
        '<g style="font-variant-numeric:lining-nums" font-family="Cinzel,serif" font-weight="700" font-size="56" fill="' + teal + '"><text x="31" y="50.5" text-anchor="end">2</text><text x="89" y="50.5">27</text></g>' +
        '<path d="M 61.6 6.1 A 24 24 0 0 1 61.6 53.9" fill="none" stroke="' + pink + '" stroke-width="3.4" stroke-linecap="round"/><path d="M 58.4 53.9 A 24 24 0 0 1 58.4 6.1" fill="none" stroke="' + teal + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<text x="60" y="45" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="40" fill="' + teal + '">B</text><path d="M 42 45 C 74 55, 124 57, 170 54.5 C 124 60, 72 59.5, 42 48.8 Z" fill="url(#' + g + ')"/></svg></span>';
    }
    function apply() {
      var im = document.querySelector('img.logo');
      if (im && !im.dataset.x27) { im.dataset.x27 = 1; var s = document.createElement('div'); s.className = 'mk27'; s.innerHTML = svg() + '<span class="wm27">B PHARMACIES</span>'; im.parentNode.insertBefore(s, im); im.style.display = 'none'; }
      var lo = document.querySelector('#spl .lo');
      if (lo && !lo.classList.contains('lo27')) { lo.classList.add('lo27'); lo.innerHTML = svg(); }
    }
    apply();
    /* بابا نويل من Be Healthy (santa.js و santa.css زي ما هم) ورا اللوجو */
    var sc = document.createElement('link'); sc.rel = 'stylesheet'; sc.href = 'santa.css'; document.head.appendChild(sc);
    function santa() { if (window.Santa) document.querySelectorAll('.h27').forEach(function (h) { Santa.mount(h, { left: 1, width: 92, top: 19, bottom: 81, size: 40, legs: 19 }); }); }
    var sj = document.createElement('script'); sj.src = 'santa.js'; sj.onload = santa; document.head.appendChild(sj);
    if (window.MutationObserver) new MutationObserver(santa).observe(document.body, { childList: true });
    if (window.MutationObserver) new MutationObserver(apply).observe(document.body, { childList: true });
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    if (standalone || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9';
    document.body.appendChild(cv);
    var x = cv.getContext('2d'), weak = (navigator.hardwareConcurrency || 4) <= 2;
    var COL = ['#C9A54C', '#D9534F', '#2E8B57', '#E8C77A', '#9FC9B8', '#F2B8B5'], W = 0, H = 0, P = [], last = 0, raf = 0;
    function mk(top) { return { x: Math.random() * W, y: top ? -20 : Math.random() * H, s: 6 + Math.random() * 6, vy: 0.22 + Math.random() * 0.4, ph: Math.random() * 6.28, sw: 0.4 + Math.random() * 0.8, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.02, c: COL[(Math.random() * COL.length) | 0], a: 0.4 + Math.random() * 0.3 }; }
    function size() { var R = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * R; cv.height = H * R; x.setTransform(R, 0, 0, R, 0, 0); var k = Math.round(Math.min(weak ? 12 : 28, W * H / (weak ? 50000 : 20000))); while (P.length < k) P.push(mk(false)); P.length = k; }
    function tick(t) {
      raf = requestAnimationFrame(tick);
      if (t - last < 33) return; var k = last ? Math.min((t - last) / 16.7, 4) : 1; last = t;
      x.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.ph += 0.02 * k; p.y += p.vy * k; p.x += Math.sin(p.ph) * p.sw * 0.6 * k; p.r += p.vr * k; if (p.y > H + 20) { var q = mk(true); for (var i in q) p[i] = q[i]; }
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = p.a; x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -p.s); x.quadraticCurveTo(p.s * 0.7, 0, 0, p.s); x.quadraticCurveTo(-p.s * 0.7, 0, 0, -p.s); x.fill(); x.restore(); });
    }
    size(); addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = 0; raf = requestAnimationFrame(tick); } });
    raf = requestAnimationFrame(tick);
  } catch (e) { }
})();
