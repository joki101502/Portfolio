gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const curDot  = document.createElement('div');
const curRing = document.createElement('div');
curDot.className  = 'cur-dot';
curRing.className = 'cur-ring';
document.body.append(curDot, curRing);

// Centre both on the pointer position
gsap.set([curDot, curRing], { xPercent: -50, yPercent: -50 });

let mx = 0, my = 0, rx = 0, ry = 0;

window.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  gsap.set(curDot, { x: mx, y: my });
});

// Ring follows with lerp — tighter than before for precision feel
(function ringLoop() {
  rx += (mx - rx) * 0.18;
  ry += (my - ry) * 0.18;
  gsap.set(curRing, { x: rx, y: ry });
  requestAnimationFrame(ringLoop);
})();

// Fade out when pointer leaves the window
document.addEventListener('mouseleave', () =>
  gsap.to([curDot, curRing], { opacity: 0, duration: 0.25 }));
document.addEventListener('mouseenter', () =>
  gsap.to([curDot, curRing], { opacity: 1, duration: 0.25 }));

// Hover — dot hides, ring expands into a subtle halo
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(curDot,  { scale: 0, duration: 0.15, ease: 'power2.out' });
    gsap.to(curRing, { scale: 1.6, borderColor: 'rgba(77,127,160,0.9)', duration: 0.25, ease: 'power2.out' });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(curDot,  { scale: 1, duration: 0.3, ease: 'back.out(3)' });
    gsap.to(curRing, { scale: 1, borderColor: 'rgba(77,127,160,0.6)', duration: 0.25, ease: 'power2.out' });
  });
});

// Click — dot punches out and snaps back
window.addEventListener('mousedown', () => {
  gsap.to(curDot,  { scale: 2, duration: 0.08 });
  gsap.to(curRing, { scale: 0.75, duration: 0.08 });
});
window.addEventListener('mouseup', () => {
  gsap.to(curDot,  { scale: 1, duration: 0.35, ease: 'back.out(3)' });
  gsap.to(curRing, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
});

/* ============================================================
   TYPEWRITER
   ============================================================ */
(function () {
  const TYPE_BASE   = 58;
  const TYPE_JITTER = 9;
  const BS_BASE     = 32;
  const BS_JITTER   = 6;
  const PAUSE_AFTER = 1600;
  const PAUSE_CLEAR = 380;

  const phrases = [
    {
      plain : "Hi, I'm Joseph.",
      styled: "Hi, I'm <em>Joseph</em>.",
    },
    {
      plain : "I build AI-powered products that actually ship.",
      styled: "I build <em>AI-powered products</em> that actually ship.",
    },
    {
      plain : "Bridging client needs with engineering execution.",
      styled: null,
    },
  ];

  const textEl   = document.getElementById('tw-text');
  const cursorEl = document.getElementById('tw-cursor');

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
  function jitter(base, v) { return base + (Math.random() * 2 - 1) * v; }

  async function typeChars(plain) {
    for (let i = 1; i <= plain.length; i++) {
      textEl.textContent = plain.slice(0, i);
      await sleep(jitter(TYPE_BASE, TYPE_JITTER));
    }
  }

  async function eraseChars(plain) {
    for (let i = plain.length - 1; i >= 0; i--) {
      textEl.textContent = plain.slice(0, i);
      await sleep(jitter(BS_BASE, BS_JITTER));
    }
  }

  async function run() {
    await sleep(900); // let entrance animation settle

    while (true) {
      for (let i = 0; i < phrases.length; i++) {
        const { plain, styled } = phrases[i];

        await typeChars(plain);

        if (styled) textEl.innerHTML = styled;
        await sleep(PAUSE_AFTER);

        textEl.textContent = plain;
        await eraseChars(plain);
        await sleep(PAUSE_CLEAR);
      }
    }
  }

  run();
})();

/* ============================================================
   NAV SCROLL EFFECT
   ============================================================ */
const nav = document.getElementById('nav');

ScrollTrigger.create({
  start:       100,
  onEnter:     () => nav.classList.add('scrolled'),
  onLeaveBack: () => nav.classList.remove('scrolled'),
});

/* Smooth anchor scrolling */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) gsap.to(window, { scrollTo: { y: target, offsetY: 80 }, duration: 1.1, ease: 'power3.inOut' });
  });
});

/* ============================================================
   HERO ENTRANCE
   ============================================================ */
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });

heroTl
  .to('.nav-logo',        { opacity: 1, duration: 0.6 }, 0.2)
  .to('.nav-links',       { opacity: 1, duration: 0.6 }, 0.3)
  .to('.hero-label',      { opacity: 1, y: 0, duration: 0.8 }, 0.45)
  .to('.tw-wrap',         { opacity: 1, duration: 0.5 }, 0.7)
  .to('.hero-actions',    { opacity: 1, duration: 0.8 }, 0.9)
  .to('.hero-scroll-hint',{ opacity: 1, duration: 0.8 }, 1.1);

