/* =========================================================
   SIDEBAR TOGGLE FUNCTIONALITY
   ========================================================= */
const toggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function toggleSidebar() {
  toggle.setAttribute('aria-expanded', String(toggle.checked));
  // Only trigger sidebar on mobile screens
  if (window.innerWidth <= 768) {
    if (toggle.checked) {
      sidebar.classList.add('active');
      overlay.classList.add('active');
    } else {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
    }
  }
}

// Listen for toggle switch changes
toggle.addEventListener('change', toggleSidebar);

// Close sidebar when clicking the overlay (outside area)
overlay.addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    toggle.checked = false;
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Hide sidebar when resizing to desktop view
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    toggle.checked = false;
    toggle.setAttribute('aria-expanded', 'false');
  }
});


/* =========================================================
   CONTACT FORM EMAIL DRAFT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const data = new FormData(this);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
      document.getElementById('contact-status').textContent = 'Your email app will open with a draft. Send it there to complete your message.';
      window.location.href = `mailto:johnjaspherdelapacion29@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});


/* =========================================================
   NAVIGATION ACTIVE LINK HIGHLIGHT ON SCROLL
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("#nav-links a, #sidebar a");
  const sections = document.querySelectorAll("section[id]");

  function activateNavLink() {
    let scrollPos = window.scrollY + window.innerHeight / 2;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.classList.contains("project-details") ? "portfolio" : section.getAttribute("id");

      if (!section.classList.contains('hidden') && scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          link.removeAttribute('aria-current');
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
            link.setAttribute('aria-current', 'location');
          }
        });
      }
    });
  }

  window.addEventListener("scroll", activateNavLink);
  activateNavLink(); // Run once on load

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (link.closest('#sidebar')) {
        toggle.checked = false;
        toggleSidebar();
      }
    });
  });
});

// Disable automatic scroll restoration (optional)
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}


/* =========================================================
   NAME TYPING ANIMATION (TWO LINES, WITHOUT LAYOUT SHIFTS)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const words = [...document.querySelectorAll('.typing-line > span, .lastname > span')];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!words.length || motionPreference.matches) return;

  // Reserve each word's full width while revealing letters with a moving cursor.
  words.forEach(word => { word.style.clipPath = 'inset(0 100% 0 0)'; });
  let wordIndex = 0;
  let timer;

  function revealAll() {
    clearTimeout(timer);
    words.forEach(word => {
      word.style.clipPath = '';
      word.classList.remove('is-typing');
    });
  }

  function typeWord() {
    if (wordIndex >= words.length) return;
    const word = words[wordIndex];
    const length = word.textContent.length;
    let character = 0;
    word.classList.add('is-typing');

    function typeCharacter() {
      character++;
      const progress = character / length;
      word.style.clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;
      word.style.setProperty('--typing-progress', progress);
      if (character < length) {
        timer = setTimeout(typeCharacter, 75);
      } else {
        word.style.clipPath = '';
        word.classList.remove('is-typing');
        wordIndex++;
        timer = setTimeout(typeWord, 140);
      }
    }

    typeCharacter();
  }

  // Begin after the loading screen has faded away.
  const preloader = document.getElementById('preloader');
  const waitForIntro = () => {
    if (preloader && getComputedStyle(preloader).display !== 'none') {
      timer = setTimeout(waitForIntro, 100);
      return;
    }
    typeWord();
  };
  motionPreference.addEventListener('change', event => {
    if (event.matches) revealAll();
  });
  waitForIntro();
});


/* =========================================================
   LIGHT / DARK MODE TOGGLE (HEADER)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('input');
  const body = document.body;

  if (toggle) {
    toggle.addEventListener('change', () => {
      if (toggle.checked) {
        body.classList.remove('light-mode'); // Dark mode ON
      } else {
        body.classList.add('light-mode'); // Light mode ON
      }
    });
  }
});


/* =========================================================
   LIGHT / DARK MODE SYNC (HEADER + SIDEBAR)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const headerToggle = document.getElementById('input');
  const sidebarToggle = document.getElementById('sidebar-dark-toggle');
  const body = document.body;
  const rectangleLogo = document.querySelector('.logo-rectangle');

  // Set dark/light mode with optional localStorage save
  function setDarkMode(isDark, save = true) {
    if (isDark) {
      body.classList.remove('light-mode');
      rectangleLogo.src = 'rectanglelogo.png';
    } else {
      body.classList.add('light-mode');
      rectangleLogo.src = 'rectanglelogoblack.png';
    }

    // Sync both toggles
    headerToggle.checked = isDark;
    sidebarToggle.checked = isDark;

    // Save mode to localStorage
    if (save) {
      localStorage.setItem('mode', isDark ? 'dark' : 'light');
    }
  }

  // Load saved mode from localStorage
  const savedMode = localStorage.getItem('mode');
  if (savedMode) {
    setDarkMode(savedMode === 'dark', false);
  }

  // Toggle from header
  headerToggle.addEventListener('change', () => {
    setDarkMode(headerToggle.checked);
  });

  // Toggle from sidebar
  sidebarToggle.addEventListener('change', () => {
    setDarkMode(sidebarToggle.checked);
  });
});

/* =========================================================
   PHOTO GRID: STABLE POINTER REGIONS, TOUCH AND KEYBOARD
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const photos = [...document.querySelectorAll(".photo")];
  const grid = document.querySelector(".photo-grid");
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let highlighted = null;
  let selected = null;
  if (!grid) return;

  function highlight(index) {
    if (index === highlighted) return;
    highlighted = index;
    photos.forEach((photo, i) => photo.classList.toggle('is-highlighted', i === index));
    if (index === null) {
      grid.style.removeProperty('grid-template-columns');
      grid.style.removeProperty('grid-template-rows');
      delete grid.dataset.active;
      return;
    }
    // All states use the same three explicit tracks so the browser can interpolate.
    const tracks = active => [0, 1, 2].map(i => `minmax(0, ${i === active ? 1.45 : 1}fr)`).join(' ');
    grid.style.gridTemplateColumns = tracks(index % 3);
    grid.style.gridTemplateRows = tracks(Math.floor(index / 3));
    grid.dataset.active = String(index + 1);
  }

  grid.addEventListener('pointermove', event => {
    if (!finePointer.matches || event.pointerType === 'touch') return;
    const bounds = grid.getBoundingClientRect();
    // Fixed hit regions prevent animated tiles from repeatedly changing the hovered target.
    const column = Math.min(2, Math.max(0, Math.floor((event.clientX - bounds.left) / bounds.width * 3)));
    const row = Math.min(2, Math.max(0, Math.floor((event.clientY - bounds.top) / bounds.height * 3)));
    highlight(row * 3 + column);
  });
  grid.addEventListener('pointerleave', () => highlight(selected));
  grid.addEventListener('focusout', event => {
    if (!grid.contains(event.relatedTarget)) highlight(selected);
  });
  grid.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    selected = null;
    photos.forEach(photo => photo.setAttribute('aria-pressed', 'false'));
    highlight(null);
  });
  photos.forEach((photo, index) => {
    photo.addEventListener('focus', () => {
      if (photo.matches(':focus-visible')) highlight(index);
    });
    photo.addEventListener('click', event => {
      if (finePointer.matches && event.detail !== 0) return;
      selected = selected === index ? null : index;
      photos.forEach((item, i) => item.setAttribute('aria-pressed', String(i === selected)));
      highlight(selected);
    });
  });
});


/* =========================================================
   TIMELINE SCROLL GLOW EFFECT
   ========================================================= */
