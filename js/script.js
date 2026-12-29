const chapters = [
  { image: 'assets/imagenes/historia/antes-de-ti.jpg', alt: 'Un retrato mío', caption: 'Un capítulo de mi camino', label: 'ANTES DE SER NOSOTROS', title: 'Yo iba a mi ritmo.\nLa vida tenía otros planes.', text: 'Hubo un tiempo en el que caminaba solo, con mis sueños, mis preguntas y tantas cosas por descubrir. No sabía quién llegaría a mi vida, ni los momentos que me esperaban.', quote: 'Todavía no lo sabía, pero quedaban cosas muy bonitas por vivir.' },
  { image: 'assets/imagenes/historia/encontrarnos.jpg', alt: 'Los dos juntos en una mesa', caption: 'De pronto, un camino compartido', label: 'CUANDO APARECIÓ UN NOSOTROS', title: 'Y entre tantos caminos,\ncoincidimos.', text: 'Llegaste tú, y mi historia comenzó a tener momentos compartidos. Poco a poco, entre conversaciones y pequeños detalles, fui descubriendo lo linda que es tu compañía.', quote: 'Qué bonito que la vida nos haya dado la oportunidad de encontrarnos.' },
  { image: 'assets/imagenes/historia/hoy-contigo.jpg', alt: 'Los dos abrazados y sonriendo', caption: 'Aquí, contigo, hoy', label: 'MI PRESENTE FAVORITO', title: 'Hoy miro a mi lado.\nY me alegra encontrarte.', text: 'Ahora hay recuerdos que llevan un poquito de los dos. Me gusta compartir contigo lo sencillo, tenerte cerca y saber que todavía nos quedan muchos momentos por crear.', quote: 'Si algo quiero que recuerdes hoy, es esto: tu compañía es muy linda para mí.' }
];
const tabs = [...document.querySelectorAll('[role="tab"]')];
let current = 0;
function showChapter(index, focus = false) {
  current = index;
  const data = chapters[index];
  tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
  const panel = document.querySelector('#chapter');
  panel.setAttribute('aria-labelledby', `tab-${index}`);
  const picture = document.querySelector('#chapter-image');
  picture.src = data.image; picture.alt = data.alt;
  document.querySelector('#photo-caption').textContent = data.caption;
  document.querySelector('#chapter-label').textContent = data.label;
  const title = document.querySelector('#chapter-title');
  title.replaceChildren();
  data.title.split('\n').forEach((line, i) => { if (i) title.append(document.createElement('br')); title.append(document.createTextNode(line)); });
  document.querySelector('#chapter-text').textContent = data.text;
  document.querySelector('#chapter-quote').textContent = data.quote;
  document.querySelector('.chapter-number').textContent = `0${index + 1}`;
  document.querySelector('#next-chapter').innerHTML = index === 2 ? `Leer mi carta <span>${icon('diagonal')}</span>` : `El siguiente capítulo <span>${icon('right')}</span>`;
  panel.classList.remove('animate'); void panel.offsetWidth; panel.classList.add('animate');
  if (focus) tabs[index].focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showChapter(index));
  tab.addEventListener('keydown', event => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault(); showChapter(next, true);
  });
});
const letter = document.querySelector('#letter-dialog');
document.querySelector('#open-letter').addEventListener('click', () => letter.showModal());
document.querySelector('.close').addEventListener('click', () => letter.close());
document.querySelector('#next-chapter').addEventListener('click', () => current < 2 ? showChapter(current + 1) : letter.showModal());
letter.addEventListener('click', event => { if (event.target === letter) { const r = letter.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) letter.close(); } });
function updateProgress() { const available = document.documentElement.scrollHeight - innerHeight; document.querySelector('.progress').style.width = `${available > 0 ? scrollY / available * 100 : 0}%`; }
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  palm: '<path d="M12 21c2-5 3-9 2-13M14 8C9 2 4 6 3 9c4-2 7-1 11-1Zm0 0c1-6 6-7 8-4-4 0-6 2-8 4Zm0 0c5-2 8 1 8 5-3-3-5-4-8-5Zm0 0c-4 0-6 3-6 6 3-3 4-4 6-6ZM4 22h16"/>',
  plane: '<path d="m22 2-7 20-4-9-9-4L22 2ZM11 13 22 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  tree: '<path d="m12 2 5 6h-3l5 6h-4l6 6H3l6-6H5l5-6H7l5-6ZM12 20v3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  camera: '<path d="M14.5 4h-5L7 7H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-4Z"/><circle cx="12" cy="13" r="4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  sparkles: '<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3ZM20 2v4m-2-2h4"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  left: '<path d="m14 5-7 7 7 7M7 12h14"/>',
  right: '<path d="m10 5 7 7-7 7M3 12h14"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  diagonal: '<path d="M6 18 18 6M6 6h12v12"/>'
};
function icon(name) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.heart}</svg>`; }
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
document.querySelectorAll('.letter-heart:not([data-icon])').forEach(el => { el.innerHTML = icon('heart'); });
document.querySelector('.sparkle').innerHTML = icon('sparkles');
document.querySelector('.hero .button span').innerHTML = icon('down');
document.querySelector('.header-link span').innerHTML = icon('diagonal');
document.querySelector('#open-letter span').innerHTML = icon('diagonal');
document.querySelector('#next-chapter span').innerHTML = icon('right');

const memories = [
  ['assets/imagenes/momentos/un-abrazo.jpg', 'De esos ratitos que se quedan.', 'Un abrazo juntos en una mesa'],
  ['assets/imagenes/momentos/de-la-mano.jpg', 'Y que el tiempo nos encuentre así.', 'Un momento tomados de la mano'],
  ['assets/imagenes/momentos/manos-de-colores.jpg', 'Pintando recuerdos de los dos.', 'Nuestras manos con pintura de colores'],
  ['assets/imagenes/momentos/nuestras-huellas.jpg', 'Un pedacito de nosotros en papel.', 'Dos recuerdos con nuestras huellas de manos'],
  ['assets/imagenes/momentos/pintando-juntos.jpg', 'Lo sencillo también se vuelve inolvidable.', 'Un momento pintando una huella de mano sobre papel']
];
const photoDialog = document.querySelector('#photo-dialog');
let activePhoto = 0;
function showPhoto(index) {
  activePhoto = Math.max(0, Math.min(index, memories.length - 1));
  const [src, caption, alt] = memories[activePhoto];
  const img = document.querySelector('#large-photo'); img.src = src; img.alt = alt;
  document.querySelector('#large-caption').textContent = caption;
  document.querySelector('#previous-photo').disabled = activePhoto === 0;
  document.querySelector('#next-photo').disabled = activePhoto === memories.length - 1;
  document.querySelector('#photo-count').textContent = `RECUERDO ${String(activePhoto + 1).padStart(2, '0')} DE ${String(memories.length).padStart(2, '0')}`;
}
document.querySelector('#previous-photo').addEventListener('click', () => showPhoto(activePhoto - 1));
document.querySelector('#next-photo').addEventListener('click', () => showPhoto(activePhoto + 1));
photoDialog.querySelector('.close').addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(activePhoto + (event.key === 'ArrowRight' ? 1 : -1)); }
});
let touchStart = null;
photoDialog.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
photoDialog.addEventListener('touchend', event => { const delta = event.changedTouches[0].clientX - touchStart; if (touchStart !== null && Math.abs(delta) > 50) showPhoto(activePhoto + (delta < 0 ? 1 : -1)); touchStart = null; }, { passive: true });
document.querySelectorAll('dialog').forEach(dialog => {
  const observer = new MutationObserver(() => { document.body.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]'))); });
  observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
});
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }); }, { threshold: 0.08 });
  document.querySelectorAll('.section-heading, .memory, .reason-grid article, .letter').forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--delay', `${i % 4 * 65}ms`); observer.observe(el); });
}
const art = document.querySelector('.hero-art');
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion.matches) {
  art.addEventListener('pointermove', event => { const rect = art.getBoundingClientRect(); art.style.setProperty('--tilt-x', `${(event.clientY - rect.top - rect.height / 2) / -70}deg`); art.style.setProperty('--tilt-y', `${(event.clientX - rect.left - rect.width / 2) / 70}deg`); });
  art.addEventListener('pointerleave', () => { art.style.setProperty('--tilt-x', '0deg'); art.style.setProperty('--tilt-y', '0deg'); });
}

document.querySelector('#open-memories-album').addEventListener('click', () => { showPhoto(0); photoDialog.showModal(); });
