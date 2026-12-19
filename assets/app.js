// Trailer language switch, WinFlexMenu tabs, screenshot lightbox, copy hash.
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

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panel = document.getElementById('p-menu');
  const img = document.getElementById('menu-img');
  const text = document.getElementById('menu-text');
  const imgBase = img.getAttribute('src').replace(/[^/]*$/, ''); // "assets/img/" or "../assets/img/"
  const select = tab => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    img.src = `${imgBase}${tab.dataset.img}.webp`;
    img.alt = `WinFlexMenu: ${tab.textContent}`;
    img.closest('.zoom').dataset.full = img.src;
    text.textContent = tab.dataset.text;
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      // the next tab is in the reading direction: left in Hebrew, right in English
      const step = (en ? { ArrowRight: 1, ArrowLeft: -1 } : { ArrowLeft: 1, ArrowRight: -1 })[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus(); select(next);
    });
  });
  // preload the other menu screens so switching is instant
  tabs.forEach(t => { const p = new Image(); p.src = `${imgBase}${t.dataset.img}.webp`; });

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