const line = document.querySelector('.line');
const glow = document.querySelector('.glow');
const timelineContainer = document.querySelector('.timeline-container');

function updateGlow() {
  const containerRect = timelineContainer.getBoundingClientRect();
  const containerTop = containerRect.top + window.scrollY;
  const containerHeight = containerRect.height;
  const scrollMiddle = window.scrollY + window.innerHeight / 2;

  // Calculate progress ratio (0–1)
  let progress = (scrollMiddle - containerTop) / containerHeight;
  progress = Math.min(Math.max(progress, 0), 1);

  // Adjust glow height
  glow.style.height = `${progress * 100}%`;
}

// Update glow on scroll and resize
window.addEventListener('scroll', updateGlow);
window.addEventListener('resize', updateGlow);
updateGlow();


/* =========================================================
   PRELOADER FADE-OUT (DESKTOP + MOBILE)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dismissed = false;
  let exitTimer;
  let minimumTimer;
  let maximumTimer;

  function finish() {
    clearTimeout(window.portfolioLoaderFallback);
    clearTimeout(exitTimer);
    clearTimeout(minimumTimer);
    clearTimeout(maximumTimer);
    root.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    preloader?.setAttribute('aria-hidden', 'true');
    window.removeEventListener('load', whenReady);
    window.removeEventListener('pageshow', restore);
  }
  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(minimumTimer);
    clearTimeout(maximumTimer);
    preloader.querySelector('[data-loading-status]').textContent = 'Portfolio ready';
    preloader.classList.add('is-leaving');
    exitTimer = setTimeout(finish, motion.matches ? 0 : 380);
  }
  function whenReady() {
    const elapsed = performance.now() - (window.portfolioLoaderStarted || 0);
    minimumTimer = setTimeout(dismiss, motion.matches ? 0 : Math.max(0, 450 - elapsed));
  }
  function restore(event) { if (event.persisted) finish(); }
  if (!preloader || !root.classList.contains('is-loading')) {
    finish();
    return;
  }
  maximumTimer = setTimeout(dismiss, 1800);
  if (document.readyState === 'complete') whenReady();
  else window.addEventListener('load', whenReady, { once: true });
  window.addEventListener('pageshow', restore);
  motion.addEventListener('change', event => { if (event.matches && dismissed) finish(); });
});

/* Keep the navigation transparent at the top, then restore its surface on scroll. */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('site-nav');
  const hero = document.getElementById('home');
  let frame = 0;
  let heroHidden = hero.classList.contains('hidden');
  function updateNavSurface() {
    const atTop = window.scrollY <= 24 && !hero.classList.contains('hidden') && hero.getBoundingClientRect().bottom > nav.offsetHeight;
    nav.classList.toggle('is-at-top', atTop);
    nav.classList.toggle('is-scrolled', !atTop);
    frame = 0;
  }
  function scheduleNavSurface() {
    if (!frame) frame = requestAnimationFrame(updateNavSurface);
  }
  window.addEventListener('scroll', scheduleNavSurface, { passive: true });
  window.addEventListener('resize', scheduleNavSurface);
  window.addEventListener('pageshow', scheduleNavSurface);
  new MutationObserver(() => {
    const hidden = hero.classList.contains('hidden');
    if (hidden === heroHidden) return;
    heroHidden = hidden;
    scheduleNavSurface();
  }).observe(hero, { attributes: true, attributeFilter: ['class'] });
  updateNavSurface();
});

