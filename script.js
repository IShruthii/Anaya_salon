/* ═══════════════════════════════════════════════════════════
   MAISON ÉLITE — Premium JavaScript
   GSAP + ScrollTrigger powered interactions
═══════════════════════════════════════════════════════════ */
'use strict';

gsap.registerPlugin(ScrollTrigger);

/* ─── 1. LOADER ─────────────────────────────────────────── */
const initLoader = () => {
  const loader = document.getElementById('loader');
  document.body.classList.add('loading');

  gsap.timeline({
    onComplete() {
      gsap.to(loader, {
        yPercent: -100, duration: 0.9, ease: 'power3.in',
        onComplete: () => {
          loader.style.display = 'none';
          document.body.classList.remove('loading');
          initHero();
        }
      });
    }
  })
  .to('.loader__fill', { width: '100%', duration: 1.8, ease: 'power2.inOut' }, 0)
  .to('.loader__sub',  { opacity: 1, y: 0, duration: 0.6 }, 0.7);
};

/* ─── 2. CURSOR ─────────────────────────────────────────── */
const initCursor = () => {
  const dot  = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    gsap.to(dot, { x: mx, y: my, duration: 0.08, ease: 'none' });
  });

  const followRing = () => {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    gsap.set(ring, { x: rx, y: ry });
    requestAnimationFrame(followRing);
  };
  followRing();

  document.querySelectorAll('a, button, .gallery__item, .service-card, .expert-card, .why-card, .transform-card__slider').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('expand'));
    el.addEventListener('mouseleave', () => ring.classList.remove('expand'));
  });
};

/* ─── 3. NAVBAR ─────────────────────────────────────────── */
const initNav = () => {
  const nav     = document.getElementById('nav');
  const burger  = document.getElementById('navBurger');
  const mobile  = document.getElementById('navMobile');
  const mLinks  = document.querySelectorAll('.nav__mobile-link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });

  mLinks.forEach(l => l.addEventListener('click', () => {
    mobile.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));
};

/* ─── 4. HERO ───────────────────────────────────────────── */
const initHero = () => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo('.hero__h1-line', { yPercent: 110, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.2 })
    .to('.hero__badge',   { opacity: 1, y: 0, duration: 0.7 }, '-=0.6')
    .to('.hero__sub',     { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
    .to('.hero__actions', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
    .to('.hero__trust',   { opacity: 1, y: 0, duration: 0.6 }, '-=0.4');
};

/* ─── 5. HERO PARALLAX ──────────────────────────────────── */
const initHeroParallax = () => {
  const bg   = document.querySelector('.hero__bg-img');
  const deco = document.querySelector('.hero__deco');

  if (!bg) return;

  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    gsap.to(bg,   { x: x * -18, y: y * -12, duration: 1.8, ease: 'power2.out' });
    gsap.to(deco, { x: x *  22, y: y *  16, duration: 2.2, ease: 'power2.out' });
  });

  // scroll parallax
  gsap.to('.hero__bg-img', {
    yPercent: 22, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });
};

/* ─── 6. PARTICLES ──────────────────────────────────────── */
const createParticles = (containerId, count) => {
  const c = document.getElementById(containerId);
  if (!c) return;
  const colors = ['rgba(249,228,228,0.8)','rgba(212,131,143,0.6)','rgba(232,223,240,0.7)','rgba(201,149,108,0.5)','rgba(255,255,255,0.7)'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = Math.random() * 7 + 2;
    Object.assign(p.style, {
      width: s + 'px', height: s + 'px',
      background: colors[Math.floor(Math.random() * colors.length)],
      left: Math.random() * 100 + '%',
      animationDuration: (Math.random() * 14 + 8) + 's',
      animationDelay: -(Math.random() * 12) + 's',
      boxShadow: `0 0 ${s*2}px ${colors[0]}`
    });
    c.appendChild(p);
  }
};

/* ─── 7. MAGNETIC BUTTONS ───────────────────────────────── */
const initMagnetic = () => {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width  / 2;
      const y = e.clientY - r.top  - r.height / 2;
      gsap.to(el, { x: x * 0.28, y: y * 0.28, duration: 0.4, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    });
  });
};

