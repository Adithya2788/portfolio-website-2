const body = document.body;
const loader = document.getElementById('page-loader');
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const backToTop = document.getElementById('backToTop');
const revealItems = document.querySelectorAll('.reveal');
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

window.addEventListener('load', () => {
  window.setTimeout(() => {
    loader.classList.add('is-hidden');
  }, 650);
});

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    primaryNav.classList.toggle('is-open');
    body.classList.toggle('menu-open');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navToggle?.setAttribute('aria-expanded', 'false');
    primaryNav?.classList.remove('is-open');
    body.classList.remove('menu-open');
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
      }
    });
  },
  {
    threshold: 0.32,
    rootMargin: '-15% 0px -45% 0px'
  }
);

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px'
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('scroll', () => {
  const shouldShow = window.scrollY > 480;
  backToTop.classList.toggle('is-visible', shouldShow);
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const bodyText = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  window.location.href = `mailto:adithyaambali17560@gmail.com?subject=${subject}&body=${bodyText}`;
  formNote.textContent = 'Opening your email client with a pre-filled message...';
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    navToggle?.setAttribute('aria-expanded', 'false');
    primaryNav?.classList.remove('is-open');
    body.classList.remove('menu-open');
  }
});
