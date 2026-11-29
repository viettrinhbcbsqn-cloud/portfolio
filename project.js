(() => {
  const data = window.portfolioData;
  const project = data?.projects.find(({ slug }) => slug === document.body.dataset.project);
  if (!project) return;

  const icons = {
    archive: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    left: '<path d="m12 19-7-7 7-7m-7 7h14"/>',
    right: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    diagonal: '<path d="M7 17 17 7M7 7h10v10"/>',
    fullscreen: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4M8 10.5h5m-2.5-2.5v5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
  };

  const find = (selector) => document.querySelector(selector);

  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  }

  function icon(name) {
    const template = document.createElement('template');
    template.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
    return template.content.firstElementChild;
  }

  function control(symbol, label, action, className = 'case-icon-button') {
    const button = node('button', className);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.append(icon(symbol));
    button.addEventListener('click', action);
    return button;
  }

  function resolveSitePath(path) {
    if (typeof path !== 'string' || !path.trim()) return null;
    try {
      const source = path.trim();
      const external = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(source);
      const url = new URL(external ? source : `../${source.replace(/^\//, '')}`, document.baseURI);
      const allowed = external ? ['https:', 'http:'] : ['https:', 'http:', 'file:'];
      return allowed.includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function assetSlot(title, className = 'case-image-placeholder') {
    const placeholder = node('div', className);
    placeholder.append(icon('archive'), node('span', '', title), node('small', '', 'Chưa có ảnh dự án'));
    return placeholder;
  }

  function galleryImage(item, src, lazy = false) {
    const image = node('img');
    image.src = src;
    image.alt = item.alt || item.title;
    image.decoding = 'async';
    if (lazy) image.loading = 'lazy';
    return image;
  }

  function projectLink(label, href, className = 'case-text-link') {
    const link = node('a', className, label);
    link.href = href;
    link.append(icon('diagonal'));
    return link;
  }

  function addSection(container, title, value, list = false) {
    const entries = (Array.isArray(value) ? value : [value]).filter(Boolean);
    if (!entries.length) return;

    const section = node('section', 'case-detail');
    const heading = node('h2', '', title);
    heading.lang = 'en';
    section.append(heading);

    if (list) {
      const items = node('ul');
      entries.forEach((entry) => items.append(node('li', '', entry)));
      section.append(items);
    } else {
      entries.forEach((entry) => section.append(node('p', '', entry)));
    }

    container.append(section);
  }

  function renderDetails() {
    document.title = `${project.title} | ${data.profile.shortName}`;
    find('.case-hero h1').textContent = project.title;
    find('.case-hero-summary').textContent = project.description;
    find('.case-category').textContent = project.category;
    const details = find('.case-details');
    addSection(details, 'Project Overview', project.overview || project.description);
    addSection(details, 'Business Context', project.businessContext);
    addSection(details, 'My Role', project.myRole);
    addSection(details, 'Problem Statement', project.problemStatement);
    addSection(details, 'Analysis & Solution', project.analysisSolution);
    addSection(details, 'Deliverables', project.deliverables, true);

    const closing = find('.case-closing');
    const tools = data.tools.filter(({ id }) => project.tools.includes(id));
    if (tools.length) {
      const section = node('section', 'case-detail');
      const heading = node('h2', '', 'Tools Used');
      heading.lang = 'en';
      const list = node('ul', 'case-tools');
      tools.forEach((tool) => {
        const item = node('li', 'case-tool');
        const logoSrc = resolveSitePath(tool.logo);
        if (logoSrc) item.append(galleryImage({ alt: '', title: '' }, logoSrc, true));
        item.append(document.createTextNode(tool.label));
        list.append(item);
      });
      section.append(heading, list);
      closing.append(section);
    }
    addSection(closing, 'Key Learnings', project.keyLearnings, true);

    const projectLinks = project.links.map(({ href, label }) => ({ label, href: resolveSitePath(href) }));
    const links = projectLinks.filter(({ href, label }) => href && label);
    if (links.length) {
      const section = node('section', 'case-detail');
      const heading = node('h2', '', 'Project Links');
      heading.lang = 'en';
      const list = node('ul', 'case-link-list');
      links.forEach(({ label, href }) => {
        const item = node('li');
        item.append(projectLink(label, href));
        list.append(item);
      });
      section.append(heading, list);
      closing.append(section);
    }
    closing.hidden = !closing.childElementCount;

    const next = data.projects[(data.projects.indexOf(project) + 1) % data.projects.length];
    const nextPath = resolveSitePath(next.path);
    if (next !== project && nextPath) {
      const link = projectLink(next.title, nextPath, 'case-next-link');
      const nextCase = find('.case-next');
      nextCase.append(link);
      nextCase.hidden = false;
    }
  }

  function renderGallery() {
    const gallery = find('.case-gallery');
    const items = project.gallery.map((item) => ({ ...item, url: resolveSitePath(item.src) }));
    if (!items.length) return;

    const cover = items.find(({ url }) => url);
    const heroVisual = find('.case-hero-visual');
    heroVisual.style.viewTransitionName = 'project-cover';
    if (cover) {
      const heroPlaceholder = heroVisual.firstElementChild;
      const coverImage = galleryImage(cover, cover.url);
      coverImage.addEventListener('error', () => heroVisual.replaceChildren(heroPlaceholder), { once: true });
      heroVisual.replaceChildren(coverImage);
    }

    let active = 0;
    let zoomed = false;
    let opener;

    const stage = find('.case-gallery-stage');
    const caption = find('.case-gallery-caption');
    const count = find('.case-gallery-count');
    const dialog = find('.case-lightbox');
    const lightboxStage = find('.case-lightbox-stage');
    const lightboxCaption = find('.case-lightbox-caption');
    const lightboxCount = find('.case-lightbox-count');

    function zoom(nextZoom) {
      zoomed = nextZoom;
      lightboxStage.classList.toggle('is-zoomed', zoomed);
      zoomButton.setAttribute('aria-pressed', String(zoomed));
      if (!zoomed) lightboxStage.scrollTo(0, 0);
    }

    function setCaption(target, item) {
      target.replaceChildren(node('strong', '', item.title));
      if (item.caption) target.append(node('span', '', item.caption));
    }

    function paintLightbox(item) {
      zoom(false);
      const visual = item.url ? galleryImage(item, item.url) : assetSlot(item.title);
      visual.addEventListener('error', () => {
        if (visual.parentElement !== lightboxStage) return;
        lightboxStage.replaceChildren(assetSlot(item.title));
        zoomButton.disabled = true;
      }, { once: true });
      lightboxStage.replaceChildren(visual);
      zoomButton.disabled = !item.url;
      setCaption(lightboxCaption, item);
      lightboxCount.textContent = `${active + 1} / ${items.length}`;
    }

    function openLightbox() {
      opener = document.activeElement;
      paintLightbox(items[active]);
      dialog.showModal();
      closeButton.focus();
    }

    function paint() {
      const item = items[active];
      const hadStageFocus = stage.contains(document.activeElement);
      if (item.url) {
        const preview = control('fullscreen', `Xem ảnh ${item.title}`, openLightbox, 'case-preview-button');
        const image = galleryImage(item, item.url, true);
        image.addEventListener('error', () => {
          if (preview.parentElement === stage) stage.replaceChildren(assetSlot(item.title));
        }, { once: true });
        preview.prepend(image);
        stage.replaceChildren(preview);
        if (hadStageFocus) preview.focus();
      } else {
        stage.replaceChildren(assetSlot(item.title));
        if (hadStageFocus) find('.case-gallery-controls button')?.focus();
      }
      setCaption(caption, item);
      count.textContent = `${active + 1} / ${items.length}`;
      if (dialog.open) paintLightbox(item);
    }

    function change(step) {
      active = (active + step + items.length) % items.length;
      paint();
    }

    function keyboardNavigation(event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (zoomed && event.target === lightboxStage) return;
      event.preventDefault();
      change(event.key === 'ArrowLeft' ? -1 : 1);
    }

    const closeButton = control('close', 'Đóng bộ xem ảnh', () => dialog.close());
    const zoomButton = control('zoom', 'Phóng to ảnh', () => zoom(!zoomed));
    zoomButton.setAttribute('aria-pressed', 'false');
    const actions = find('.case-lightbox-actions');
    actions.append(zoomButton);
    if (document.fullscreenEnabled && dialog.requestFullscreen) {
      const fullscreen = control('fullscreen', 'Bật hoặc tắt toàn màn hình', async () => {
        try {
          if (document.fullscreenElement === dialog) await document.exitFullscreen();
          else await dialog.requestFullscreen();
        } catch {
          // The modal already provides a viewport-size preview.
        }
      });
      actions.append(fullscreen);
    }
    actions.append(closeButton);

    if (items.length > 1) {
      const previous = () => control('left', 'Ảnh trước', () => change(-1));
      const next = () => control('right', 'Ảnh tiếp theo', () => change(1));
      find('.case-gallery-controls').append(previous(), next());
      find('.case-lightbox-controls').append(previous(), next());
      gallery.addEventListener('keydown', keyboardNavigation);
      dialog.addEventListener('keydown', keyboardNavigation);
    }

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (document.fullscreenElement === dialog) document.exitFullscreen().catch(() => {});
      zoom(false);
      if (opener?.isConnected) opener.focus();
      else find('.case-gallery-controls button')?.focus();
    });

    paint();
    gallery.hidden = false;
    const photoIndexes = items.flatMap((item, index) => item.url ? [index] : []);

if (project.slug === 'thesisswap' && photoIndexes.length > 1) {
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pauseButton = document.createElement('button');
  pauseButton.type = 'button';
  pauseButton.className = 'button button-secondary';
  pauseButton.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
  find('.case-gallery-controls').append(pauseButton);

  pauseButton.addEventListener('click', () => {
    paused = !paused;
    pauseButton.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
  });

  setInterval(() => {
    if (paused || dialog.open || document.hidden) return;

    const { top, bottom } = stage.getBoundingClientRect();
    if (bottom <= 0 || top >= window.innerHeight) return;

    active = photoIndexes.find((index) => index > active) ?? photoIndexes[0];
    paint();
  }, 3000);
}
    find('.case-gallery-link').hidden = false;
  }

  renderDetails();
  renderGallery();
})();
