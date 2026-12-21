// Mobile menu
(function () {
  var btn = document.querySelector('.hdr__burger'), nav = document.getElementById('mnav');
  if (!btn || !nav) return;
  var close = nav.querySelector('.mnav__close');
  function set(open) { nav.hidden = !open; btn.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; if (open) close.focus(); }
  btn.addEventListener('click', function () { set(true); });
  close.addEventListener('click', function () { set(false); btn.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nav.hidden) set(false); });
})();

// Hero background video: the poster image shows instantly; the video only starts
// downloading after the page has finished loading, so it never slows the first view.
(function () {
  var v = document.querySelector('video[data-lazy-hero]');
  if (!v) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function start() {
    var src = window.innerWidth < 768 ? v.dataset.srcMobile : v.dataset.src;
    if (navigator.connection && navigator.connection.saveData) return;
    v.src = src; v.load();
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  // Wait until the page has loaded and the browser is idle before pulling the video.
  function later() { (window.requestIdleCallback || setTimeout)(start, { timeout: 1500 }); }
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();

// Reviews widget: read more, site tabs, write-a-review menu, arrows, autoplay
(function () {
  function fit(t) {
    var b = t.parentNode.nextElementSibling;
    if (!b || !b.classList.contains('review__more')) return;
    b.hidden = !t.classList.contains('open') && t.scrollHeight <= t.clientHeight + 2 && !t.parentNode.querySelector('.review__photo');
  }
  document.querySelectorAll('[data-reviews]').forEach(function (w) {
    var tr = w.querySelector('.reviews__track'), items = [].slice.call(tr.querySelectorAll('.review'));
    items.forEach(function (r) {
      var t = r.querySelector('.review__text'), b = r.querySelector('.review__more');
      fit(t);
      b.addEventListener('click', function () {
        var o = t.classList.toggle('open'); b.textContent = o ? 'Hide' : 'Read more'; stop();
      });
    });
    // tabs
    w.querySelectorAll('.tiw__tabs button').forEach(function (tab) {
      tab.addEventListener('click', function () {
        w.querySelectorAll('.tiw__tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === tab); });
        items.forEach(function (r) { r.hidden = tab.dataset.src !== 'all' && r.dataset.src !== tab.dataset.src; });
        tr.scrollLeft = 0; items.forEach(function (r) { if (!r.hidden) fit(r.querySelector('.review__text')); });
      });
    });
    // write a review menu
    var wr = w.querySelector('.tiw__write'), wb = wr && wr.querySelector('.tiw__writebtn');
    if (wb) {
      wb.addEventListener('click', function (e) { e.stopPropagation(); var o = wr.classList.toggle('open'); wb.setAttribute('aria-expanded', o); });
      document.addEventListener('click', function () { wr.classList.remove('open'); wb.setAttribute('aria-expanded', false); });
    }
    // arrows (wrap around at the ends)
    function go(dir) {
      var max = tr.scrollWidth - tr.clientWidth;
      if (dir > 0 && tr.scrollLeft >= max - 4) tr.scrollTo({ left: 0, behavior: 'smooth' });
      else if (dir < 0 && tr.scrollLeft <= 4) tr.scrollTo({ left: max, behavior: 'smooth' });
      else {
        var first = items.filter(function (r) { return !r.hidden; })[0];
        var step = first ? first.offsetWidth + parseFloat(getComputedStyle(tr).columnGap || 16) : tr.clientWidth;
        tr.scrollBy({ left: step * dir, behavior: 'smooth' });
      }
    }
    w.querySelectorAll('[data-dir]').forEach(function (b) {
      b.addEventListener('click', function () { stop(); go(+b.dataset.dir); });
    });
    // autoplay every 6 seconds while on screen; stops once the visitor interacts
    var timer = null, stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop() { stopped = true; clearInterval(timer); timer = null; }
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function (ev) { tr.addEventListener(ev, stop, { passive: true }); });
    w.addEventListener('mouseenter', function () { clearInterval(timer); timer = null; });
    w.addEventListener('mouseleave', function () { if (!stopped && visible && !timer) timer = setInterval(function () { go(1); }, 6000); });
    var visible = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      clearInterval(timer); timer = null;
      if (visible && !stopped) timer = setInterval(function () { go(1); }, 6000);
    }).observe(w);
  });
})();

// Section background images: load each one shortly before it scrolls into view.
(function () {
  var els = document.querySelectorAll('.lazy-bg');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('bg-on'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('bg-on'); io.unobserve(en.target); } });
  }, { rootMargin: '600px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// FareHarbor booking pop-up: its scripts load on the visitor's first scroll/tap (or after a few seconds),
// not during page load. A Book Now click before then loads it and opens the pop-up straight away.
(function () {
  var state = 0, pending = null; // 0 = not loaded, 1 = loading, 2 = ready
  function load() {
    if (state) return; state = 1;
    var s = document.createElement('script');
    s.src = 'https://fareharbor.com/embeds/api/v1/?autolightframe=yes'; s.async = true;
    s.onload = function () { state = 2; if (pending) { var a = pending; pending = null; setTimeout(function () { a.click(); }, 50); } };
    s.onerror = function () { state = 0; if (pending) { window.open(pending.href, '_blank', 'noopener'); pending = null; } };
    document.head.appendChild(s);
  }
  ['scroll', 'pointerdown', 'touchstart', 'keydown'].forEach(function (ev) { addEventListener(ev, load, { once: true, passive: true }); });
  addEventListener('load', function () { setTimeout(load, 4000); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="fareharbor.com/embeds/book"]');
    if (!a || state === 2) return;
    e.preventDefault(); pending = a; load();
  }, true);
})();

