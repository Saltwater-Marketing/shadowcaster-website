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
    var src = 'all';
    function wire(r) {
      var t = r.querySelector('.review__text'), b = r.querySelector('.review__more');
      fit(t);
      b.addEventListener('click', function () {
        var o = t.classList.toggle('open'); b.textContent = o ? 'Hide' : 'Read more'; stop();
      });
    }
    items.forEach(wire);
    function show() { items.forEach(function (r) { r.hidden = src !== 'all' && r.dataset.src !== src; }); }
    // tabs
    w.querySelectorAll('.tiw__tabs button').forEach(function (tab) {
      tab.addEventListener('click', function () {
        w.querySelectorAll('.tiw__tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === tab); });
        src = tab.dataset.src; show();
        tr.scrollLeft = 0; items.forEach(function (r) { if (!r.hidden) fit(r.querySelector('.review__text')); });
      });
    });
    // Google reviews: fetched live shortly before the section scrolls into view, then mixed in with
    // the Tripadvisor cards (two Google, one Tripadvisor). If the feed is down, Tripadvisor still shows.
    var MAX_GOOGLE = 40;
    function googleCard(d) {
      var r = w.querySelector('.tiw__gcard').content.firstElementChild.cloneNode(true);
      var av = r.querySelector('.review__avatar'), st = r.querySelector('.review__stars .stars'), n = Math.round(d.rating);
      av.textContent = (String(d.author || '').trim()[0] || 'G').toUpperCase();
      if (d.avatar) {
        var im = new Image(40, 40);
        im.className = 'review__avatar'; im.alt = ''; im.loading = 'lazy'; im.referrerPolicy = 'no-referrer';
        im.onerror = function () { im.replaceWith(av); };
        av.replaceWith(im); im.src = d.avatar;
      }
      r.querySelector('.review__name').textContent = d.author;
      r.querySelector('.review__date').textContent = d.relativeDate || '';
      r.querySelector('.review__text').textContent = d.text;
      st.setAttribute('aria-label', n + ' stars');
      while (st.children.length > n) st.lastElementChild.remove();
      return r;
    }
    function loadGoogle() {
      fetch(w.dataset.googleFeed).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      }).then(function (d) {
        var g = (d.reviews || []).filter(function (x) { return x.text && x.rating; }).slice(0, MAX_GOOGLE).map(googleCard);
        if (!g.length) throw new Error('no reviews');
        var ta = items, mix = [], fresh = g.slice();
        while (g.length || ta.length) mix = mix.concat(g.splice(0, 2), ta.splice(0, 1));
        items = mix; show();
        items.forEach(function (r) { tr.appendChild(r); });
        tr.scrollLeft = 0; fresh.forEach(wire);
      }).catch(function () {
        var tab = w.querySelector('.tiw__tabs [data-src="Google"]');
        if (tab) tab.hidden = true;
        if (src === 'Google') { src = 'all'; show(); }
      });
    }
    if (w.dataset.googleFeed) {
      if ('IntersectionObserver' in window) {
        var pre = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { pre.disconnect(); loadGoogle(); } }, { rootMargin: '800px 0px' });
        pre.observe(w);
      } else loadGoogle();
    }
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
