/* ══════════════════════════════════════════════
   INSPIRED FIT STRONG — Main Script
══════════════════════════════════════════════ */

'use strict';

/* ─── DOM Ready ─── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initScrollAnimations();
  initCounters();
  initGalleryFilter();
  initTestimonials();
  initContactForm();
  initBackToTop();
  setFooterYear();
  initActiveNavLinks();
});

/* ══════════════════════════════════════════════
   NAVBAR – scroll effect
══════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ══════════════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════════════ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* ══════════════════════════════════════════════
   SCROLL ANIMATIONS – IntersectionObserver
══════════════════════════════════════════════ */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el    = entry.target;
            const delay = parseInt(el.dataset.delay || 0, 10);
            setTimeout(() => el.classList.add('animated'), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach(el => observer.observe(el));
  } else {
    // Fallback – show everything immediately
    elements.forEach(el => el.classList.add('animated'));
  }
}

/* ══════════════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  let started = false;

  const runCounters = () => {
    if (started) return;
    const hero = document.getElementById('home');
    const rect = hero.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      started = true;
      counters.forEach(el => animateCounter(el));
    }
  };

  window.addEventListener('scroll', runCounters, { passive: true });
  setTimeout(runCounters, 800); // also check on load
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.count, 10);
  const duration = 1800;
  const start    = performance.now();

  const update = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };

  requestAnimationFrame(update);
}

/* ══════════════════════════════════════════════
   GALLERY FILTER
══════════════════════════════════════════════ */
function initGalleryFilter() {
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      galleryItems.forEach(item => {
        const category = item.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          item.style.display = '';
          // Small delay for animation
          setTimeout(() => {
            item.style.opacity   = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity   = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });

  // Add transition style to gallery items
  galleryItems.forEach(item => {
    item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  });
}

/* ══════════════════════════════════════════════
   TESTIMONIALS SLIDER
══════════════════════════════════════════════ */
function initTestimonials() {
  const track   = document.getElementById('testimonials-track');
  const dotsWrap = document.getElementById('t-dots');
  const prevBtn  = document.getElementById('t-prev');
  const nextBtn  = document.getElementById('t-next');

  if (!track) return;

  const cards    = track.querySelectorAll('.testimonial-card');
  const total    = cards.length;
  let   current  = 0;
  let   autoTimer;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 't-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('.t-dot');

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Auto play
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  startAuto();

  // Touch / Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAuto();
    }
  });
}

/* ══════════════════════════════════════════════
   CONTACT FORM – Validation & Mock Submit
══════════════════════════════════════════════ */
function initContactForm() {
  const form      = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = form.querySelector('#name');
  const emailInput = form.querySelector('#email');
  const messageInput = form.querySelector('#message');
  const submitBtn  = document.getElementById('submit-btn');
  const btnText    = document.getElementById('btn-text');
  const btnLoader  = document.getElementById('btn-loader');
  const successMsg = document.getElementById('form-success');

  // Real-time validation feedback
  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameValid    = validateField(nameInput);
    const emailValid   = validateField(emailInput);
    const messageValid = validateField(messageInput);

    if (!nameValid || !emailValid || !messageValid) return;

    // Simulate sending
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    submitBtn.disabled = true;

    await new Promise(resolve => setTimeout(resolve, 1800)); // simulate network

    btnText.classList.remove('hidden');
    btnLoader.classList.add('hidden');
    submitBtn.disabled = false;
    successMsg.classList.remove('hidden');
    form.reset();

    setTimeout(() => successMsg.classList.add('hidden'), 6000);
  });
}

function validateField(input) {
  const id    = input.id;
  const error = document.getElementById(`${id}-error`);
  const val   = input.value.trim();
  let   msg   = '';

  if (!val) {
    msg = 'This field is required.';
  } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    msg = 'Please enter a valid email address.';
  } else if (id === 'name' && val.length < 2) {
    msg = 'Name must be at least 2 characters.';
  } else if (id === 'message' && val.length < 10) {
    msg = 'Message must be at least 10 characters.';
  }

  if (error) error.textContent = msg;
  input.classList.toggle('error', !!msg);
  return !msg;
}

function clearError(input) {
  const id    = input.id;
  const error = document.getElementById(`${id}-error`);
  if (error) error.textContent = '';
  input.classList.remove('error');
}

/* ══════════════════════════════════════════════
   BACK TO TOP BUTTON
══════════════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ══════════════════════════════════════════════
   ACTIVE NAV LINKS – Scroll Spy
══════════════════════════════════════════════ */
function initActiveNavLinks() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80;

  const updateActive = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - navHeight - 50;
      if (window.scrollY >= top) current = section.id;
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* ══════════════════════════════════════════════
   FOOTER YEAR
══════════════════════════════════════════════ */
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ══════════════════════════════════════════════
   SMOOTH SCROLL for all anchor links
══════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80;
      const top    = target.offsetTop - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
