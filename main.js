const icons = {
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-up': '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  'up-right': '<path d="M6 18 18 6M8 6h10v10"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/>',
  workflow: '<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v7a3 3 0 0 0 3 3H14m3.5-2V9a3 3 0 0 0-3-3H10"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4m-8 9 2 2 4-4"/>',
  sparkle: '<path d="M12 1.7c.9 6.1 3.1 8.3 10.3 10.3-7.2 2-9.4 4.2-10.3 10.3C11.1 16.2 8.9 14 1.7 12 8.9 10 11.1 7.8 12 1.7Z"/>',
  sparkles: '<path d="M10 2c1 5.2 2.8 7 8 8-5.2 1-7 2.8-8 8-1-5.2-2.8-7-8-8 5.2-1 7-2.8 8-8Zm8 12v8m-4-4h8"/>',
  chart: '<path d="M3 3v18h18M8 16v-4m4 4V7m4 9v-6m4 6V4"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-12 0v11"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',
  play: '<path d="M8 5v14l12-7-12-7Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M7 3H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3l-5-2-2 2a14.7 14.7 0 0 1-7-7l2-2-2-5Z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.4"/><path d="m4 17 4-4 3 3 4.5-5 5.5 6"/>',
  flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3.6-6-5-10-1.4 3.3-3.7 4.5-4 7-.9-.6-1.4-1.5-1.5-3C6.4 11 5 13 5 15a7 7 0 0 0 7 7Z"/>',
};

const services = [
  { title: 'Business Analysis', icon: 'workflow', focus: 'Requirements, stakeholder analysis, process modeling và tài liệu nghiệp vụ.', art: 'flow', target: '#about' },
  { title: 'IT Project Management', icon: 'calendar', focus: 'Lập kế hoạch, WBS, tiến độ, nguồn lực và quản trị rủi ro.', art: 'gantt', target: '#project-thesisswap' },
  { title: 'Data Visualization', icon: 'chart', focus: 'Khám phá dữ liệu, thiết kế dashboard và báo cáo nghiệp vụ.', art: 'bars', target: '#project-it-project-risk-analysis' },
  { title: 'UI/UX & Web Design', icon: 'layout', focus: 'Wireframe, user flow, prototype và phát triển website WordPress.', art: 'wireframe', target: '#project-wordpress-website' },
];

const processSteps = [
  { title: 'Discover', text: 'Tìm hiểu bối cảnh và nhu cầu.', icon: 'search' },
  { title: 'Analyze', text: 'Làm rõ yêu cầu và quy trình.', icon: 'workflow' },
  { title: 'Plan', text: 'Xác định phạm vi và tiến độ.', icon: 'list' },
  { title: 'Execute', text: 'Triển khai và theo dõi.', icon: 'play' },
  { title: 'Evaluate', text: 'Đánh giá và rút kinh nghiệm.', icon: 'check' },
];

const { profile, tools, projects } = window.portfolioData;

function icon(name) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function image(src, alt, className) {
  const node = element('img', className);
  node.src = src;
  node.alt = alt;
  node.decoding = 'async';
  node.loading = 'lazy';
  return node;
}

document.querySelectorAll('[data-icon]').forEach((node) => { node.innerHTML = icon(node.dataset.icon); });
document.querySelectorAll('[data-profile]').forEach((node) => { node.textContent = profile[node.dataset.profile]; });
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#hero-title .title-mask span').textContent = profile.role[0];
document.querySelector('#hero-title em').textContent = profile.role[1];

if (profile.portrait.src) {
  const portrait = image(profile.portrait.src, profile.portrait.alt, 'portrait-image');
  portrait.loading = 'eager';
  portrait.fetchPriority = 'high';
  portrait.width = 960;
  portrait.height = 1322;
  document.querySelector('#portrait').replaceChildren(portrait);
}

document.querySelectorAll('[data-cv]').forEach((slot) => {
  const control = element(profile.cv ? 'a' : 'button', 'button button-secondary');
  control.innerHTML = `Download CV ${icon('download')}`;
  if (profile.cv) {
    control.href = profile.cv;
    control.download = '';
  } else {
    control.type = 'button';
    control.disabled = true;
    control.title = 'CV chưa được cung cấp';
  }
  slot.append(control);
});

