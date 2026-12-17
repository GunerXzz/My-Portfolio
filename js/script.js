/* =========================================================
   Sok Chanmony Portfolio — Interactive Gallery, Lightbox & Theme
   ========================================================= */

const ARTWORKS = [
  // Beauty & Product Campaigns (Hair Embassy × Kérastase)
  {
    src: 'assets/work/kerastase-chroma-filler.jpg',
    title: 'Kérastase Masque Chroma Filler',
    client: 'Hair Embassy Salon',
    category: 'beauty',
    categoryLabel: 'Beauty & Product',
    desc: 'Editorial product campaign visual for Kérastase Chroma Absolu, pairing soft blush studio lighting with clean Khmer and English product benefit typography.',
    tags: ['Adobe Photoshop', 'Product Campaign', 'Khmer Typography']
  },
  {
    src: 'assets/work/kerastase-chronologiste.jpg',
    title: 'Kérastase Masque Intense Régénérant',
    client: 'Hair Embassy Salon',
    category: 'beauty',
    categoryLabel: 'Beauty & Product',
    desc: 'Luxury monochrome-and-silver hero poster crafted for Kérastase Chronologiste revitalizing treatment, engineered for high clarity on social feeds.',
    tags: ['Adobe Photoshop', 'Art Direction', 'Luxury Retail']
  },
  {
    src: 'assets/work/kerastase-cica-chroma.jpg',
    title: 'Kérastase Fondant Cica Chroma',
    client: 'Hair Embassy Salon',
    category: 'beauty',
    categoryLabel: 'Beauty & Product',
    desc: 'Minimalist salon product showcase balancing clean negative space, callout benefit dividers, and warm pastel reflections.',
    tags: ['Adobe Photoshop', 'Social Visual', 'Layout']
  },
  {
    src: 'assets/work/kerastase-homme.jpg',
    title: 'Kérastase Densifique Bain Densité Homme',
    client: 'Hair Embassy Salon',
    category: 'beauty',
    categoryLabel: 'Beauty & Product',
    desc: 'Masculine studio composition for Kérastase men’s haircare line with crisp bilingual headline hierarchy and balanced visual weight.',
    tags: ['Adobe Photoshop', 'Product Staging', 'Social Media']
  },
  {
    src: 'assets/work/kerastase-resistance.jpg',
    title: 'Kérastase Résistance Bain Force Architecte',
    client: 'Hair Embassy Salon',
    category: 'beauty',
    categoryLabel: 'Beauty & Product',
    desc: 'Fresh botanical-teal product campaign highlighting hair strengthening benefits with structured left/right feature callouts.',
    tags: ['Adobe Photoshop', 'Campaign Design', 'Typography']
  },

  // Packaging & Print Catalogues
  {
    src: 'assets/work/catalogue-1.jpg',
    title: 'Trilingual Product Catalogue — Australian Beef',
    client: 'JL Co., Ltd.',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Clean trilingual (Khmer, English, Chinese) commercial wholesale catalogue page with structured SKU grid, cut photography, origin flags, and cooking badges.',
    tags: ['Editorial Layout', 'Trilingual Print', 'Catalogue Design']
  },
  {
    src: 'assets/work/catalogue-2.jpg',
    title: 'Trilingual Product Catalogue — Poultry & Duck',
    client: 'JL Co., Ltd.',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Continuation of the multi-page food wholesale catalogue maintaining strict typographic rhythm, consistent margins, and scannable B2B product specifications.',
    tags: ['Print Layout', 'B2B Catalogue', 'Typography']
  },
  {
    src: 'assets/work/paper-bag.jpg',
    title: 'Luxury Crimson Paper Bag Die-Line',
    client: 'Pidan Khmer Silk',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Print-ready packaging die-line (44cm × 33cm) featuring deep royal crimson stock, gold traditional emblem lockup, and gusset social contact details.',
    tags: ['Packaging Die-Line', 'Print Production', 'Brand Identity']
  },
  {
    src: 'assets/work/eco-bag.jpg',
    title: 'Branded Canvas Eco Bag Spec',
    client: 'Pidan Khmer Silk',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Minimalist gold-on-ivory reusable shopping bag blueprint (58cm × 39cm) prepared with exact print dimensions and brand contact footer.',
    tags: ['Merchandise Spec', 'Brand Packaging', 'Print Ready']
  },
  {
    src: 'assets/work/packaging-1000g.jpg',
    title: 'Commercial Export Carton Packaging (1000g)',
    client: 'Commercial Packaging',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Full wrap-around shipping carton die-line (1000g × 5 Pieces × 4 Packs) with handling symbols, brand crest, and structured bilingual labeling.',
    tags: ['Carton Packaging', 'Print Specs', 'Illustrator']
  },

  // Promotions & Social Campaigns
  {
    src: 'assets/work/year-end-sale.jpg',
    title: 'End of the Year Sale Campaign',
    client: 'Pidan Khmer Silk',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Festive luxury year-end promotion combining crimson-and-gold Khmer display lettering, ribbon badge hierarchy, and textured silk swatch photography.',
    tags: ['Adobe Photoshop', 'Seasonal Campaign', 'Social Ads']
  },
  {
    src: 'assets/work/mid-year-promo.jpg',
    title: 'Mid-Year 10% Telegram Channel Promo',
    client: 'Pidan Khmer Silk',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Conversion-focused promotional graphic featuring a 3D angled smartphone preview, scannable Telegram QR code, and bold offer callout.',
    tags: ['Social Marketing', 'UI Mockup', 'Conversion Design']
  },
  {
    src: 'assets/work/promo-30-off.jpg',
    title: 'July 30% Hair Treatment Promotion',
    client: 'Hair Embassy Salon',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Editorial salon promotion poster featuring framed social proof cards, clear 30% discount focal point, and stylized salon tool accents.',
    tags: ['Promo Poster', 'Social Media', 'Visual Hierarchy']
  },
  {
    src: 'assets/work/giveaway-campaign.jpg',
    title: 'Interactive Puzzle Giveaway Game',
    client: 'Social Campaign',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Playful audience-engagement puzzle giveaway graphic designed to boost comments and shares with vibrant game-style typography and prize staging.',
    tags: ['Engagement Post', 'Illustration', 'Social Media']
  },
  {
    src: 'assets/work/hiring-poster.jpg',
    title: 'Salon Recruitment Poster — We Are Hiring',
    client: 'Hair Embassy Salon',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Clean, high-contrast recruitment visual balancing bold Khmer headline typography with subtle monochrome salon equipment framing.',
    tags: ['Hiring Poster', 'Brand Typography', 'Layout']
  },

  // Cultural & Holiday Art
  {
    src: 'assets/work/khmer-wedding.jpg',
    title: 'Khmer Wedding — UNESCO Heritage Celebration',
    client: 'Pidan Khmer Silk',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Warm golden commemorative poster celebrating the inscription of the Khmer Wedding on the UNESCO Intangible Cultural Heritage list, pairing traditional attire photography with refined bilingual typography.',
    tags: ['Cultural Art', 'Editorial Poster', 'Khmer Typography']
  },
  {
    src: 'assets/work/king-birthday.jpg',
    title: "His Majesty King Norodom Sihamoni's Birthday",
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Regal commemorative greeting poster with luminous warm gold lighting, ornamental Khmer pattern framing, and dignified typographic lockup.',
    tags: ['Holiday Artwork', 'Photo Compositing', 'Gold Palette']
  },
  {
    src: 'assets/work/pchum-ben.jpg',
    title: 'Happy Pchum Ben Festival Visual',
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Serene cultural holiday artwork uniting traditional Khmer pagoda silhouettes, lotus blossoms, and layered silver-green festive typography.',
    tags: ['Cultural Poster', 'Digital Compositing', 'Holiday']
  },
  {
    src: 'assets/work/koh-ker.jpg',
    title: 'Koh Ker UNESCO World Heritage 3rd Anniversary',
    client: 'Cultural Tribute',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Commemorative heritage visual celebrating Koh Ker Temple with vibrant sky compositing, official emblem placement, and sculpted Khmer title lettering.',
    tags: ['Heritage Poster', 'Photo Manipulation', 'Typography']
  }
];