/* =========================================================
   RESUME DIALOG
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const downloadLink = document.getElementById('download-resume');
  const modal = document.getElementById('resume-modal');
  const closeModal = document.getElementById('close-modal');
  const preview = document.getElementById('resume-preview');
  let previousFocus;
  let previousOverflow;

  function hideResume() {
    modal.close();
  }

  // Open resume modal on click
  downloadLink.addEventListener('click', function (e) {
    e.preventDefault();
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    if (!preview.hasAttribute('src')) preview.src = preview.dataset.src;
    modal.showModal();
    document.body.style.overflow = 'hidden';
  });

  // Close modal on X button
  closeModal.addEventListener('click', hideResume);

  const fitControls = modal.querySelectorAll('[data-pdf-view]');
  fitControls.forEach(button => {
    button.addEventListener('click', () => {
      preview.src = preview.dataset.src.replace('view=Fit', `view=${button.dataset.pdfView}`);
      fitControls.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    });
  });

  // The native dialog keeps keyboard focus inside and supports Escape.
  modal.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow || '';
    previousFocus?.focus({ preventScroll: true });
  });

  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return;
    const bounds = modal.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) hideResume();
  });
});

/* Hero lighting stays separate from the portrait's local circle interaction. */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.getElementById('home');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let frame = 0;

  function resetInteraction() {
    cancelAnimationFrame(frame);
    frame = 0;
    hero.classList.remove('is-interactive');
  }

  hero.addEventListener('pointermove', event => {
    if (motion.matches || !pointer.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      hero.style.setProperty('--pointer-x', `${x}px`);
      hero.style.setProperty('--pointer-y', `${y}px`);
      hero.classList.add('is-interactive');
      frame = 0;
    });
  });
  hero.addEventListener('pointerleave', resetInteraction);
  motion.addEventListener('change', resetInteraction);
  pointer.addEventListener('change', resetInteraction);
  document.getElementById('download-resume').addEventListener('click', resetInteraction);
});

