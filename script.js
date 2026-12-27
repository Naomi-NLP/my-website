/* =============================================================
   JOY OLUSANYA — script.js
   1. African Language Particle System (Canvas)
   2. Sidebar Active Nav Highlight
   3. Mobile Sidebar Toggle
   4. Scroll Reveal
   5. Light / Dark Theme
   6. Talk Photo Slider
   ============================================================= */

// ─── 1. LANGUAGE PARTICLE SYSTEM ───────────────────────────────

const LANG_WORDS = [
  'Yorùbá', 'Ẹ káàbọ̀', 'Odabo', 'Àṣà', 'Ìmọ̀', 'Ẹ̀kọ́',
  'Swahili', 'Habari', 'Karibu', 'Asante', 'Lugha', 'Elimu',
  'Hausa', 'Sannu', 'Yare', 'Ilimi', 'Harshe',
  'Igbo', 'Ụzọ', 'Mmụta', 'Asụsụ', 'Ọmụmụ',
  'አማርኛ', 'ሰላም', 'ቋንቋ', 'ትምህርት',
  'Zulu', 'Sawubona', 'Ulimi', 'Ukufunda',
  'Wolof', 'Xamal', 'Dégg', 'Kaay',
  'Twi', 'Akwaaba', 'Kasa', 'Nkyerɛase',
  'Shona', 'Makadini', 'Mutauro',
  'Gĩkũyũ', 'Ũhoro', 'Gũtũũria',
  'ትግርኛ', 'Fulfulde', 'Janngo',
  'Ubuntu', 'Ujamaa', 'Sankofa', 'Àṣà',
];

// Canvas particle system disabled
(function initCanvas() {
  const canvas = document.getElementById('langCanvas');
  if (canvas) canvas.style.display = 'none';
})();


// ─── 2. SIDEBAR ACTIVE NAV ────────────────────────────────────

(function initTopbarNav() {
  const links    = document.querySelectorAll('.tb-nav-link, .sb-nav-link');
  const sections = document.querySelectorAll('.content-section[id]');
  if (!links.length || !sections.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        document.querySelectorAll(`.tb-nav-link[href="#${e.target.id}"], .sb-nav-link[href="#${e.target.id}"]`)
          .forEach(a => a.classList.add('active'));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => obs.observe(s));
})();


// ─── 3. MOBILE SIDEBAR TOGGLE ────────────────────────────────

(function initMobileTopbarNav() {
  const toggle = document.getElementById('navToggleTop');
  const nav    = document.getElementById('topbarNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    const spans = toggle.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close when a nav link is clicked on mobile
  nav.querySelectorAll('.tb-nav-link').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Close on outside tap
  document.addEventListener('click', e => {
    if (window.innerWidth <= 780 && !nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
})();


// ─── 4. SCROLL REVEAL ────────────────────────────────────────

(function initReveal() {
  const targets = document.querySelectorAll(
    '.news-list li, .ri-item, .pub-list li, .proj-list li, .exp-list > li, .service-list li, .blog-list li, .intro-awards .award-item, .skill-chip'
  );

  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const delay = (Number(e.target.dataset.idx) || 0) * 50;
        setTimeout(() => {
          e.target.style.opacity    = '1';
          e.target.style.transform  = 'none';
        }, delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  targets.forEach((el, i) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(16px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)';
    el.dataset.idx = i % 6;
    obs.observe(el);
  });

  // Section headings
  document.querySelectorAll('.cs-heading, .cs-divider').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    const hObs = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity   = '1';
          e.target.style.transform = 'none';
          hObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    hObs.observe(el);
  });
})();


// ─── 5. LIGHT / DARK THEME ───────────────────────────────────

(function initTheme() {
  const KEY  = 'joy-theme';
  const body = document.body;

  // Clear the old "remember forever" setting
  localStorage.removeItem(KEY);

  // Default is dark. Keep light only during this visit (same tab)
  if (sessionStorage.getItem(KEY) === 'light') {
    body.classList.add('light-mode');
  } else {
    body.classList.remove('light-mode');
  }

  function toggle() {
    const isLight = body.classList.toggle('light-mode');
    sessionStorage.setItem(KEY, isLight ? 'light' : 'dark');
  }

  // Wire every button with class theme-toggle
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggle);
  });
})();


// ─── 6. TALK PHOTO SLIDER ─────────────────────────────────────

(function initTalkSliders() {
  document.querySelectorAll('.talk-slider').forEach((slider) => {
    const imgs = slider.querySelectorAll('.talk-photo');
    const dots = slider.querySelectorAll('.talk-dot');
    let i = 0;
    if (imgs.length < 2) return;

    function show(n) {
      imgs.forEach((img, idx) => img.classList.toggle('active', idx === n));
      dots.forEach((dot, idx) => dot.classList.toggle('active', idx === n));
      i = n;
    }

    dots.forEach((dot, idx) => dot.addEventListener('click', () => show(idx)));

    setInterval(() => show((i + 1) % imgs.length), 4000);
  });
})();


// ─── NAV TOGGLE BUTTON STYLE ────────────────────────────────
// Shared hamburger style for mobile bar

(function styleNavToggle() {
  const btn = document.getElementById('navToggleTop');
  if (!btn) return;
  btn.style.cssText = `
    display: flex; flex-direction: column; gap: 5px;
    background: none; border: none; cursor: pointer; padding: 4px;
  `;
  btn.querySelectorAll('span').forEach(s => {
    s.style.cssText = `
      display: block; width: 20px; height: 1.5px;
      background: var(--cream, #e8f4ff);
      transition: transform 0.3s ease, opacity 0.3s ease;
    `;
  });
})();


// ─── 7. HERO TYPING EFFECT ───────────────────────────────────

(function initTyping() {
  const title = document.querySelector('.ab-title');
  if (!title) return;
  const text = title.textContent;
  title.setAttribute('aria-label', text);
  title.textContent = '';

  // Words are no-wrap groups; the spaces between them stay as normal text so lines still break
  const chars = [];
  const words = text.split(' ');
  words.forEach((w, wi) => {
    const word = document.createElement('span');
    word.className = 'tw-word';
    [...w].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'tw-char';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = ch;
      word.appendChild(s);
      chars.push(s);
    });
    title.appendChild(word);
    if (wi < words.length - 1) title.appendChild(document.createTextNode(' '));
  });
  const caret = document.createElement('span');
  caret.className = 'tw-caret';
  caret.setAttribute('aria-hidden', 'true');
  title.appendChild(caret);

  let i = 0;
  const step = () => {
    if (i < chars.length) {
      chars[i++].classList.add('on');
      setTimeout(step, 38);
    } else {
      caret.classList.add('done');
    }
  };
  setTimeout(step, 300);
})();