(function initPortfolio() {
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('sc-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('sc-theme', next);
  });

  // 2. Mobile Navigation
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Render Graphic Design Gallery
  const galleryGrid = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let activeFilter = 'all';
  let visibleList = [...ARTWORKS];

  function renderGallery(filter) {
    activeFilter = filter;
    visibleList = filter === 'all' ? [...ARTWORKS] : ARTWORKS.filter((item) => item.category === filter);

    galleryGrid.innerHTML = visibleList
      .map(
        (item, idx) => `
        <article class="art-card" data-idx="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
          <div class="art-thumb">
            <img src="${item.src}" alt="${item.title} — ${item.client}" loading="lazy" />
            <span class="art-zoom-hint" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg>
            </span>
          </div>
          <div class="art-info">
            <div class="art-top">
              <span class="art-cat">${item.categoryLabel}</span>
              <span class="art-client">${item.client}</span>
            </div>
            <h3 class="art-title">${item.title}</h3>
          </div>
        </article>
      `
      )
      .join('');

    galleryGrid.querySelectorAll('.art-card').forEach((card) => {
      const open = () => openLightbox(Number(card.dataset.idx));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderGallery(btn.dataset.filter);
    });
  });

  renderGallery('all');

  // 4. Fullscreen Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCategory = document.getElementById('lbCategory');
  const lbCounter = document.getElementById('lbCounter');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbTags = document.getElementById('lbTags');
  let currentIndex = 0;

  function showSlide(index) {
    if (!visibleList.length) return;
    currentIndex = (index + visibleList.length) % visibleList.length;
    const item = visibleList[currentIndex];
    lbImage.src = item.src;
    lbImage.alt = `${item.title} — ${item.client}`;
    lbCategory.textContent = `${item.categoryLabel} · ${item.client}`;
    lbCounter.textContent = `${currentIndex + 1} / ${visibleList.length}`;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
  }

  function openLightbox(index) {
    showSlide(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => showSlide(currentIndex - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => showSlide(currentIndex + 1));
  lightbox?.querySelector('[data-close-lightbox]')?.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
  });

  // 5. Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyLabel = document.getElementById('copyEmailLabel');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = 'Copied to Clipboard!';
      setTimeout(() => {
        copyLabel.textContent = 'Copy Email Address';
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // 6. Scroll Reveal Observer (safe with anchor jumps)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
    // Ensure hash navigation always reveals jumped sections
    window.addEventListener('hashchange', () => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight + 120) {
          el.classList.add('is-visible');
        }
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
