/* ============================================
   Terrene — Interactive Travel & Tourism App
   ============================================ */

const DESTINATIONS = [
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    country: 'Italy',
    category: 'Coastal',
    season: 'Spring',
    duration: '6 days',
    nightlyRate: 460,
    priceFrom: 2760,
    rating: '4.9',
    image: 'images/hero-amalfi.png',
    summary: 'Cliffside lemon groves, quiet sea caves, and late lunches above the Tyrrhenian horizon.',
    overview: 'Winding along southern Italy’s limestone peninsula, our Amalfi itinerary balances sunrise swims in tucked-away coves with private boat crossings to Capri and family-run trattorias high in Ravello.',
    bestTime: 'May – June, Sep – Oct',
    highlights: ['Private Riva boat along the coast', 'Terraced lemon grove cooking class', 'Cliffside stay in Ravello'],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Positano', desc: 'Private coastal transfer, sunset aperitivo on a stone terrace, and a relaxed seafood supper.' },
      { day: 'Day 2', title: 'Lemon Groves & Ravello', desc: 'Walk the fragrant hillside lanes, visit historic villa gardens, and dine beneath pergolas.' },
      { day: 'Day 3', title: 'Capri by Wooden Boat', desc: 'Slip past sea arches and anchor in turquoise coves before returning at golden hour.' },
      { day: 'Day 4', title: 'Amalfi Artisans', desc: 'Handmade paper workshops, coastal market tasting, and unhurried afternoon leisure.' }
    ]
  },
  {
    id: 'kyoto',
    name: 'Kyoto Seasons',
    country: 'Japan',
    category: 'Cultural',
    season: 'Autumn',
    duration: '7 days',
    nightlyRate: 490,
    priceFrom: 3430,
    rating: '5.0',
    image: 'images/dest-kyoto.png',
    summary: 'Cedar machiya lanes, quiet moss temples at dawn, and seasonal kaiseki dinners.',
    overview: 'Experience Japan’s cultural heart outside peak hours. Early-morning temple entry, tea ceremonies with master hosts, and restorative stays inside restored wooden ryokans define this slow cultural route.',
    bestTime: 'Mar – May, Oct – Nov',
    highlights: ['Dawn garden walk before opening', 'Private tea ceremony & calligraphy', 'Restored cedar ryokan stay'],
    itinerary: [
      { day: 'Day 1', title: 'Lantern-Lit Higashiyama', desc: 'Settle into a private machiya townhouse followed by an evening stroll through wooden alleys.' },
      { day: 'Day 2', title: 'Moss Gardens & Tea', desc: 'Early entry to serene temple grounds, then an intimate matcha ceremony with a local host.' },
      { day: 'Day 3', title: 'Arashiyama Bamboo Trail', desc: 'Morning river boat ride, artisan pottery studio visit, and seasonal multi-course kaiseki.' },
      { day: 'Day 4', title: 'Nara & Cedar Forests', desc: 'Scenic countryside excursion to ancient wooden shrines and peaceful valley viewpoints.' }
    ]
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps Retreat',
    country: 'Switzerland',
    category: 'Alpine',
    season: 'Summer',
    duration: '5 days',
    nightlyRate: 520,
    priceFrom: 2600,
    rating: '4.9',
    image: 'images/dest-swiss-alps.png',
    summary: 'Glassy glacial lakes, wildflower ridges, and timber chalets facing snow-dusted peaks.',
    overview: 'Reconnect with crisp mountain air across the Engadin and Bernese Oberland. Days pair scenic panoramic trains and guided alpine hikes with wood-fired saunas and farm-to-table mountain fare.',
    bestTime: 'Jun – Sep, Dec – Mar',
    highlights: ['Guided ridge hike above emerald lakes', 'Panoramic first-class rail pass', 'Boutique timber chalet spa'],
    itinerary: [
      { day: 'Day 1', title: 'Scenic Rail Arrival', desc: 'Glide across viaducts and valleys before checking into your lakefront alpine chalet.' },
      { day: 'Day 2', title: 'High Ridge Walk', desc: 'Follow wildflower trails with a local mountain guide and pause at a rustic cheese hut.' },
      { day: 'Day 3', title: 'Glacial Lake Morning', desc: 'Quiet paddleboarding across mirror-calm water followed by thermal baths and massage.' },
      { day: 'Day 4', title: 'Alpine Villages', desc: 'Explore car-free cobblestone hamlets, local bakeries, and candlelit chalet dining.' }
    ]
  },
  {
    id: 'bali',
    name: 'Ubud Sanctuary',
    country: 'Indonesia',
    category: 'Island',
    season: 'Summer',
    duration: '8 days',
    nightlyRate: 340,
    priceFrom: 2720,
    rating: '4.8',
    image: 'images/dest-bali.png',
    summary: 'Misty emerald rice terraces, open-air bamboo villas, and unhurried wellness rituals.',
    overview: 'Tucked above lush river valleys, Ubud offers a deeply restorative counterpoint to fast modern travel. Pair morning breathwork and herbal apothecary workshops with quiet coastal days in the south.',
    bestTime: 'May – Oct',
    highlights: ['Private villa overlooking rice terraces', 'Water temple purification ritual', 'Balinese botanical spa immersion'],
    itinerary: [
      { day: 'Day 1', title: 'Valley Arrival', desc: 'Welcome flower bath and herbal infusion inside your canopy villa above the terraced hills.' },
      { day: 'Day 2', title: 'Sunrise Terrace Walk', desc: 'Wander irrigation paths at dawn, visiting local growers and roasting single-origin coffee.' },
      { day: 'Day 3', title: 'Wellness & Craft', desc: 'Guided yoga, sound bath sanctuary session, and natural indigo dyeing workshop.' },
      { day: 'Day 4', title: 'Hidden Waterfalls', desc: 'Morning swim beneath forest cascades followed by a farm-to-table tasting supper.' }
    ]
  },
  {
    id: 'marrakech',
    name: 'Marrakech & Atlas',
    country: 'Morocco',
    category: 'Cultural',
    season: 'Autumn',
    duration: '6 days',
    nightlyRate: 380,
    priceFrom: 2280,
    rating: '4.9',
    image: 'images/dest-marrakech.png',
    summary: 'Sun-washed terracotta riads, courtyard plunge pools, and crisp desert nights.',
    overview: 'Step inside Marrakech’s quietest architectural riads, where thick plaster walls hush the vibrant medina beyond. After exploring artisan souks and gardens, ascend into the red peaks of the High Atlas.',
    bestTime: 'Mar – May, Sep – Nov',
    highlights: ['Restored design riad with plunge pool', 'Private historian medina walk', 'High Atlas mountain lunch'],
    itinerary: [
      { day: 'Day 1', title: 'Courtyard Quietude', desc: 'Mint tea beneath olive trees, rooftop sunset over the Koutoubia minaret, and spiced tagine.' },
      { day: 'Day 2', title: 'Design & Artisans', desc: 'Meet master zellige tilemakers, brassworkers, and perfumers tucked inside historic courtyards.' },
      { day: 'Day 3', title: 'High Atlas Foothills', desc: 'Drive through terraced valleys for a sunlit garden lunch with Berber hosts.' },
      { day: 'Day 4', title: 'Hammam & Gardens', desc: 'Unwind with a traditional eucalyptus hammam ritual and wander quiet botanical gardens.' }
    ]
  },
  {
    id: 'patagonia',
    name: 'Patagonia Wilds',
    country: 'Chile & Argentina',
    category: 'Adventure',
    season: 'Winter',
    duration: '9 days',
    nightlyRate: 560,
    priceFrom: 5040,
    rating: '5.0',
    image: 'images/dest-patagonia.png',
    summary: 'Granite spires bathed in pink alpenglow, glacial lakes, and vast golden steppe.',
    overview: 'Journey to the edge of the earth with expert expedition guides. Spend sunlit days crossing wind-carved trails and tracking Andean condors, returning each evening to warm architectural eco-lodges.',
    bestTime: 'Nov – Mar',
    highlights: ['Guided sunrise trek to granite towers', 'Private glacial lake navigation', 'All-inclusive design eco-lodge'],
    itinerary: [
      { day: 'Day 1', title: 'Steppe Horizon', desc: 'Arrive across golden pampas to a lakeside eco-lodge framing dramatic mountain peaks.' },
      { day: 'Day 2', title: 'Granite Spire Trail', desc: 'Set out at sunrise with a private naturalist toward iconic mirrored glacial lagoons.' },
      { day: 'Day 3', title: 'Glacier & Fjords', desc: 'Cross windswept blue waters alongside calving icebergs and ancient southern beech forests.' },
      { day: 'Day 4', title: 'Estancia Culture', desc: 'Horseback riding across open plains followed by an open-hearth Patagonian supper.' }
    ]
  },
  {
    id: 'santorini',
    name: 'Santorini Caldera',
    country: 'Greece',
    category: 'Island',
    season: 'Spring',
    duration: '5 days',
    nightlyRate: 440,
    priceFrom: 2200,
    rating: '4.9',
    image: 'images/dest-santorini.png',
    summary: 'Whitewashed Cycladic terraces, volcanic vineyards, and blush Aegean dusks.',
    overview: 'Discover a quieter, deeply atmospheric Santorini beyond the cruise ports. Stay in a serene suite perched in Imerovigli, taste mineral-rich Assyrtiko wines, and sail the flooded caldera at sunset.',
    bestTime: 'Apr – Jun, Sep – Oct',
    highlights: ['Minimalist cliffside caldera suite', 'Volcanic vineyard private tasting', 'Catamaran cruise past red cliffs'],
    itinerary: [
      { day: 'Day 1', title: 'Blush Horizon', desc: 'Check into your whitewashed terrace suite overlooking the Aegean and dine under the stars.' },
      { day: 'Day 2', title: 'Cliff Path to Oia', desc: 'Walk the scenic ridge trail early before crowds gather, ending with seaside mezze.' },
      { day: 'Day 3', title: 'Volcanic Wines', desc: 'Tour basket-trained ancient vines with a winemaker and sample crisp island vintages.' },
      { day: 'Day 4', title: 'Caldera Sail', desc: 'Swim in warm volcanic springs and watch the sun dip into the sea from deck.' }
    ]
  },
  {
    id: 'sailing',
    name: 'Mediterranean Sailing',
    country: 'Greece & Italy',
    category: 'Coastal',
    season: 'Summer',
    duration: '7 days',
    nightlyRate: 610,
    priceFrom: 4270,
    rating: '5.0',
    image: 'images/dest-sailing.png',
    summary: 'Slow days under white canvas, limestone anchorages, and salt-warmed evenings.',
    overview: 'Board a classic wooden sailing yacht with a dedicated skipper and onboard chef. Drift between secluded coves accessible only by sea, anchoring beneath pine cliffs for long sunlit lunches.',
    bestTime: 'Jun – Sep',
    highlights: ['Crewed classic wooden yacht', 'Secluded turquoise swim stops', 'Fresh onboard coastal cuisine'],
    itinerary: [
      { day: 'Day 1', title: 'Cast Off', desc: 'Meet your skipper at harbor, unpack barefoot cabins, and sail into your first calm bay.' },
      { day: 'Day 2', title: 'Limestone Coves', desc: 'Morning snorkel over sandy seabeds, paddleboard ashore, and enjoy a freshly grilled lunch.' },
      { day: 'Day 3', title: 'Harbor Villages', desc: 'Moor beside pastel fishing quays for an evening walk and gelato along the promenade.' },
      { day: 'Day 4', title: 'Open Sea Crossing', desc: 'Relax on deck beneath crisp canvas sails, arriving at an unspoiled island refuge.' }
    ]
  }
];

