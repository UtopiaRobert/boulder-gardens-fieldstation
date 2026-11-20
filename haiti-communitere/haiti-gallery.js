/* Personal Haiti archive viewer; patterned after the Fieldstation photo archive. */
(() => {
  const root = 'images/haiti-communitere/';
  const photos = [
    { file: 'communitere-mural', category: 'compound', title: 'The Haiti Communitere mural at the compound', date: 'November 2012' },
    { file: 'working-together', category: 'earth', title: 'The earthbag crew working together', date: 'May 2011' },
    { file: 'thatched-compound-building', category: 'compound', title: 'An earthen building with a broad layered thatched roof', date: 'Date unverified' },
    { file: 'community-gathering', category: 'community', title: 'People gathered for discussion in a large open-sided meeting space', date: 'Date unverified' },
    { file: 'tap-tap', category: 'city', title: 'A vividly painted Haitian tap-tap', date: 'Date unverified' },
    { file: 'compound-path', category: 'compound', title: 'A path among the trees and experimental structures at Haiti Communitere', date: 'November 2012' },
    { file: 'building-the-dome', category: 'earth', title: 'Mixing earth and lifting bags at the dome worksite', date: 'May 2011' },
    { file: 'shared-workshop', category: 'community', title: 'A workshop used for gathering and making', date: 'November 2012' },
    { file: 'workshop-gathering', category: 'community', title: 'People gathered for a discussion in an open-sided workshop', date: 'Date unverified' },
    { file: 'carton-lane', category: 'carton', title: 'Walking a narrow passage between corrugated walls in Cité Carton', date: 'July 30, 2011' },
    { file: 'flag-lockers', category: 'compound', title: 'Shared storage lockers painted with international flags', date: 'November 2012' },
    { file: 'robert-earthbags', category: 'earth', title: 'Robert Redecker working beside the rising earthbag dome', date: 'May 2011' },
    { file: 'green-courtyard', category: 'compound', title: 'A shaded courtyard at Haiti Communitere', date: 'Date unverified' },
    { file: 'painted-truck', category: 'city', title: 'A colorful tap-tap traveling through a neighborhood', date: 'Date unverified' },
    { file: 'exchange-at-compound', category: 'community', title: 'Two people in conversation at the compound', date: 'Date unverified' },
    { file: 'hammock-and-tent', category: 'compound', title: 'Mireille asleep in a hammock beside a tent and banana plants', date: 'Date unverified' },
    { file: 'around-the-table', category: 'community', title: 'Four people sharing time around a table during the Haiti travels; precise location unverified', date: 'Date unverified' },
    { file: 'carton-robert', category: 'carton', title: 'Robert Redecker in an open area of Cité Carton', date: 'July 30, 2011' },
    { file: 'recycled-wall', category: 'compound', title: 'Rounded structures with recycled bottles set into their walls', date: '2012' },
    { file: 'earthbag-lift', category: 'earth', title: 'Workers lifting and passing earthbags as the dome rises', date: 'May 2011' },
    { file: 'market-morning', category: 'city', title: 'A busy market street in Port-au-Prince', date: 'Date unverified' },
    { file: 'shared-desk', category: 'community', title: 'Two people sharing a laptop and workspace', date: 'Date unverified' },
    { file: 'compound-bathrooms', category: 'compound', title: 'The bathroom and washroom courtyard', date: 'November 2012' },
    { file: 'bottle-wall', category: 'compound', title: 'A sculptural wall with recycled glass bottles', date: 'Date unverified' },
    { file: 'earthbag-wall', category: 'earth', title: 'People building along the curved Superadobe wall', date: 'May 2011' },
    { file: 'street-conversation', category: 'community', title: 'Three people sharing ideas beside a workshop', date: 'Date unverified' },
    { file: 'corrugated-homes', category: 'carton', title: 'Modest homes and salvaged materials in Cité Carton', date: 'July 30, 2011' },
    { file: 'bathroom-mirror', category: 'compound', title: 'A mirror in the washroom, with Robert reflected', date: 'November 2012' },
    { file: 'rounded-earth-building', category: 'earth', title: 'Robert beside a rounded earthen structure', date: 'Date unverified' },
    { file: 'market-fruit', category: 'city', title: 'Fruit for sale at a street market', date: 'Date unverified' },
    { file: 'compound-2011-roundhouse', category: 'compound', title: 'People walking beside a rounded earthen structure in the compound', date: 'July 2011' },
    { file: 'passageway', category: 'carton', title: 'A narrow lane through Cité Carton', date: 'July 30, 2011' },
    { file: 'small-wood-building', category: 'compound', title: 'A small timber building amid palms', date: 'Date unverified' },
    { file: 'neighborhood-lane', category: 'city', title: 'Neighbors walking through a street of Port-au-Prince', date: 'Date unverified' },
    { file: 'carton-smoke', category: 'carton', title: 'Smoke over an open clearing in Cité Carton', date: 'July 30, 2011' },
    { file: 'grassroots-mural', category: 'community', title: 'Colorful grassroots art painted onto a wall', date: 'Date unverified' },
    { file: 'walking-the-neighborhood', category: 'city', title: 'A quiet street encountered during a group excursion', date: 'Date unverified' }
  ];

  const grid = document.getElementById('hc-gallery-grid');
  const count = document.getElementById('hc-gallery-count');
  const filterButtons = [...document.querySelectorAll('[data-gallery-filter]')];
  const viewer = document.getElementById('hc-lightbox');
  const viewerImage = document.getElementById('hc-lightbox-image');
  const viewerDescription = document.getElementById('hc-lightbox-description');
  const viewerPosition = document.getElementById('hc-lightbox-position');
  const closeButton = document.getElementById('hc-lightbox-close');
  const previousButton = document.getElementById('hc-lightbox-prev');
  const nextButton = document.getElementById('hc-lightbox-next');
  if (!grid || !viewer) return;

  let filter = 'all';
  let activeIndex = -1;
  let lastTrigger = null;
  const buttons = photos.map((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hc-gallery-tile';
    button.dataset.category = photo.category;
    button.setAttribute('aria-label', `Open photograph: ${photo.title}`);
    const img = document.createElement('img');
    img.src = `${root}${photo.file}.webp`;
    img.alt = photo.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    button.appendChild(img);
    button.addEventListener('click', () => openPhoto(index, button));
    grid.appendChild(button);
    return button;
  });

  const visibleIndexes = () => photos.flatMap((photo, index) =>
    filter === 'all' || photo.category === filter ? [index] : []);

  function applyFilter(value) {
    filter = value;
    filterButtons.forEach(button => {
      const selected = button.dataset.galleryFilter === value;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    let visible = 0;
    buttons.forEach((button, index) => {
      button.hidden = value !== 'all' && photos[index].category !== value;
      if (!button.hidden) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? 'photograph' : 'photographs'}`;
  }

  function showPhoto(index) {
    activeIndex = index;
    const photo = photos[index];
    const order = visibleIndexes();
    viewerImage.src = `${root}${photo.file}.webp`;
    viewerImage.alt = photo.title;
    viewerDescription.textContent = `${photo.title} · ${photo.date} · Robert Redecker archive`;
    viewerPosition.textContent = `${order.indexOf(index) + 1} of ${order.length}`;
  }

  function openPhoto(index, trigger) {
    lastTrigger = trigger;
    viewer.hidden = false;
    document.body.classList.add('hc-lightbox-open');
    showPhoto(index);
    closeButton.focus({ preventScroll: true });
  }

  function closePhoto() {
    viewer.hidden = true;
    document.body.classList.remove('hc-lightbox-open');
    viewerImage.removeAttribute('src');
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    activeIndex = -1;
  }

  function movePhoto(offset) {
    const order = visibleIndexes();
    const place = order.indexOf(activeIndex);
    if (place === -1 || !order.length) return;
    showPhoto(order[(place + offset + order.length) % order.length]);
  }

  filterButtons.forEach(button => button.addEventListener('click', () =>
    applyFilter(button.dataset.galleryFilter)));
  closeButton.addEventListener('click', closePhoto);
  previousButton.addEventListener('click', () => movePhoto(-1));
  nextButton.addEventListener('click', () => movePhoto(1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) closePhoto();
  });
  document.addEventListener('keydown', event => {
    if (viewer.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closePhoto(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); movePhoto(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); movePhoto(1); }
    if (event.key === 'Tab') {
      const controls = [closeButton, previousButton, nextButton];
      const current = controls.indexOf(document.activeElement);
      event.preventDefault();
      controls[(current + (event.shiftKey ? controls.length - 1 : 1)) % controls.length].focus();
    }
  });

  applyFilter('all');
})();