const visuals = {
  flow: '<i></i><i></i><i></i><i></i><b></b><b></b>',
  gantt: '<i></i><i></i><i></i><i></i><b></b><b></b><b></b><b></b>',
  bars: '<i></i><i></i><i></i><i></i><i></i><i></i>',
  wireframe: '<i></i><i></i><i></i><i></i><b></b><b></b><b></b>',
};

const serviceGrid = document.querySelector('#service-grid');
services.forEach(({ title, icon: glyph, focus, art, target }) => {
  const card = element('article', `service-card service-${art} reveal`);
  const badge = element('span', 'service-icon');
  badge.innerHTML = icon(glyph);
  const visual = element('div', `service-visual visual-${art}`);
  visual.setAttribute('aria-hidden', 'true');
  visual.innerHTML = visuals[art];
  const link = element('a', 'circle-link');
  link.href = target;
  link.setAttribute('aria-label', `Tìm hiểu thêm về ${title}`);
  link.innerHTML = icon('up-right');
  card.append(badge, element('h3', '', title), element('p', '', focus), visual, link);
  serviceGrid.append(card);
});

const strengths = document.querySelector('#strengths');
profile.strengths.forEach((strength) => strengths.append(element('li', '', strength)));

const { education } = profile;
const schoolLogo = image(education.logo, 'Logo VKU', 'school-logo');
const school = element('div', 'education-copy');
school.append(element('p', 'eyebrow', 'Education'), element('h3', '', education.school), element('p', '', education.program));
document.querySelector('#education').append(schoolLogo, school);

const projectGrid = document.querySelector('#project-grid');
const projectIcons = ['calendar', 'chart', 'layout', 'flame'];
projects.forEach((project, index) => {
  const card = element('article', 'project-card reveal');
  card.id = `project-${project.slug}`;
  const mediaLink = element('a', `project-media project-media-${index + 1}`);
  mediaLink.href = project.path;
  mediaLink.setAttribute('aria-label', `Xem dự án ${project.title}`);
  const cover = project.gallery.find((entry) => entry.src);
  if (cover) {
    mediaLink.classList.add('has-project-image');
    mediaLink.append(image(cover.src, cover.alt));
  } else {
    const symbol = element('span', 'project-symbol');
    symbol.innerHTML = icon(projectIcons[index]);
    mediaLink.append(symbol, element('span', 'project-placeholder-label', 'Ảnh dự án sẽ được bổ sung'));
  }

  const details = element('div', 'project-summary');
  const meta = element('div', 'project-meta');
  meta.append(element('p', 'eyebrow', project.category));
  project.tools.forEach((id) => {
    const tool = tools.find((entry) => entry.id === id);
    if (tool) meta.append(image(tool.logo, tool.label, 'project-tool'));
  });
  const caseLink = element('a', 'text-link', 'View Case Study');
  caseLink.href = project.path;
  caseLink.setAttribute('aria-label', `View Case Study — ${project.title}`);
  caseLink.insertAdjacentHTML('beforeend', icon('up-right'));
  details.append(meta, element('h3', '', project.title), element('p', 'project-description', project.description), caseLink);
  card.append(mediaLink, details);
  projectGrid.append(card);

  [mediaLink, caseLink].forEach((link) => {
    link.addEventListener('click', () => { mediaLink.style.viewTransitionName = 'project-cover'; });
  });
});

const toolGrid = document.querySelector('#tool-grid');
tools.forEach((tool) => {
  const item = element('li', 'tool-item');
  item.tabIndex = 0;
  item.setAttribute('aria-describedby', `tool-${tool.id}`);
  const tooltip = element('span', 'tool-purpose', tool.purpose);
  tooltip.id = `tool-${tool.id}`;
  tooltip.setAttribute('role', 'tooltip');
  item.append(image(tool.logo, '', 'tool-icon'), element('span', 'tool-label', tool.label), tooltip);
  toolGrid.append(item);
});