/* The image, glow and orbit tilt together; the bright arc follows the pointer. */
document.addEventListener('DOMContentLoaded', () => {
  const circle = document.querySelector('.hero-portrait .intro-image');
  const portrait = circle.closest('.hero-portrait');
  const pulse = circle.querySelector('.portrait-pulse-ring');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  let frame = 0;
  let pulseTimer;
  let pulseAnimation;
  let angle = -45;

  function resetPortrait() {
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(pulseTimer);
    pulseAnimation?.cancel();
    circle.classList.remove('is-engaged', 'is-pulsing');
    ['--portrait-tilt-x', '--portrait-tilt-y', '--portrait-angle'].forEach(name => circle.style.removeProperty(name));
    angle = -45;
  }
  circle.addEventListener('pointermove', event => {
    if (motion.matches || !pointer.matches || event.pointerType === 'touch') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = portrait.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      if (Math.hypot(x, y) > 0.12) {
        const target = Math.atan2(y, x) * 180 / Math.PI;
        angle += ((target - angle + 540) % 360 + 360) % 360 - 180;
      }
      circle.style.setProperty('--portrait-tilt-x', `${-y * 6}deg`);
      circle.style.setProperty('--portrait-tilt-y', `${x * 6}deg`);
      circle.style.setProperty('--portrait-angle', `${angle}deg`);
      circle.classList.add('is-engaged');
      frame = 0;
    });
  });
  circle.addEventListener('pointerleave', resetPortrait);
  circle.addEventListener('pointercancel', resetPortrait);
  circle.addEventListener('blur', resetPortrait);
  circle.addEventListener('click', () => {
    clearTimeout(pulseTimer);
    pulseAnimation?.cancel();
    circle.classList.add('is-pulsing');
    if (!motion.matches) {
      pulseAnimation = pulse.animate([
        { opacity: 0.85, transform: 'scale(0.96)' },
        { opacity: 0, transform: 'scale(1.13)' }
      ], { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
    pulseTimer = setTimeout(() => circle.classList.remove('is-pulsing'), 950);
  });
  motion.addEventListener('change', resetPortrait);
  pointer.addEventListener('change', resetPortrait);
  window.addEventListener('blur', resetPortrait);
  document.addEventListener('visibilitychange', () => { if (document.hidden) resetPortrait(); });
  document.getElementById('download-resume').addEventListener('click', resetPortrait);
  new MutationObserver(() => {
    if (document.getElementById('home').classList.contains('hidden')) resetPortrait();
  }).observe(document.getElementById('home'), { attributes: true, attributeFilter: ['class'] });
});

/* Reveal section groups once as they enter the viewport. */
document.addEventListener('DOMContentLoaded', () => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const groups = document.querySelectorAll('.section-heading, .whoami-section, .education-section, .services-container, .skills-subtitle, .skills-table, .portfolio-container, .credentials-layout, .contact-info, .contact-form, .footer-main, .footer-bottom');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
  groups.forEach((group, index) => {
    group.style.setProperty('--reveal-delay', `${index % 2 * 70}ms`);
    group.classList.add('section-reveal');
    observer.observe(group);
  });
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    groups.forEach(group => group.classList.add('is-visible'));
    observer.disconnect();
  });
});

