// script.js — تفاعلات: موبايل مينو، سكرول ناعم، reveal عند الظهور، نموذج تواصل تجريبي
document.addEventListener('DOMContentLoaded', function () {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    if (navLinks.classList.contains('open')) {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '72px';
      navLinks.style.right = '20px';
      navLinks.style.background = 'rgba(3,24,38,0.98)';
      navLinks.style.padding = '12px';
      navLinks.style.borderRadius = '10px';
      navLinks.style.zIndex = '80';
    } else {
      navLinks.style.display = '';
      navLinks.style.position = '';
    }
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        // close mobile menu
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navLinks.style.display = '';
        }
      }
    });
  });

  // Reveal on scroll (IntersectionObserver)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Contact form (demo)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('تم استلام رسالتك — هذه تجربة تجريبية. لربطها فعليًا استخدم EmailJS أو API باكند.');
      contactForm.reset();
    });
  }

  // Optional: lazy load iframe map when scrolled near it
  const mapFrame = document.querySelector('.map-frame iframe');
  if (mapFrame) {
    const mapObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // iframe already has src in our code; if you prefer lazy, set data-src and uncomment:
          // mapFrame.src = mapFrame.dataset.src;
          mapObserver.disconnect();
        }
      });
    }, {threshold: 0.1});
    mapObserver.observe(document.querySelector('#map'));
  }
});