/* ─── 8. SCROLL ANIMATIONS ──────────────────────────────── */
const initScrollAnims = () => {

  // Section headers
  gsap.utils.toArray('.section-header').forEach(h => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 84%', once: true } });
    tl.fromTo(h.querySelector('.eyebrow'),       { opacity:0, y:20 }, { opacity:1, y:0, duration:0.6, ease:'power2.out' })
      .fromTo(h.querySelector('.section-title'), { opacity:0, y:36 }, { opacity:1, y:0, duration:0.9, ease:'power3.out' }, '-=0.3')
    if (h.querySelector('.section-sub'))
      tl.fromTo(h.querySelector('.section-sub'), { opacity:0, y:20 }, { opacity:1, y:0, duration:0.6, ease:'power2.out' }, '-=0.4');
  });

  // Experience items
  gsap.fromTo('.exp-item', { opacity:0, y:50, scale:0.97 }, {
    opacity:1, y:0, scale:1, duration:0.9, stagger:0.12, ease:'power3.out',
    scrollTrigger: { trigger:'.experience__grid', start:'top 80%', once:true }
  });

  // Service cards
  gsap.fromTo('.service-card', { opacity:0, y:50 }, {
    opacity:1, y:0, duration:0.8, stagger:0.1, ease:'power3.out',
    scrollTrigger: { trigger:'.services__grid', start:'top 80%', once:true }
  });

  // Transform cards
  gsap.fromTo('.transform-card', { opacity:0, x:-40 }, {
    opacity:1, x:0, duration:0.9, stagger:0.15, ease:'power3.out',
    scrollTrigger: { trigger:'.transforms__grid', start:'top 80%', once:true }
  });

  // Why cards
  gsap.fromTo('.why-card', { opacity:0, y:40 }, {
    opacity:1, y:0, duration:0.7, stagger:0.1, ease:'power3.out',
    scrollTrigger: { trigger:'.why__grid', start:'top 82%', once:true }
  });

  // Expert cards
  gsap.fromTo('.expert-card', { opacity:0, y:50 }, {
    opacity:1, y:0, duration:0.8, stagger:0.12, ease:'power3.out',
    scrollTrigger: { trigger:'.experts__grid', start:'top 80%', once:true }
  });

  // Gallery items
  gsap.fromTo('.gallery__item', { opacity:0, scale:0.94 }, {
    opacity:1, scale:1, duration:0.7, stagger:0.07, ease:'power3.out',
    scrollTrigger: { trigger:'.gallery__masonry', start:'top 82%', once:true }
  });

  // Parallax quote text
  gsap.fromTo('.parallax-quote__text', { opacity:0, y:50 }, {
    opacity:1, y:0, duration:1.1, ease:'power3.out',
    scrollTrigger: { trigger:'.parallax-quote', start:'top 70%', once:true }
  });
  gsap.fromTo('.parallax-quote__content > p', { opacity:0 }, {
    opacity:1, duration:0.8, delay:0.5, ease:'power2.out',
    scrollTrigger: { trigger:'.parallax-quote', start:'top 70%', once:true }
  });

  // Booking CTA
  gsap.fromTo('.booking-cta__content', { opacity:0, y:50 }, {
    opacity:1, y:0, duration:1, ease:'power3.out',
    scrollTrigger: { trigger:'.booking-cta', start:'top 75%', once:true }
  });

  // Contact
  gsap.fromTo('.contact__info', { opacity:0, x:-40 }, {
    opacity:1, x:0, duration:0.9, ease:'power3.out',
    scrollTrigger: { trigger:'.contact__grid', start:'top 78%', once:true }
  });
  gsap.fromTo('.contact__form', { opacity:0, x:40 }, {
    opacity:1, x:0, duration:0.9, ease:'power3.out',
    scrollTrigger: { trigger:'.contact__grid', start:'top 78%', once:true }
  });

  // Stats
  gsap.fromTo('.stat-item', { opacity:0, y:30 }, {
    opacity:1, y:0, duration:0.7, stagger:0.1, ease:'power3.out',
    scrollTrigger: { trigger:'.stats__grid', start:'top 82%', once:true }
  });

  // Parallax bg scroll
  gsap.to('.parallax-quote__bg', {
    yPercent: 25, ease: 'none',
    scrollTrigger: { trigger:'.parallax-quote', start:'top bottom', end:'bottom top', scrub:1.5 }
  });

  gsap.to('.booking-cta__bg', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger:'.booking-cta', start:'top bottom', end:'bottom top', scrub:1.5 }
  });
};

/* ─── 9. COUNTERS ───────────────────────────────────────── */
const initCounters = () => {
  document.querySelectorAll('.counter').forEach(el => {
    const target = +el.dataset.target;
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter() {
        gsap.fromTo(el, { textContent: 0 }, {
          textContent: target, duration: 2.2, ease: 'power2.out',
          snap: { textContent: 1 },
          onUpdate() {
            el.textContent = Math.round(+el.textContent).toLocaleString();
          }
        });
      }
    });
  });
};