/* Credentials: edit credentials-data.js to publish real records and documents. */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('credential-grid');
  const status = document.getElementById('credential-status');
  const filters = [...document.querySelectorAll('[data-credential-filter]')];
  const dialog = document.getElementById('credential-dialog');
  const categories = {
    certification: { label: 'Certification' },
    seminar: { label: 'Seminar' },
    training: { label: 'Training' },
    eligibility: { label: 'Professional eligibility' }
  };
  const records = (Array.isArray(window.portfolioCredentials) ? window.portfolioCredentials : [])
    .filter(record => record && typeof record.title === 'string' && record.title.trim() && categories[record.category]);
  let activeFilter = 'all';
  let previousFocus;
  let previousOverflow;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content != null) node.textContent = String(content);
    return node;
  }
  function icon(name) {
    const node = element('i', `fas ${name}`);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }
  function formatDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
  }
  function documentUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      return ['http:', 'https:', 'file:'].includes(url.protocol) ? url : null;
    } catch { return null; }
  }
  function showRecord(record, trigger) {
    previousFocus = trigger;
    previousOverflow = document.body.style.overflow;
    document.getElementById('credential-dialog-category').textContent = record.typeLabel || categories[record.category].label;
    document.getElementById('credential-dialog-title').textContent = record.title;
    document.getElementById('credential-dialog-issuer').textContent = record.issuer || '';
    document.getElementById('credential-dialog-issuer').hidden = !record.issuer;
    document.getElementById('credential-dialog-description').textContent = record.description || '';
    document.getElementById('credential-dialog-description').hidden = !record.description;
    const meta = document.getElementById('credential-dialog-meta');
    meta.replaceChildren();
    for (const [label, value] of [['Issued', formatDate(record.date)], ['Expires', formatDate(record.expires)], ['Credential ID', record.credentialId]]) {
      if (!value) continue;
      const item = element('div');
      item.append(element('dt', '', label), element('dd', '', value));
      meta.append(item);
    }
    meta.hidden = !meta.childElementCount;
    const documentArea = document.getElementById('credential-document');
    const fileLink = document.getElementById('credential-file-link');
    documentArea.replaceChildren();
    fileLink.removeAttribute('href');
    const url = documentUrl(record.file);
    fileLink.hidden = !url;
    document.getElementById('credential-privacy-note').hidden = !url || !record.signaturesRedacted;
    if (!url) documentArea.append(element('p', 'credential-status', 'No certificate file has been added yet.'));
    if (url) {
      fileLink.href = url.href;
      if (/\.(png|jpe?g|webp|gif|avif)$/i.test(url.pathname)) {
        const image = element('img');
        image.alt = `${record.title} certificate`;
        image.src = url.href;
        image.addEventListener('error', () => documentArea.replaceChildren(element('p', 'credential-status', 'Preview unavailable. Use the link below to open the document.')), { once: true });
        documentArea.append(image);
      } else if (/\.pdf$/i.test(url.pathname)) {
        const preview = element('iframe');
        preview.title = `${record.title} certificate preview`;
        preview.src = url.href;
        documentArea.append(preview);
      }
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    document.getElementById('credential-dialog-close').focus();
  }
  const groups = [
    { key: 'qualification', title: 'Professional qualifications', description: 'The foundations behind my work.', categories: ['certification', 'eligibility'] },
    { key: 'learning', title: 'Seminars & training', description: 'Learning with the tech community.', categories: ['seminar', 'training'] }
  ];
  const symbols = {
    certification: 'fa-award', eligibility: 'fa-user-check',
    community: 'fa-users', design: 'fa-bezier-curve', blockchain: 'fa-cubes', web: 'fa-code'
  };
  document.querySelectorAll('[data-credential-count]').forEach(counter => {
    const key = counter.dataset.credentialCount;
    const group = groups.find(item => item.key === key);
    counter.textContent = records.filter(record => key === 'all' || group?.categories.includes(record.category)).length;
  });
  function render() {
    const visibleGroups = groups.filter(group => activeFilter === 'all' || activeFilter === group.key);
    const visibleRecords = records.filter(record => visibleGroups.some(group => group.categories.includes(record.category)));
    grid.replaceChildren();
    grid.classList.toggle('is-filtered', activeFilter !== 'all');
    status.textContent = activeFilter === 'all'
      ? visibleRecords.length + ' credentials'
      : visibleRecords.length + ' ' + (activeFilter === 'qualification' ? 'qualifications' : 'seminars & training');
    if (!visibleRecords.length) {
      grid.append(element('p', 'credential-empty-note', 'No credentials added in this category.'));
      return;
    }
    visibleGroups.forEach(group => {
      const entries = records.filter(record => group.categories.includes(record.category));
      if (!entries.length) return;
      const section = element('section', 'credential-group credential-group--' + group.key);
      const heading = element('div', 'credential-group-heading');
      const headingCopy = element('div');
      const title = element('h3', '', group.title);
      title.id = 'credential-group-' + group.key;
      section.setAttribute('aria-labelledby', title.id);
      headingCopy.append(title, element('p', '', group.description));
      const count = element('span', 'credential-group-count', entries.length);
      count.setAttribute('aria-hidden', 'true');
      heading.append(headingCopy, count);
      section.append(heading);
      entries.forEach((record, index) => {
        const card = element('article', 'credential-card is-entering');
        card.style.setProperty('--card-delay', index * 45 + 'ms');
        const symbolKey = symbols[record.symbol] ? record.symbol : record.category;
        const mark = element('span', 'credential-mark credential-mark--' + symbolKey);
        mark.setAttribute('aria-hidden', 'true');
        mark.append(icon(symbols[symbolKey] || 'fa-book-open'));
        const summary = element('div', 'credential-summary');
        const category = record.typeLabel || categories[record.category].label;
        summary.append(element('span', 'credential-category', record.topic || category), element('h4', '', record.title));
        const date = formatDate(record.date);
        if (record.issuer || date) summary.append(element('p', 'credential-meta', [record.issuer, date].filter(Boolean).join(' · ')));
        if (record.description) summary.append(element('p', 'credential-description', record.description));
        if (documentUrl(record.file)) {
          const button = element('button', 'credential-view', 'View certificate');
          button.type = 'button';
          button.setAttribute('aria-label', 'View certificate for ' + record.title);
          button.setAttribute('aria-haspopup', 'dialog');
          button.append(icon('fa-arrow-up'));
          button.addEventListener('click', () => showRecord(record, button));
          summary.append(button);
        }
        card.append(mark, summary);
        section.append(card);
      });
      grid.append(section);
    });
  }
  function setFilter(category) {
    if (category === activeFilter) return;
    activeFilter = category;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.credentialFilter === category)));
    render();
  }
  filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.credentialFilter)));
  document.getElementById('credential-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow || '';
    document.getElementById('credential-document').replaceChildren();
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  });
  render();
});

