// Trailer language switch, screenshot lightbox, copy hash.
(() => {
  const en = document.documentElement.lang === 'en';
  const T = en
    ? { copied: 'Copied', manual: 'Select and copy it manually', copy: 'Copy' }
    : { copied: 'הועתק', manual: 'סמנו והעתיקו ידנית', copy: 'העתקה' };

  const video = document.getElementById('trailer-video');
  document.querySelectorAll('.seg button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      const playing = !video.paused;
      video.src = btn.dataset.src; video.load();
      if (playing) video.play().catch(() => {});
    });
  });

  const box = document.getElementById('lightbox');
  const boxImg = box.querySelector('img');
  document.querySelectorAll('.zoom').forEach(z => z.addEventListener('click', () => {
    boxImg.src = z.dataset.full; boxImg.alt = z.querySelector('img').alt;
    box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.close')) box.close(); });

  document.querySelectorAll('.copy').forEach(btn => btn.addEventListener('click', async () => {
    const value = document.getElementById(btn.dataset.copy).textContent.trim();
    try { await navigator.clipboard.writeText(value); btn.textContent = T.copied; }
    catch { btn.textContent = T.manual; }
    setTimeout(() => { btn.textContent = T.copy; }, 2200);
  }));
})();