const JOURNAL_ARTICLES = [
  {
    id: 'slow-amalfi',
    tag: 'Coastal Guide',
    readTime: '5 min read',
    title: 'How to experience the Amalfi Coast without the summer rush',
    excerpt: 'From early ferries to lemon-shaded hillside lanes, our favorite rhythms for savoring southern Italy quietly.',
    image: 'images/hero-amalfi.png',
    paragraphs: [
      'Most travelers remember the Amalfi Coast as a postcard framed by bright umbrellas and winding buses. Yet wake before seven in late May, and the coastline reveals an entirely gentler character.',
      'Begin your morning walking the stone stairways between Ravello and Minori, where farmers tend terraced groves of Sfusato lemons and church bells echo softly across the valley. By noon, take to the water rather than the road — a wooden gozzo boat unlocks sea caves and tiny trattorias reachable only from the shore.',
      'Our favorite evenings happen high above the water, sharing chilled local white wine as pastel facades fade from honey gold into violet dusk.'
    ]
  },
  {
    id: 'kyoto-craft',
    tag: 'Cultural Notes',
    readTime: '6 min read',
    title: 'Inside Kyoto’s quiet morning rituals of tea, cedar, and maple',
    excerpt: 'Stepping behind wooden lattice doors to meet fourth-generation ceramicists, gardeners, and tea masters.',
    image: 'images/dest-kyoto.png',
    paragraphs: [
      'In Kyoto, beauty rarely announces itself loudly. It waits in the patina of aged cedar beams, the quiet sweep of bamboo brooms across moss, and the warmth of a stoneware bowl cradled between both hands.',
      'During autumn, arriving at temple gates at dawn lets you watch soft golden sunlight filter through crimson maple leaves before the day’s footsteps begin. Paired with unhurried studio visits outside the main districts, the city transforms into a masterclass in craftsmanship and patience.',
      'Allow at least one completely unscheduled afternoon to simply wander the backstreets of Higashiyama, following the scent of roasted green tea and cedarwood.'
    ]
  },
  {
    id: 'marrakech-light',
    tag: 'Architecture',
    readTime: '4 min read',
    title: 'Courtyards of calm: the geometry of light in Moroccan riads',
    excerpt: 'How lime plaster, zellige tilework, and olive trees turn compact city dwellings into luminous sanctuaries.',
    image: 'images/dest-marrakech.png',
    paragraphs: [
      'Step through a heavy cedar door in Marrakech’s old medina and the city’s hum dissolves within three paces. In its place: birdsong, the soft splash of a fountain, and sunlight rebounding off hand-troweled terracotta walls.',
      'Traditional riads are engineered for stillness and climate harmony. Thick earthen masonry retains cool night air, central courtyards draw gentle breezes upward, and carved stucco lattices soften fierce afternoon glare into intricate shadow patterns.',
      'For travelers seeking warmth and sensory richness paired with genuine rest, few architectural traditions rival the quiet magic of a well-restored riad.'
    ]
  }
];