const processList = document.querySelector('#process-list');
processSteps.forEach(({ title, text, icon: glyph }, index) => {
  const item = element('li', 'process-step');
  const mark = element('span', 'process-icon');
  mark.innerHTML = icon(glyph);
  const titleArea = element('div', 'process-title');
  const number = element('span', 'process-number', String(index + 1).padStart(2, '0'));
  number.setAttribute('aria-hidden', 'true');
  titleArea.append(number, element('h3', '', title));
  item.append(mark, titleArea, element('p', '', text));
  processList.append(item);
});

const contactActions = document.querySelector('#contact-actions');
const footerSocial = document.querySelector('#footer-social');
const contacts = [
  { label: 'Email', href: profile.email && `mailto:${profile.email}`, icon: 'mail' },
  { label: 'LinkedIn', href: profile.linkedIn, icon: 'up-right' },
  { label: 'GitHub', href: profile.gitHub, icon: 'up-right' },
  { label: 'Điện thoại', href: profile.phone && `tel:${profile.phone}`, icon: 'phone' },
  { label: 'Download CV', href: profile.cv, icon: 'download', download: true },
];
contacts.filter(({ href }) => href).forEach(({ label, href, icon: glyph, download }) => {
  const link = element('a', 'button button-secondary', label);
  link.href = href;
  if (download) link.download = '';
  link.insertAdjacentHTML('beforeend', icon(glyph));
  contactActions.append(link);
  if (!download) footerSocial.append(link.cloneNode(true));
});
if (!contactActions.childElementCount) {
  contactActions.append(element('p', 'contact-note', 'Thông tin liên hệ sẽ được cập nhật.'));
  footerSocial.hidden = true;
}

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const navLinks = Array.from(nav.querySelectorAll('a'));
function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.header-inner')) setMenu(false);
});

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add('in-view');
      reveal.unobserve(target);
    });
  }, { threshold: 0.08 });
  document.documentElement.classList.add('has-reveal');
  document.querySelectorAll('.reveal').forEach((node) => reveal.observe(node));
}

const trackedSections = navLinks.map((link) => document.querySelector(link.hash));
const scrollProgress = document.querySelector('.scroll-progress');
let scrollFrame = 0;
let activeSection = null;

function updateScroll() {
  scrollFrame = 0;
  const page = document.documentElement;
  const extent = page.scrollHeight - page.clientHeight;
  const progress = extent > 0 ? window.scrollY / extent : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(1, progress)})`;
  const marker = Math.min(260, window.innerHeight * 0.36);
  const current = progress > 0.995 ? trackedSections.at(-1) :
    [...trackedSections].reverse().find((section) => section.getBoundingClientRect().top <= marker) ?? trackedSections[0];
  if (current === activeSection) return;
  activeSection = current;
  navLinks.forEach((link) => {
    if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function requestScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}
window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate);
window.addEventListener('pageshow', () => {
  document.querySelectorAll('.project-media').forEach((media) => media.style.removeProperty('view-transition-name'));
  requestScrollUpdate();
});
updateScroll();

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
function followPointer(node, distance) {
  node.addEventListener('pointermove', (event) => {
    if (motion.matches || !pointer.matches) return;
    const bounds = node.getBoundingClientRect();
    node.style.setProperty('--pointer-x', `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * distance}px`);
    node.style.setProperty('--pointer-y', `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height * distance}px`);
  });
  node.addEventListener('pointerleave', () => {
    node.style.removeProperty('--pointer-x');
    node.style.removeProperty('--pointer-y');
  });
}
followPointer(document.querySelector('.hero-art'), 15);
document.querySelectorAll('.magnetic').forEach((node) => followPointer(node, 7));
(() => {
  const strip = document.querySelector('.highlights');
  const list = strip?.querySelector('.highlight-list');
  if (!list) return;

  const windowBox = document.createElement('div');
  windowBox.className = 'highlight-window';

  const track = document.createElement('div');
  track.className = 'highlight-track';

  const copy = list.cloneNode(true);
  copy.classList.add('highlight-copy');
  copy.setAttribute('aria-hidden', 'true');

  track.append(list, copy);
  windowBox.append(track);
  strip.append(windowBox);
})();