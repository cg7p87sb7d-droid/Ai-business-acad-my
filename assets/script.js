document.documentElement.classList.add('js');

const header = document.querySelector('.site-header');
const revealItems = document.querySelectorAll('.reveal');

const updateHeader = () => {
  header?.classList.toggle('scrolled', window.scrollY > 12);
};

const revealOnScroll = () => {
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
};

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
revealOnScroll();
