/* =========================================================
   Sok Chanmony Portfolio — Interactive Gallery, Lightbox & Theme
   69 Selected Posters from Drive across 4 Categories
   ========================================================= */

const ARTWORKS = [
  // =========================================================
  // PRODUCT & BRAND CAMPAIGNS (23)
  // =========================================================
  {
    src: 'assets/work/kerastase-chroma-filler.jpg',
    title: 'Kérastase Masque Chroma Filler',
    client: 'Hair Embassy Salon',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Editorial product campaign visual for Kérastase Chroma Absolu, pairing soft blush studio lighting with clean Khmer and English product benefit typography.',
    tags: ['Adobe Photoshop', 'Luxury Beauty', 'Khmer Typography']
  },
  {
    src: 'assets/work/kerastase-chronologiste.jpg',
    title: 'Kérastase Masque Intense Régénérant',
    client: 'Hair Embassy Salon',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Luxury monochrome-and-silver hero poster crafted for Kérastase Chronologiste revitalizing treatment, engineered for high clarity on social feeds.',
    tags: ['Adobe Photoshop', 'Art Direction', 'Luxury Retail']
  },
  {
    src: 'assets/work/kerastase-cica-chroma.jpg',
    title: 'Kérastase Fondant Cica Chroma',
    client: 'Hair Embassy Salon',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Minimalist salon product showcase balancing clean negative space, callout benefit dividers, and warm pastel reflections.',
    tags: ['Adobe Photoshop', 'Social Visual', 'Layout']
  },
  {
    src: 'assets/work/kerastase-homme.jpg',
    title: 'Kérastase Densifique Bain Densité Homme',
    client: 'Hair Embassy Salon',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Masculine studio composition for Kérastase men’s haircare line with crisp bilingual headline hierarchy and balanced visual weight.',
    tags: ['Adobe Photoshop', 'Product Staging', 'Social Media']
  },
  {
    src: 'assets/work/kerastase-resistance.jpg',
    title: 'Kérastase Résistance Bain Force Architecte',
    client: 'Hair Embassy Salon',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Fresh botanical-teal product campaign highlighting hair strengthening benefits with structured left/right feature callouts.',
    tags: ['Adobe Photoshop', 'Campaign Design', 'Typography']
  },
  {
    src: 'assets/work/poster-6.jpg',
    title: 'Chav Srey Canned Fish — Signature Taste',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Vibrant FMCG hero poster pairing fresh tomato & stir-fry food photography with bold Khmer display lettering and studio can lighting.',
    tags: ['Adobe Photoshop', 'FMCG Food', 'Photo Compositing']
  },
  {
    src: 'assets/work/psd-444-copy.jpg',
    title: 'Kon Jin Chef MSG — Dynamic Stir-Fry Splash',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'High-energy commercial visual featuring floating tossed ingredients, crisp packaging placement, and warm editorial backdrop.',
    tags: ['Photo Manipulation', 'FMCG Campaign', 'Photoshop']
  },
  {
    src: 'assets/work/psd-1.jpg',
    title: 'Bayon Solution — Smart POS System Overview',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Dark-emerald SaaS product visual presenting POS terminal features with clean iconography and desktop software mockup.',
    tags: ['Tech & SaaS Ad', 'UI Mockup', 'Brand Design']
  },
  {
    src: 'assets/work/psd-2.jpg',
    title: 'Bayon Solution — Real-Time Inventory Tracking',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Clean light-mode software feature visual showcasing inventory dashboard analytics on a realistic laptop frame.',
    tags: ['SaaS Marketing', 'Dashboard Visual', 'Typography']
  },
  {
    src: 'assets/work/psd-3.jpg',
    title: 'Bayon Solution — Restaurant POS & Ordering',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Hospitality POS campaign poster highlighting touch-screen table ordering and menu management for restaurants.',
    tags: ['Hospitality Tech', 'Social Ad', 'Layout']
  },
  {
    src: 'assets/work/psd-4.jpg',
    title: 'Bayon Solution — Retail Store Management',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'In-store lifestyle software graphic blending retail photography with a clean POS checkout interface preview.',
    tags: ['Retail SaaS', 'Lifestyle Compositing', 'Social Media']
  },
  {
    src: 'assets/work/psd-5.jpg',
    title: 'Bayon Solution — Café POS (Light Edition)',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Bright café lifestyle social graphic combining iced coffee and pastry staging with a tablet POS ordering screen.',
    tags: ['Café & F&B', 'Product Marketing', 'Photoshop']
  },
  {
    src: 'assets/work/psd-6.jpg',
    title: 'Bayon Solution — Café POS (Dark Edition)',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Moody dark-mode variation of the café POS campaign crafted for high contrast and evening coffee-shop aesthetics.',
    tags: ['Dark Mode Ad', 'F&B Tech', 'Art Direction']
  },
  {
    src: 'assets/work/cover-4-copy.jpg',
    title: 'Bayon Solution — Facebook Brand Cover Banner',
    client: 'Bayon Solution',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Widescreen social cover banner uniting iconic Bayon heritage imagery with modern POS feature highlights.',
    tags: ['Social Cover', 'Brand Banner', 'Layout']
  },
  {
    src: 'assets/work/psd-376.jpg',
    title: 'Kon Jin Chef MSG — Everyday Flavor Enhancement',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Warm golden-and-crimson food poster highlighting signature shrimp & rice dish paired with twin seasoning pouches.',
    tags: ['FMCG Food', 'Product Visual', 'Typography']
  },
  {
    src: 'assets/work/psd-382.jpg',
    title: 'Chav Srey Canned Fish — Deep Crimson Studio',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Rich tonal crimson product poster creating bold shelf appeal through overhead dish photography and angled can hero.',
    tags: ['FMCG Food', 'Color Grading', 'Social Visual']
  },
  {
    src: 'assets/work/psd-436.jpg',
    title: 'Chav Srey Canned Fish — Bread & Dip Pairing',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Overhead tabletop food composition pairing crusty baguettes and spicy sardine bowls with bold Khmer callouts.',
    tags: ['Food Styling', 'FMCG Poster', 'Photoshop']
  },
  {
    src: 'assets/work/psd-438.jpg',
    title: 'Chav Srey Canned Fish — Quick Meal Ready',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Appetizing marble-tabletop overhead layout emphasizing convenient open-and-enjoy meal preparation.',
    tags: ['Food Photography', 'FMCG Campaign', 'Layout']
  },
  {
    src: 'assets/work/psd-439.jpg',
    title: 'Kon Jin Chef MSG — Trusted Kitchen Standard',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Clean culinary flat-lay poster highlighting multiple traditional stir-fry dishes anchored by product packaging.',
    tags: ['FMCG Food', 'Brand Trust', 'Social Post']
  },
  {
    src: 'assets/work/psd-440.jpg',
    title: 'Kon Jin Chef MSG — Chef’s Favorite Choice',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Hands-in-frame culinary visual capturing fresh homemade Khmer cuisine with warm natural lighting.',
    tags: ['Lifestyle Food', 'FMCG Visual', 'Typography']
  },
  {
    src: 'assets/work/psd-448.jpg',
    title: 'Chav Srey Canned Fish — Easy Cooking Series',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Multi-dish recipe inspiration poster showing diverse Khmer dishes prepared quickly with Chav Srey sardines.',
    tags: ['Recipe Visual', 'FMCG Campaign', 'Photoshop']
  },
  {
    src: 'assets/work/psd-449.jpg',
    title: 'Kon Jin Chef MSG — Versatile Cooking Poster',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Dynamic multi-bowl dish layout illustrating soup, stir-fry, and grilled flavor versatility.',
    tags: ['FMCG Food', 'Editorial Layout', 'Social Media']
  },
  {
    src: 'assets/work/kon-jin-kitchen-choice.jpg',
    title: 'Kon Jin Chef MSG — #1 Kitchen Choice',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Warm geometric food compositing pairing vibrant stir-fry shrimp, morning glory soup, and greens with crisp product pouch staging.',
    tags: ['FMCG Food', 'Food Styling', 'Adobe Photoshop']
  },
  {
    src: 'assets/work/kon-jin-chef-taste.jpg',
    title: "Kon Jin Chef MSG — Authentic Chef's Taste",
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    featured: true,
    desc: 'Dynamic diagonal triple-pack layout surrounded by freshly plated Khmer dishes and warm golden display typography.',
    tags: ['FMCG Campaign', 'Photo Compositing', 'Khmer Typography']
  },
  {
    src: 'assets/work/psd-451.jpg',
    title: 'Chav Srey Canned Fish — Pairs With Everything',
    client: 'Kon Jin Chef',
    category: 'product',
    categoryLabel: 'Product & Brand',
    desc: 'Split-cuisine promotional graphic pairing rice and noodle servings around twin hero cans with kinetic Khmer lettering.',
    tags: ['FMCG Campaign', 'Display Typography', 'Photoshop']
  },

  // =========================================================
  // PACKAGING & PRINT (8)
  // =========================================================
  {
    src: 'assets/work/catalogue-1.jpg',
    title: 'Trilingual Product Catalogue — Australian Beef',
    client: 'JL Co., Ltd.',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    featured: true,
    desc: 'Clean trilingual (Khmer, English, Chinese) commercial wholesale catalogue page with structured SKU grid, cut photography, origin flags, and cooking badges.',
    tags: ['Editorial Layout', 'Trilingual Print', 'Catalogue Design']
  },
  {
    src: 'assets/work/catalogue-2.jpg',
    title: 'Trilingual Product Catalogue — Whole Duck',
    client: 'JL Co., Ltd.',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    featured: true,
    desc: 'Page 02 of the multi-page food wholesale catalogue maintaining strict typographic rhythm, consistent margins, and scannable B2B product specs.',
    tags: ['Print Layout', 'B2B Catalogue', 'Typography']
  },
  {
    src: 'assets/work/catalogue-3.jpg',
    title: 'Trilingual Product Catalogue — Chicken Parts (03)',
    client: 'JL Co., Ltd.',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Page 03 of the commercial meat & poultry catalogue featuring 6 SKU grids with origin flags, weight specs, and trilingual labels.',
    tags: ['Print Catalogue', 'Grid System', 'Trilingual']
  },
  {
    src: 'assets/work/catalogue-4.jpg',
    title: 'Trilingual Product Catalogue — Chicken Parts (04)',
    client: 'JL Co., Ltd.',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Page 04 continuing the structured B2B wholesale catalogue with balanced whitespace and clean cooking-method indicators.',
    tags: ['Print Production', 'B2B Catalogue', 'Layout']
  },
  {
    src: 'assets/work/paper-bag.jpg',
    title: 'Luxury Crimson Paper Bag Die-Line (44×33cm)',
    client: 'Pidan Khmer Silk',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    featured: true,
    desc: 'Print-ready packaging die-line (44cm × 33cm) featuring deep royal crimson stock, gold traditional emblem lockup, and gusset social details.',
    tags: ['Packaging Die-Line', 'Print Production', 'Brand Identity']
  },
  {
    src: 'assets/work/eco-bag.jpg',
    title: 'Branded Canvas Eco Bag Spec (58×39cm)',
    client: 'Pidan Khmer Silk',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    featured: true,
    desc: 'Minimalist gold-on-ivory reusable shopping bag blueprint (58cm × 39cm) prepared with exact print dimensions and brand footer.',
    tags: ['Merchandise Spec', 'Brand Packaging', 'Print Ready']
  },
  {
    src: 'assets/work/packaging-1000g.jpg',
    title: 'Commercial Export Carton Packaging (1000g)',
    client: 'Kon Jin Chef',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    featured: true,
    desc: 'Full wrap-around shipping carton die-line (1000g × 5 Pieces × 4 Packs) with handling symbols, brand crest, and structured bilingual labeling.',
    tags: ['Carton Packaging', 'Print Specs', 'Illustrator']
  },
  {
    src: 'assets/work/packaging-35g.jpg',
    title: 'Commercial Export Carton Packaging (35g Bulk)',
    client: 'Kon Jin Chef',
    category: 'packaging',
    categoryLabel: 'Packaging & Print',
    desc: 'Companion bulk export carton blueprint (35g × 144 Pieces × 4 Packs) ensuring brand consistency across product SKU sizes.',
    tags: ['Carton Die-Line', 'Packaging System', 'Illustrator']
  },

  // =========================================================
  // PROMOTIONS & SOCIAL CAMPAIGNS (9)
  // =========================================================
  {
    src: 'assets/work/year-end-sale.jpg',
    title: 'End of the Year Sale Campaign',
    client: 'Pidan Khmer Silk',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    featured: true,
    desc: 'Festive luxury year-end promotion combining crimson-and-gold Khmer display lettering, ribbon badge hierarchy, and textured silk swatch photography.',
    tags: ['Adobe Photoshop', 'Seasonal Campaign', 'Social Ads']
  },
  {
    src: 'assets/work/mid-year-promo.jpg',
    title: 'Mid-Year 10% Telegram Channel Promo',
    client: 'Pidan Khmer Silk',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    featured: true,
    desc: 'Conversion-focused promotional graphic featuring a 3D angled smartphone preview, scannable Telegram QR code, and bold offer callout.',
    tags: ['Social Marketing', 'UI Mockup', 'Conversion Design']
  },
  {
    src: 'assets/work/phcum-ben-promotion-1.jpg',
    title: 'Pchum Ben 20% Special Silk Promotion',
    client: 'Pidan Khmer Silk',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Festive holiday discount campaign blending traditional Khmer tiffin carrier imagery with silk fabric swatches and a bold 20% offer badge.',
    tags: ['Holiday Promo', 'Retail Campaign', 'Photoshop']
  },
  {
    src: 'assets/work/promo-30-off.jpg',
    title: 'July 30% Hair Treatment Promotion',
    client: 'Hair Embassy Salon',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    featured: true,
    desc: 'Editorial salon promotion poster featuring framed social proof cards, clear 30% discount focal point, and stylized salon tool accents.',
    tags: ['Promo Poster', 'Social Media', 'Visual Hierarchy']
  },
  {
    src: 'assets/work/giveaway-campaign.jpg',
    title: 'Interactive Puzzle Giveaway Game',
    client: 'Kon Jin Chef',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    featured: true,
    desc: 'Playful audience-engagement puzzle giveaway graphic designed to boost comments and shares with vibrant game-style typography and prize staging.',
    tags: ['Engagement Post', 'Illustration', 'Social Media']
  },
  {
    src: 'assets/work/giveaway-umbralla-3.jpg',
    title: 'Quiz & Umbrella Prize Giveaway',
    client: 'Kon Jin Chef',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Interactive Q&A social media contest featuring branded red umbrella prize staging and scannable entry rule steps.',
    tags: ['Giveaway Ad', 'Social Engagement', 'Layout']
  },
  {
    src: 'assets/work/hiring-poster.jpg',
    title: 'Salon Recruitment Poster — We Are Hiring',
    client: 'Hair Embassy Salon',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    featured: true,
    desc: 'Clean, high-contrast recruitment visual balancing bold Khmer headline typography with subtle monochrome salon equipment framing.',
    tags: ['Hiring Poster', 'Brand Typography', 'Layout']
  },
  {
    src: 'assets/work/cover-fb-kny.jpg',
    title: 'Khmer New Year — Facebook Cover Banner',
    client: 'Kon Jin Chef',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Festive widescreen Facebook page cover combining Khmer New Year traditional elements with product can placement.',
    tags: ['Facebook Cover', 'Seasonal Branding', 'Banner']
  },
  {
    src: 'assets/work/valentines-day-poster-2.jpg',
    title: "Valentine's Day Celebration Poster",
    client: 'Kon Jin Chef',
    category: 'promo',
    categoryLabel: 'Promos & Social',
    desc: 'Soft blush pink 3D heart composition with romantic Khmer display lettering and product placement for February 14.',
    tags: ['Seasonal Post', '3D Styling', 'Social Media']
  },

  // =========================================================
  // CULTURAL & HOLIDAY ART (29)
  // =========================================================
  {
    src: 'assets/work/khmer-wedding.jpg',
    title: 'Khmer Wedding — UNESCO Heritage Celebration',
    client: 'Pidan Khmer Silk',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    featured: true,
    desc: 'Warm golden commemorative poster celebrating the inscription of the Khmer Wedding on the UNESCO Intangible Cultural Heritage list.',
    tags: ['Cultural Art', 'Editorial Poster', 'Khmer Typography']
  },
  {
    src: 'assets/work/king-birthday.jpg',
    title: "His Majesty King Norodom Sihamoni's Birthday",
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    featured: true,
    desc: 'Regal commemorative greeting poster with luminous warm gold lighting, ornamental Khmer pattern framing, and dignified typographic lockup.',
    tags: ['Holiday Artwork', 'Photo Compositing', 'Gold Palette']
  },
  {
    src: 'assets/work/king-sihamoni-s-birthday-1-1.jpg',
    title: "King Norodom Sihamoni's Birthday — Royal Crimson",
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Deep royal crimson and ornate gold commemorative portrait tribute crafted for His Majesty’s birthday.',
    tags: ['Royal Tribute', 'Khmer Typography', 'Compositing']
  },
  {
    src: 'assets/work/king-sihamoni-s-birthday-2.jpg',
    title: "King Norodom Sihamoni's Birthday — Gold Silk Edition",
    client: 'Pidan Khmer Silk',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Warm golden drapery and soft sunburst framing honoring His Majesty King Norodom Sihamoni.',
    tags: ['Royal Tribute', 'Luxury Gold', 'Holiday Art']
  },
  {
    src: 'assets/work/queen-mother-s-birthday.jpg',
    title: "Queen Mother's Birthday — Silver & White Edition",
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Graceful silver-and-ivory royal commemorative tribute with refined ornamental embossing and clean brand footer.',
    tags: ['Royal Tribute', 'Minimalist Gold', 'Holiday Poster']
  },
  {
    src: 'assets/work/queen-mother-s-birthday-1.jpg',
    title: "Queen Mother's Birthday — Luminous Lotus Edition",
    client: 'Pidan Khmer Silk',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Warm golden lotus-and-sunburst greeting celebrating Her Majesty the Queen Mother’s birthday.',
    tags: ['Royal Tribute', 'Photo Compositing', 'Khmer Type']
  },
  {
    src: 'assets/work/queen-mother-s-birthday-2.jpg',
    title: "Queen Mother's Birthday — Crimson & Gold Edition",
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Rich crimson royal tribute poster featuring sculpted gold Khmer lettering and subtle floral accents.',
    tags: ['Holiday Art', 'Royal Tribute', 'Photoshop']
  },
  {
    src: 'assets/work/koh-ker.jpg',
    title: 'Koh Ker UNESCO World Heritage 3rd Anniversary',
    client: 'Cultural Tribute',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    featured: true,
    desc: 'Commemorative heritage visual celebrating Koh Ker Temple with vibrant sky compositing, official emblem placement, and sculpted Khmer lettering.',
    tags: ['Heritage Poster', 'Photo Manipulation', 'Typography']
  },
  {
    src: 'assets/work/pchum-ben.jpg',
    title: 'Happy Pchum Ben Festival — Hair Embassy',
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    featured: true,
    desc: 'Serene cultural holiday artwork uniting traditional Khmer pagoda silhouettes, lotus blossoms, and layered silver-green festive typography.',
    tags: ['Cultural Poster', 'Digital Compositing', 'Holiday']
  },
  {
    src: 'assets/work/pchum-thom-1.jpg',
    title: 'Pchum Thom Day — Golden Lotus & Offerings',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Bright celebratory Pchum Thom visual uniting traditional tiffin carriers, banana-leaf cakes, lotus flowers, and brand products.',
    tags: ['Pchum Ben', 'Product Integration', 'Photoshop']
  },
  {
    src: 'assets/work/pchum-thom-2.jpg',
    title: 'Pchum Thom Day — Silk & Pagoda Edition',
    client: 'Pidan Khmer Silk',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Warm cream-and-gold architectural pagoda composition celebrating Pchum Ben traditions.',
    tags: ['Cultural Poster', 'Editorial Warmth', 'Typography']
  },
  {
    src: 'assets/work/kan-ben-day.jpg',
    title: 'Kan Ben Day — Minimalist Silver & Lotus',
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Refined monochrome-silver Kan Ben greeting featuring crisp white lotus accents and modern Khmer typography.',
    tags: ['Minimalist Art', 'Holiday Visual', 'Salon Brand']
  },
  {
    src: 'assets/work/kan-ben-day-1.jpg',
    title: 'Kan Ben Day — Crimson & Silk Heritage',
    client: 'Pidan Khmer Silk',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Deep magenta-crimson Kan Ben artwork pairing golden tiffin carriers with traditional woven silk textures.',
    tags: ['Cultural Heritage', 'Color Direction', 'Holiday']
  },
  {
    src: 'assets/work/kny-2.jpg',
    title: 'Happy Khmer New Year — Hair Embassy',
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Clean contemporary Khmer New Year poster with silver star-lantern illustration, festive bunting, and crisp bilingual copy.',
    tags: ['Khmer New Year', 'Editorial Holiday', 'Illustration']
  },
  {
    src: 'assets/work/water-festival.jpg',
    title: 'Happy Water Festival (Bon Om Touk)',
    client: 'Hair Embassy Salon',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Dynamic diagonal racing-boat composition celebrating Cambodia’s Water Festival with sculpted golden Khmer display lettering.',
    tags: ['Water Festival', 'Dynamic Layout', 'Khmer Type']
  },
  {
    src: 'assets/work/constitution-day.jpg',
    title: 'Cambodia Constitution Day — 33rd Anniversary',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Radiant golden ribbon and ceremonial Constitution emblem composition honoring September 24 Constitution Day.',
    tags: ['National Holiday', 'Gold Typography', 'Art Direction']
  },
  {
    src: 'assets/work/meak-bochea-2.jpg',
    title: 'Meak Bochea Day — Full Moon Silhouette',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Serene spiritual composition pairing a glowing full moon, Buddha silhouette, pink lotus row, and warm deep maroon sky.',
    tags: ['Buddhist Holiday', 'Atmospheric Art', 'Photoshop']
  },
  {
    src: 'assets/work/happy-world-day-against-child-labour.jpg',
    title: 'World Day Against Child Labour — 25th Anniversary',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Clean awareness campaign poster using clear symbolic illustration and high-contrast red/slate typography.',
    tags: ['Awareness Poster', 'CSR Campaign', 'Typography']
  },
  {
    src: 'assets/work/world-tuberculosis-day.jpg',
    title: 'World Tuberculosis Day — March 24 Awareness',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Public health awareness graphic integrating 24 March 2026 typographic framing with clean medical illustration.',
    tags: ['Health Awareness', 'CSR Visual', 'Layout']
  },
  {
    src: 'assets/work/world-tuberculosis-day-2.jpg',
    title: 'World Tuberculosis Day — Minimalist Red Ribbon',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Minimalist light-background health awareness poster pairing stethoscope line-art with bold red Khmer headline.',
    tags: ['Public Health', 'Clean Layout', 'Awareness']
  },
  {
    src: 'assets/work/psd-394-ben-1.jpg',
    title: 'Kan Ben Series — Ben 1 (Canned Fish Edition)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Atmospheric pagoda-evening visual opening the Kan Ben Day 1 series with warm lantern light and product staging.',
    tags: ['Kan Ben Series', 'Lighting & Composite', 'FMCG']
  },
  {
    src: 'assets/work/psd-396-ben-1.jpg',
    title: 'Kan Ben Series — Ben 1 (Lotus & Seasoning)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Fresh sky-blue and pink lotus composition celebrating the first day of Kan Ben with clear product framing.',
    tags: ['Kan Ben Series', 'Photo Compositing', 'Holiday']
  },
  {
    src: 'assets/work/psd-397-ben-2.jpg',
    title: 'Kan Ben Series — Ben 2 (Golden Dawn)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Soft emerald-and-gold morning pagoda scene celebrating Kan Ben Day 2 with traditional offerings.',
    tags: ['Kan Ben Series', 'Holiday Campaign', 'Photoshop']
  },
  {
    src: 'assets/work/psd-397-ben-4.jpg',
    title: 'Kan Ben Series — Ben 4 (Morning Offerings)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Crisp teal-and-coral holiday artwork continuing the daily Kan Ben campaign series.',
    tags: ['Kan Ben Series', 'FMCG Holiday', 'Typography']
  },
  {
    src: 'assets/work/psd-398-ben-5.jpg',
    title: 'Kan Ben Series — Ben 5 (Culinary Offering)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Warm overhead culinary offering visual uniting traditional Khmer festive dishes with deep crimson palette.',
    tags: ['Kan Ben Series', 'Food Compositing', 'Holiday']
  },
  {
    src: 'assets/work/psd-403-ben-8.jpg',
    title: 'Kan Ben Series — Ben 8 (Banana Leaf Feast)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Rich tropical banana-leaf staging combining savory Khmer cuisine, golden sunlight, and product focus for Ben 8.',
    tags: ['Kan Ben Series', 'Food Styling', 'Photoshop']
  },
  {
    src: 'assets/work/psd-405-ben-9.jpg',
    title: 'Kan Ben Series — Ben 9 (Dark Lotus Studio)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Moody dark-botanical studio visual framing floating lotus blossoms and product can for Ben 9.',
    tags: ['Kan Ben Series', 'Studio Lighting', 'Art Direction']
  },
  {
    src: 'assets/work/psd-410-ben-10.jpg',
    title: 'Kan Ben Series — Ben 10 (Wooden Tray Offering)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Warm rustic wooden tray flat-lay pairing traditional dishes, lotus buds, and golden Khmer lettering for Ben 10.',
    tags: ['Kan Ben Series', 'Editorial Flat-Lay', 'Holiday']
  },
  {
    src: 'assets/work/psd-411-ben-12.jpg',
    title: 'Kan Ben Series — Ben 12 (Floral Tribute)',
    client: 'Kon Jin Chef',
    category: 'cultural',
    categoryLabel: 'Cultural & Holiday',
    desc: 'Soft botanical lotus bouquet and wooden-tabletop offering composition for Kan Ben Day 12.',
    tags: ['Kan Ben Series', 'Botanical Styling', 'Photoshop']
  }
];

