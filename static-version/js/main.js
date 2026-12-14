/* Sharmasth Films — homepage interactions */
(function () {
  'use strict';

  /* ---- Mobile menu ---- */
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      mobileNav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
        toggle.focus();
      }
    });
  }

  /* ---- Hosted background videos: loop a start/end segment ---- */
  document.querySelectorAll('video.seg-video').forEach((v) => {
    const start = parseFloat(v.dataset.start || '0');
    const end = parseFloat(v.dataset.end || '0');
    v.muted = true;
    v.addEventListener('loadedmetadata', () => { if (v.currentTime < start) v.currentTime = start; });
    if (end > start) {
      v.addEventListener('timeupdate', () => { if (v.currentTime >= end) v.currentTime = start; });
    }
    v.addEventListener('ended', () => { v.currentTime = start; v.play().catch(() => {}); });
    const p = v.play();
    if (p) p.catch(() => {});
  });

  /* ---- YouTube background videos (lazy, muted, looped segment) ---- */
  const ytBoxes = document.querySelectorAll('[data-yt]');
  const loadYT = (box) => {
    if (box.dataset.loaded) return;
    box.dataset.loaded = '1';
    const id = box.dataset.yt;
    const start = box.dataset.start || 0;
    const end = box.dataset.end || '';
    const params = new URLSearchParams({
      autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: id,
      start, end, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, iv_load_policy: 3
    });
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
    f.title = 'Background video';
    f.allow = 'autoplay; encrypted-media';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.setAttribute('tabindex', '-1');
    f.setAttribute('aria-hidden', 'true');
    box.appendChild(f);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { loadYT(en.target); io.unobserve(en.target); } });
    }, { rootMargin: '400px' });
    ytBoxes.forEach((b) => io.observe(b));
  } else {
    ytBoxes.forEach(loadYT);
  }

  /* ---- Counter (0 → 51 over 2s when visible) ---- */
  const counters = document.querySelectorAll('.counter[data-to]');
  const runCounter = (el) => {
    const to = parseInt(el.dataset.to, 10);
    const dur = parseInt(el.dataset.duration || '2000', 10);
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach((c) => co.observe(c));
  } else {
    counters.forEach((c) => { c.textContent = c.dataset.to; });
  }

  /* ---- Scroll-to-top button ---- */
  const topBtn = document.querySelector('.scroll-top');
  if (topBtn) {
    const onScroll = () => topBtn.classList.toggle('show', window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    topBtn.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
})();
