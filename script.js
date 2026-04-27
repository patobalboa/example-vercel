/* ===================================================================
   NEXUSCLOUD — SCRIPT.JS
   Responsabilities:
   - Navbar scroll state
   - Mobile hamburger menu
   - Scroll-reveal animations
   - Counter animation (stats)
   - Technology tabs
   - Terminal typing animation
   - Testimonial slider
   - Contact form validation
   - Active nav link highlight
   - Particle background
=================================================================== */

(function () {
  'use strict';

  /* ── Navbar scroll state ──────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  /* ── Mobile hamburger menu ────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  hamburger.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a nav link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ── Active nav link on scroll ────────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector('.nav-link[href="#' + id + '"]');
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* ── Scroll reveal (IntersectionObserver) ─────────────────── */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ── Counter animation ────────────────────────────────────── */
  let countersStarted = false;

  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

  function animateCounter(el, target, duration) {
    const start = performance.now();
    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.round(easeOutQuart(progress) * target);
      el.textContent = value;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        document.querySelectorAll('.stat__number[data-target]').forEach(function (el) {
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCounter(el, target, 1800);
        });
        statsObserver.disconnect();
      }
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector('.hero__stats');
  if (heroStats) { statsObserver.observe(heroStats); }

  /* ── Technology tabs ──────────────────────────────────────── */
  const tabs   = document.querySelectorAll('.tech__tab');
  const panels = document.querySelectorAll('.tech__panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.getAttribute('data-tab');

      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(function (p) { p.classList.remove('active'); });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panel = document.getElementById('tab-' + target);
      if (panel) { panel.classList.add('active'); }
    });
  });

  /* ── Terminal typing animation ────────────────────────────── */
  const terminalLines = document.querySelectorAll('.terminal__line');
  let terminalStarted  = false;

  function runTerminalAnimation() {
    terminalLines.forEach(function (line, i) {
      setTimeout(function () {
        line.classList.add('show');
      }, i * 320);
    });
  }

  const terminalObserver = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && !terminalStarted) {
        terminalStarted = true;
        runTerminalAnimation();
        terminalObserver.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  const terminal = document.querySelector('.about__terminal');
  if (terminal) { terminalObserver.observe(terminal); }

  /* ── Testimonial slider ───────────────────────────────────── */
  const slider = document.getElementById('testimonialsSlider');
  const dots   = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');

  if (slider) {
    let current    = 0;
    const total    = document.querySelectorAll('.testimonial-card').length;
    let autoplayId = null;

    function goTo(index) {
      current = (index + total) % total;
      slider.style.transform = 'translateX(-' + current * 100 + '%)';
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }

    function startAutoplay() {
      autoplayId = setInterval(function () {
        goTo(current + 1);
      }, 5500);
    }

    function stopAutoplay() {
      clearInterval(autoplayId);
    }

    prevBtn.addEventListener('click', function () {
      stopAutoplay();
      goTo(current - 1);
      startAutoplay();
    });

    nextBtn.addEventListener('click', function () {
      stopAutoplay();
      goTo(current + 1);
      startAutoplay();
    });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        stopAutoplay();
        goTo(parseInt(dot.getAttribute('data-index'), 10));
        startAutoplay();
      });
    });

    // Touch/swipe support
    let touchStartX = 0;
    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) {
        stopAutoplay();
        goTo(dx < 0 ? current + 1 : current - 1);
        startAutoplay();
      }
    }, { passive: true });

    startAutoplay();
  }

  /* ── Contact form validation ──────────────────────────────── */
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field && error) {
      field.classList.toggle('error', !!message);
      error.textContent = message || '';
    }
  }

  function clearErrors() {
    ['name', 'company', 'email', 'service', 'message'].forEach(function (id) {
      const field = document.getElementById(id);
      const error = document.getElementById(id + 'Error');
      if (field) { field.classList.remove('error'); }
      if (error) { error.textContent = ''; }
    });
  }

  function validateForm() {
    let valid = true;
    clearErrors();

    const name    = document.getElementById('name');
    const company = document.getElementById('company');
    const email   = document.getElementById('email');
    const service = document.getElementById('service');
    const message = document.getElementById('message');

    if (!name || name.value.trim().length < 2) {
      setFieldError('name', 'nameError', 'Ingresa tu nombre completo.');
      valid = false;
    }
    if (!company || company.value.trim().length < 2) {
      setFieldError('company', 'companyError', 'Ingresa el nombre de tu empresa.');
      valid = false;
    }
    if (!email || !validateEmail(email.value.trim())) {
      setFieldError('email', 'emailError', 'Ingresa un email válido.');
      valid = false;
    }
    if (!service || !service.value) {
      setFieldError('service', 'serviceError', 'Selecciona un servicio.');
      valid = false;
    }
    if (!message || message.value.trim().length < 20) {
      setFieldError('message', 'messageError', 'El mensaje debe tener al menos 20 caracteres.');
      valid = false;
    }

    return valid;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm()) { return; }

      // Simulate async submission
      const btnText   = submitBtn.querySelector('.btn__text');
      const btnLoader = submitBtn.querySelector('.btn__loader');

      submitBtn.disabled = true;
      if (btnText)   { btnText.hidden   = true; }
      if (btnLoader) { btnLoader.hidden = false; }

      setTimeout(function () {
        submitBtn.disabled = false;
        if (btnText)   { btnText.hidden   = false; }
        if (btnLoader) { btnLoader.hidden = true; }
        form.reset();
        clearErrors();
        if (formSuccess) { formSuccess.hidden = false; }

        setTimeout(function () {
          if (formSuccess) { formSuccess.hidden = true; }
        }, 6000);
      }, 1800);
    });

    // Live validation on blur
    ['name', 'company', 'email', 'service', 'message'].forEach(function (id) {
      const field = document.getElementById(id);
      if (field) {
        field.addEventListener('blur', function () {
          validateForm();
        });
      }
    });
  }

  /* ── Particle background (hero) ───────────────────────────── */
  const canvas = document.createElement('canvas');
  const particlesContainer = document.getElementById('particles');

  if (particlesContainer) {
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    particlesContainer.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resizeCanvas() {
      canvas.width  = particlesContainer.offsetWidth;
      canvas.height = particlesContainer.offsetHeight;
    }

    function createParticle() {
      return {
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        r:    Math.random() * 1.5 + 0.5,
        vx:   (Math.random() - 0.5) * 0.25,
        vy:   (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.4 + 0.1
      };
    }

    function initParticles() {
      const count = Math.floor((canvas.width * canvas.height) / 18000);
      particles = Array.from({ length: count }, createParticle);
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99,102,241,' + p.alpha + ')';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) { p.x = canvas.width; }
        if (p.x > canvas.width) { p.x = 0; }
        if (p.y < 0) { p.y = canvas.height; }
        if (p.y > canvas.height) { p.y = 0; }
      });
      animId = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    initParticles();
    drawParticles();

    const resizeObserver = new ResizeObserver(function () {
      cancelAnimationFrame(animId);
      resizeCanvas();
      initParticles();
      drawParticles();
    });
    resizeObserver.observe(particlesContainer);
  }

  /* ── Smooth scroll for all anchor links ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 68;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

})();
