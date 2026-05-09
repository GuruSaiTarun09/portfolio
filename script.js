document.addEventListener('DOMContentLoaded', () => {

  // ===== Particle Background =====
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + .5;
      this.speedX = (Math.random() - .5) * .4;
      this.speedY = (Math.random() - .5) * .4;
      this.opacity = Math.random() * .5 + .1;
      this.color = ['#ff6b6b','#4ecdc4','#a855f7','#f7b733'][Math.floor(Math.random()*4)];
    }
    update() {
      this.x += this.speedX; this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
      ctx.fillStyle = this.color; ctx.globalAlpha = this.opacity; ctx.fill(); ctx.globalAlpha = 1;
    }
  }
  for (let i = 0; i < 80; i++) particles.push(new Particle());
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(78,205,196,${.08*(1-dist/120)})`;
          ctx.lineWidth = .5; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ===== Custom Cursor =====
  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (dot && outline && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0, outX = 0, outY = 0;
    document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
    function animateCursor() {
      outX += (mouseX - outX) * .12; outY += (mouseY - outY) * .12;
      dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px';
      dot.style.transform = 'translate(-50%,-50%)';
      outline.style.left = outX + 'px'; outline.style.top = outY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
    document.querySelectorAll('a, button, .skill-card, .project-card, .contact-item').forEach(el => {
      el.addEventListener('mouseenter', () => { outline.style.transform = 'translate(-50%,-50%) scale(1.6)'; outline.style.borderColor = '#ff6b6b'; });
      el.addEventListener('mouseleave', () => { outline.style.transform = 'translate(-50%,-50%) scale(1)'; outline.style.borderColor = '#4ecdc4'; });
    });
  }

  // ===== Navbar Scroll =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== Mobile Nav Toggle =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => { navToggle.classList.remove('active'); navLinks.classList.remove('open'); });
  });

  // ===== Active Nav on Scroll =====
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link[data-section]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinksAll.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  });

  // ===== Typing Effect =====
  const roles = ['Front End Developer', 'HTML5 / CSS3 / JavaScript', 'B.Sc Computer Science Graduate', 'Bootstrap & Angular Enthusiast'];
  const typingEl = document.getElementById('typingText');
  let roleIdx = 0, charIdx = 0, isDeleting = false;
  function typeEffect() {
    const currentRole = roles[roleIdx];
    typingEl.textContent = currentRole.substring(0, charIdx);
    if (!isDeleting) {
      charIdx++;
      if (charIdx > currentRole.length) { isDeleting = true; setTimeout(typeEffect, 2000); return; }
    } else {
      charIdx--;
      if (charIdx === 0) { isDeleting = false; roleIdx = (roleIdx + 1) % roles.length; }
    }
    setTimeout(typeEffect, isDeleting ? 40 : 80);
  }
  typeEffect();

  // ===== Counter Animation =====
  function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = Math.ceil(current);
      }, 30);
    });
  }

  // ===== Scroll Reveal =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Animate skill bars
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal], .timeline-item').forEach(el => revealObserver.observe(el));

  // Counter observer
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounters(); statsObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ===== Contact Form =====
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      btn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
      btn.style.background = 'linear-gradient(135deg, #4ecdc4, #28c840)';
      setTimeout(() => {
        btn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

  // ===== Smooth Scroll =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
});