const TESTIMONIALS = [
  {
    quote: 'Terrene completely reshaped how we travel. Every stay felt deeply personal, every transition effortless, and Kyoto at dawn still feels like a dream.',
    name: 'Clara & Thomas Reid',
    trip: 'Kyoto Seasons · Autumn 2026'
  },
  {
    quote: 'From our sunlit riad in Marrakech to a private lunch high in the Atlas Mountains, we never once felt like tourists — we felt welcomed as guests.',
    name: 'Nadia Benali',
    trip: 'Marrakech & Atlas · Spring 2026'
  },
  {
    quote: 'Sailing into quiet Mediterranean coves with no rigid agenda gave our family the most restorative week we have shared in years.',
    name: 'David Morales',
    trip: 'Mediterranean Sailing · Summer 2026'
  }
];

/* App State */
const state = {
  activeFilter: 'all',
  searchQuery: '',
  searchSeason: '',
  heroTravelers: 2,
  wishlist: JSON.parse(localStorage.getItem('terrene_wishlist') || '[]'),
  planner: {
    destId: 'kyoto',
    days: 7,
    guests: 2,
    tierMultiplier: 1,
    tierLabel: 'Signature'
  },
  testimonialIndex: 0
};

/* Helpers */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const formatUSD = (num) => '$' + Math.round(num).toLocaleString('en-US');

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* Header scroll & mobile menu */
function initHeader() {
  const header = $('#siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const mobileBtn = $('#mobileMenuBtn');
  const mobileNav = $('#mobileNav');
  mobileBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', open);
    mobileNav.setAttribute('aria-hidden', !open);
  });
  $$('a, button', mobileNav).forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Hero search bar */