/* ============================================================
   SECTION LABELS
   ============================================================ */
document.querySelectorAll('.section-label').forEach(el => {
  gsap.to(el, {
    opacity: 1,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 88%' },
  });
});

/* ============================================================
   SECTION TITLES  (wrap inner text in .inner span if needed)
   ============================================================ */
document.querySelectorAll('.section-title').forEach(title => {
  if (!title.querySelector('.inner')) {
    title.innerHTML = `<span class="inner">${title.innerHTML}</span>`;
  }
  gsap.to(title.querySelector('.inner'), {
    opacity: 1,
    y: 0,
    duration: 0.95,
    ease: 'power4.out',
    scrollTrigger: { trigger: title, start: 'top 86%' },
  });
});

/* contact title already has .inner spans in HTML */
document.querySelectorAll('.contact-title .inner').forEach((span, i) => {
  gsap.to(span, {
    opacity: 1,
    y: 0,
    duration: 1.1,
    ease: 'power4.out',
    delay: i * 0.1,
    scrollTrigger: { trigger: '.contact-title', start: 'top 84%' },
  });
});

/* ============================================================
   TIMELINE CARDS
   ============================================================ */
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
  // Inject real bar div (JS can't target ::before)
  const bar = document.createElement('div');
  bar.className = 'timeline-bar';
  item.prepend(bar);

  // Scroll entrance — GSAP owns transform from here on
  gsap.fromTo(item,
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: i * 0.07,
      scrollTrigger: { trigger: item, start: 'top 85%' },
    }
  );

  // Hover — GSAP continues owning transform, no CSS conflict
  item.addEventListener('mouseenter', () => {
    gsap.to(item, { y: -6, rotation: 0.4, duration: 0.35, ease: 'power2.out' });
    gsap.to(bar,  { scaleX: 1, duration: 0.45, ease: 'power2.out', transformOrigin: 'left' });
  });
  item.addEventListener('mouseleave', () => {
    gsap.to(item, { y: 0, rotation: 0, duration: 0.4, ease: 'power2.out' });
    gsap.to(bar,  { scaleX: 0, duration: 0.3, ease: 'power2.in', transformOrigin: 'left' });
  });
});

/* ============================================================
   PROJECT CARDS
   ============================================================ */
gsap.utils.toArray('.project-card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: i * 0.12,
    scrollTrigger: { trigger: card, start: 'top 86%' },
  });
});

/* ============================================================
   SKILLS
   ============================================================ */
gsap.utils.toArray('.skills-category').forEach((cat, i) => {
  gsap.to(cat, {
    opacity: 1,
    y: 0,
    duration: 0.75,
    ease: 'power3.out',
    delay: i * 0.08,
    scrollTrigger: { trigger: cat, start: 'top 88%' },
  });

  gsap.from(cat.querySelectorAll('.skills-tags span'), {
    opacity: 0,
    scale: 0.88,
    duration: 0.4,
    stagger: 0.035,
    ease: 'back.out(1.4)',
    scrollTrigger: { trigger: cat, start: 'top 82%' },
  });
});

/* ============================================================
   EDUCATION CARD
   ============================================================ */
gsap.to('.edu-card', {
  opacity: 1,
  y: 0,
  duration: 0.9,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.edu-card', start: 'top 84%' },
});

/* ============================================================
   CONTACT
   ============================================================ */
gsap.to('.contact-email', {
  opacity: 1,
  duration: 0.8,
  ease: 'power2.out',
  scrollTrigger: { trigger: '.contact-email', start: 'top 86%' },
});

gsap.from('footer', {
  opacity: 0,
  y: 16,
  duration: 0.7,
  ease: 'power2.out',
  scrollTrigger: { trigger: 'footer', start: 'top 93%' },
});

/* ============================================================
   MOBILE NAV
   ============================================================ */
const burger   = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    if (open) {
      gsap.to(navLinks, {
        opacity: 0, y: -8, duration: 0.22,
        onComplete: () => { navLinks.style.display = 'none'; },
      });
    } else {
      Object.assign(navLinks.style, {
        display: 'flex', flexDirection: 'column',
        position: 'fixed', top: '68px', right: '1.5rem',
        background: 'rgba(237,229,211,0.97)',
        backdropFilter: 'blur(14px)',
        padding: '1.5rem 2rem',
        border: '1.5px solid rgba(13,13,13,0.08)',
        borderRadius: '16px',
        gap: '1.1rem', zIndex: '200',
        boxShadow: '0 8px 32px rgba(13,13,13,0.1)',
      });
      gsap.fromTo(navLinks, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.28 });
    }
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      gsap.to(navLinks, {
        opacity: 0, y: -8, duration: 0.2,
        onComplete: () => { navLinks.style.display = 'none'; },
      });
    });
  });
}
