const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer:fine)').matches;

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('pageshow', () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
});

/* Navigation & Mobile Menu */
const menuBtn = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Theme Switcher (syncs CSS & Three.js 3D scenes) */
const themeBtn = document.querySelector('.theme');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeState() {
  const isLight = document.body.classList.contains('light');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeBtn.textContent = isLight ? '☾' : '☼';
  }
  if (themeMeta) {
    themeMeta.content = isLight ? '#f2f0eb' : '#0d0d10';
  }
  window.dispatchEvent(new CustomEvent('themechange', { detail: { light: isLight } }));
}

syncThemeState();
themeBtn?.addEventListener('click', () => {
  document.body.classList.toggle('light');
  syncThemeState();
  try {
    localStorage.setItem('gautam-portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  } catch {
    // ignore storage failures
  }
});

/* Scroll Progress Rail & Back-to-Top Ring */
const progressBar = document.querySelector('.scroll-progress');
const backTop = document.createElement('button');
backTop.className = 'back-top';
backTop.type = 'button';
backTop.setAttribute('aria-label', 'Back to top');
backTop.innerHTML =
  '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="back-track" cx="24" cy="24" r="20"></circle><circle class="back-progress" cx="24" cy="24" r="20"></circle></svg><span class="back-arrow" aria-hidden="true">↑</span>';
document.body.append(backTop);

const backRing = backTop.querySelector('.back-progress');
const ringLength = 2 * Math.PI * 20;
backRing.style.strokeDasharray = String(ringLength);
backRing.style.strokeDashoffset = String(ringLength);

let scrollRaf = 0;
window.addEventListener(
  'scroll',
  () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio})`;
      }
      backRing.style.strokeDashoffset = String(ringLength * (1 - ratio));
      backTop.classList.toggle('is-visible', window.scrollY > 420);
      scrollRaf = 0;
    });
  },
  { passive: true }
);

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

/* Active Section Highlight in Nav */
const sectionLinks = [...document.querySelectorAll('#nav a[href^="#"]')];
if ('IntersectionObserver' in window && sectionLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetHref = `#${entry.target.id}`;
        sectionLinks.forEach((link) => {
          const active = link.getAttribute('href') === targetHref;
          link.classList.toggle('is-current', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
  );
  document.querySelectorAll('main section[id]').forEach((sec) => sectionObserver.observe(sec));
}

/* 3D Scroll Reveal Choreography */
const revealTargets = document.querySelectorAll(
  '.section-label, .section h2, .about-grid > *, .stat-card, .terminal, .showcase-shell, .project, .milestone, .cert-card, .resume-copy, .resume-card-3d, .contact-grid > *'
);

if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px 90px 0px' }
  );
  const viewH = window.innerHeight || 800;
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal-item');
    el.style.setProperty('--reveal-delay', `${(idx % 3) * 45}ms`);
    const rect = el.getBoundingClientRect();
    if (rect.top < viewH + 60) {
      el.classList.add('is-visible');
    } else {
      revealObserver.observe(el);
    }
  });
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