function initHeroSearch() {
  const dec = $('#heroDecTravelers');
  const inc = $('#heroIncTravelers');
  const val = $('#heroTravelersValue');

  dec.addEventListener('click', () => {
    state.heroTravelers = Math.max(1, state.heroTravelers - 1);
    val.textContent = state.heroTravelers;
  });
  inc.addEventListener('click', () => {
    state.heroTravelers = Math.min(12, state.heroTravelers + 1);
    val.textContent = state.heroTravelers;
  });

  $('#heroSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.searchQuery = $('#searchDestination').value.trim().toLowerCase();
    state.searchSeason = $('#searchMonth').value;
    state.activeFilter = 'all';
    updateFilterPills();
    renderDestinations();
    $('#destinations').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Showing trips for ${state.heroTravelers} ${state.heroTravelers === 1 ? 'traveler' : 'travelers'}`);
  });
}

/* Destinations rendering & filtering */
function updateFilterPills() {
  $$('#filterPills .pill').forEach((btn) => {
    const active = btn.dataset.filter === state.activeFilter;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active);
  });
}

function getFilteredDestinations() {
  return DESTINATIONS.filter((d) => {
    const matchesCat = state.activeFilter === 'all' || d.category === state.activeFilter;
    const matchesQuery = !state.searchQuery ||
      d.name.toLowerCase().includes(state.searchQuery) ||
      d.country.toLowerCase().includes(state.searchQuery) ||
      d.category.toLowerCase().includes(state.searchQuery);
    const matchesSeason = !state.searchSeason || d.season === state.searchSeason;
    return matchesCat && matchesQuery && matchesSeason;
  });
}

function renderDestinations() {
  const grid = $('#destinationsGrid');
  const list = getFilteredDestinations();
  const hasFilters = state.activeFilter !== 'all' || state.searchQuery || state.searchSeason;

  $('#resultsCount').textContent = `${list.length} ${list.length === 1 ? 'destination' : 'destinations'}`;
  $('#clearFiltersBtn').classList.toggle('hidden', !hasFilters);

  if (!list.length) {
    grid.innerHTML = `
      <div class="dest-empty">
        <p>No destinations match your current filters. Try clearing your search or exploring another season.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((d) => {
    const saved = state.wishlist.includes(d.id);
    return `
      <article class="dest-card">
        <div class="dest-media">
          <img src="${d.image}" alt="${d.name}, ${d.country}" loading="lazy" />
          <span class="dest-tag">${d.category}</span>
          <button type="button" class="heart-btn ${saved ? 'saved' : ''}" data-heart="${d.id}" aria-label="${saved ? 'Remove from' : 'Save to'} shortlist">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
        <div class="dest-body">
          <div class="dest-top">
            <span>${d.country} · ${d.duration}</span>
            <span class="dest-rating">
              <svg width="12" height="12" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              ${d.rating}
            </span>
          </div>
          <h3 class="dest-title">${d.name}</h3>
          <p class="dest-summary">${d.summary}</p>
          <div class="dest-footer">
            <div class="dest-price">
              <span>From</span>
              <strong>${formatUSD(d.priceFrom)}</strong>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-open-dest="${d.id}">View Itinerary</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function initFilters() {
  $$('#filterPills .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeFilter = btn.dataset.filter;
      updateFilterPills();
      renderDestinations();
    });
  });

  $('#clearFiltersBtn').addEventListener('click', () => {
    state.activeFilter = 'all';
    state.searchQuery = '';
    state.searchSeason = '';
    $('#searchDestination').value = '';
    $('#searchMonth').value = '';
    updateFilterPills();
    renderDestinations();
  });

  $('#destinationsGrid').addEventListener('click', (e) => {
    const heartBtn = e.target.closest('[data-heart]');
    if (heartBtn) {
      toggleWishlist(heartBtn.dataset.heart);
      return;
    }
    const detailBtn = e.target.closest('[data-open-dest]');
    if (detailBtn) {
      openDestinationModal(detailBtn.dataset.openDest);
    }
  });
}

/* Wishlist Management */
function toggleWishlist(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return;

  const idx = state.wishlist.indexOf(id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${dest.name} from shortlist`);
  } else {
    state.wishlist.push(id);
    showToast(`Saved ${dest.name} to shortlist`);
  }
  localStorage.setItem('terrene_wishlist', JSON.stringify(state.wishlist));
  updateWishlistUI();
  renderDestinations();
}

function updateWishlistUI() {
  $('#wishlistCount').textContent = state.wishlist.length;
  const body = $('#wishlistBody');
  if (!state.wishlist.length) {
    body.innerHTML = `<div class="wishlist-empty"><p>Your shortlist is empty. Tap the heart icon on any destination to save it for later.</p></div>`;
    return;
  }

  body.innerHTML = state.wishlist
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean)
    .map((d) => `
      <div class="wishlist-item">
        <img src="${d.image}" alt="${d.name}" />
        <div>
          <h4>${d.name}</h4>
          <span>${d.country} · From ${formatUSD(d.priceFrom)}</span>
        </div>
        <button type="button" class="icon-btn" data-remove-wish="${d.id}" aria-label="Remove ${d.name}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    `).join('');
}