(function initPortfolio() {
  // 1. Theme Toggle (Light / White default)
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('sc-theme-v2');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  } else {
    root.setAttribute('data-theme', 'light');
  }

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('sc-theme-v2', next);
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
  if (!galleryGrid) return;

  const isFeaturedOnly = galleryGrid.dataset.galleryMode === 'featured';
  const basePool = isFeaturedOnly ? ARTWORKS.filter((item) => item.featured) : ARTWORKS;

  // Update dynamic filter badge counts
  const counts = {
    all: basePool.length,
    product: basePool.filter((i) => i.category === 'product').length,
    packaging: basePool.filter((i) => i.category === 'packaging').length,
    promo: basePool.filter((i) => i.category === 'promo').length,
    cultural: basePool.filter((i) => i.category === 'cultural').length
  };
  document.querySelectorAll('.filter-count').forEach((el) => {
    const key = el.dataset.count;
    if (key && counts[key] !== undefined) el.textContent = String(counts[key]);
  });

  let visibleList = [...basePool];

  function renderGallery(filter) {
    visibleList = filter === 'all' ? [...basePool] : basePool.filter((item) => item.category === filter);

    galleryGrid.innerHTML = visibleList
      .map(
        (item, idx) => `
        <article class="art-card" data-idx="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
          <div class="art-thumb">
            <img src="${item.src}" alt="${item.title} — ${item.client}" loading="lazy" decoding="async" />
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
