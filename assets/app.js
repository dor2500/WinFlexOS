// Trailer language switch, WinFlexMenu tabs, screenshot lightbox, copy hash.
(() => {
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

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panel = document.getElementById('p-menu');
  const img = document.getElementById('menu-img');
  const text = document.getElementById('menu-text');
  const select = tab => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    img.src = `assets/img/${tab.dataset.img}.webp`;
    img.alt = `WinFlexMenu: ${tab.textContent}`;
    img.closest('.zoom').dataset.full = img.src;
    text.textContent = tab.dataset.text;
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      // RTL: ArrowLeft moves to the next tab
      const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus(); select(next);
    });
  });
  // preload the other menu screens so switching is instant
  tabs.forEach(t => { const p = new Image(); p.src = `assets/img/${t.dataset.img}.webp`; });

  const box = document.getElementById('lightbox');
  const boxImg = box.querySelector('img');
  document.querySelectorAll('.zoom').forEach(z => z.addEventListener('click', () => {
    const src = z.querySelector('img');
    boxImg.src = z.dataset.full; boxImg.alt = src.alt;
    box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.close')) box.close(); });

  document.querySelectorAll('.copy').forEach(btn => btn.addEventListener('click', async () => {
    const value = document.getElementById(btn.dataset.copy).textContent.trim();
    try { await navigator.clipboard.writeText(value); btn.textContent = 'הועתק'; }
    catch { btn.textContent = 'סמנו והעתיקו ידנית'; }
    setTimeout(() => { btn.textContent = 'העתקה'; }, 2200);
  }));
})();
