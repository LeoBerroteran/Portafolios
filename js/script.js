document.addEventListener('DOMContentLoaded', function () {

  /* ========================================
     1. THEME TOGGLE
  ======================================== */
  var toggle = document.getElementById('theme-toggle');
  var html = document.documentElement;

  var currentTheme = localStorage.getItem('theme');
  if (currentTheme) {
    html.setAttribute('data-theme', currentTheme);
    toggle.querySelector('.theme-icon').innerHTML = currentTheme === 'dark' ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
  }

  toggle.addEventListener('click', function () {
    var theme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', theme);
    toggle.querySelector('.theme-icon').innerHTML = theme === 'dark' ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
    localStorage.setItem('theme', theme);
  });

  /* ========================================
     2. SCROLL PROGRESS BAR
  ======================================== */
  var progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    });
  }

  /* ========================================
     3. CUSTOM CURSOR
  ======================================== */
  var cursorDot = document.getElementById('cursor-dot');
  var cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    var mouseX = 0;
    var mouseY = 0;
    var ringX = 0;
    var ringY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    var hoverTargets = document.querySelectorAll('a, button, .tarjeta, .skill, .btn');
    hoverTargets.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursorDot.classList.add('hover');
        cursorRing.classList.add('hover');
      });
      el.addEventListener('mouseleave', function () {
        cursorDot.classList.remove('hover');
        cursorRing.classList.remove('hover');
      });
    });

    document.addEventListener('mouseleave', function () {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  } else {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
  }

  /* ========================================
     4. NAV SCROLL EFFECT
  ======================================== */
  var nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 80) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }

  /* ========================================
     5. HERO PARTICLES CANVAS
  ======================================== */
  var canvas = document.getElementById('hero-particles');
  if (canvas) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var particleCount = 60;

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.2,
        hue: Math.random() > 0.5 ? 239 : 330
      };
    }

    for (var i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(function (p) {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'hsla(' + p.hue + ', 80%, 65%, ' + p.opacity + ')';
        ctx.fill();
      });

      for (var a = 0; a < particles.length; a++) {
        for (var b = a + 1; b < particles.length; b++) {
          var dx = particles[a].x - particles[b].x;
          var dy = particles[a].y - particles[b].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            var lineOpacity = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.strokeStyle = 'hsla(239, 80%, 65%, ' + lineOpacity + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  /* ========================================
     6. SKILL BARS - CSS-only activation
     (works even without GSAP)
  ======================================== */
  function activateSkillBars() {
    document.querySelectorAll('.skill-fill').forEach(function (fill) {
      fill.classList.add('active');
    });
  }

  // Use IntersectionObserver for skill bars (no GSAP needed)
  var skillsSection = document.getElementById('habilidades');
  if (skillsSection && 'IntersectionObserver' in window) {
    var skillObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setTimeout(activateSkillBars, 300);
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    skillObserver.observe(skillsSection);
  } else {
    // Fallback: just activate immediately
    activateSkillBars();
  }

  /* ========================================
     7. CSS SCROLL ANIMATIONS (no GSAP needed)
     Uses IntersectionObserver to add .visible
  ======================================== */
  var animatedElements = document.querySelectorAll('.animate-on-scroll');
  if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
    var scrollObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(function (el) {
      scrollObserver.observe(el);
    });
  } else {
    // Fallback: show everything
    animatedElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ========================================
     8. GSAP ANIMATIONS (enhancement only)
     Everything is already visible. GSAP just
     adds polish. If GSAP fails, nothing breaks.
  ======================================== */
  if (typeof gsap === 'undefined') {
    console.info('GSAP no disponible – usando animaciones CSS.');
    return;
  }

  try {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  } catch (e) {
    console.warn('GSAP plugins no disponibles:', e);
    return;
  }

  /* --- Nav entrance --- */
  gsap.from('nav', {
    duration: 1,
    y: -80,
    opacity: 0,
    ease: 'power3.out',
    delay: 0.2,
    clearProps: 'all'
  });

  /* --- Hero timeline --- */
  var heroTl = gsap.timeline({ delay: 0.5 });

  heroTl
    .from('.profile-img', {
      duration: 1,
      scale: 0.5,
      opacity: 0,
      ease: 'back.out(1.7)',
      clearProps: 'all'
    })
    .from('.hero-badge', {
      duration: 0.6,
      y: 20,
      opacity: 0,
      ease: 'power2.out',
      clearProps: 'all'
    }, '-=0.4')
    .from('.hero-content h1', {
      duration: 0.9,
      y: 50,
      opacity: 0,
      ease: 'power3.out',
      clearProps: 'all'
    }, '-=0.3')
    .from('.hero-content h2', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power2.out',
      clearProps: 'all'
    }, '-=0.5')
    .from('#hero-description', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power2.out',
      clearProps: 'all'
    }, '-=0.5')
    .from('.hero-cta .btn', {
      duration: 0.7,
      y: 30,
      opacity: 0,
      stagger: 0.15,
      ease: 'power2.out',
      clearProps: 'all'
    }, '-=0.4')
    .from('.scroll-indicator', {
      duration: 0.8,
      y: 20,
      opacity: 0,
      ease: 'power2.out',
      clearProps: 'all'
    }, '-=0.3');

  /* --- Section headers --- */
  gsap.utils.toArray('.section-header').forEach(function (header) {
    var children = header.children;
    gsap.from(children, {
      y: 30,
      opacity: 0,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  /* --- Project cards --- */
  var tarjetas = gsap.utils.toArray('.tarjeta');
  if (tarjetas.length > 0) {
    gsap.from(tarjetas, {
      y: 50,
      opacity: 0,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: '.proyectos-grid',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  }

  /* --- Skills --- */
  var skillCards = gsap.utils.toArray('.skill');
  if (skillCards.length > 0) {
    gsap.from(skillCards, {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: '.skills-container',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  }

  /* --- Contact form --- */
  var formGroups = gsap.utils.toArray('.form-group');
  if (formGroups.length > 0) {
    gsap.from(formGroups, {
      x: -30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: '#contact-form',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    gsap.from('.btn-submit', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: '#contact-form',
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    });
  }

  /* --- Social links --- */
  var socialLinks = gsap.utils.toArray('.red-social');
  if (socialLinks.length > 0) {
    gsap.from(socialLinks, {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: '.redes',
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  }

  /* --- Footer --- */
  gsap.from('.footer-content', {
    y: 20,
    opacity: 0,
    duration: 0.7,
    ease: 'power2.out',
    clearProps: 'all',
    scrollTrigger: {
      trigger: 'footer',
      start: 'top 95%',
      toggleActions: 'play none none none'
    }
  });

  /* --- Parallax on hero orbs --- */
  gsap.utils.toArray('.orb').forEach(function (orb, i) {
    gsap.to(orb, {
      y: (i + 1) * 50,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  });

  /* --- Smooth scroll nav --- */
  document.querySelectorAll('.nav-links a, .hero-cta .btn').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
          gsap.to(window, {
            duration: 1,
            scrollTo: { y: target, offsetY: 80 },
            ease: 'power3.inOut'
          });
        }
      }
    });
  });

  /* --- Magnetic hover on primary buttons --- */
  document.querySelectorAll('.btn-primary').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { duration: 0.3, x: x * 0.15, y: y * 0.15, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { duration: 0.5, x: 0, y: 0, ease: 'elastic.out(1, 0.4)' });
    });
  });

  /* --- Card tilt on hover --- */
  tarjetas.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        duration: 0.4,
        rotationY: x * 8,
        rotationX: -y * 8,
        transformPerspective: 800,
        ease: 'power2.out'
      });
    });
    card.addEventListener('mouseleave', function () {
      gsap.to(card, {
        duration: 0.6,
        rotationY: 0,
        rotationX: 0,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });
});