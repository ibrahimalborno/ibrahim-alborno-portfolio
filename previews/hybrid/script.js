const map = document.querySelector('.map');
const sides = map.querySelectorAll('button');
for (const side of sides) {
  side.addEventListener('click', () => {
    for (const item of sides) item.setAttribute('aria-pressed', String(item === side));
    map.classList.add('active');
    document.querySelector('#route').textContent = side.dataset.route;
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section').forEach(section => observer.observe(section));
}
