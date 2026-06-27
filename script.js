/* ── Navbar scroll effect ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Scroll reveal (IntersectionObserver) ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* ── GSAP Hero entrance ── */
gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
tl.from('#hero-badge',  { opacity: 0, y: 20, duration: 0.6, delay: 0.2 })
  .from('#hero-title',  { opacity: 0, y: 40, duration: 0.8 }, '-=0.3')
  .from('#hero-desc',   { opacity: 0, y: 25, duration: 0.6 }, '-=0.5')
  .from('#hero-cta',    { opacity: 0, y: 20, duration: 0.5 }, '-=0.4')
  .from('#hero-stats',  { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
  .from('#hero-visual', { opacity: 0, x: 40, duration: 0.9 }, '-=0.7');

/* ── Counter animation for stats ── */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(step);
}

/* Observe the stats section */
const statsSection = document.querySelector('#hero-stats');
if (statsSection) {
  const statObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const nums = statsSection.querySelectorAll('.text-3xl');
      animateCounter(nums[0], 12, '+');
      statObserver.disconnect();
    }
  }, { threshold: 0.5 });
  statObserver.observe(statsSection);
}

/* ── GSAP ScrollTrigger for service cards ── */
gsap.utils.toArray('.service-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: card, start: 'top 88%' },
    opacity: 0,
    y: 40,
    duration: 0.65,
    delay: (i % 3) * 0.1,
    ease: 'power2.out',
  });
});

/* ── GSAP project card stagger ── */
gsap.utils.toArray('.project-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: card, start: 'top 88%' },
    opacity: 0,
    y: 50,
    duration: 0.7,
    delay: (i % 2) * 0.15,
    ease: 'power2.out',
  });
});

/* ── Testimonial scroll animation ── */
gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: card, start: 'top 90%' },
    opacity: 0,
    y: 30,
    duration: 0.6,
    delay: (i % 3) * 0.1,
    ease: 'power2.out',
  });
});

/* ── Pricing card animation ── */
gsap.utils.toArray('.pricing-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: card, start: 'top 88%' },
    opacity: 0,
    y: 40,
    scale: 0.97,
    duration: 0.65,
    delay: i * 0.12,
    ease: 'power2.out',
  });
});

/* ── Cursor glow effect ── */
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9999;
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%);
  border-radius: 50%; transform: translate(-50%, -50%);
  transition: opacity 0.3s; opacity: 0;
`;
document.body.appendChild(glow);
document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
  glow.style.opacity = '1';
});
document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });

/* ── Magnetic button effect ── */
document.querySelectorAll('.btn-primary, .pc-btn.primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    btn.style.transform = `translate(${x}px, ${y}px) translateY(-2px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* ── Smooth active nav highlighting ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'text-white',
          link.getAttribute('href') === '#' + entry.target.id
        );
        link.classList.toggle(
          'text-white/70',
          link.getAttribute('href') !== '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

/* ── Contact form submit ── */
function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const btn = form.querySelector('button[type="submit"]');

  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    form.classList.add('hidden');
    success.classList.remove('hidden');
  }, 1200);
}

/* ── Page load progress bar ── */
const bar = document.createElement('div');
bar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 2px; z-index: 99999;
  background: linear-gradient(90deg, #6c63ff, #a78bfa);
  transition: width 0.3s ease, opacity 0.3s ease;
  width: 0%; opacity: 1;
`;
document.body.prepend(bar);
let width = 0;
const interval = setInterval(() => {
  width += Math.random() * 15;
  if (width > 90) { clearInterval(interval); width = 90; }
  bar.style.width = width + '%';
}, 150);
window.addEventListener('load', () => {
  clearInterval(interval);
  bar.style.width = '100%';
  setTimeout(() => { bar.style.opacity = '0'; }, 400);
});
