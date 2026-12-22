const buttons = document.querySelectorAll('.rail button');
const steps = document.querySelectorAll('ol li');
const detail = document.querySelector('#detail');

function selectStep(index) {
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  detail.replaceChildren(...Array.from(steps[index].children, child => child.cloneNode(true)));
}

buttons.forEach((button, i) => button.addEventListener('click', () => selectStep(i)));
selectStep(0);

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('section').forEach(section => {
    if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
  });
}
