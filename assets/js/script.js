/* ============================================================
   PETAL / HEART PARTICLE ANIMATION
   ============================================================ */
const canvas = document.getElementById('petalCanvas');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const SYMBOLS  = ['🌸', '🌺', '❤️', '🌹', '💕', '✿', '❀'];
const PARTICLES = [];
const COUNT    = 26;

class Petal {
  constructor() { this.reset(true); }

  reset(init = false) {
    this.x         = Math.random() * canvas.width;
    this.y         = init ? Math.random() * canvas.height : -40;
    this.size      = 14 + Math.random() * 18;
    this.speedY    = 0.55 + Math.random() * 1.1;
    this.speedX    = (Math.random() - 0.5) * 0.7;
    this.rot       = Math.random() * 360;
    this.rotSpeed  = (Math.random() - 0.5) * 1.4;
    this.symbol    = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    this.opacity   = 0.45 + Math.random() * 0.5;
    this.wobble    = Math.random() * Math.PI * 2;
    this.wobbleSpd = 0.02 + Math.random() * 0.03;
  }

  update() {
    this.wobble += this.wobbleSpd;
    this.x += this.speedX + Math.sin(this.wobble) * 0.55;
    this.y += this.speedY;
    this.rot += this.rotSpeed;
    if (this.y > canvas.height + 50) this.reset();
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rot * Math.PI) / 180);
    ctx.font = `${this.size}px serif`;
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.symbol, 0, 0);
    ctx.restore();
  }
}

for (let i = 0; i < COUNT; i++) PARTICLES.push(new Petal());

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  PARTICLES.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animatePetals);
}
animatePetals();


/* ============================================================
   HERO BACKGROUND CROSSFADE
   ============================================================ */
const heroBgs  = document.querySelectorAll('.hero-bg-img');
let   currentBg = 0;

setInterval(() => {
  heroBgs[currentBg].classList.remove('active');
  currentBg = (currentBg + 1) % heroBgs.length;
  heroBgs[currentBg].classList.add('active');
}, 5000);


/* ============================================================
   SCROLL REVEAL (Intersection Observer)
   ============================================================ */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

reveals.forEach((el, i) => {
  el.dataset.delay = i % 6;
  revealObserver.observe(el);
});


/* ============================================================
   LIGHTBOX  (gallery has 4 photos: photo3, photo4, photo6, photo7)
   ============================================================ */
const galleryImages = Array.from(
  document.querySelectorAll('.masonry-item img')
).map(img => img.src);

const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');
const lbCounter = document.getElementById('lbCounter');
let   lbCurrent = 0;

function openLightbox(index) {
  lbCurrent = index;
  lbImg.src = galleryImages[lbCurrent];
  lbCounter.textContent = `${lbCurrent + 1} / ${galleryImages.length}`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function showLbImage(index) {
  lbCurrent = (index + galleryImages.length) % galleryImages.length;
  lbImg.style.opacity = '0';
  setTimeout(() => {
    lbImg.src = galleryImages[lbCurrent];
    lbImg.style.opacity = '1';
    lbCounter.textContent = `${lbCurrent + 1} / ${galleryImages.length}`;
  }, 180);
}

lbImg.style.transition = 'opacity 0.18s';

document.querySelectorAll('.masonry-item').forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click',  () => showLbImage(lbCurrent - 1));
lbNext.addEventListener('click',  () => showLbImage(lbCurrent + 1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  showLbImage(lbCurrent - 1);
  if (e.key === 'ArrowRight') showLbImage(lbCurrent + 1);
  if (e.key === 'Escape')     closeLightbox();
});


/* ============================================================
   GALLERY — subtle 3-D tilt on hover
   ============================================================ */
document.querySelectorAll('.masonry-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
    item.style.transform =
      `perspective(600px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-6px) scale(1.015)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});