/* ─── 10. BEFORE / AFTER SLIDERS ───────────────────────── */
const initSliders = () => {
  document.querySelectorAll('[data-slider]').forEach(slider => {
    const before = slider.querySelector('.transform-card__before');
    const handle = slider.querySelector('.transform-card__handle');
    let dragging = false;

    const setPos = pct => {
      const clamped = Math.max(5, Math.min(95, pct));
      before.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      handle.style.left = clamped + '%';
    };

    setPos(50);

    const getPercent = e => {
      const r   = slider.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      return ((clientX - r.left) / r.width) * 100;
    };

    slider.addEventListener('mousedown',  e => { dragging = true; setPos(getPercent(e)); });
    slider.addEventListener('touchstart', e => { dragging = true; setPos(getPercent(e)); }, { passive: true });
    window.addEventListener('mousemove',  e => { if (dragging) setPos(getPercent(e)); });
    window.addEventListener('touchmove',  e => { if (dragging) setPos(getPercent(e)); }, { passive: true });
    window.addEventListener('mouseup',    () => dragging = false);
    window.addEventListener('touchend',   () => dragging = false);
  });
};

/* ─── 11. REVIEWS CAROUSEL ──────────────────────────────── */
const initReviews = () => {
  const track = document.getElementById('reviewsTrack');
  const prev  = document.getElementById('reviewPrev');
  const next  = document.getElementById('reviewNext');
  const dotsW = document.getElementById('reviewDots');
  if (!track) return;

  const cards = track.querySelectorAll('.review-card');
  let visible = getVisible(), max = cards.length - visible, cur = 0, timer;

  function getVisible() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;
  }

  function buildDots() {
    dotsW.innerHTML = '';
    for (let i = 0; i <= max; i++) {
      const d = document.createElement('button');
      d.className = 'reviews__dot' + (i === cur ? ' active' : '');
      d.setAttribute('aria-label', `Review ${i+1}`);
      d.addEventListener('click', () => goTo(i));
      dotsW.appendChild(d);
    }
  }

  function getSlideW() {
    const cw = cards[0].getBoundingClientRect().width;
    return ((cw + 24) / track.parentElement.getBoundingClientRect().width) * 100;
  }

  function goTo(i) {
    cur = Math.max(0, Math.min(i, max));
    gsap.to(track, { x: `-${cur * getSlideW()}%`, duration: 0.65, ease: 'power3.inOut' });
    dotsW.querySelectorAll('.reviews__dot').forEach((d, idx) => d.classList.toggle('active', idx === cur));
  }

  const goNext = () => goTo(cur >= max ? 0 : cur + 1);
  const goPrev = () => goTo(cur <= 0 ? max : cur - 1);

  next.addEventListener('click', () => { goNext(); resetTimer(); });
  prev.addEventListener('click', () => { goPrev(); resetTimer(); });

  // Touch swipe
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = tx - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) { diff > 0 ? goNext() : goPrev(); resetTimer(); }
  }, { passive: true });

  function startTimer() { timer = setInterval(goNext, 5000); }
  function resetTimer() { clearInterval(timer); startTimer(); }

  let rz;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      visible = getVisible(); max = cards.length - visible;
      cur = Math.min(cur, max);
      buildDots(); goTo(cur);
    }, 200);
  });

  buildDots();
  startTimer();
};

/* ─── 12. GALLERY LIGHTBOX ──────────────────────────────── */
const initGallery = () => {
  const items   = document.querySelectorAll('.gallery__item');
  const lb      = document.getElementById('lightbox');
  const lbBg    = document.getElementById('lightboxBackdrop');
  const lbImg   = document.getElementById('lightboxImg');
  const lbCap   = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev  = document.getElementById('lightboxPrev');
  const lbNext  = document.getElementById('lightboxNext');

  let images = [], cur = 0;

  items.forEach((item, i) => {
    const img = item.querySelector('img');
    const cap = item.querySelector('.gallery__item-overlay span')?.textContent || '';
    images.push({ src: img.src, alt: img.alt, cap });

    item.addEventListener('click', () => openLb(i));
  });

  const openLb = i => {
    cur = i;
    lbImg.src = images[cur].src;
    lbImg.alt = images[cur].alt;
    lbCap.textContent = images[cur].cap;
    lb.classList.add('open'); lbBg.classList.add('open');
    document.body.style.overflow = 'hidden';
    gsap.fromTo(lbImg, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.5)' });
  };

  const closeLb = () => {
    lb.classList.remove('open'); lbBg.classList.remove('open');
    document.body.style.overflow = '';
  };

  const showNext = () => { cur = (cur + 1) % images.length; lbImg.src = images[cur].src; lbCap.textContent = images[cur].cap; };
  const showPrev = () => { cur = (cur - 1 + images.length) % images.length; lbImg.src = images[cur].src; lbCap.textContent = images[cur].cap; };

  lbClose.addEventListener('click', closeLb);
  lbBg.addEventListener('click', closeLb);
  lbNext.addEventListener('click', showNext);
  lbPrev.addEventListener('click', showPrev);

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
};