/* Header controls keep exploration close to each section's introduction. */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('project-grid');
  const cards = [...document.querySelectorAll('#portfolio [data-project-format]')];
  const filters = [...document.querySelectorAll('[data-project-filter]')];
  const status = document.getElementById('project-filter-status');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Map();
  let activeFilter = 'all';

  document.querySelectorAll('[data-project-count]').forEach(counter => {
    const format = counter.dataset.projectCount;
    counter.textContent = cards.filter(card => format === 'all' || card.dataset.projectFormat === format).length;
  });
  function cancelAnimations() {
    animations.forEach(animation => animation.cancel());
    animations.clear();
  }
  filters.forEach(button => button.addEventListener('click', () => {
    const format = button.dataset.projectFilter;
    if (format === activeFilter) return;
    activeFilter = format;
    cancelAnimations();
    const visible = cards.filter(card => format === 'all' || card.dataset.projectFormat === format);
    cards.forEach(card => { card.hidden = !visible.includes(card); });
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    grid.classList.toggle('has-single-result', visible.length === 1);
    const label = format === 'web' ? 'website' : format === 'mobile' ? 'mobile project' : 'project';
    status.textContent = visible.length + ' ' + label + (visible.length === 1 ? '' : 's');
    if (motion.matches) return;
    visible.forEach((card, index) => {
      const animation = card.animate([
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 420, delay: index * 55, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
      animations.set(card, animation);
      animation.onfinish = () => { if (animations.get(card) === animation) animations.delete(card); };
    });
  }));
  motion.addEventListener('change', cancelAnimations);

  const copyButton = document.querySelector('[data-copy-email]');
  const emailLink = document.querySelector('#contact .contact-detail[href^="mailto:"]');
  const copyStatus = document.getElementById('email-copy-status');
  const fallback = document.getElementById('email-copy-fallback');
  const copyLabel = document.querySelector('[data-copy-label]');
  let resetTimer;
  copyButton?.addEventListener('click', async () => {
    const email = emailLink?.getAttribute('href').slice(7).split('?')[0];
    if (!email) return;
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(email);
      fallback.hidden = true;
      copyLabel.textContent = 'Copied!';
      copyStatus.textContent = 'Email address copied.';
      resetTimer = setTimeout(() => {
        copyLabel.textContent = 'Copy email';
        copyStatus.textContent = '';
      }, 3500);
    } catch {
      fallback.value = email;
      fallback.hidden = false;
      fallback.focus({ preventScroll: true });
      fallback.select();
      copyLabel.textContent = 'Select email';
      copyStatus.textContent = 'Select and copy the email address.';
    }
  });
});