/* 3D Pointer Tilt & Glare Across All .card-3d Elements */
if (!reducedMotion && finePointer) {
  document.querySelectorAll('.card-3d').forEach((card) => {
    const depth = Number(card.dataset.tiltDepth || 8);
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
      card.style.setProperty('--tilt-x', `${((0.5 - y) * depth).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${((x - 0.5) * depth * 1.15).toFixed(2)}deg`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
  });
}

/* Hero 3D Spatial Layer Parallax */
const heroSection = document.querySelector('.hero');
if (heroSection && !reducedMotion && finePointer) {
  let heroRaf = 0;
  let nx = 0;
  let ny = 0;
  heroSection.addEventListener(
    'pointermove',
    (e) => {
      const rect = heroSection.getBoundingClientRect();
      nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (heroRaf) return;
      heroRaf = requestAnimationFrame(() => {
        heroSection.style.setProperty('--hero-title-x', `${(-nx * 14).toFixed(1)}px`);
        heroSection.style.setProperty('--hero-title-y', `${(-ny * 8).toFixed(1)}px`);
        heroSection.style.setProperty('--hero-photo-x', `${(nx * 10).toFixed(1)}px`);
        heroSection.style.setProperty('--hero-photo-y', `${(ny * 7).toFixed(1)}px`);
        heroSection.style.setProperty('--hero-tilt-x', `${(-ny * 4.5).toFixed(2)}deg`);
        heroSection.style.setProperty('--hero-tilt-y', `${(nx * 5.5).toFixed(2)}deg`);
        heroRaf = 0;
      });
    },
    { passive: true }
  );
  heroSection.addEventListener('pointerleave', () => {
    ['--hero-title-x', '--hero-title-y', '--hero-photo-x', '--hero-photo-y', '--hero-tilt-x', '--hero-tilt-y'].forEach(
      (prop) => heroSection.style.removeProperty(prop)
    );
  });
}

/* Typewriters */
function runTypewriter(element, phrases, { typeSpeed = 44, deleteSpeed = 22, hold = 1550, between = 240 } = {}) {
  if (!element || !phrases.length) return;
  const chars = phrases.map((p) => Array.from(p));
  if (reducedMotion) {
    element.textContent = phrases[0];
    return;
  }
  let idx = 0;
  let pos = chars[0].length;
  let deleting = false;
  function tick() {
    const current = chars[idx];
    if (!deleting) {
      pos = Math.min(pos + 1, current.length);
      element.textContent = current.slice(0, pos).join('');
      if (pos === current.length) {
        deleting = true;
        setTimeout(tick, hold);
        return;
      }
      setTimeout(tick, typeSpeed);
      return;
    }
    pos = Math.max(0, pos - 1);
    element.textContent = current.slice(0, pos).join('');
    if (pos === 0) {
      deleting = false;
      idx = (idx + 1) % chars.length;
      setTimeout(tick, between);
      return;
    }
    setTimeout(tick, deleteSpeed);
  }
  setTimeout(tick, hold);
}

runTypewriter(
  document.querySelector('.hero-typewriter'),
  [
    "Hi there, I'm Gautam Dutta 👋",
    'AI & Data Science Engineer',
    'Full-Stack Developer',
    'ML · DSA · Open Source'
  ],
  { typeSpeed: 46, deleteSpeed: 24, hold: 1800, between: 260 }
);

runTypewriter(document.querySelector('.skill-typewriter'), [
  'Python · JavaScript · C++ · SQL · HTML/CSS',
  'React.js · Next.js · Node.js · Flask · Flutter',
  'LightGBM · Scikit-learn · Pandas · Three.js',
  'AWS · Supabase · SQLite · CI/CD',
  'Git · GitHub · VS Code · Cursor'
]);

/* Stat Count-Up Animation */
if (!reducedMotion && 'IntersectionObserver' in window) {
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const strong = entry.target.querySelector('strong');
        const textNode = strong ? [...strong.childNodes].find((n) => n.nodeType === Node.TEXT_NODE) : null;
        const target = Number.parseInt(textNode?.textContent || '0', 10);
        if (!textNode || !Number.isFinite(target)) {
          statObserver.unobserve(entry.target);
          return;
        }
        const start = performance.now();
        const duration = 1000;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          textNode.textContent = String(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        statObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.stat-card').forEach((el) => statObserver.observe(el));
}

/* Skill Category Filter */
const skillFilters = [...document.querySelectorAll('.skill-filter')];
const skillTiles = [...document.querySelectorAll('.skill-tile')];
skillFilters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.skillFilter;
    skillFilters.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    skillTiles.forEach((tile) => {
      const match = cat === 'all' || tile.dataset.skillCat === cat;
      tile.classList.toggle('is-dimmed', !match);
    });
  });
});

/* "VIEW IN 3D STAGE" Buttons on Project Cards */
document.querySelectorAll('.inspect-3d-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const key = btn.dataset.inspectScene;
    if (key && window.__showcaseAPI?.select) {
      window.__showcaseAPI.select(key);
    }
    const stage = document.getElementById('showcase');
    stage?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});

/* Certificate & Internship Documents Lightbox + Horizontal Rail */
const lightbox = document.createElement('dialog');
lightbox.className = 'cert-lightbox';
lightbox.setAttribute('aria-label', 'Certificate preview');
lightbox.innerHTML =
  '<div class="lightbox-card"><button class="lightbox-close" type="button" aria-label="Close certificate">×</button><button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous certificate image">←</button><img class="lightbox-image" alt=""><button class="lightbox-nav lightbox-next" type="button" aria-label="Next certificate image">→</button><div class="lightbox-caption"></div><div class="lightbox-count"></div></div>';
document.body.append(lightbox);

const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
const lightboxCount = lightbox.querySelector('.lightbox-count');
const lightboxClose = lightbox.querySelector('.lightbox-close');
const lightboxPrev = lightbox.querySelector('.lightbox-prev');
const lightboxNext = lightbox.querySelector('.lightbox-next');

let lastFocused = null;
let lightboxImages = [];
let lightboxIndex = 0;

function showCertificate(index) {
  lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
  lightboxImage.src = lightboxImages[lightboxIndex];
  lightboxImage.alt = `${lightboxCaption.textContent}, image ${lightboxIndex + 1} of ${lightboxImages.length}`;
  lightboxCount.textContent = lightboxImages.length > 1 ? `${lightboxIndex + 1} / ${lightboxImages.length}` : '';
  lightboxPrev.hidden = lightboxImages.length < 2;
  lightboxNext.hidden = lightboxImages.length < 2;
}

