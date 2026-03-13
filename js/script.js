// ── Slider images for hero
const images = [
  "images/slider1.jpg.png",
  "images/slider2.jpg.png",
  "images/slider3.jpg.png"
];
let idx = 0;

function changeSlide() {
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.style.backgroundImage = `linear-gradient(rgba(0,80,140,0.55),rgba(0,40,90,0.65)), url(${images[idx]})`;
    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "center";
    idx = (idx + 1) % images.length;
  }
}
changeSlide();
setInterval(changeSlide, 3500);

// ── Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 90);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ── Sticky nav shadow on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (header) header.style.boxShadow = window.scrollY > 40
    ? '0 4px 28px rgba(0,119,182,0.18)'
    : '0 2px 20px rgba(0,119,182,0.10)';
});

// ── Hamburger
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });
}

// ── Active nav link
const links = document.querySelectorAll('nav a, .mobile-nav a');
const page = location.pathname.split('/').pop() || 'index.html';
links.forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

// ── Form submit
const form = document.querySelector('.service-form form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.textContent = '✅ Request Sent!';
    btn.style.background = '#2ecc71';
    setTimeout(() => {
      btn.textContent = 'Submit Request';
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}