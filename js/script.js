const $ = id => document.getElementById(id);
const main = $('collection'), opening = $('opening');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('begin').addEventListener('click', () => {
  opening.classList.add('leaving');
  setTimeout(() => {
    opening.hidden = true;
    opening.style.display = 'none';
    main.classList.add('open');
    scrollTo({ top: 0, behavior: 'instant' });
  }, calm ? 0 : 600);
});

$('wishBtn').addEventListener('click', e => {
  const open = $('wish').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
  e.currentTarget.textContent = open ? 'Close My Wish' : 'Read My Wish';
});

$('gift').addEventListener('click', e => {
  const open = e.currentTarget.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
  $('giftnote').textContent = open ? 'Your gift is waiting for you.' : 'Tap the box';
});

const items = document.querySelectorAll('.card, .final');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); }
  }), { threshold: 0.05 });
  items.forEach(el => io.observe(el));
} else items.forEach(el => el.classList.add('seen'));
