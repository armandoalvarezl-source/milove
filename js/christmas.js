(() => {
  const entry = document.querySelector('#christmas-entry');
  const album = document.querySelector('#album');
  const cover = document.querySelector('#cover-screen');
  const gifts = [...entry.querySelectorAll('.gift')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const music = document.querySelector('#background-music');
  music.volume = 0.32;
  function playMusic() {
    if (cover && !cover.hidden) return;
    if (!music.paused) return;
    const attempt = music.play();
    if (attempt) attempt.catch(() => {});
  }
  playMusic();
  document.addEventListener('pointerdown', playMusic, { passive: true });
  document.addEventListener('keydown', playMusic);
  let opening = false;
  let lastGift = gifts[1];
  const snow = entry.querySelector('.snowfall');
  for (let i = 0; i < 26; i++) {
    const flake = document.createElement('i');
    flake.className = 'snow-speck';
    flake.style.left = `${(i * 37.7) % 100}%`;
    flake.style.setProperty('--delay', `${-(i * 1.3)}s`);
    flake.style.setProperty('--duration', `${12 + (i % 7) * 2}s`);
    snow.append(flake);
  }
  function openGift(gift) {
    if (opening) return;
    playMusic();
    opening = true;
    lastGift = gift;
    const destination = gift.dataset.destination;
    gift.classList.add('chosen');
    gifts.forEach(button => { button.disabled = true; });
    entry.querySelector('.opening-status').textContent = 'Hay algo muy bonito esperándote…';
    entry.classList.add('opening');
    window.setTimeout(() => {
      if (destination === 'recuerdos') showPhoto(0);
      entry.classList.remove('opening');
      entry.querySelector('.opening-status').textContent = '';
      gifts.forEach(button => { button.disabled = false; button.classList.remove('chosen'); });
      opening = false;
      giftDialogs[destination].showModal();
    }, reducedMotion.matches ? 0 : 900);
  }
  gifts.forEach(gift => gift.addEventListener('click', () => openGift(gift)));
  const giftDialogs = {
    recuerdos: document.querySelector('#photo-dialog'),
    inicio: document.querySelector('#story-gift-dialog'),
    letter: document.querySelector('#letter-dialog'),
    beach: document.querySelector('#beach-gift-dialog'),
    reasons: document.querySelector('#reasons-gift-dialog')
  };
  function showTree(destination = 'tree') {
    cover.hidden = true;
    album.hidden = true;
    entry.hidden = false;
    playMusic();
    document.querySelector('meta[name="theme-color"]').content = '#160807';
    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = document.querySelector('#christmas-title');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    if (destination !== 'tree') {
      const gift = gifts.find(item => item.dataset.destination === destination);
      if (gift) openGift(gift);
    }
  }
  document.querySelector('#play-cover').addEventListener('click', () => showTree());
  document.querySelector('.cinema-logo').addEventListener('click', event => {
    event.preventDefault();
    entry.hidden = true;
    cover.hidden = false;
    music.pause();
    document.querySelector('#play-cover').focus({ preventScroll: true });
    document.querySelector('meta[name="theme-color"]').content = '#140c06';
  });
  const searchDialog = document.querySelector('#cover-search-dialog');
  const searchInput = document.querySelector('#cover-search-input');
  document.querySelector('#cover-search-button').addEventListener('click', () => searchDialog.showModal());
  searchDialog.querySelector('.close').addEventListener('click', () => searchDialog.close());
  const searchResults = [...document.querySelectorAll('.cover-search-results [data-cover-open]')];
  searchInput.addEventListener('input', () => {
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const query = normalize(searchInput.value);
    searchResults.forEach(button => { button.hidden = !normalize(button.textContent).includes(query); });
    document.querySelector('.cover-search-empty').hidden = searchResults.some(button => !button.hidden);
  });
  document.querySelectorAll('[data-cover-open]').forEach(button => {
    button.addEventListener('click', () => {
      if (searchDialog.open) searchDialog.close();
      showTree(button.dataset.coverOpen);
    });
  });
  const saveButtons = [...document.querySelectorAll('[data-save-cover]')];
  let saved = false;
  try { saved = localStorage.getItem('our-story-saved') === 'true'; } catch {}
  function updateSaved() {
    saveButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(saved));
      button.classList.toggle('saved', saved);
    });
  }
  updateSaved();
  let toastTimer;
  saveButtons.forEach(button => button.addEventListener('click', () => {
    saved = !saved;
    try { localStorage.setItem('our-story-saved', String(saved)); } catch {}
    updateSaved();
    const status = document.querySelector('#cover-status');
    status.textContent = saved ? 'Nuestra historia está en tu lista. ♡' : 'Nuestra historia se quitó de tu lista.';
    status.classList.add('visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => status.classList.remove('visible'), 2500);
  }));
  document.querySelectorAll('[data-nav]').forEach(button => {
    button.addEventListener('click', () => {
      playMusic();
      if (button.dataset.nav === 'home') { const heading = document.querySelector('#christmas-title'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); return; }
      const gift = gifts.find(item => item.dataset.destination === button.dataset.nav);
      if (gift) openGift(gift);
    });
  });
  Object.values(giftDialogs).forEach(dialog => {
    dialog.addEventListener('close', () => { if (!entry.hidden) lastGift.focus({ preventScroll: true }); });
  });
  document.querySelectorAll('.gift-content').forEach(dialog => {
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    new MutationObserver(() => { document.body.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]'))); }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  });
  document.querySelector('#view-full-album').addEventListener('click', () => {
    entry.hidden = true;
    album.hidden = false;
    giftDialogs.inicio.close();
    album.classList.add('album-arriving');
    document.querySelector('meta[name="theme-color"]').content = '#faf6ee';
    document.querySelector('#inicio').scrollIntoView({ behavior: 'instant' });
    const heading = document.querySelector('#inicio h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    updateProgress();
  });
  document.querySelector('#back-to-tree').addEventListener('click', () => {
    album.hidden = true;
    album.classList.remove('album-arriving');
    entry.hidden = false;
    entry.classList.remove('opening');
    entry.querySelector('.opening-status').textContent = '';
    gifts.forEach(button => { button.disabled = false; button.classList.remove('chosen'); });
    opening = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('meta[name="theme-color"]').content = '#160807';
    lastGift.focus({ preventScroll: true });
  });
  document.querySelector('meta[name="theme-color"]').content = cover && !cover.hidden ? '#140c06' : '#160807';
})();
