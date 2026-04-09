const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const yearElement = document.querySelector('.current-year');
const heroImage = document.querySelector('.hero-image');
const heroImageBlock = document.querySelector('.hero-image-block');

navToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('active');
});

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (heroImage && heroImageBlock) {
  heroImage.addEventListener('load', () => {
    heroImageBlock.classList.add('loaded');
  });

  heroImage.addEventListener('error', () => {
    heroImageBlock.classList.add('error');
  });

  if (heroImage.complete) {
    if (heroImage.naturalWidth === 0) {
      heroImageBlock.classList.add('error');
    } else {
      heroImageBlock.classList.add('loaded');
    }
  }

  heroImageBlock.addEventListener('pointermove', (event) => {
    const rect = heroImageBlock.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 18;

    heroImage.style.transform = `translate3d(${x * 0.25}px, ${y * 0.15}px, 0) rotateX(${y * -0.3}deg) rotateY(${x * 0.3}deg)`;
  });

  heroImageBlock.addEventListener('pointerleave', () => {
    heroImage.style.transform = '';
  });
}