// Preferred date field: shows its "Preferred date" placeholder, then becomes a calendar picker
// as soon as the visitor taps or tabs into it (past dates can't be picked).
(function () {
  document.querySelectorAll('input[data-date-picker]').forEach(function (el) {
    function open() {
      if (el.type !== 'date') {
        var d = new Date(), today = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        el.type = 'date'; el.min = today;
      }
      try { if (el.showPicker) el.showPicker(); } catch (e) {}
    }
    el.addEventListener('pointerdown', open);
    el.addEventListener('focus', open);
    el.addEventListener('blur', function () { if (!el.value) el.type = 'text'; });
  });
})();

// Contact form: send to Netlify Forms in the background, then go straight to our own /thank-you/
// page (Google Ads counts the thank-you page). If the background send fails for any reason,
// the form submits the normal way instead, which Netlify also accepts.
(function () {
  var form = document.querySelector('form[name="contact"]');
  if (!form || !window.fetch || !window.FormData || !window.URLSearchParams) return;
  form.addEventListener('submit', function (e) {
    if (form.dataset.sending) { e.preventDefault(); return; }
    e.preventDefault();
    form.dataset.sending = '1';
    var btn = form.querySelector('button[type="submit"] span'), label = btn && btn.textContent;
    if (btn) btn.textContent = 'Sending…';
    var next = form.getAttribute('action') || '/thank-you/';
    function fallback() { delete form.dataset.sending; if (btn) btn.textContent = label; form.submit(); }
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (r) {
      if (!r.ok) return fallback();
      (window.dataLayer = window.dataLayer || []).push({ event: 'contact_form_submit' });
      location.href = next;
    }).catch(fallback);
  });
})();

