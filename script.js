/* ================================================================
   script.js — Chaitanya Solanki Portfolio Interactions
   ================================================================ */

// ── CUSTOM CURSOR (canvas-resize for browser compatibility) ───────
(function applyCursor() {
  const SIZE = 64; // final cursor size in px
  // tip of the incense stick is near top-left of the image
  const HOTSPOT_X = 4;
  const HOTSPOT_Y = 4;
  const img = new Image();
  img.src = "mouse cursor/ChatGPT Image Sep 13, 2026, 11_20_01 AM.png";
  img.onload = function () {
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, SIZE, SIZE);
    const dataURL = canvas.toDataURL('image/png');
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        cursor: url("${dataURL}") ${HOTSPOT_X} ${HOTSPOT_Y}, auto !important;
      }
    `;
    document.head.appendChild(style);
  };
})();


// ── NAV SCROLL STATE ──────────────────────────────────────────────
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ── SCROLL REVEAL ─────────────────────────────────────────────────
const revealTargets = document.querySelectorAll(
  '.work-card, .motion-card, .video-card, .about-inner, .contact-form, .skill-chip'
);
revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// ── CONTACT FORM ──────────────────────────────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('contact-success');
  form.style.display = 'none';
  successMsg.style.display = 'block';
  successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ── VIDEO POSTER FALLBACK — prevent layout jump ───────────────────
document.querySelectorAll('.video-player').forEach((video) => {
  video.addEventListener('loadedmetadata', () => {
    video.currentTime = 0.5;
  });
});

// ── ASSET STRIP PAUSE ON HOVER (handled via CSS :hover) ──────────
// animation-play-state: paused is set directly in CSS on .asset-strip-track:hover

// ── WORK CARD — subtle tilt on mousemove ─────────────────────────
document.querySelectorAll('.work-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translate(-3px, -3px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease, box-shadow 0.25s';
    setTimeout(() => { card.style.transition = ''; }, 400);
  });
});

// ── SMOOTH ANCHOR SCROLL WITH OFFSET ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── DECORATIVE STARS CURSOR TRAIL (subtle) ───────────────────────
const symbols = ['✦', '★', '◆', '✿'];
let trailTimeout;
document.addEventListener('mousemove', (e) => {
  clearTimeout(trailTimeout);
  trailTimeout = setTimeout(() => {
    const el = document.createElement('span');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      position: fixed;
      left: ${e.clientX - 6}px;
      top: ${e.clientY - 6}px;
      font-size: 12px;
      color: #CA1B22;
      pointer-events: none;
      z-index: 9998;
      animation: trail-fade 0.6s ease forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 600);
  }, 30);
});

// inject trail keyframes once
const trailStyle = document.createElement('style');
trailStyle.textContent = `
  @keyframes trail-fade {
    from { opacity: 1; transform: translateY(0) scale(1); }
    to   { opacity: 0; transform: translateY(-20px) scale(0.5); }
  }
`;
document.head.appendChild(trailStyle);