document.querySelectorAll('.cert-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    event.preventDefault();
    lastFocused = card;
    lightboxImages = (card.dataset.images || card.href).split('|').filter(Boolean);
    lightboxCaption.textContent = card.querySelector('h3')?.textContent || 'Certificate';
    showCertificate(0);
    lightbox.showModal();
    document.documentElement.classList.add('lightbox-open');
  });
});

function closeLightbox() {
  if (lightbox.open) lightbox.close();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showCertificate(lightboxIndex - 1));
lightboxNext.addEventListener('click', () => showCertificate(lightboxIndex + 1));
document.addEventListener('keydown', (event) => {
  if (!lightbox.open || lightboxImages.length < 2) return;
  if (event.key === 'ArrowLeft') showCertificate(lightboxIndex - 1);
  if (event.key === 'ArrowRight') showCertificate(lightboxIndex + 1);
});
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('close', () => {
  document.documentElement.classList.remove('lightbox-open');
  lastFocused?.focus();
});

document.querySelectorAll('[data-cert-scroll]').forEach((button) => {
  button.addEventListener('click', () => {
    const track = document.querySelector(button.dataset.certTrack || '#certificates-track');
    if (track) {
      const dir = button.dataset.certScroll === 'right' ? 1 : -1;
      track.scrollBy({ left: dir * Math.min(390, track.clientWidth * 0.82), behavior: 'smooth' });
    }
  });
});

document.querySelectorAll('.credential-grid').forEach((track) => {
  track.addEventListener(
    'wheel',
    (event) => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        track.scrollBy({ left: event.deltaY, behavior: 'auto' });
      }
    },
    { passive: false }
  );
});

/* Copy Email & Contact Form */
const copyBtn = document.querySelector('.copy-email-btn');
copyBtn?.addEventListener('click', async () => {
  const email = copyBtn.dataset.email || 'duttagautam410@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = 'COPIED ✓';
    setTimeout(() => {
      copyBtn.textContent = 'COPY';
    }, 1800);
  } catch {
    copyBtn.textContent = 'EMAIL READY';
  }
});

const contactForm = document.querySelector('#contact-form');
const formHint = document.querySelector('#form-hint');
contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const f = new FormData(form);
  const name = String(f.get('name') || '').trim();
  const email = String(f.get('email') || '').trim();
  const message = String(f.get('message') || '').trim();
  const submitBtn = form.querySelector('button[type="submit"]');
  const btnLabel = submitBtn?.querySelector('span:first-child');

  if (submitBtn) submitBtn.disabled = true;
  if (btnLabel) btnLabel.textContent = 'SENDING...';
  if (formHint) {
    formHint.classList.remove('is-success', 'is-error');
    formHint.textContent = 'Delivering your message directly...';
  }

  try {
    const res = await fetch('https://formsubmit.co/ajax/duttagautam410@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio message from ${name}`,
        _captcha: 'false'
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.success === false || data.success === 'false') {
      throw new Error(data.message || 'Submission declined');
    }
    if (formHint) {
      formHint.classList.add('is-success');
      formHint.textContent = "Message sent ✓ I'll reply soon.";
    }
    form.reset();
  } catch {
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
    if (formHint) {
      formHint.classList.add('is-error');
      formHint.textContent = 'Direct send unavailable — opening your email app with the draft ready...';
    }
    location.href = `mailto:duttagautam410@gmail.com?subject=${subject}&body=${body}`;
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (btnLabel) btnLabel.textContent = 'SEND MESSAGE';
  }
});

/* Ambient Cursor Aura & Subtle Magnetic Pull on Fine Pointers */
if (!reducedMotion && finePointer) {
  const aura = document.createElement('div');
  aura.className = 'cursor-aura';
  aura.setAttribute('aria-hidden', 'true');
  document.body.append(aura);

  let auraRaf = 0;
  let ax = -500;
  let ay = -500;
  window.addEventListener(
    'pointermove',
    (e) => {
      ax = e.clientX;
      ay = e.clientY;
      if (auraRaf) return;
      auraRaf = requestAnimationFrame(() => {
        aura.style.transform = `translate3d(${ax}px, ${ay}px, 0) translate(-50%, -50%)`;
        document.body.classList.add('has-pointer-aura');
        auraRaf = 0;
      });
    },
    { passive: true }
  );
  document.documentElement.addEventListener('pointerleave', () => {
    document.body.classList.remove('has-pointer-aura');
  });

  document.querySelectorAll('.btn-primary-3d, .cert-rail-controls button, .topbar .theme').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* Subtle Click Ripple Feedback */
if (!reducedMotion) {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('button, .cert-card, .project, .milestone, .stat-card, .resume-card-3d');
    if (!target || target.classList.contains('inspect-3d-btn')) return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    target.append(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
}
