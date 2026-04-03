/* ═══════════════════════════════════════════
   AKASH DHANAWATE PORTFOLIO — script.js
   All interactions, animations & canvas
   ═══════════════════════════════════════════ */

'use strict';

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    // Trigger hero animations
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
    initCounters();
    initCanvas();
  }, 1900);
});

// /* ── CUSTOM CURSOR ── */
// const cursor = document.getElementById('cursor');
// const follower = document.getElementById('cursorFollower');
// let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

// document.addEventListener('mousemove', e => {
//   mouseX = e.clientX;
//   mouseY = e.clientY;
//   cursor.style.left = mouseX + 'px';
//   cursor.style.top = mouseY + 'px';
// });

// function animateFollower() {
//   followerX += (mouseX - followerX) * 0.1;
//   followerY += (mouseY - followerY) * 0.1;
//   follower.style.left = followerX + 'px';
//   follower.style.top = followerY + 'px';
//   requestAnimationFrame(animateFollower);
// }
// animateFollower();

// Hover effect on interactive elements
document.querySelectorAll('a, button, .proj-card, .skill-pill, .exp-trigger, .ach-item .hero').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  navbar.classList.toggle('scrolled', current > 20);
  // Highlight active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    if (current >= top && current < bottom) {
      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (active) active.classList.add('active');
    }
  });
  lastScroll = current;
}, { passive: true });

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-up, .reveal-right').forEach(el => revealObserver.observe(el));

/* ── SKILL PILLS — animate fill bars on enter ── */
const pillsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-pill').forEach((pill, i) => {
        const level = pill.dataset.level;
        const fill = pill.querySelector('.pill-fill');
        setTimeout(() => {
          fill.style.width = level + '%';
        }, i * 80);
      });
      pillsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-category').forEach(cat => pillsObserver.observe(cat));

/* ── COUNTER ANIMATION ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();
  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.round(easeOutQuart(progress) * target);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target + suffix + (target >= 4 && suffix === 'k' ? '' : '');
  }
  requestAnimationFrame(tick);
}

function initCounters() {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.hstat-num[data-count]').forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  const statsBar = document.querySelector('.hero-stats');
  if (statsBar) counterObserver.observe(statsBar);

  // Also trigger immediately if already visible
  document.querySelectorAll('.hstat-num[data-count]').forEach(el => {
    if (el.textContent === '0') animateCounter(el);
  });
}

/* ── EXPERIENCE ACCORDION ── */
const expItems = document.querySelectorAll('.exp-item');
expItems.forEach(item => {
  item.querySelector('.exp-trigger').addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    expItems.forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

/* ── PROJECTS HORIZONTAL ACCORDION ── */
const projCards = document.querySelectorAll('.proj-card');
projCards.forEach(card => {
  card.addEventListener('click', () => {
    projCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
  // Keyboard accessibility
  card.setAttribute('tabindex', '0');
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// Touch/mobile — also activate on focus
projCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    if (window.innerWidth > 860) {
      projCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    }
  });
});

/* ── SMOOTH SCROLL for anchors ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── TILT effect on avatar card ── */
const avatarCard = document.querySelector('.avatar-card');
if (avatarCard) {
  const wrap = avatarCard.closest('.hero-right');
  if (wrap) {
    wrap.addEventListener('mousemove', e => {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      avatarCard.style.transform = `translate(-50%, -50%) translateY(var(--float-y, 0px)) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    wrap.addEventListener('mouseleave', () => {
      avatarCard.style.transform = '';
    });
  }
}

/* ── ABOUT section monogram shimmer on hover ── */
const aboutImg = document.querySelector('.about-img-placeholder');
if (aboutImg) {
  aboutImg.addEventListener('mousemove', e => {
    const rect = aboutImg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    aboutImg.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(79,142,247,.22) 0%, rgba(52,211,153,.10) 40%, transparent 70%)`;
  });
  aboutImg.addEventListener('mouseleave', () => {
    aboutImg.style.background = '';
  });
}

/* ── ACHIEVEMENTS marquee — pause on hover (CSS handles it) ── */

/* ── Set CSS custom property for project cards color ── */
projCards.forEach(card => {
  const color = card.dataset.color;
  if (color) card.style.setProperty('--data-color', color);
});

/* ── Staggered entrance for pills ── */
document.querySelectorAll('.skill-pill').forEach((pill, i) => {
  pill.style.animationDelay = `${i * 0.05}s`;
  pill.style.opacity = '0';
  pill.style.animation = `pill-in .5s ${i * 0.05}s var(--bounce, cubic-bezier(.34,1.56,.64,1)) forwards`;
});

// Inject pill keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes pill-in {
    from { opacity: 0; transform: translateY(20px) scale(.9); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
`;
document.head.appendChild(style);

// But only animate when in view
const pillsSection = document.querySelector('.skills-section');
if (pillsSection) {
  const pillsSectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Pills already have animation via style injection
        pillsSectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  pillsSectionObserver.observe(pillsSection);
}

/* ── TYPING effect for hero tag ── */
const heroTag = document.querySelector('.hero-tag');
if (heroTag) {
  const text = heroTag.textContent;
  heroTag.textContent = '';
  let idx = 0;
  function typeNext() {
    if (idx < text.length) {
      heroTag.textContent += text[idx++];
      setTimeout(typeNext, 40);
    }
  }
  // Start after loader
  setTimeout(typeNext, 2100);
}

console.log('%c Akash Dhanawate Portfolio 🚀 ', 'background:#4f8ef7;color:white;font-size:14px;padding:6px 12px;border-radius:6px;font-family:monospace;');
console.log('%c Built with passion from Dhule → Google 🌏 ', 'color:#34d399;font-family:monospace;font-size:12px;');