function initWishlistDrawer() {
  const drawer = $('#wishlistDrawer');
  const openDrawer = () => {
    updateWishlistUI();
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  };
  const closeDrawer = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  };

  $('#wishlistTrigger').addEventListener('click', openDrawer);
  $('#closeWishlistBtn').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  $('#wishlistBody').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove-wish]');
    if (rm) toggleWishlist(rm.dataset.removeWish);
  });

  $('#inquireShortlistBtn').addEventListener('click', () => {
    const names = state.wishlist
      .map((id) => DESTINATIONS.find((d) => d.id === id)?.name)
      .filter(Boolean);
    closeDrawer();
    openBookingModal(names.length ? `Shortlist: ${names.join(', ')}` : 'Custom Journey');
  });
}

/* Destination Modal */
function openDestinationModal(id) {
  const d = DESTINATIONS.find((item) => item.id === id);
  if (!d) return;

  $('#destModalBody').innerHTML = `
    <div class="dest-modal-hero">
      <img src="${d.image}" alt="${d.name}" />
      <div class="dest-modal-hero-overlay">
        <p class="eyebrow eyebrow-light">${d.country} · ${d.category}</p>
        <h2 id="destModalTitle">${d.name}</h2>
      </div>
    </div>
    <div class="dest-modal-content">
      <p>${d.overview}</p>
      <div class="dest-meta-strip">
        <div><span>Recommended Stay</span><strong>${d.duration}</strong></div>
        <div><span>Best Season</span><strong>${d.bestTime}</strong></div>
        <div><span>Starting Price</span><strong>${formatUSD(d.priceFrom)} / guest</strong></div>
      </div>
      <div>
        <p class="eyebrow">Sample Itinerary</p>
        <div class="itinerary-list">
          ${d.itinerary.map((step) => `
            <div class="itinerary-day">
              <div class="day-badge">${step.day}</div>
              <div>
                <h4>${step.title}</h4>
                <p>${step.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="dest-modal-actions">
        <button type="button" class="btn btn-outline" data-customize-dest="${d.id}">Customize in Planner</button>
        <button type="button" class="btn btn-primary" data-book-dest="${d.name}">Request This Journey</button>
      </div>
    </div>
  `;

  openModal('destModal');

  $('[data-book-dest]').addEventListener('click', (e) => {
    closeModal('destModal');
    openBookingModal(e.currentTarget.dataset.bookDest);
  });

  $('[data-customize-dest]').addEventListener('click', (e) => {
    const destId = e.currentTarget.dataset.customizeDest;
    state.planner.destId = destId;
    $('#plannerDest').value = destId;
    updatePlannerEstimate();
    closeModal('destModal');
    $('#planner').scrollIntoView({ behavior: 'smooth' });
  });
}

/* Interactive Trip Planner / Cost Estimator */
function initPlanner() {
  const select = $('#plannerDest');
  select.innerHTML = DESTINATIONS.map((d) => `<option value="${d.id}">${d.name} — ${d.country}</option>`).join('');
  select.value = state.planner.destId;

  select.addEventListener('change', () => {
    state.planner.destId = select.value;
    updatePlannerEstimate();
  });

  $('#plannerDays').addEventListener('input', (e) => {
    state.planner.days = Number(e.target.value);
    updatePlannerEstimate();
  });

  $('#plannerDecGuests').addEventListener('click', () => {
    state.planner.guests = Math.max(1, state.planner.guests - 1);
    updatePlannerEstimate();
  });
  $('#plannerIncGuests').addEventListener('click', () => {
    state.planner.guests = Math.min(12, state.planner.guests + 1);
    updatePlannerEstimate();
  });

  $$('#styleTiers .tier-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#styleTiers .tier-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.planner.tierMultiplier = Number(btn.dataset.multiplier);
      state.planner.tierLabel = btn.dataset.label;
      updatePlannerEstimate();
    });
  });

  $$('#addonsGrid input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', updatePlannerEstimate);
  });

  $('#reserveEstimateBtn').addEventListener('click', () => {
    const dest = DESTINATIONS.find((d) => d.id === state.planner.destId);
    const addons = $$('#addonsGrid input:checked').map((cb) => cb.dataset.name);
    const total = $('#summaryTotal').textContent;
    const label = `${dest.name} (${state.planner.days} nights, ${state.planner.tierLabel})`;
    openBookingModal(label, {
      guests: state.planner.guests,
      notes: `Estimated total: ${total}.${addons.length ? ' Add-ons: ' + addons.join(', ') + '.' : ''}`
    });
  });

  updatePlannerEstimate();
}

function updatePlannerEstimate() {
  const dest = DESTINATIONS.find((d) => d.id === state.planner.destId) || DESTINATIONS[0];
  const baseStay = dest.nightlyRate * state.planner.days * state.planner.guests;
  const adjustedStay = Math.round(baseStay * state.planner.tierMultiplier);
  const tierDiff = adjustedStay - baseStay;
  const addonsCost = $$('#addonsGrid input:checked').reduce((sum, cb) => sum + Number(cb.value), 0);
  const total = adjustedStay + addonsCost;

  $('#plannerDaysLabel').textContent = `${state.planner.days} nights`;
  $('#plannerGuestsValue').textContent = `${state.planner.guests} ${state.planner.guests === 1 ? 'traveler' : 'travelers'}`;
  $('#plannerPreviewImg').src = dest.image;
  $('#plannerPreviewImg').alt = dest.name;
  $('#plannerRegionTag').textContent = dest.country;
  $('#plannerTitleTag').textContent = dest.name;

  $('#summaryBase').textContent = formatUSD(baseStay);
  $('#summaryTierName').textContent = state.planner.tierLabel;
  $('#summaryTierAdj').textContent = tierDiff === 0 ? 'Included' : (tierDiff > 0 ? `+${formatUSD(tierDiff)}` : `−${formatUSD(Math.abs(tierDiff))}`);
  $('#summaryAddons').textContent = addonsCost > 0 ? `+${formatUSD(addonsCost)}` : '$0';
  $('#summaryTotal').textContent = formatUSD(total);
  $('#summaryPerPerson').textContent = `${formatUSD(total / state.planner.guests)} per traveler`;
}

/* Journal */
function renderJournal() {
  $('#journalGrid').innerHTML = JOURNAL_ARTICLES.map((a) => `
    <article class="journal-card" data-article="${a.id}" tabindex="0" role="button">
      <div class="journal-img-wrap">
        <img src="${a.image}" alt="${a.title}" loading="lazy" />
      </div>
      <div class="journal-meta">${a.tag} · ${a.readTime}</div>
      <h3>${a.title}</h3>
      <p>${a.excerpt}</p>
      <span class="journal-read-link">Read dispatch →</span>
    </article>
  `).join('');

  $$('#journalGrid .journal-card').forEach((card) => {
    const open = () => openJournalModal(card.dataset.article);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function openJournalModal(id) {
  const article = JOURNAL_ARTICLES.find((a) => a.id === id);
  if (!article) return;

  $('#journalModalBody').innerHTML = `
    <div class="journal-modal-body">
      <img src="${article.image}" alt="${article.title}" class="journal-modal-img" />
      <p class="eyebrow">${article.tag} · ${article.readTime}</p>
      <h2 id="journalModalTitle">${article.title}</h2>
      ${article.paragraphs.map((p) => `<p>${p}</p>`).join('')}
      <button type="button" class="btn btn-outline" data-close-modal="journalModal">Close Article</button>
    </div>
  `;
  openModal('journalModal');
  $('[data-close-modal="journalModal"]', $('#journalModalBody')).addEventListener('click', () => closeModal('journalModal'));
}

/* Testimonials Carousel */
function initTestimonials() {
  const dotsWrap = $('#testimonialDots');
  dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `
    <button type="button" class="dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Show story ${i + 1}"></button>
  `).join('');

  const render = () => {
    const t = TESTIMONIALS[state.testimonialIndex];
    $('#testimonialStage').innerHTML = `
      <blockquote class="testimonial-quote">“${t.quote}”</blockquote>
      <div class="testimonial-author">
        <strong>${t.name}</strong>
        <span>${t.trip}</span>
      </div>
    `;
    $$('#testimonialDots .dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === state.testimonialIndex);
    });
  };

  $('#prevTestimonial').addEventListener('click', () => {
    state.testimonialIndex = (state.testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    render();
  });
  $('#nextTestimonial').addEventListener('click', () => {
    state.testimonialIndex = (state.testimonialIndex + 1) % TESTIMONIALS.length;
    render();
  });
  dotsWrap.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-slide]');
    if (!dot) return;
    state.testimonialIndex = Number(dot.dataset.slide);
    render();
  });

  render();
}

/* Booking Modal */
function openBookingModal(tripName = 'Custom Journey', prefill = {}) {
  $('#bookingFormWrap').classList.remove('hidden');
  $('#bookingSuccess').classList.add('hidden');
  $('#bookTrip').value = tripName;
  $('#bookGuests').value = prefill.guests || state.heroTravelers;
  if (prefill.notes) $('#bookNotes').value = prefill.notes;

  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 45);
  if (!$('#bookDate').value) {
    $('#bookDate').value = defaultDate.toISOString().split('T')[0];
  }
  openModal('bookingModal');
}

function initBooking() {
  $$('.open-booking-btn').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(btn.dataset.trip));
  });

  $('#bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#bookName').value.trim();
    const trip = $('#bookTrip').value.trim();
    const email = $('#bookEmail').value.trim();
    const ref = `TRN-${Math.floor(1000 + Math.random() * 9000)}`;

    $('#bookingSuccessMsg').textContent = `Thank you, ${name}. We have sent your proposal request for ${trip} to ${email}. A destination specialist will reply within 24 hours.`;
    $('#bookingRefCode').textContent = ref;
    $('#bookingFormWrap').classList.add('hidden');
    $('#bookingSuccess').classList.remove('hidden');
    $('#bookingForm').reset();
    showToast(`Booking inquiry ${ref} submitted`);
  });
}

/* Generic Modal Helpers */
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!$$('.modal-backdrop.open').length) {
    document.body.style.overflow = '';
  }
}

function initModals() {
  $$('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $$('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      $('#wishlistDrawer').classList.remove('open');
    }
  });
}

/* Newsletter */
function initNewsletter() {
  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#newsletterEmail').value.trim();
    if (!email) return;
    e.target.reset();
    showToast(`Subscribed ${email} to Seasonal Letters`);
  });
}

/* Scroll Reveal */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el) => observer.observe(el));
}

/* Boot */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initHeroSearch();
  renderDestinations();
  initFilters();
  initWishlistDrawer();
  updateWishlistUI();
  initPlanner();
  renderJournal();
  initTestimonials();
  initBooking();
  initModals();
  initNewsletter();
  initReveal();
});