/* ─── 13. SERVICE CARD 3D HOVER ─────────────────────────── */
const init3D = () => {
  document.querySelectorAll('.service-card, .why-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      gsap.to(card, { rotateY: x*8, rotateX: y*-6, transformPerspective:800, duration:0.4, ease:'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateY:0, rotateX:0, duration:0.6, ease:'elastic.out(1,0.4)' });
    });
  });
};

/* ─── 14. CONTACT FORM ──────────────────────────────────── */
const initForm = () => {
  const form = document.getElementById('contactForm');
  const succ = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(f => {
      if (!f.value.trim()) {
        ok = false;
        f.style.borderColor = 'rgba(239,68,68,.6)';
        gsap.to(f, { x: 6, duration: 0.05, repeat: 5, yoyo: true, onComplete: () => f.style.x = 0 });
      } else { f.style.borderColor = ''; }
    });
    if (!ok) return;

    const btn = form.querySelector('button[type=submit]');
    btn.querySelector('span').textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.reset(); btn.disabled = false;
      btn.querySelector('span').textContent = 'Reserve My Appointment';
      succ.classList.add('show');
      gsap.fromTo(succ, { opacity:0, y:10 }, { opacity:1, y:0, duration:0.4 });
      setTimeout(() => gsap.to(succ, { opacity:0, duration:0.4, onComplete:() => succ.classList.remove('show') }), 5000);
    }, 1400);
  });

  form.querySelectorAll('input, textarea, select').forEach(f => {
    f.addEventListener('blur', () => { if (f.required && !f.value.trim()) f.style.borderColor = 'rgba(239,68,68,.4)'; });
    f.addEventListener('focus', () => { f.style.borderColor = ''; });
  });
};

/* ─── 15. NEWSLETTER FORM ───────────────────────────────── */
const initNewsletter = () => {
  const form = document.getElementById('newsletterForm');
  const succ = document.getElementById('newsletterSuccess');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const inp = form.querySelector('input');
    if (!inp.value.includes('@')) {
      gsap.to(inp, { x:5, duration:0.05, repeat:5, yoyo:true }); return;
    }
    form.style.display = 'none';
    succ.classList.add('show');
  });
};

/* ─── 16. SMOOTH ANCHOR SCROLL ──────────────────────────── */
const initSmoothScroll = () => {
  const ease = t => t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2;
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH  = document.getElementById('nav')?.offsetHeight || 80;
      const start = window.scrollY;
      const end   = target.getBoundingClientRect().top + start - navH;
      const dur   = 900;
      let t0 = null;
      const step = ts => {
        if (!t0) t0 = ts;
        const prog = Math.min((ts - t0) / dur, 1);
        window.scrollTo(0, start + (end - start) * ease(prog));
        if (prog < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });
};

/* ─── 17. MARQUEE PAUSE ON HOVER ────────────────────────── */
const initMarquee = () => {
  const t = document.querySelector('.marquee__track');
  if (!t) return;
  t.addEventListener('mouseenter', () => t.style.animationPlayState = 'paused');
  t.addEventListener('mouseleave', () => t.style.animationPlayState = 'running');
};

/* ─── 18. SHIMMER ON SERVICE CARDS ─────────────────────── */
const initShimmer = () => {
  document.querySelectorAll('.service-card__shine').forEach(shine => {
    const card = shine.closest('.service-card');
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
      const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
      shine.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,.22) 0%, transparent 65%)`;
    });
    card.addEventListener('mouseleave', () => {
      shine.style.background = 'linear-gradient(135deg,rgba(255,255,255,.15) 0%,transparent 60%)';
    });
  });
};

/* ─── 19. ACTIVE NAV LINK ───────────────────────────────── */
const initActiveLink = () => {
  const links = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));
  }, { passive: true });
};

/* ─── INIT ALL ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initHeroParallax();
  initMagnetic();
  initMarquee();
  initSmoothScroll();
  initActiveLink();

  const n = window.innerWidth < 768 ? 14 : 28;
  createParticles('heroParticles', n);
  createParticles('quoteParticles', Math.floor(n / 2));

  initLoader(); // loader fires initHero() on complete

  // Everything that doesn't need to wait for loader
  setTimeout(() => {
    initScrollAnims();
    initCounters();
    initSliders();
    initReviews();
    initGallery();
    init3D();
    initForm();
    initNewsletter();
    initShimmer();
  }, 100);
});
