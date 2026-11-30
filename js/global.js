/* ── global.js ── */
(function () {
  'use strict';

  /* ── THEME (dark mode only) ── */
  document.documentElement.setAttribute('data-theme', 'light');

  /* ── ACTIVE NAV ── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── HAMBURGER ── */
  window.toggleMenu = () => document.getElementById('mobileMenu')?.classList.toggle('open');
  window.closeMenu  = () => document.getElementById('mobileMenu')?.classList.remove('open');

  /* ── SCROLL REVEAL ── */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ── PAGE ENTER ── */
  document.querySelector('.page')?.classList.add('page-enter');

  /* ── FORM ── */
  window.handleSubmit = async (e) => {
    if (e) e.preventDefault();
    let ok = true;
    document.querySelectorAll('[data-required]').forEach(f => {
      if (!f.value.trim()) { ok = false; f.style.borderColor = 'var(--gold)'; setTimeout(() => f.style.borderColor = '', 2000); }
    });
    if (!ok) return;

    const form = document.getElementById('contactForm');
    const btn  = form ? form.querySelector('button[type="submit"]') : null;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

    const data = new FormData(form);
    try {
      const res = await fetch('https://formspree.io/f/Kelly@bmbd.nz', {
        method: 'POST', body: data, headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        form.querySelectorAll('input, textarea, select').forEach(f => f.value = '');
        const msg = document.getElementById('formSuccess');
        if (msg) { msg.style.display = 'block'; setTimeout(() => msg.style.display = 'none', 8000); }
      } else {
        alert('Something went wrong — please email us directly at Kelly@bmbd.nz');
      }
    } catch {
      alert('Could not send — please email us directly at Kelly@bmbd.nz');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Send Enquiry →'; }
    }
  };

  /* ── MARQUEE DUPLICATE ── */
  document.querySelectorAll('.marquee-track').forEach(t => t.innerHTML += t.innerHTML);

})();