// Google reviews widget (SWM Google reviews embed). Fetches live reviews shortly before the
// widget scrolls into view, shows 4 per page, and rotates every 5 seconds while on screen.
(function () {
  var w = document.querySelector('.grw[data-grw]');
  if (!w) return;
  var root = w.querySelector('.grw-root'), INTERVAL_MS = 5000, PER_PAGE = 4;
  var COLORS = [
    { bg: 'rgba(66,133,244,0.12)', fg: '#1a5fd0' }, { bg: 'rgba(52,168,83,0.12)', fg: '#1e7b3a' },
    { bg: 'rgba(139,58,139,0.12)', fg: '#7e2fc4' }, { bg: 'rgba(234,67,53,0.12)', fg: '#b3261e' },
    { bg: 'rgba(42,122,138,0.12)', fg: '#1f5f6b' }, { bg: 'rgba(251,188,5,0.12)', fg: '#8a5a00' }
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function starSVG(cls) { return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'; }
  function stars(n, cls) { return Array(Math.max(0, Math.min(5, Math.round(n || 5))) + 1).join(starSVG(cls)); }
  var chevL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>';
  var chevR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>';
  var current = 0, total = 0, timer = null, pages = [], built = {}, visible = false;

  function card(r, i) {
    var c = COLORS[i % COLORS.length];
    var initials = String(r.author || '').trim().split(/\s+/).map(function (x) { return x[0] || ''; }).join('').slice(0, 2).toUpperCase();
    var letter = '<div class="grw-avatar" style="' + (r.avatar ? 'display:none;' : '') + 'background:' + c.bg + ';color:' + c.fg + '">' + esc(initials) + '</div>';
    var av = r.avatar ? '<img class="grw-avatar--img" src="' + esc(r.avatar) + '" alt="" loading="lazy" decoding="async" width="36" height="36" referrerpolicy="no-referrer" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' + letter : letter;
    return '<div class="grw-card"><div class="grw-card-top">' + av + '<div><div class="grw-name">' + esc(r.author) + '</div>' +
      '<div class="grw-meta"><div class="grw-cs" role="img" aria-label="' + esc(r.rating) + ' stars">' + stars(r.rating, 'grw-cstar') + '</div>' +
      '<span class="grw-date">' + esc(r.relativeDate) + '</span></div></div></div>' +
      (r.text ? '<p class="grw-text">' + esc(r.text) + '</p>' : '') + '</div>';
  }
  function build(pi) {
    if (built[pi]) return;
    var el = w.querySelector('.grw-page[data-page="' + pi + '"]');
    if (el) el.innerHTML = pages[pi].map(function (r, ri) { return card(r, pi * PER_PAGE + ri); }).join('');
    built[pi] = true;
  }
  function goTo(i) {
    var t = (i + total) % total;
    if (t === current) return;
    build(t);
    var pg = w.querySelectorAll('.grw-page'), dots = w.querySelectorAll('.grw-dot');
    pg[current].classList.remove('visible'); if (dots[current]) dots[current].classList.remove('active');
    current = t;
    pg[current].classList.add('visible'); if (dots[current]) dots[current].classList.add('active');
  }
  function progress() {
    var bar = w.querySelector('.grw-progress');
    if (!bar) return;
    bar.style.transition = 'none'; bar.style.width = '0%'; void bar.offsetWidth;
    bar.style.transition = 'width ' + INTERVAL_MS + 'ms linear'; bar.style.width = '100%';
  }
  function start() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); progress(); }, INTERVAL_MS);
    progress();
  }
  function stopTimer() {
    clearInterval(timer); timer = null;
    var bar = w.querySelector('.grw-progress');
    if (bar) { bar.style.transition = 'none'; bar.style.width = '0%'; }
  }
  function render(d) {
    var reviews = d.reviews || [];
    pages = [];
    for (var i = 0; i < reviews.length; i += PER_PAGE) pages.push(reviews.slice(i, i + PER_PAGE));
    total = pages.length; built = { 0: true }; current = 0;
    var pageHTML = pages.map(function (g, pi) {
      return '<div class="grw-page' + (pi === 0 ? ' visible' : '') + '" data-page="' + pi + '">' + (pi === 0 ? g.map(card).join('') : '') + '</div>';
    }).join('');
    var dots = pages.map(function (_, i) { return '<button type="button" class="grw-dot' + (i === 0 ? ' active' : '') + '" data-page="' + i + '" aria-label="Page ' + (i + 1) + '"></button>'; }).join('');
    var arrows = total > 1 ? '<button type="button" class="grw-arrow grw-arrow--left" aria-label="Previous reviews">' + chevL + '</button><button type="button" class="grw-arrow grw-arrow--right" aria-label="Next reviews">' + chevR + '</button>' : '';
    root.innerHTML =
      '<header class="grw-header"><div class="grw-header-left"><div class="grw-glogo" role="img" aria-label="Google"><span class="gb">G</span><span class="gr">o</span><span class="gy">o</span><span class="gb">g</span><span class="gg">l</span><span class="gr">e</span></div>' +
      '<div><div class="grw-biz">' + esc(w.dataset.name || d.businessName) + '</div><div class="grw-summary"><span class="grw-score">' + Number(d.rating).toFixed(1) + '</span>' +
      '<div class="grw-stars" aria-hidden="true">' + stars(d.rating, 'grw-star') + '</div><span class="grw-count">' + Number(d.totalReviews).toLocaleString() + ' reviews</span></div></div></div>' +
      '<a class="grw-cta" href="' + esc(d.googleMapsUrl) + '" target="_blank" rel="noopener noreferrer">See all reviews &#8599;</a></header>' +
      '<hr class="grw-hr"><div class="grw-stage-wrap">' + arrows + '<div class="grw-stage">' + pageHTML + '</div></div>' +
      '<div class="grw-progress-wrap"><div class="grw-progress"></div></div>' +
      (total > 1 ? '<div class="grw-dots">' + dots + '</div>' : '') + '<footer class="grw-footer">Powered by Google Reviews</footer>';
    w.querySelectorAll('.grw-dot').forEach(function (b) { b.addEventListener('click', function () { goTo(+b.dataset.page); start(); }); });
    var p = w.querySelector('.grw-arrow--left'), n = w.querySelector('.grw-arrow--right');
    if (p) p.addEventListener('click', function () { goTo(current - 1); start(); });
    if (n) n.addEventListener('click', function () { goTo(current + 1); start(); });
    if (total > 1 && visible) start();
  }
  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    fetch(w.dataset.grw).then(function (res) {
      if (!res.ok) throw new Error('Server returned ' + res.status);
      return res.json();
    }).then(function (d) {
      if (d.error) throw new Error(d.error);
      render(d);
    }).catch(function () {
      root.innerHTML = '<div class="grw-error">Could not load Google reviews right now.' + (w.dataset.maps ? ' <a href="' + esc(w.dataset.maps) + '" target="_blank" rel="noopener noreferrer">Read them on Google</a>.' : '') + '</div>';
    });
  }
  if ('IntersectionObserver' in window) {
    // start loading a screen or so before the widget is reached
    var pre = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { load(); pre.disconnect(); } }, { rootMargin: '800px 0px' });
    pre.observe(w);
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible && total > 1) start(); else stopTimer();
    }, { threshold: 0.1 }).observe(w);
  } else { visible = true; load(); }
})();
