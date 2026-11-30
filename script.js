document.documentElement.classList.add('js');

const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

function closeMenu() {
  header.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
}

menuToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) {
    closeMenu();
  }
});

const filterTabs = document.querySelectorAll('.filter-tab');
const serviceSearch = document.getElementById('serviceSearch');
const priceGrid = document.getElementById('priceGrid');
const serviceRows = document.querySelectorAll('.service-row');
const priceGroups = document.querySelectorAll('.price-group');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';

function normalizeText(value) {
  return value.toLowerCase().replaceAll('ё', 'е').trim();
}

function applyPriceFilter() {
  const query = normalizeText(serviceSearch.value);
  let visibleCount = 0;

  serviceRows.forEach((row) => {
    const categoryMatches = activeFilter === 'all' || row.dataset.category === activeFilter;
    const searchMatches = !query || normalizeText(row.dataset.search).includes(query);
    const isVisible = categoryMatches && searchMatches;
    row.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  priceGroups.forEach((group) => {
    const visibleRows = [...group.querySelectorAll('.service-row')].filter((row) => !row.hidden);
    group.hidden = visibleRows.length === 0;
  });

  noResults.hidden = visibleCount !== 0;
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter;
    priceGrid.dataset.filter = activeFilter;

    filterTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    applyPriceFilter();
  });
});

serviceSearch.addEventListener('input', applyPriceFilter);

document.querySelectorAll('[data-service]').forEach((link) => {
  const message = `Здравствуйте! Хочу записаться: ${link.dataset.service}. Подскажите, пожалуйста, свободное время.`;
  link.href = `https://wa.me/77711541629?text=${encodeURIComponent(message)}`;
});

const galleryItems = [
  {
    src: 'assets/work-fade.jpg',
    alt: 'Мужская стрижка с плавным переходом',
    caption: 'Мужская стрижка'
  },
  {
    src: 'assets/work-kids.jpg',
    alt: 'Детская стрижка в барбершопе Attila',
    caption: 'Детская стрижка'
  },
  {
    src: 'assets/work-beard.jpg',
    alt: 'Клиент с оформленной бородой',
    caption: 'Борода'
  },
  {
    src: 'assets/interior.jpg',
    alt: 'Интерьер барбершопа Attila',
    caption: 'Интерьер'
  },
  {
    src: 'assets/client.jpg',
    alt: 'Клиент в кресле барбершопа Attila',
    caption: 'В Attila'
  },
  {
    src: 'assets/exterior.jpg',
    alt: 'Фасад здания с барбершопом Attila',
    caption: 'Фасад'
  },
  {
    src: 'assets/service-cut.jpg',
    alt: 'Процесс стрижки в барбершопе Attila',
    caption: 'В работе'
  }
];

const priceItem = {
  src: 'assets/price-list-source.jpg',
  alt: 'Оригинальный прайс-лист Attila из 2ГИС',
  caption: 'Прайс-лист Attila'
};

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
let lightboxItems = galleryItems;
let lightboxIndex = 0;
let previousOverflow = '';

function renderLightbox() {
  const item = lightboxItems[lightboxIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.caption;
  lightbox.classList.toggle('single-image', lightboxItems.length < 2);
}

function openLightbox(items, index = 0) {
  lightboxItems = items;
  lightboxIndex = index;
  renderLightbox();
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  lightbox.showModal();
}

function showPrevious() {
  if (lightboxItems.length < 2) return;
  lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
  renderLightbox();
}

function showNext() {
  if (lightboxItems.length < 2) return;
  lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
  renderLightbox();
}

document.querySelectorAll('[data-lightbox="gallery"]').forEach((button) => {
  button.addEventListener('click', () => {
    openLightbox(galleryItems, Number(button.dataset.index));
  });
});

document.querySelectorAll('[data-lightbox="price"]').forEach((button) => {
  button.addEventListener('click', () => openLightbox([priceItem]));
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', showPrevious);
lightbox.querySelector('.lightbox-next').addEventListener('click', showNext);

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('close', () => {
  document.body.style.overflow = previousOverflow;
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.open) return;
  if (event.key === 'ArrowLeft') showPrevious();
  if (event.key === 'ArrowRight') showNext();
});

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}
