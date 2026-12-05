/* Shared project navigation and a deliberately paced 3D screen viewer. */
document.addEventListener('DOMContentLoaded', () => {
  const projects = [...document.querySelectorAll('.project-showcase')];
  const sections = [...document.querySelectorAll('section[id]')];
  const footer = document.getElementById('site-footer');
  const viewer = document.getElementById('project-viewer');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const states = new Map();
  let activeProject = null;
  let originalSections = [];
  let originalTrigger = null;
  let footerWasHidden = false;
  let viewerState = null;
  let viewerTrigger = null;
  let previousOverflow = '';

  // Screen names describe the original project images, without adding claims.
  const captions = {
    project1: ['Island adventure homepage', 'Featured destinations', 'Tours, hotels & resorts', 'About the tourism office', 'Apuao Pequena Island', 'Palms Farm Resort', 'Tourist registration'],
    project2: ['Library overview', 'Media library', 'Navigation menu', 'Playlist dialog', 'Profile & media list', 'Music collection', 'Music playback'],
    project3: ['Home & nutrition services', 'Services overview', 'Frequently asked questions', 'Articles', 'About the nutritionist', 'Admin dashboard', 'Service programs'],
    project4: ['Restaurant homepage', 'Popular pizzas', 'Specialty pizzas', 'Pizza menu', 'More from the menu', 'About the restaurant', 'Store location']
  };
  const number = value => String(value).padStart(2, '0');

  function highlightNav(id) {
    document.querySelectorAll('#nav-links a, #sidebar a').forEach(link => {
      const selected = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function stopTour(state) {
    clearTimeout(state.timer);
    state.timer = null;
    state.playing = false;
    state.play.setAttribute('aria-pressed', 'false');
    state.play.querySelector('span').textContent = motion.matches ? 'Manual tour' : 'Play tour';
    state.play.querySelector('i').className = 'fas fa-play';
  }
  function scheduleTour(state) {
    clearTimeout(state.timer);
    state.timer = null;
    if (!state.playing || activeProject !== state.section || document.hidden || motion.matches || viewer.open || state.hovering) return;
    state.timer = setTimeout(() => {
      selectScreen(state, state.index + 1, false);
      scheduleTour(state);
    }, 5000);
  }
  function render(state, announce = true) {
    const total = state.slides.length;
    state.slides.forEach((slide, index) => {
      let offset = (index - state.index + total) % total;
      if (offset > total / 2) offset -= total;
      const distance = Math.abs(offset);
      const active = index === state.index;
      slide.style.setProperty('--offset', offset);
      slide.style.setProperty('--depth', `${-distance * 140}px`);
      slide.style.setProperty('--angle', `${offset * -28}deg`);
      slide.style.setProperty('--scale', active ? '1' : '0.92');
      slide.style.zIndex = 10 - distance;
      slide.classList.toggle('is-active', active);
      slide.classList.toggle('is-visible', distance <= 1);
      slide.tabIndex = active ? 0 : -1;
      slide.setAttribute('aria-hidden', String(distance > 1));
      slide.setAttribute('aria-label', `${active ? 'Expand' : 'Select'} ${state.labels[index]}, screen ${index + 1} of ${total}`);
      if (active) slide.setAttribute('aria-haspopup', 'dialog');
      else slide.removeAttribute('aria-haspopup');
      if (distance <= 1) slide.querySelector('img').loading = 'eager';
      state.thumbnails[index].setAttribute('aria-pressed', String(active));
    });
    state.section.querySelector('.gallery-counter').textContent = `${number(state.index + 1)} / ${number(total)}`;
    state.section.querySelector('.gallery-title').textContent = state.labels[state.index];
    if (announce) state.section.querySelector('.gallery-announcement').textContent = `Screen ${state.index + 1} of ${total}: ${state.labels[state.index]}`;
    const thumb = state.thumbnails[state.index];
    const strip = state.section.querySelector('.gallery-thumbnails');
    const left = thumb.offsetLeft - strip.offsetLeft;
    if (left < strip.scrollLeft || left + thumb.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: Math.max(0, left - strip.clientWidth / 2 + thumb.offsetWidth / 2), behavior: motion.matches ? 'instant' : 'smooth' });
    }
    if (viewer.open && viewerState === state) renderViewer();
  }
  function selectScreen(state, index, manual = true) {
    if (manual) stopTour(state);
    const followFocus = !viewer.open && state.slides.includes(document.activeElement);
    if (followFocus) state.section.querySelector('.gallery-stage').focus({ preventScroll: true });
    state.index = (index + state.slides.length) % state.slides.length;
    render(state, manual);
    if (followFocus) state.slides[state.index].focus({ preventScroll: true });
  }
  function renderViewer() {
    const source = viewerState.slides[viewerState.index].querySelector('img');
    const image = document.getElementById('project-viewer-image');
    image.src = source.src;
    image.alt = `${viewerState.title}: ${viewerState.labels[viewerState.index]}`;
    document.getElementById('project-viewer-title').textContent = `${viewerState.title} / ${viewerState.labels[viewerState.index]}`;
    document.getElementById('project-viewer-count').textContent = `${number(viewerState.index + 1)} / ${number(viewerState.slides.length)}`;
    document.getElementById('project-viewer-original').href = source.src;
  }
  function openViewer(state, trigger) {
    stopTour(state);
    viewerState = state;
    viewerTrigger = trigger;
    previousOverflow = document.body.style.overflow;
    renderViewer();
    viewer.showModal();
    document.body.style.overflow = 'hidden';
    document.getElementById('project-viewer-close').focus();
  }
  function galleryKey(event, state) {
    let index;
    if (event.key === 'ArrowLeft') index = state.index - 1;
    if (event.key === 'ArrowRight') index = state.index + 1;
    if (event.key === 'Home') index = 0;
    if (event.key === 'End') index = state.slides.length - 1;
    if (index == null || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    selectScreen(state, index);
  }

  projects.forEach(section => {
    const gallery = section.querySelector('.project-gallery');
    const stage = section.querySelector('.gallery-stage');
    const slides = [...section.querySelectorAll('.gallery-slide')];
    const state = { section, slides, index: 0, title: section.querySelector('.project-header h2').textContent, labels: captions[section.id], thumbnails: [], play: section.querySelector('.gallery-play'), playing: false, hovering: false, timer: null };
    states.set(section.id, state);
    let gesture = null;
    let suppressClickUntil = 0;
    const strip = section.querySelector('.gallery-thumbnails');
    slides.forEach((slide, index) => {
      const image = slide.querySelector('img');
      image.alt = `${state.title}: ${state.labels[index]}`;
      const thumbnail = document.createElement('button');
      thumbnail.type = 'button';
      thumbnail.className = 'gallery-thumbnail';
      thumbnail.setAttribute('aria-label', `Show ${state.labels[index]}, screen ${index + 1}`);
      const thumbImage = image.cloneNode();
      thumbImage.alt = '';
      thumbImage.loading = 'lazy';
      const indexLabel = document.createElement('span');
      indexLabel.textContent = number(index + 1);
      indexLabel.setAttribute('aria-hidden', 'true');
      thumbnail.append(thumbImage, indexLabel);
      thumbnail.addEventListener('click', () => selectScreen(state, index));
      strip.append(thumbnail);
      state.thumbnails.push(thumbnail);
      slide.addEventListener('click', event => {
        if (Date.now() < suppressClickUntil) { event.preventDefault(); return; }
        if (index !== state.index) selectScreen(state, index);
        else openViewer(state, slide);
      });
    });
    section.querySelector('.gallery-screen-total').textContent = `${number(slides.length)} SCREENS`;
    section.querySelector('.gallery-previous').addEventListener('click', () => selectScreen(state, state.index - 1));
    section.querySelector('.gallery-next').addEventListener('click', () => selectScreen(state, state.index + 1));
    section.querySelector('.gallery-expand').addEventListener('click', event => openViewer(state, event.currentTarget));
    gallery.addEventListener('keydown', event => galleryKey(event, state));
    state.play.addEventListener('click', () => {
      if (state.playing) return stopTour(state);
      if (motion.matches) return;
      state.playing = true;
      state.play.setAttribute('aria-pressed', 'true');
      state.play.querySelector('span').textContent = 'Pause tour';
      state.play.querySelector('i').className = 'fas fa-pause';
      scheduleTour(state);
    });
    gallery.addEventListener('focusin', event => {
      if (!event.target.closest('.gallery-play')) stopTour(state);
    });
    stage.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      state.hovering = true;
      clearTimeout(state.timer);
    });
    stage.addEventListener('pointerleave', () => { state.hovering = false; scheduleTour(state); });
    stage.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      gesture = { x: event.clientX, y: event.clientY, id: event.pointerId };
    });
    stage.addEventListener('pointercancel', () => { gesture = null; });
    stage.addEventListener('pointerup', event => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
      gesture = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      suppressClickUntil = Date.now() + 400;
      selectScreen(state, state.index + (dx < 0 ? 1 : -1));
    });
    render(state, false);
    gallery.classList.add('gallery-ready');
  });

  function openProject(id, trigger, fromHistory = false) {
    const state = states.get(id);
    if (!state) return;
    if (viewer.open) viewer.close();
    if (!activeProject) {
      originalSections = sections.filter(section => !section.classList.contains('hidden'));
      originalTrigger = trigger || null;
      footerWasHidden = footer.classList.contains('hidden');
    }
    states.forEach(stopTour);
    sections.forEach(section => section.classList.toggle('hidden', section !== state.section));
    activeProject = state.section;
    highlightNav('portfolio');
    footer.classList.add('hidden');
    state.hovering = false;
    render(state, false);
    state.section.querySelector('.project-header h2').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!fromHistory && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  }
  function restorePortfolio(targetId = 'portfolio', scroll = true) {
    if (!activeProject) return;
    if (viewer.open) viewer.close();
    states.forEach(stopTour);
    sections.forEach(section => section.classList.toggle('hidden', !originalSections.includes(section)));
    footer.classList.toggle('hidden', footerWasHidden);
    activeProject = null;
    highlightNav(targetId);
    const target = document.getElementById(targetId);
    if (scroll) {
      if (targetId === 'portfolio') originalTrigger?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }
  document.querySelectorAll('.viewmore-btn').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      openProject(button.closest('.portfolio-item').dataset.project, button);
    });
  });
  projects.forEach(section => {
    section.querySelector('.back-btn').addEventListener('click', () => {
      restorePortfolio();
      history.pushState(null, '', '#portfolio');
    });
    section.querySelector('[data-next-project]').addEventListener('click', event => openProject(event.currentTarget.dataset.nextProject));
  });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.classList.contains('viewmore-btn')) return;
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      if (activeProject && sections.some(section => section.id === id && !section.classList.contains('project-details'))) restorePortfolio(id, false);
    });
  });
  function handleProjectHash() {
    const id = location.hash.slice(1);
    if (states.has(id)) {
      if (activeProject?.id !== id) openProject(id, null, true);
    } else if (activeProject) restorePortfolio(sections.some(section => section.id === id) ? id : 'portfolio');
  }
  window.addEventListener('hashchange', handleProjectHash);
  window.addEventListener('popstate', handleProjectHash);
  handleProjectHash();
  document.getElementById('project-viewer-close').addEventListener('click', () => viewer.close());
  document.getElementById('project-viewer-previous').addEventListener('click', () => selectScreen(viewerState, viewerState.index - 1));
  document.getElementById('project-viewer-next').addEventListener('click', () => selectScreen(viewerState, viewerState.index + 1));
  viewer.addEventListener('keydown', event => galleryKey(event, viewerState));
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    const trigger = viewerTrigger?.isConnected && viewerTrigger.tabIndex >= 0 ? viewerTrigger : viewerState.section.querySelector('.gallery-expand');
    if (activeProject === viewerState.section) trigger.focus({ preventScroll: true });
    document.getElementById('project-viewer-image').removeAttribute('src');
    viewerState = null;
  });
  document.addEventListener('visibilitychange', () => states.forEach(scheduleTour));
  function updateMotion() {
    states.forEach(state => {
      stopTour(state);
      state.play.disabled = motion.matches;
      state.play.title = motion.matches ? 'Automatic tours are disabled while reduced motion is enabled.' : 'Advance through the screens every five seconds';
    });
  }
  motion.addEventListener('change', updateMotion);
  updateMotion();
});
