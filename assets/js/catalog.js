/** Shared initialization and local state for the Bootstrap component catalog. */
function setupContextualOverlays() {
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((trigger) => {
    bootstrap.Tooltip.getOrCreateInstance(trigger);
  });
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach((trigger) => {
    const popover = bootstrap.Popover.getOrCreateInstance(trigger);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('shown.bs.popover', () =>
      trigger.setAttribute('aria-expanded', 'true'),
    );
    trigger.addEventListener('hidden.bs.popover', () =>
      trigger.setAttribute('aria-expanded', 'false'),
    );
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') popover.hide();
    });
  });
}

function setupCatalogSearch() {
  const search = document.querySelector('[data-catalog-search]');
  if (!search) return;
  const cards = [...document.querySelectorAll('[data-catalog-entry]')];
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;
    cards.forEach((card) => {
      card.hidden = !card.textContent.toLowerCase().includes(query);
      if (!card.hidden) visibleCount += 1;
    });
    document.getElementById('catalogCount').textContent =
      `${visibleCount} of ${cards.length} references shown`;
    document.getElementById('catalogEmpty').hidden = visibleCount > 0;
  });
}

function setupCarousels() {
  document.querySelectorAll('.carousel').forEach((carousel) => {
    bootstrap.Carousel.getOrCreateInstance(carousel, { interval: false });
    carousel.addEventListener('slid.bs.carousel', (event) => {
      const total = carousel.querySelectorAll('.carousel-item').length;
      document.getElementById('carouselStatus').textContent = `Panel ${event.to + 1} of ${total}`;
    });
  });
}

function setupDemoPagination() {
  const pager = document.querySelector('[data-demo-pagination]');
  if (!pager) return;
  const projectPages = ['Planning overview.', 'Project delivery.', 'Team review.'];
  pager.querySelectorAll('[data-demo-page]').forEach((button) => {
    button.addEventListener('click', () => {
      pager.querySelectorAll('[data-demo-page]').forEach((item) => {
        const isCurrent = item === button;
        item.parentElement.classList.toggle('active', isCurrent);
        if (isCurrent) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      const page = Number(button.dataset.demoPage);
      document.getElementById('demoPageContent').textContent =
        `Page ${page} — ${projectPages[page - 1]}`;
    });
  });
}

function setupPlaceholderDemo() {
  const button = document.querySelector('[data-placeholder-toggle]');
  if (!button) return;
  button.addEventListener('click', () => {
    const preview = document.getElementById('placeholderPreview');
    const isLoaded = preview.getAttribute('aria-busy') === 'true';
    preview.setAttribute('aria-busy', String(!isLoaded));
    preview.querySelector('[data-placeholder-skeleton]').hidden = isLoaded;
    preview.querySelector('[data-placeholder-content]').hidden = !isLoaded;
    button.setAttribute('aria-pressed', String(isLoaded));
    window.MangaAdminUI.setButtonLabel(
      button,
      isLoaded ? 'Show loading skeleton' : 'Load sample content',
    );
    document.getElementById('placeholderStatus').textContent = isLoaded
      ? 'Sample content is ready.'
      : 'Loading skeleton is visible.';
  });
}

function setupRangeDemos() {
  document.querySelectorAll('[data-range-output]').forEach((range) => {
    range.addEventListener('input', () => {
      document.getElementById(range.dataset.rangeOutput).textContent = range.value;
    });
  });
  const progressInput = document.querySelector('[data-progress-input]');
  if (!progressInput) return;
  function updateProgress() {
    const value = progressInput.value;
    const bar = document.getElementById('demoProgressBar');
    bar.style.width = `${value}%`;
    bar.parentElement.setAttribute('aria-valuenow', value);
    document.getElementById('progressValue').textContent = `${value}% complete`;
  }
  progressInput.addEventListener('input', updateProgress);
  updateProgress();
}

function setupBusyDemo() {
  const button = document.querySelector('[data-busy-toggle]');
  if (!button) return;
  button.addEventListener('click', () => {
    const isBusy = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(isBusy));
    document.getElementById('busyIndicators').hidden = !isBusy;
    document.getElementById('busyStatus').textContent = isBusy
      ? 'Preparing the sample project…'
      : 'The demo is idle.';
    window.MangaAdminUI.setButtonLabel(button, isBusy ? 'Stop busy demo' : 'Start busy demo');
  });
}

function setupScrollspy() {
  document.querySelectorAll('[data-project-scrollspy]').forEach((container) => {
    const navigation = document.querySelector(container.dataset.bsTarget);
    const scrollspy = bootstrap.ScrollSpy.getOrCreateInstance(container, {
      target: navigation,
      rootMargin: '0px 0px -35%',
      threshold: [0.1, 0.5, 1],
      smoothScroll: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
    container.addEventListener('activate.bs.scrollspy', () => {
      navigation.querySelectorAll('a').forEach((link) => {
        if (link.classList.contains('active')) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
    window.addEventListener('load', () => scrollspy.refresh(), { once: true });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupContextualOverlays();
  setupCatalogSearch();
  setupCarousels();
  setupDemoPagination();
  setupPlaceholderDemo();
  setupRangeDemos();
  setupBusyDemo();
  setupScrollspy();
});
