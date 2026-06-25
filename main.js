/* ============ MOBILE MENU ============ */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

navToggle?.addEventListener('click', () => navMenu.classList.add('show-menu'));
navClose?.addEventListener('click', () => navMenu.classList.remove('show-menu'));

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('show-menu'));
});

/* ============ SCROLL HEADER ============ */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scroll-header', window.scrollY >= 50);
});

/* ============ ACTIVE LINK ============ */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);
    if (scrollY > sectionTop && scrollY <= sectionTop + section.offsetHeight) {
      link?.classList.add('active-link');
    } else {
      link?.classList.remove('active-link');
    }
  });
}
window.addEventListener('scroll', scrollActive);

/* ============ SCROLL UP ============ */
const scrollUp = document.getElementById('scroll-up');
window.addEventListener('scroll', () => {
  scrollUp.classList.toggle('show-scroll', window.scrollY >= 350);
});

/* ============ SWIPER ============ */
new Swiper('.testimonial__swiper', {
  loop: true,
  spaceBetween: 24,
  slidesPerView: 1,
  pagination: { el: '.swiper-pagination', clickable: true },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
  autoplay: { delay: 3500, disableOnInteraction: false },
});

/* ============ SCROLL REVEAL ============ */
const sr = ScrollReveal({
  origin: 'bottom',
  distance: '60px',
  duration: 1000,
  delay: 200,
  reset: false,
});

sr.reveal('.home__data');
sr.reveal('.home__image', { origin: 'right', delay: 400 });
sr.reveal('.section__subtitle', { origin: 'top' });
sr.reveal('.section__title', { origin: 'top', delay: 300 });
sr.reveal('.service__card', { interval: 100 });
sr.reveal('.about__image', { origin: 'left' });
sr.reveal('.about__data', { origin: 'right' });
sr.reveal('.hours__card', { interval: 150 });
sr.reveal('.why__card', { interval: 100 });
sr.reveal('.contact__info', { origin: 'left' });
sr.reveal('.contact__form', { origin: 'right' });