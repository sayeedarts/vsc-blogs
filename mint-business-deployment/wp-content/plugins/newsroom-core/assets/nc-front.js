/* Newsroom Core — front-end behaviour. No dependencies. */
(function () {
	'use strict';
	var cfg = window.ncFront || {};
	var store = {
		get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
		set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
	};

	/* Consent + GA4 (loaded only after the reader accepts analytics). */
	function loadGA() {
		if (!cfg.ga4 || window.__ncGA) { return; }
		window.__ncGA = true;
		var s = document.createElement('script');
		s.async = true;
		s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4);
		document.head.appendChild(s);
		window.dataLayer = window.dataLayer || [];
		window.gtag = function () { window.dataLayer.push(arguments); };
		window.gtag('js', new Date());
		window.gtag('config', cfg.ga4, { anonymize_ip: true });
	}
	var consent = store.get('nc_consent');
	if (consent === 'yes') { loadGA(); }
	var bar = document.getElementById('nc-consent');
	if (bar && cfg.banner && !consent) { bar.hidden = false; }
	if (bar) {
		bar.addEventListener('click', function (e) {
			var b = e.target.closest('[data-consent]');
			if (!b) { return; }
			store.set('nc_consent', b.getAttribute('data-consent'));
			bar.hidden = true;
			if (b.getAttribute('data-consent') === 'yes') { loadGA(); }
		});
	}
	document.addEventListener('click', function (e) {
		var open = e.target.closest('[data-open-consent]');
		if (open && bar) { e.preventDefault(); bar.hidden = false; }
	});

	/* Copy link. */
	document.addEventListener('click', function (e) {
		var b = e.target.closest('.nc-share__copy');
		if (!b) { return; }
		var url = b.getAttribute('data-url');
		var done = function () { var t = b.textContent; b.textContent = cfg.copied || 'Copied'; setTimeout(function () { b.textContent = t; }, 1800); };
		if (navigator.clipboard) { navigator.clipboard.writeText(url).then(done, done); } else { done(); }
	});

	/* Click-to-load YouTube (privacy-enhanced mode). */
	document.addEventListener('click', function (e) {
		var b = e.target.closest('.nc-player__play');
		if (!b) { return; }
		var wrap = b.closest('.nc-player');
		var id = wrap.getAttribute('data-yt');
		if (!id) { return; }
		var f = document.createElement('iframe');
		f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
		f.title = b.getAttribute('aria-label') || 'Video';
		f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
		f.allowFullscreen = true;
		wrap.appendChild(f);
		b.remove();
	});

	/* Navigation drawer + search panel toggles (themes use data-toggle="#id"). */
	document.addEventListener('click', function (e) {
		var t = e.target.closest('[data-toggle]');
		if (!t) { return; }
		var target = document.querySelector(t.getAttribute('data-toggle'));
		if (!target) { return; }
		var open = t.getAttribute('aria-expanded') !== 'true';
		t.setAttribute('aria-expanded', open ? 'true' : 'false');
		target.classList.toggle('is-open', open);
		document.documentElement.classList.toggle('nc-lock', open && target.hasAttribute('data-lock'));
		if (open) { var f = target.querySelector('input,a,button'); if (f) { setTimeout(function () { f.focus(); }, 30); } }
	});
	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape') { return; }
		document.querySelectorAll('[data-toggle][aria-expanded="true"]').forEach(function (t) { t.click(); });
	});

	/* Horizontal rails (video site): previous / next buttons. */
	document.addEventListener('click', function (e) {
		var b = e.target.closest('[data-rail]');
		if (!b) { return; }
		var rail = document.getElementById(b.getAttribute('data-rail'));
		if (rail) { rail.scrollBy({ left: (b.getAttribute('data-dir') === 'prev' ? -1 : 1) * rail.clientWidth * 0.85, behavior: 'smooth' }); }
	});

	/* Video library filter chips (client-side, progressive). */
	document.addEventListener('click', function (e) {
		var chip = e.target.closest('[data-filter]');
		if (!chip) { return; }
		var group = chip.closest('[data-filter-group]');
		var grid = document.querySelector(group.getAttribute('data-filter-group'));
		var val = chip.getAttribute('data-filter');
		group.querySelectorAll('[data-filter]').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
		grid.querySelectorAll('[data-cat]').forEach(function (card) {
			card.hidden = !(val === '*' || (' ' + card.getAttribute('data-cat') + ' ').indexOf(' ' + val + ' ') > -1);
		});
	});
})();
