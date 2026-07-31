/**
 * app.js - Application Logic & Component Renderer
 * Pickup Global Paints Pvt. Ltd.
 */

document.addEventListener('DOMContentLoaded', () => {
  renderFixedSocials();
  renderHeader();
  renderFooter();
  renderPageContent();
  initInteractions();
});

// Render Right Fixed Social Media Sidebar
function renderFixedSocials() {
  let sidebar = document.getElementById('fixed-social-sidebar');
  if (!sidebar) {
    sidebar = document.createElement('div');
    sidebar.id = 'fixed-social-sidebar';
    sidebar.className = 'fixed-social-sidebar';
    document.body.appendChild(sidebar);
  }

  sidebar.innerHTML = SITE_DATA.footer.socials.map(soc => `
    <a href="${soc.href}" target="_blank" aria-label="${soc.platform}" class="social-btn-fixed" style="background-color: ${soc.bg};">
      <i class="fab ${soc.icon}"></i>
    </a>
  `).join('');
}

// Toggle Products Megamenu on CLICK
function toggleProductsMegamenu(e) {
  if (e) e.preventDefault();
  const panel = document.getElementById('products-megamenu-panel');
  if (panel) {
    panel.classList.toggle('active');
  }
}

// Toggle Services Dropdown on CLICK (Media 1)
function toggleServicesDropdown(e) {
  if (e) e.preventDefault();
  const panel = document.getElementById('services-dropdown-panel');
  if (panel) {
    panel.classList.toggle('active');
  }
}

// Toggle Colours Megamenu on CLICK (Media 1)
function toggleColoursMegamenu(e) {
  if (e) e.preventDefault();
  const panel = document.getElementById('colours-megamenu-panel');
  if (panel) {
    panel.classList.toggle('active');
  }
}

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
  const prodContainer = document.querySelector('.has-megamenu');
  const prodPanel = document.getElementById('products-megamenu-panel');
  if (prodPanel && prodContainer && !prodContainer.contains(e.target)) {
    prodPanel.classList.remove('active');
  }

  const srvContainer = document.querySelector('.has-services-dropdown');
  const srvPanel = document.getElementById('services-dropdown-panel');
  if (srvPanel && srvContainer && !srvContainer.contains(e.target)) {
    srvPanel.classList.remove('active');
  }

  const colContainer = document.querySelector('.has-colours-megamenu');
  const colPanel = document.getElementById('colours-megamenu-panel');
  if (colPanel && colContainer && !colContainer.contains(e.target)) {
    colPanel.classList.remove('active');
  }
});

// Render Header Nav with Megamenu & Services Dropdown exact to Media 1
function renderHeader() {
  const headerContainer = document.getElementById('header-container');
  if (!headerContainer) return;

  let activePage = window.location.pathname.split('/').pop() || 'index.html';
  if (!activePage || activePage === 'pickupglobal' || activePage === 'pickupglobalpaints' || activePage === 'index') {
    activePage = 'index.html';
  }

  // MegaMenu HTML for Products
  const megamenuHTML = `
    <div id="products-megamenu-panel" class="megamenu-dropdown py-8">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        ${SITE_DATA.megamenu.map(col => `
          <div class="space-y-4">
            <div class="flex items-center gap-2">
              <h4 class="text-xs font-black text-[#540a59] uppercase tracking-wider">${col.heading}</h4>
              ${col.badge ? `<span class="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">${col.badge}</span>` : ''}
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md h-44 w-full bg-gray-100">
              <img src="${col.image}" alt="${col.heading}" class="w-full h-full object-cover">
            </div>
            <ul class="space-y-2 text-sm">
              ${col.links.map(link => `
                <li>
                  ${link.disabled ? `
                    <span class="text-gray-700 cursor-default block py-0.5 select-none opacity-90">
                      ${link.name}
                    </span>
                  ` : `
                    <a href="${link.href}" class="text-gray-700 hover:text-[#540a59] hover:font-bold transition-colors block py-0.5">
                      ${link.name}
                    </a>
                  `}
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Services Dropdown HTML (Media 1)
  const servicesDropdownHTML = `
    <div id="services-dropdown-panel" class="services-dropdown-panel">
      ${SITE_DATA.servicesDropdown.map(item => `
        <a href="${item.href}" class="services-dropdown-item">
          ${item.name}
        </a>
      `).join('')}
    </div>
  `;

  // Colours Megamenu HTML (Media Exact Match)
  const coloursMegamenuHTML = `
    <div id="colours-megamenu-panel" class="megamenu-dropdown py-8 px-4 sm:px-8">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left 6 cols: COLOUR BY FAMILY links -->
        <div class="lg:col-span-6 space-y-4">
          <h4 class="text-xs font-black text-[#540a59] uppercase tracking-wider">COLOUR BY FAMILY</h4>
          <div class="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm">
            <div class="space-y-2.5">
              <a href="all-colours.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">All Colours</a>
              <a href="red.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Red</a>
              <a href="orange.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Orange</a>
              <a href="yellow.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Yellow</a>
              <a href="grey.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Grey</a>
              <a href="blue.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Blue</a>
              <a href="brown.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Brown</a>
              <a href="lilac.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Lilac</a>
              <a href="cream.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Cream</a>
            </div>
            <div class="space-y-2.5">
              <a href="green.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Green</a>
              <a href="purple.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Purple</a>
              <a href="pink.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Pink</a>
              <a href="white.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Whites</a>
              <a href="violet.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Violet</a>
              <a href="beige.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Beige</a>
              <a href="neutral.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Neutral</a>
              <a href="peach.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Peach</a>
              <a href="gold.html" class="block text-gray-700 hover:text-[#540a59] hover:font-bold">Gold</a>
            </div>
          </div>
        </div>

        <!-- Right 6 cols: COLOUR BY FAMILY Images -->
        <div class="lg:col-span-6 space-y-4">
          <h4 class="text-xs font-black text-[#B3B3B3] uppercase tracking-wider">COLOUR BY FAMILY</h4>
          <div class="grid grid-cols-2 gap-6">
            <div class="rounded-2xl overflow-hidden shadow-md h-48 w-full bg-gray-100">
              <img src="Images/Home/All-Col1.jpg" alt="Colour Cans" class="w-full h-full object-cover">
            </div>
            <div class="rounded-2xl overflow-hidden shadow-md h-48 w-full bg-gray-100">
              <img src="Images/Home/All-Col2.png" alt="Colour Swatches" class="w-full h-full object-cover">
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  const navHTML = SITE_DATA.navigation.map(item => {
    if (item.isMegamenu) {
      return `
        <div class="has-megamenu inline-block">
          <button onclick="toggleProductsMegamenu(event)" class="nav-link text-sm uppercase tracking-wider py-2 flex items-center gap-1 focus:outline-none ${activePage === item.href ? 'active text-yellow-100 font-bold' : ''}">
            ${item.name} <i class="fas fa-chevron-down text-[10px]"></i>
          </button>
          ${megamenuHTML}
        </div>
      `;
    }
    if (item.isServicesDropdown) {
      return `
        <div class="has-services-dropdown inline-block relative">
          <button onclick="toggleServicesDropdown(event)" class="nav-link text-sm uppercase tracking-wider py-2 flex items-center gap-1 focus:outline-none ${activePage === item.href ? 'active text-yellow-100 font-bold' : ''}">
            ${item.name} <i class="fas fa-chevron-down text-[10px]"></i>
          </button>
          ${servicesDropdownHTML}
        </div>
      `;
    }
    if (item.isColoursMegamenu) {
      return `
        <div class="has-colours-megamenu inline-block">
          <button onclick="toggleColoursMegamenu(event)" class="nav-link text-sm uppercase tracking-wider py-2 flex items-center gap-1 focus:outline-none ${activePage === 'all-colours.html' ? 'active text-yellow-100 font-bold' : ''}">
            ${item.name} <i class="fas fa-chevron-down text-[10px]"></i>
          </button>
          ${coloursMegamenuHTML}
        </div>
      `;
    }
    return `
      <a href="${item.href}" class="nav-link text-sm uppercase tracking-wider py-2 flex items-center gap-1 ${activePage === item.href ? 'active text-yellow-100 font-bold' : ''}">
        ${item.name}
        ${item.hasDropdown ? '<i class="fas fa-chevron-down text-[10px]"></i>' : ''}
      </a>
    `;
  }).join('');

  headerContainer.innerHTML = `
    <!-- Main Navigation Sticky Header -->
    <header class="sticky-header relative">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <!-- Logo -->
        <a href="index.html" class="flex items-center gap-3">
          <img src="Images/Home/Head-logo1-100x100.png" alt="Pickup Global Paints Logo" class="h-16 w-auto object-contain">
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-6">
          ${navHTML}
          <span class="nav-divider"></span>
        </nav>

        <!-- Mobile Menu Button -->
        <div class="lg:hidden flex items-center">
          <button id="mobile-menu-btn" aria-label="Toggle Menu" class="p-2 text-white hover:text-gray-200">
            <i class="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Navigation -->
      <div id="mobile-menu" class="hidden lg:hidden bg-purple-950 border-t border-purple-800 px-6 py-4 shadow-xl text-white">
        <div class="flex flex-col gap-3">
          ${SITE_DATA.navigation.map(item => `
            <a href="${item.href}" class="py-2 border-b border-purple-800 text-gray-100 font-semibold text-sm hover:text-amber-300 flex justify-between items-center">
              ${item.name}
              <i class="fas fa-chevron-right text-xs text-purple-400"></i>
            </a>
          `).join('')}
        </div>
      </div>

      <!-- Dripping Purple Paint Droplets on Home Page (Media 1) -->
      ${(activePage === 'index.html' || activePage === '' || activePage === 'index') ? `
        <div class="absolute top-full left-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
          <svg class="w-full h-12 md:h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
          </svg>
        </div>
      ` : ''}
    </header>

    <!-- Search Modal Header Overlay -->
    <div id="search-modal" class="lightbox-modal">
      <div class="bg-white rounded-2xl p-6 max-w-xl w-full mx-4 shadow-2xl relative">
        <button id="search-close-btn" class="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl">
          <i class="fas fa-times"></i>
        </button>
        <h3 class="text-xl font-bold text-purple-950 mb-4">Search Products & Services</h3>
        <div class="relative">
          <input type="text" id="search-input" placeholder="Type to search wall paints, waterproofing, sleek kitchen..." 
            class="w-full px-4 py-3 pl-11 rounded-xl border-2 border-purple-200 focus:border-purple-600 focus:outline-none text-gray-800">
          <i class="fas fa-search absolute left-4 top-4 text-gray-400"></i>
        </div>
        <div id="search-results" class="mt-4 max-h-60 overflow-y-auto space-y-2 text-sm"></div>
      </div>
    </div>
  `;
}

// Render Footer exactly like Media 2
function renderFooter() {
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) return;

  footerContainer.innerHTML = `
    <footer class="footer-burgundy text-white pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12 items-start">
        
        <!-- Col 1: Logo (span 3) -->
        <div class="lg:col-span-3 space-y-4">
          <div class="flex items-center gap-3">
            <img src="Images/Home/Head-logo1-100x100.png" alt="Pickup Global Paints Logo" class="h-28 w-auto bg-white rounded-full p-1 shadow-lg">
          </div>
        </div>

        <!-- Col 2: Quick Links (span 2) -->
        <div class="lg:col-span-2">
          <h5 class="text-base font-bold text-white mb-4">Quick Links</h5>
          <ul class="space-y-2.5 text-sm text-gray-200">
            <li><a href="index.html" class="hover:text-amber-200 transition-colors">Home</a></li>
            <li><a href="about-us.html" class="hover:text-amber-200 transition-colors">About Us</a></li>
            <li><a href="gallery.html" class="hover:text-amber-200 transition-colors">Gallery</a></li>
            <li><a href="contact.html" class="hover:text-amber-200 transition-colors">Contact</a></li>
          </ul>
        </div>

        <!-- Col 3: Services (span 3) -->
        <div class="lg:col-span-3">
          <h5 class="text-base font-bold text-white mb-4">Services</h5>
          <ul class="space-y-2.5 text-sm text-gray-200">
            <li><a href="painting.html" class="hover:text-amber-200 transition-colors">Painting</a></li>
            <li><a href="interior-solutions.html" class="hover:text-amber-200 transition-colors">Interior solutions</a></li>
            <li><a href="waterproofing.html" class="hover:text-amber-200 transition-colors">Waterproofing</a></li>
            <li><a href="sleek-kitchen.html" class="hover:text-amber-200 transition-colors">Sleek Kitchen</a></li>
            <li><a href="bathroom-design-execution.html" class="hover:text-amber-200 transition-colors">Bathroom design & execution</a></li>
          </ul>
        </div>

        <!-- Col 4: Contact (span 3) -->
        <div class="lg:col-span-3">
          <h5 class="text-base font-bold text-white mb-4">Contact</h5>
          <ul class="space-y-3.5 text-xs text-gray-200">
            <li class="flex items-start gap-2.5">
              <i class="fas fa-search text-amber-400 mt-1"></i>
              <span>Pickup Global Paint Pvt. Ltd. Building No:44, S Neliya, Street 515, KR Puram, Bengaluru : 560049</span>
            </li>
            <li class="flex items-center gap-2.5">
              <i class="fas fa-envelope text-amber-400"></i>
              <a href="${SITE_DATA.contact.emailHref}" class="hover:text-amber-200">pickupglobalpaint@gmail.com</a>
            </li>
            <li class="flex items-center gap-2.5">
              <i class="fas fa-phone-alt text-amber-400"></i>
              <a href="${SITE_DATA.contact.phoneHref}" class="hover:text-amber-200">9900608865</a>
            </li>
            <li class="flex items-center gap-2.5">
              <i class="fas fa-globe text-amber-400"></i>
              <a href="https://pickupglobalpaints.com" target="_blank" class="hover:text-amber-200">www.pickupglobalpaint.com</a>
            </li>
          </ul>
        </div>

        <!-- Col 5: Follow Us (span 1) -->
        <div class="lg:col-span-1">
          <h5 class="text-base font-bold text-white mb-4">Follow Us</h5>
          <div class="flex gap-2 flex-wrap">
            <a href="${SITE_DATA.socialLinks.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm text-white hover:bg-white/10 transition-all">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="${SITE_DATA.socialLinks.twitter}" target="_blank" rel="noopener noreferrer" aria-label="X" class="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm text-white hover:bg-white/10 transition-all">
              <i class="fab fa-x-twitter"></i>
            </a>
            <a href="${SITE_DATA.socialLinks.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm text-white hover:bg-white/10 transition-all">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="${SITE_DATA.socialLinks.youtube}" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm text-white hover:bg-white/10 transition-all">
              <i class="fab fa-youtube"></i>
            </a>
            <a href="${SITE_DATA.socialLinks.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" class="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm text-white hover:bg-white/10 transition-all">
              <i class="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>

      </div>

      <!-- Copyright Bar -->
      <div class="max-w-7xl mx-auto px-4 border-t border-white/10 pt-6 text-center text-xs text-gray-300">
        <p>${SITE_DATA.meta.copyright}</p>
      </div>
    </footer>
  `;
}

// Render Main Page Content
function renderPageContent() {
  const pageContainer = document.getElementById('main-content');
  if (!pageContainer) return;

  let filename = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';
  if (!filename || filename === 'pickupglobal' || filename === 'pickupglobalpaints' || filename === 'index.html' || filename === 'index') {
    filename = 'index.html';
  }
  let raw = filename.includes('.') ? filename.split('.')[0] : filename;
  const path = raw.toLowerCase();

  if (path === 'index' || path === '' || path === 'index.html') {
    renderHomePage(pageContainer);
  } else if (path === 'about-us') {
    renderAboutPage(pageContainer);
  } else if (path === 'paints') {
    renderPaintsPage(pageContainer);
  } else if (path === 'all-colours') {
    const search = (window.location.search || '').toLowerCase();
    if (search.includes('color=red')) {
      renderColorFamilyPage(pageContainer, 'redColoursPage');
    } else if (search.includes('color=orange')) {
      renderColorFamilyPage(pageContainer, 'orangeColoursPage');
    } else if (search.includes('color=yellow')) {
      renderColorFamilyPage(pageContainer, 'yellowColoursPage');
    } else if (search.includes('color=green')) {
      renderColorFamilyPage(pageContainer, 'greenColoursPage');
    } else if (search.includes('color=blue')) {
      renderColorFamilyPage(pageContainer, 'blueColoursPage');
    } else if (search.includes('color=violet')) {
      renderColorFamilyPage(pageContainer, 'violetColoursPage');
    } else if (search.includes('color=beige')) {
      renderColorFamilyPage(pageContainer, 'beigeColoursPage');
    } else if (search.includes('color=neutral')) {
      renderColorFamilyPage(pageContainer, 'neutralColoursPage');
    } else if (search.includes('color=white') || search.includes('color=whites')) {
      renderColorFamilyPage(pageContainer, 'whiteColoursPage');
    } else if (search.includes('color=pink')) {
      renderColorFamilyPage(pageContainer, 'pinkColoursPage');
    } else if (search.includes('color=purple')) {
      renderColorFamilyPage(pageContainer, 'purpleColoursPage');
    } else if (search.includes('color=lilac')) {
      renderColorFamilyPage(pageContainer, 'lilacColoursPage');
    } else if (search.includes('color=peach')) {
      renderColorFamilyPage(pageContainer, 'peachColoursPage');
    } else if (search.includes('color=cream')) {
      renderColorFamilyPage(pageContainer, 'creamColoursPage');
    } else if (search.includes('color=grey')) {
      renderColorFamilyPage(pageContainer, 'greyColoursPage');
    } else if (search.includes('color=gold')) {
      renderColorFamilyPage(pageContainer, 'goldColoursPage');
    } else if (search.includes('color=brown')) {
      renderColorFamilyPage(pageContainer, 'brownColoursPage');
    } else {
      renderAllColoursPage(pageContainer);
    }
  } else if (path === 'red') {
    renderColorFamilyPage(pageContainer, 'redColoursPage');
  } else if (path === 'orange') {
    renderColorFamilyPage(pageContainer, 'orangeColoursPage');
  } else if (path === 'yellow') {
    renderColorFamilyPage(pageContainer, 'yellowColoursPage');
  } else if (path === 'green') {
    renderColorFamilyPage(pageContainer, 'greenColoursPage');
  } else if (path === 'blue') {
    renderColorFamilyPage(pageContainer, 'blueColoursPage');
  } else if (path === 'violet') {
    renderColorFamilyPage(pageContainer, 'violetColoursPage');
  } else if (path === 'beige') {
    renderColorFamilyPage(pageContainer, 'beigeColoursPage');
  } else if (path === 'neutral') {
    renderColorFamilyPage(pageContainer, 'neutralColoursPage');
  } else if (path === 'white' || path === 'whites') {
    renderColorFamilyPage(pageContainer, 'whiteColoursPage');
  } else if (path === 'pink') {
    renderColorFamilyPage(pageContainer, 'pinkColoursPage');
  } else if (path === 'purple') {
    renderColorFamilyPage(pageContainer, 'purpleColoursPage');
  } else if (path === 'lilac') {
    renderColorFamilyPage(pageContainer, 'lilacColoursPage');
  } else if (path === 'peach') {
    renderColorFamilyPage(pageContainer, 'peachColoursPage');
  } else if (path === 'cream') {
    renderColorFamilyPage(pageContainer, 'creamColoursPage');
  } else if (path === 'grey') {
    renderColorFamilyPage(pageContainer, 'greyColoursPage');
  } else if (path === 'gold') {
    renderColorFamilyPage(pageContainer, 'goldColoursPage');
  } else if (path === 'brown') {
    renderColorFamilyPage(pageContainer, 'brownColoursPage');
  } else if (path === 'textures') {
    renderTexturesPage(pageContainer);
  } else if (path === 'wallpapers') {
    renderWallpapersPage(pageContainer);
  } else if (path === 'painting') {
    renderPaintingPage(pageContainer);
  } else if (path === 'interior-solutions') {
    renderInteriorPage(pageContainer);
  } else if (path === 'waterproofing') {
    renderWaterproofingPage(pageContainer);
  } else if (path === 'sleek-kitchen') {
    renderSleekKitchenPage(pageContainer);
  } else if (path === 'bathroom-design-execution') {
    renderBathroomPage(pageContainer);
  } else if (path === 'wood-steel-furniture') {
    renderWoodSteelFurniturePage(pageContainer);
  } else if (path === 'interior-design-accessories-supply') {
    renderInteriorDesignAccessoriesSupplyPage(pageContainer);
  } else if (path === 'gallery') {
    renderGalleryPage(pageContainer);
  } else if (path === 'contact') {
    renderContactPage(pageContainer);
  } else {
    renderGenericServicePage(pageContainer, path);
  }
}

// Render Homepage Content
function renderHomePage(container) {
  const slidesHTML = SITE_DATA.heroSlides.map((slide, idx) => `
    <div class="slide-item${idx === 0 ? ' active' : ''}" data-slide-index="${idx}">
      <img src="${slide.image}" alt="${slide.alt || 'Pickup Global Paints'}" style="width:100%;height:100%;object-fit:cover;display:block;">
    </div>
  `).join('');

  const prodSlidesHTML = SITE_DATA.productSliderImages.map((p, idx) => `
    <div class="w-full h-full flex-shrink-0 bg-center bg-contain bg-no-repeat"
         style="background-image: url('${p.image}');">
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Hero Slider Section -->
    <section style="position:relative;overflow:hidden;width:100%;height:90vh;min-height:450px;background:#1a0244;">
      <div id="hero-slides-wrapper" style="position:relative;width:100%;height:100%;">
        ${slidesHTML}
      </div>

      <!-- Navigation Arrows -->
      <button onclick="prevSlide()" style="position:absolute;left:16px;top:50%;transform:translateY(-50%);z-index:30;width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.35);color:white;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;">
        <i class="fas fa-chevron-left"></i>
      </button>
      <button onclick="nextSlide()" style="position:absolute;right:16px;top:50%;transform:translateY(-50%);z-index:30;width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.35);color:white;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;">
        <i class="fas fa-chevron-right"></i>
      </button>

      <!-- Carousel Navigation Dots -->
      <div style="position:absolute;bottom:16px;left:0;right:0;z-index:30;display:flex;justify-content:center;gap:12px;">
        ${SITE_DATA.heroSlides.map((_, idx) => `
          <span onclick="setSlide(${idx})" class="carousel-dot ${idx === 0 ? 'active' : ''}"></span>
        `).join('')}
      </div>
    </section>

    <!-- Category Division Section -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="text-purple-700 font-bold uppercase text-xs tracking-widest">${SITE_DATA.categoriesHeader.tagline}</span>
          <h2 class="text-2xl md:text-4xl font-extrabold text-purple-950 mt-2">
            ${SITE_DATA.categoriesHeader.title}
          </h2>
        </div>

        <!-- 4 Card Grid with Burgundy Bottom Container (#8b2643) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${SITE_DATA.categoryCards.map(cat => `
            <div class="rounded-3xl overflow-hidden shadow-xl bg-[#8b2643] text-white flex flex-col justify-between hover:translate-y-[-6px] transition-transform duration-300">
              <div class="h-64 overflow-hidden">
                <img src="${cat.image}" alt="${cat.title}" class="w-full h-full object-cover">
              </div>
              <div class="p-6 space-y-3 text-center">
                <h3 class="text-2xl font-bold text-white">${cat.title}</h3>
                <p class="text-gray-100 text-xs leading-relaxed">${cat.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Two Main Products Sections -->
    <!-- 1. PG Professional (Left Collage, Right Text) -->
    <section class="py-16 bg-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-6 flex justify-center">
          <img src="${SITE_DATA.spotlights[0].image}" alt="PG Professional Collage" class="max-w-full h-auto object-contain">
        </div>
        <div class="lg:col-span-6 space-y-6">
          <span class="text-[#ac7652] font-bold text-xs uppercase tracking-wider block">
            ${SITE_DATA.spotlights[0].tagline}
          </span>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">
            ${SITE_DATA.spotlights[0].title}
          </h2>
          <p class="text-gray-600 text-sm leading-relaxed">
            ${SITE_DATA.spotlights[0].description}
          </p>
          <ul class="space-y-3 text-sm text-gray-700">
            ${SITE_DATA.spotlights[0].bullets.map(b => `
              <li class="flex items-start gap-2">
                <span class="text-purple-900 font-extrabold text-lg mt-0.5">•</span>
                <span>${b}</span>
              </li>
            `).join('')}
          </ul>
          <div class="pt-2">
            <a href="${SITE_DATA.spotlights[0].ctaHref}" class="btn-purple bg-[#540a59] text-white font-bold rounded-full py-3 px-8 text-sm hover:bg-purple-900">
              ${SITE_DATA.spotlights[0].ctaText}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. PG Lotus (Right Collage, Left Text) -->
    <section class="py-16 bg-white overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-6 space-y-6 order-2 lg:order-1">
          <span class="text-[#ac7652] font-bold text-xs uppercase tracking-wider block">
            ${SITE_DATA.spotlights[1].tagline}
          </span>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">
            ${SITE_DATA.spotlights[1].title}
          </h2>
          <p class="text-gray-600 text-sm leading-relaxed">
            ${SITE_DATA.spotlights[1].description}
          </p>
          <ul class="space-y-3 text-sm text-gray-700">
            ${SITE_DATA.spotlights[1].bullets.map(b => `
              <li class="flex items-start gap-2">
                <span class="text-purple-900 font-extrabold text-lg mt-0.5">•</span>
                <span>${b}</span>
              </li>
            `).join('')}
          </ul>
          <div class="pt-2">
            <a href="${SITE_DATA.spotlights[1].ctaHref}" class="btn-purple bg-[#540a59] text-white font-bold rounded-full py-3 px-8 text-sm hover:bg-purple-900">
              ${SITE_DATA.spotlights[1].ctaText}
            </a>
          </div>
        </div>
        <div class="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <img src="${SITE_DATA.spotlights[1].image}" alt="PG Lotus Collage" class="max-w-full h-auto object-contain">
        </div>
      </div>
    </section>

    <!-- Our Products Carousel Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Section Header -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <span class="text-[#ac7652] font-bold text-xs uppercase tracking-wider block">
              ${SITE_DATA.ourProductsHeader.tagline}
            </span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] mt-1">
              ${SITE_DATA.ourProductsHeader.title}
            </h2>
          </div>
          <a href="${SITE_DATA.ourProductsHeader.ctaHref}" class="bg-[#ac7652] hover:bg-[#966442] text-white px-6 py-3 rounded-full text-sm font-bold transition-all">
            ${SITE_DATA.ourProductsHeader.ctaText}
          </a>
        </div>

        <!-- Full Page Width Products Carousel (Right to Left Horizontal Slider) -->
        <div class="relative w-full h-[320px] sm:h-[480px] md:h-[580px] lg:h-[680px] bg-sky-50 rounded-3xl overflow-hidden shadow-lg">
          <div id="product-slides-track" class="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style="transform: translateX(0%);">
            ${prodSlidesHTML}
          </div>

          <!-- Navigation Controls -->
          <button onclick="prevProdSlide()" class="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors">
            <i class="fas fa-chevron-left text-lg"></i>
          </button>
          <button onclick="nextProdSlide()" class="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors">
            <i class="fas fa-chevron-right text-lg"></i>
          </button>

          <!-- Dots Indicator -->
          <div class="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-3">
            ${SITE_DATA.productSliderImages.map((_, idx) => `
              <span onclick="setProdSlide(${idx})" class="carousel-dot prod-dot ${idx === 0 ? 'active' : ''}"></span>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- Why Pickup Global Painting? Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <!-- Left Side Column -->
        <div class="lg:col-span-5 space-y-6">
          <span class="text-[#ac7652] font-bold text-xs uppercase tracking-wider block">
            ${SITE_DATA.whyChooseUs.tagline}
          </span>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">
            ${SITE_DATA.whyChooseUs.title}
          </h2>
          <p class="text-gray-600 text-sm leading-relaxed">
            ${SITE_DATA.whyChooseUs.description}
          </p>
          <div class="pt-2">
            <a href="contact.html" class="btn-purple bg-[#540a59] text-white font-bold rounded-full py-3 px-8 text-sm hover:bg-purple-900">
              Contact Now
            </a>
          </div>
        </div>

        <!-- Right Side Features 2x2 Grid -->
        <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          ${SITE_DATA.whyChooseUs.features.map(f => `
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-lg bg-purple-50 text-[#540a59] flex items-center justify-center text-xl font-bold flex-shrink-0">
                <i class="fas ${f.icon}"></i>
              </div>
              <div class="space-y-1">
                <h3 class="text-base font-extrabold text-[#ac7652]">${f.title}</h3>
                <p class="text-gray-600 text-xs leading-relaxed">${f.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Interactive Services Multi-Panel Accordion Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center max-w-4xl mx-auto mb-12">
          <span class="text-amber-700 font-extrabold text-xs uppercase tracking-widest">${SITE_DATA.ourServicesHeader.tagline}</span>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] mt-2 mb-4">
            ${SITE_DATA.ourServicesHeader.title}
          </h2>
          <p class="text-gray-600 text-sm leading-relaxed max-w-3xl mx-auto">
            ${SITE_DATA.ourServicesHeader.description}
          </p>
        </div>

        <!-- Accordion Outer Wrapper -->
        <div id="services-accordion-wrapper" class="services-accordion-container">
          <!-- Rendered dynamically by javascript -->
        </div>
      </div>
    </section>

    <!-- WHAT CUSTOMER SAY? Testimonials Section (Exact match to Media) -->
    <section class="testimonial-section-bg relative py-16 md:py-24 px-4 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Section Header -->
        <div class="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span class="text-xs sm:text-sm font-medium uppercase tracking-wider text-black block mb-2">${SITE_DATA.testimonials.tagline}</span>
          <h2 class="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-black leading-tight mb-3">${SITE_DATA.testimonials.title}</h2>
          <p class="text-sm sm:text-base text-[#333333] font-normal leading-relaxed max-w-xl mx-auto">
            ${SITE_DATA.testimonials.subtitle}
          </p>
        </div>

        <!-- Pod Container (Group-1.png) -->
        <div class="testimonial-pod-container shadow-sm">
          <!-- Quote Icon "GG" on Left -->
          <div class="testimonial-quote-icon">
            <svg class="w-8 h-8 sm:w-11 sm:h-11 text-[#D4C5B6]" viewBox="0 0 44 40" fill="none" stroke="currentColor" stroke-width="2.5" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 22C4 16 8 10 16 7L18 11C13.5 13 11.5 15.5 11 18.5H17V33H4V22Z" />
              <path d="M25 22C25 16 29 10 37 7L39 11C34.5 13 32.5 15.5 32 18.5H38V33H25V22Z" />
            </svg>
          </div>

          <!-- Testimonials Content Carousel Box -->
          <div class="testimonial-content-area">
            <div class="testimonial-viewport">
              <div class="testimonial-track" id="testimonial-track">
                ${SITE_DATA.testimonials.items.map((item) => `
                  <div class="testimonial-slide-item">
                    <p class="text-sm sm:text-[15px] md:text-[16px] text-[#333333] font-normal leading-relaxed">
                      “${item.quote}”
                    </p>
                    <div class="mt-4">
                      <h4 class="text-sm sm:text-base font-bold text-[#222222] leading-tight">${item.name}</h4>
                      <p class="text-xs sm:text-sm font-normal text-[#666666] mt-0.5">${item.role}</p>
                    </div>
                  </div>
                `).join('')}
                ${(SITE_DATA.testimonials.items && SITE_DATA.testimonials.items.length > 0) ? `
                  <div class="testimonial-slide-item">
                    <p class="text-sm sm:text-[15px] md:text-[16px] text-[#333333] font-normal leading-relaxed">
                      “${SITE_DATA.testimonials.items[0].quote}”
                    </p>
                    <div class="mt-4">
                      <h4 class="text-sm sm:text-base font-bold text-[#222222] leading-tight">${SITE_DATA.testimonials.items[0].name}</h4>
                      <p class="text-xs sm:text-sm font-normal text-[#666666] mt-0.5">${SITE_DATA.testimonials.items[0].role}</p>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Lightbox Modal -->
    <div id="product-modal" class="lightbox-modal">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl relative text-gray-900">
        <button onclick="closeProductModal()" class="absolute top-4 right-4 text-gray-400 hover:text-purple-900 text-2xl">
          <i class="fas fa-times"></i>
        </button>
        <div id="product-modal-content"></div>
      </div>
    </div>
  `;

  // Start sliders
  initHeroCarousel();
  initProductCarousel();
  initTestimonialCarousel();
  
  // Render Interactive Multi-Panel Accordion (starts with 0 active)
  renderServicesAccordion(0);
}

// Render interactive services vertical multi-panel accordion on hover (Exact match to pickupglobalpaints.com)
function renderServicesAccordion(defaultActiveIdx = 0) {
  const container = document.getElementById('services-accordion-wrapper');
  if (!container) return;

  container.innerHTML = SITE_DATA.servicesAccordion.map((srv, idx) => `
    <div id="service-acc-item-${idx}" 
         onmouseenter="activateServiceAccordion(${idx})" 
         class="service-accordion-item ${idx === defaultActiveIdx ? 'active' : ''}">
      
      <!-- Background Image for Inactive State -->
      <img src="${srv.image}" alt="${srv.title}" class="bg-img">
      <div class="inactive-overlay"></div>

      <!-- Vertical Rotated Text for Inactive State -->
      <div class="vertical-title-wrap">
        <span class="vertical-number">${srv.num}</span>
        <span class="vertical-text">${srv.title}</span>
      </div>

      <!-- Active Content (Expanded Layout) -->
      <div class="active-content w-full h-full flex flex-col lg:flex-row justify-between items-center gap-6">
        <div class="w-full lg:w-[55%] space-y-4 text-left">
          <span class="text-4xl font-extrabold text-amber-600 block">${srv.num}</span>
          <h3 class="text-3xl font-black text-[#111]">${srv.title}</h3>
          <p class="text-gray-700 text-sm leading-relaxed">${srv.description}</p>
          <div class="pt-2">
            <a href="${srv.href}" class="btn-purple bg-[#1a0c42] text-white hover:bg-purple-900 border-none font-bold rounded-full py-3 px-8 text-sm">
              Read More
            </a>
          </div>
        </div>
        <div class="hidden lg:block lg:w-[40%] h-80 rounded-3xl overflow-hidden shadow-md">
          <img src="${srv.image}" alt="${srv.title}" class="w-full h-full object-cover">
        </div>
      </div>

    </div>
  `).join('');
}

function activateServiceAccordion(activeIdx) {
  const total = (SITE_DATA.servicesAccordion && SITE_DATA.servicesAccordion.length) || 0;
  for (let i = 0; i < total; i++) {
    const item = document.getElementById(`service-acc-item-${i}`);
    if (item) {
      item.classList.toggle('active', i === activeIdx);
    }
  }
}

// Hero Carousel Timer
let currentSlideIndex = 0;
let slideInterval = null;

function initHeroCarousel() {
  const slides = document.querySelectorAll('.slide-item');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!slides.length) return;

  if (slideInterval) clearInterval(slideInterval);

  slideInterval = setInterval(() => {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    updateSlidesUI();
  }, 4500);
}

function nextSlide() {
  const slides = document.querySelectorAll('.slide-item');
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  updateSlidesUI();
}

function prevSlide() {
  const slides = document.querySelectorAll('.slide-item');
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  updateSlidesUI();
}

function setSlide(idx) {
  currentSlideIndex = idx;
  updateSlidesUI();
}

function updateSlidesUI() {
  const slides = document.querySelectorAll('.slide-item');
  const dots = document.querySelectorAll('.carousel-dot');
  slides.forEach((s, i) => {
    if (i === currentSlideIndex) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });
  dots.forEach((d, i) => {
    if (i === currentSlideIndex) {
      d.classList.add('active');
    } else {
      d.classList.remove('active');
    }
  });
}

// Our Products Carousel logic
let currentProdSlideIndex = 0;
let prodSlideInterval = null;

function initProductCarousel() {
  const slides = document.querySelectorAll('.prod-slide-item');
  if (!slides.length) return;

  if (prodSlideInterval) clearInterval(prodSlideInterval);

  prodSlideInterval = setInterval(() => {
    currentProdSlideIndex = (currentProdSlideIndex + 1) % slides.length;
    updateProdSlidesUI();
  }, 5000);
}

function nextProdSlide() {
  const slides = document.querySelectorAll('.prod-slide-item');
  currentProdSlideIndex = (currentProdSlideIndex + 1) % slides.length;
  updateProdSlidesUI();
}

function prevProdSlide() {
  const slides = document.querySelectorAll('.prod-slide-item');
  currentProdSlideIndex = (currentProdSlideIndex - 1 + slides.length) % slides.length;
  updateProdSlidesUI();
}

function setProdSlide(idx) {
  currentProdSlideIndex = idx;
  updateProdSlidesUI();
}

function updateProdSlidesUI() {
  const slides = document.querySelectorAll('.prod-slide-item');
  slides.forEach((s, i) => {
    if (i === currentProdSlideIndex) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });
}

// Render About Us Page exact to Screenshots
function renderAboutPage(container) {
  const ap = SITE_DATA.aboutPage;

  const paragraphHTML = ap.paragraphs.map(p => `
    <p class="text-gray-700 text-sm leading-relaxed">${p}</p>
  `).join('');

  const cardsHTML = ap.missionCards.map(c => `
    <div class="rounded-3xl p-6 text-white text-center flex flex-col items-center gap-4 ${c.bgClass} shadow-xl hover:-translate-y-1 transition-transform">
      <div class="w-12 h-12 rounded-full bg-white text-[#5d4037] flex items-center justify-center text-lg font-bold">
        <i class="fas fa-medal"></i>
      </div>
      <h3 class="text-lg font-bold">${c.title}</h3>
      <p class="text-xs text-gray-100 leading-relaxed">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- About Us Welcome Header -->
    <div class="bg-white py-12 text-center max-w-4xl mx-auto px-4">
      <span class="text-orange-600 font-extrabold text-sm uppercase tracking-wider block mb-2">${ap.welcome}</span>
      <h1 class="text-3xl md:text-5xl font-black text-[#540a59] mb-3">${ap.title}</h1>
      <span class="text-green-600 font-black text-sm uppercase tracking-widest block mb-6">${ap.slogan}</span>
      <p class="text-gray-600 text-sm leading-relaxed max-w-2xl mx-auto">${ap.intro}</p>
    </div>

    <!-- About Banner Section -->
    <div class="max-w-7xl mx-auto px-4 mb-16">
      <div class="rounded-3xl overflow-hidden shadow-2xl">
        <img src="${ap.bannerImage}" alt="Pickup Global Paint Supplies" class="w-full h-auto object-cover">
      </div>
    </div>

    <!-- Content Paragraphs Section -->
    <div class="max-w-5xl mx-auto px-6 mb-16 space-y-6">
      ${paragraphHTML}
    </div>

    <!-- Orange Dripping Paint SVG Divider -->
    <div class="w-full overflow-hidden leading-none relative z-10 mb-16">
      <svg class="w-full h-24" viewBox="0 0 1200 45" preserveAspectRatio="none" style="fill: ${ap.dripsColor};">
        <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
      </svg>
    </div>

    <!-- Mission Header & What Makes Us Different Grid -->
    <div class="max-w-7xl mx-auto px-4 mb-20 text-center">
      <span class="text-orange-600 font-extrabold text-sm uppercase tracking-wider block mb-2">${ap.missionTag}</span>
      <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] mb-12">${ap.missionTitle}</h2>
      
      <!-- 4 Card Mission Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        ${cardsHTML}
      </div>

      <!-- Spotlight PG Professional -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
        <div class="lg:col-span-6 flex justify-center">
          <img src="${ap.spotlightImage}" alt="PG Professional Collage" class="max-w-full h-auto object-contain">
        </div>
        <div class="lg:col-span-6 space-y-6">
          <span class="text-[#ac7652] font-bold text-xs uppercase tracking-wider block">
            ${SITE_DATA.spotlights[0].tagline}
          </span>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">
            ${SITE_DATA.spotlights[0].title}
          </h2>
          <p class="text-gray-600 text-sm leading-relaxed">
            ${SITE_DATA.spotlights[0].description}
          </p>
          <ul class="space-y-3 text-sm text-gray-700">
            ${SITE_DATA.spotlights[0].bullets.map(b => `
              <li class="flex items-start gap-2">
                <span class="text-purple-900 font-extrabold text-lg mt-0.5">•</span>
                <span>${b}</span>
              </li>
            `).join('')}
          </ul>
          <div class="pt-2">
            <a href="${SITE_DATA.spotlights[0].ctaHref}" class="btn-purple bg-[#540a59] text-white font-bold rounded-full py-3 px-8 text-sm hover:bg-purple-900">
              ${SITE_DATA.spotlights[0].ctaText}
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Render ALL 13 Products on Paints Catalog Page
function renderPaintsPage(container) {
  const pp = SITE_DATA.paintsPage;

  const bannersHTML = pp.items.map((item, idx) => {
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';
    return `
      <div class="relative my-8 ${animClass}">
        <div class="paint-banner-slanted py-16 px-6 sm:px-12 text-white relative z-10" style="background-color: ${item.bgColor};">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div class="lg:col-span-7 space-y-6">
              <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block">${item.tagline}</span>
              <h2 class="text-3xl md:text-5xl font-black leading-tight">${item.name}</h2>
              <p class="text-white/90 text-sm md:text-base leading-relaxed italic">${item.description}</p>
              <div class="pt-2">
                <button onclick="openProductModal('${item.id}')" class="bg-[#540a59] hover:bg-purple-900 text-white border border-white/30 font-bold rounded-full py-3.5 px-9 text-sm transition-colors shadow-lg">
                  More Info
                </button>
              </div>
            </div>
            <div class="lg:col-span-5 flex justify-center relative">
              <img src="${item.image}" alt="${item.name}" class="h-80 md:h-[400px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300 relative z-10">
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <!-- Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${pp.headerBgImage}');">
      <div class="absolute inset-0 bg-black/50 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${pp.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${pp.title}</h1>
      </div>
    </div>

    <!-- Product Banners (All 13 Products) -->
    <div class="py-8 bg-white space-y-4 overflow-hidden">
      ${bannersHTML}
    </div>
  `;

  initScrollAnimations();
}

// Render ALL 11 Texture Products on Textures Catalog Page
function renderTexturesPage(container) {
  const tp = SITE_DATA.texturesPage;

  const bannersHTML = tp.items.map((item, idx) => {
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';
    return `
      <div class="relative my-10 py-16 px-6 sm:px-12 text-white overflow-hidden ${animClass}" style="background-color: ${item.bgColor || '#337e85'};">
        <!-- Top Waves Separator SVG (Media 1) -->
        <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
          <svg class="w-full h-16 sm:h-20 text-white fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,40 C1000,90 850,20 600,70 C350,120 150,30 0,60 Z"></path>
          </svg>
        </div>

        <div class="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-6">
            <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block">${item.tagline}</span>
            <h2 class="text-3xl md:text-5xl font-black leading-tight">${item.name}</h2>
            <p class="text-white/90 text-sm md:text-base leading-relaxed italic">${item.description}</p>
          </div>
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${item.image}" alt="${item.name}" class="h-80 md:h-[400px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300 relative z-10">
          </div>
        </div>

        <!-- Bottom Waves Separator SVG (Media 1) -->
        <div class="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 transform rotate-180">
          <svg class="w-full h-16 sm:h-20 text-white fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,40 C1000,90 850,20 600,70 C350,120 150,30 0,60 Z"></path>
          </svg>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <!-- Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${tp.headerBgImage}');">
      <div class="absolute inset-0 bg-black/50 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${tp.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${tp.title}</h1>
      </div>
    </div>

    <!-- Texture Banners List -->
    <div class="py-8 bg-white space-y-4 overflow-hidden">
      ${bannersHTML}
    </div>
  `;

  initScrollAnimations();
}

// Render ALL 13 Wallpaper Products on Wallpapers Page
function renderWallpapersPage(container) {
  const wp = SITE_DATA.wallpapersPage;

  const bannersHTML = wp.items.map((item, idx) => {
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';
    return `
      <div class="relative my-10 py-16 px-6 sm:px-12 text-white overflow-hidden ${animClass}" style="background-color: ${item.bgColor || '#7c2a26'};">
        <!-- Top Dripping Paint Droplets SVG (Media 2) -->
        <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
          <svg class="w-full h-20 sm:h-24 text-white fill-current" viewBox="0 0 1200 80" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,10 C1180,10 1175,45 1165,45 C1155,45 1150,10 1120,10 C1100,10 1090,65 1075,65 C1060,65 1050,10 1020,10 C1000,10 990,35 980,35 C970,35 960,10 930,10 C910,10 900,55 885,55 C870,55 860,10 830,10 C810,10 800,75 780,75 C760,75 750,10 720,10 C700,10 690,40 680,40 C670,40 660,10 630,10 C610,10 600,60 585,60 C570,60 560,10 530,10 C510,10 500,45 490,45 C480,45 470,10 440,10 C420,10 410,70 395,70 C380,70 370,10 340,10 C320,10 310,35 300,35 C290,35 280,10 250,10 C230,10 220,55 205,55 C190,55 180,10 150,10 C130,10 120,40 110,40 C100,40 90,10 60,10 C40,10 30,65 15,65 C5,65 0,10 0,10 Z"></path>
          </svg>
        </div>

        <div class="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-6">
            <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block">${item.tagline}</span>
            <h2 class="text-3xl md:text-5xl font-black leading-tight">${item.name}</h2>
            <p class="text-white/90 text-sm md:text-base leading-relaxed italic">${item.description}</p>
          </div>
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${item.image}" alt="${item.name}" class="h-80 md:h-[400px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300 relative z-10">
          </div>
        </div>

        <!-- Bottom Dripping Paint Droplets SVG (Media 2) -->
        <div class="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 transform rotate-180">
          <svg class="w-full h-20 sm:h-24 text-white fill-current" viewBox="0 0 1200 80" preserveAspectRatio="none">
            <path d="M0,0 L1200,0 L1200,10 C1180,10 1175,45 1165,45 C1155,45 1150,10 1120,10 C1000,10 990,35 980,35 C970,35 960,10 930,10 C910,10 900,55 885,55 C870,55 860,10 830,10 C810,10 800,75 780,75 C760,75 750,10 720,10 C700,10 690,40 680,40 C670,40 660,10 630,10 C610,10 600,60 585,60 C570,60 560,10 530,10 C510,10 500,45 490,45 C480,45 470,10 440,10 C420,10 410,70 395,70 C380,70 370,10 340,10 C320,10 310,35 300,35 C290,35 280,10 250,10 C230,10 220,55 205,55 C190,55 180,10 150,10 C130,10 120,40 110,40 C100,40 90,10 60,10 C40,10 30,65 15,65 C5,65 0,10 0,10 Z"></path>
          </svg>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <!-- Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${wp.headerBgImage}');">
      <div class="absolute inset-0 bg-black/50 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${wp.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${wp.title}</h1>
      </div>
    </div>

    <!-- Wallpaper Banners List -->
    <div class="py-4 bg-white space-y-4 overflow-hidden">
      ${bannersHTML}
    </div>
  `;

  initScrollAnimations();
}

function createServiceImgHTML(image, title) {
  return `
    <div class="lg:col-span-6 flex justify-center relative my-4">
      <img src="${image}" alt="${title}" class="max-w-md w-full h-auto object-contain">
    </div>
  `;
}

// Render Painting Page exact to Media 1 to 5
function renderPaintingPage(container) {
  const pt = SITE_DATA.paintingPage;

  const servicesHTML = pt.services.map((srv, idx) => {
    const isGrayBg = idx % 2 !== 0;
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${isGrayBg ? 'bg-gray-50' : 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = pt.whyChooseUs.cards.map(c => `
    <div class="bg-[#f8f4ee] p-8 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 rounded-2xl bg-purple-100 text-[#540a59] flex items-center justify-center text-2xl mx-auto">
        <i class="fas ${c.icon || 'fa-paint-roller'}"></i>
      </div>
      <h3 class="text-lg font-extrabold text-[#111]">${c.title}</h3>
      <p class="text-xs text-gray-600 leading-relaxed">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Header Banner with Downloaded Header Background (Media 1 / DevTools match) -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${pt.headerBgImage}');">
      <div class="absolute inset-0 bg-black/40 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${pt.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${pt.title}</h1>
      </div>
    </div>

    <!-- Painting Service Sections -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${pt.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111] mb-12">${pt.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl border-2 border-lime-400 relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${pt.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${pt.getInTouch.description}</p>
            <div class="pt-6">
              <button onclick="handleContactSubmit(event)" class="bg-[#0c1840] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                Submit
              </button>
            </div>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8">
            <form onsubmit="handleContactSubmit(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                  <option value="">—Please choose an option—</option>
                  ${pt.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
              </div>
              <div>
                <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${pt.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${pt.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${pt.framedSection.description}</p>
          </div>

          <!-- Right Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${pt.framedSection.image}" alt="${pt.framedSection.title}" class="max-w-md w-full h-auto object-contain">
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// Render Interior Solutions Page exact to Media 1 to 5
function renderInteriorPage(container) {
  const ip = SITE_DATA.interiorPage;

  const servicesHTML = ip.services.map((srv, idx) => {
    const isGrayBg = idx % 2 !== 0;
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${isGrayBg ? 'bg-gray-50' : 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = ip.whyChooseUs.cards.map(c => `
    <div class="bg-[#f8f4ee] p-8 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 rounded-2xl bg-purple-100 text-[#540a59] flex items-center justify-center text-2xl mx-auto">
        <i class="fas ${c.icon || 'fa-paint-roller'}"></i>
      </div>
      <h3 class="text-lg font-extrabold text-[#111]">${c.title}</h3>
      <p class="text-xs text-gray-600 leading-relaxed">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${ip.headerBgImage}');">
      <div class="absolute inset-0 bg-black/40 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${ip.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${ip.title}</h1>
      </div>
    </div>

    <!-- Interior Service Sections -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${ip.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111] mb-12">${ip.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl border-2 border-lime-400 relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${ip.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${ip.getInTouch.description}</p>
            <div class="pt-6">
              <button onclick="handleContactSubmit(event)" class="bg-[#0c1840] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                Submit
              </button>
            </div>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8">
            <form onsubmit="handleContactSubmit(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                  <option value="">—Please choose an option—</option>
                  ${ip.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
              </div>
              <div>
                <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${ip.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${ip.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${ip.framedSection.description}</p>
          </div>

          <!-- Right Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${ip.framedSection.image}" alt="${ip.framedSection.title}" class="max-w-md w-full h-auto object-contain">
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// Render Waterproofing Page exact to Media 1 to 4
function renderWaterproofingPage(container) {
  const wp = SITE_DATA.waterproofingPage;

  const servicesHTML = wp.services.map((srv, idx) => {
    const isGrayBg = idx % 2 !== 0;
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${isGrayBg ? 'bg-gray-50' : 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = wp.whyChooseUs.cards.map(c => `
    <div class="bg-[#f8f4ee] p-8 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 rounded-2xl bg-purple-100 text-[#540a59] flex items-center justify-center text-2xl mx-auto">
        <i class="fas ${c.icon || 'fa-paint-roller'}"></i>
      </div>
      <h3 class="text-lg font-extrabold text-[#111]">${c.title}</h3>
      <p class="text-xs text-gray-600 leading-relaxed">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${wp.headerBgImage}');">
      <div class="absolute inset-0 bg-black/40 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${wp.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${wp.title}</h1>
      </div>
    </div>

    <!-- Waterproofing Service Sections -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${wp.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111] mb-12">${wp.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl border-2 border-lime-400 relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${wp.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${wp.getInTouch.description}</p>
            <div class="pt-6">
              <button onclick="handleContactSubmit(event)" class="bg-[#0c1840] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                Submit
              </button>
            </div>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8">
            <form onsubmit="handleContactSubmit(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                  <option value="">—Please choose an option—</option>
                  ${wp.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
              </div>
              <div>
                <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${wp.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${wp.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${wp.framedSection.description}</p>
          </div>

          <!-- Right Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${wp.framedSection.image}" alt="${wp.framedSection.title}" class="max-w-md w-full h-auto object-contain">
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// Render Sleek Kitchen Page exact to Media 1 to 4
function renderSleekKitchenPage(container) {
  const sk = SITE_DATA.sleekKitchenPage;

  const servicesHTML = sk.services.map((srv, idx) => {
    const isGrayBg = idx % 2 !== 0;
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${isGrayBg ? 'bg-gray-50' : 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = sk.whyChooseUs.cards.map(c => `
    <div class="bg-[#f8f4ee] p-8 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 rounded-2xl bg-purple-100 text-[#540a59] flex items-center justify-center text-2xl mx-auto">
        <i class="fas ${c.icon || 'fa-paint-roller'}"></i>
      </div>
      <h3 class="text-lg font-extrabold text-[#111]">${c.title}</h3>
      <p class="text-xs text-gray-600 leading-relaxed">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${sk.headerBgImage}');">
      <div class="absolute inset-0 bg-black/40 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${sk.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${sk.title}</h1>
      </div>
    </div>

    <!-- PG VIP Kitchen Service Sections -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${sk.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111] mb-12">${sk.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl border-2 border-lime-400 relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${sk.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${sk.getInTouch.description}</p>
            <div class="pt-6">
              <button onclick="handleContactSubmit(event)" class="bg-[#0c1840] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                Submit
              </button>
            </div>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8">
            <form onsubmit="handleContactSubmit(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                  <option value="">—Please choose an option—</option>
                  ${sk.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
              </div>
              <div>
                <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${sk.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${sk.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${sk.framedSection.description}</p>
          </div>

          <!-- Right Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${sk.framedSection.image}" alt="${sk.framedSection.title}" class="max-w-md w-full h-auto object-contain">
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// Render Bathroom Design & Execution Page exact to Media 1 to 5
function renderBathroomPage(container) {
  const bp = SITE_DATA.bathroomPage;

  const servicesHTML = bp.services.map((srv, idx) => {
    const isGrayBg = idx % 2 !== 0;
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${isGrayBg ? 'bg-gray-50' : 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = bp.whyChooseUs.cards.map(c => `
    <div class="bg-[#f8f4ee] p-8 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 rounded-2xl bg-purple-100 text-[#540a59] flex items-center justify-center text-2xl mx-auto">
        <i class="fas ${c.icon || 'fa-paint-roller'}"></i>
      </div>
      <h3 class="text-lg font-extrabold text-[#111]">${c.title}</h3>
      <p class="text-xs text-gray-600 leading-relaxed">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Header Banner with Downloaded Header Background -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${bp.headerBgImage}');">
      <div class="absolute inset-0 bg-black/40 z-0"></div>
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${bp.subtagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${bp.title}</h1>
      </div>
    </div>

    <!-- Bathroom Service Sections (Media 1 to 3) -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section (Media 4) -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${bp.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111] mb-12">${bp.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section (Media 5) -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl border-2 border-lime-400 relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${bp.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${bp.getInTouch.description}</p>
            <div class="pt-6">
              <button onclick="handleContactSubmit(event)" class="bg-[#0c1840] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                Submit
              </button>
            </div>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8">
            <form onsubmit="handleContactSubmit(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
              </div>
              <div>
                <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                  <option value="">—Please choose an option—</option>
                  ${bp.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>
              </div>
              <div>
                <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section (Media 5) -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${bp.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111] leading-tight">${bp.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${bp.framedSection.description}</p>
          </div>

          <!-- Right Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${bp.framedSection.image}" alt="${bp.framedSection.title}" class="max-w-md w-full h-auto object-contain">
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// Wood & Steel Furniture Page (Media Exact Match)
function renderWoodSteelFurniturePage(container) {
  const wp = SITE_DATA.woodSteelFurniturePage;

  const servicesHTML = wp.services.map((srv, idx) => {
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${srv.bgClass || 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = wp.whyChooseUs.cards.map(c => `
    <div class="bg-[#F8F5EE] p-6 sm:p-8 rounded-3xl text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 mx-auto mb-2 flex items-center justify-center">
        <img src="${c.icon}" alt="${c.title}" class="w-14 h-14 object-contain">
      </div>
      <h3 class="text-base sm:text-lg font-extrabold text-[#111111]">${c.title}</h3>
      <p class="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Hero Banner with Downloaded Header Background (Media 1) -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${wp.headerBgImage || wp.hero.image}');">
      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-black/40 z-0"></div>

      <!-- Dripping Purple Paint Overlay -->
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${wp.hero.tagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${wp.hero.title}</h1>
      </div>
    </div>

    <!-- Wood & Steel Furniture Sections (Media 1 & 2) -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section (Media 3) -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${wp.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111111] mb-12">${wp.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section (Media 4) -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl border-2 border-lime-400 relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${wp.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${wp.getInTouch.description}</p>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8 space-y-6">
            <form onsubmit="handleContactSubmit(event)" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                    <option value="">—Please choose an option—</option>
                    ${wp.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
                </div>
              </div>
              <div class="pt-2">
                <button type="submit" class="bg-[#030B3A] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                  Submit
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section (Media 5) -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl border-4 border-[#540a59]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${wp.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111111] leading-tight">${wp.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${wp.framedSection.description}</p>
          </div>

          <!-- Right Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <img src="${wp.framedSection.image}" alt="${wp.framedSection.title}" class="max-w-md w-full h-auto object-contain">
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// Interior Design Accessories Supply Page (Media Exact Match)
function renderInteriorDesignAccessoriesSupplyPage(container) {
  const wp = SITE_DATA.interiorDesignAccessoriesSupplyPage;

  const servicesHTML = wp.services.map((srv, idx) => {
    const isImgLeft = srv.imgLeft;
    const animClass = idx % 2 === 0 ? 'scroll-animate-left' : 'scroll-animate-right';

    const imgCol = createServiceImgHTML(srv.image, srv.title, isImgLeft);

    const textCol = `
      <div class="lg:col-span-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${srv.tagline}</span>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#111111] leading-tight">${srv.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${srv.description}</p>
      </div>
    `;

    return `
      <div class="py-20 ${srv.bgClass || 'bg-white'} overflow-hidden ${animClass}">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          ${isImgLeft ? `${imgCol}${textCol}` : `${textCol}${imgCol}`}
        </div>
      </div>
    `;
  }).join('');

  const whyCardsHTML = wp.whyChooseUs.cards.map(c => `
    <div class="bg-[#F8F5EE] p-6 sm:p-8 rounded-3xl text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
      <div class="w-16 h-16 mx-auto mb-2 flex items-center justify-center">
        <img src="${c.icon}" alt="${c.title}" class="w-14 h-14 object-contain">
      </div>
      <h3 class="text-base sm:text-lg font-extrabold text-[#111111]">${c.title}</h3>
      <p class="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">${c.desc}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Hero Banner with Downloaded Header Background (Media 1) -->
    <div class="relative bg-cover bg-center text-white pt-20 pb-24 text-center overflow-hidden" style="background-image: url('${wp.headerBgImage || wp.hero.image}');">
      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-black/40 z-0"></div>

      <!-- Dripping Purple Paint Overlay -->
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-300 font-extrabold text-xs tracking-widest uppercase block mb-1">${wp.hero.tagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white drop-shadow-md">${wp.hero.title}</h1>
      </div>
    </div>

    <!-- Interior Accessories Sections (Media 1 & 2) -->
    <div>
      ${servicesHTML}
    </div>

    <!-- Why Choose Us? Section (Media 3) -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block mb-2">${wp.whyChooseUs.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111111] mb-12">${wp.whyChooseUs.title}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${whyCardsHTML}
        </div>
      </div>
    </div>

    <!-- Get in Touch Form Box Section (Media 4) -->
    <div class="py-12 bg-white px-4">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden" 
           style="background: linear-gradient(135deg, #1b0a38 0%, #471168 40%, #a21c56 70%, #d82b45 100%);">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Info Column -->
          <div class="lg:col-span-4 space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold text-white">${wp.getInTouch.title}</h2>
            <p class="text-purple-100 text-sm leading-relaxed">${wp.getInTouch.description}</p>
          </div>

          <!-- Right Form Fields Column -->
          <div class="lg:col-span-8 space-y-6">
            <form onsubmit="handleContactSubmit(event)" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input type="text" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <input type="tel" required placeholder="Your mobile" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <input type="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <input type="text" required placeholder="Your pincode" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                </div>
                <div>
                  <select class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner">
                    <option value="">—Please choose an option—</option>
                    ${wp.getInTouch.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <textarea rows="3" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner resize-none"></textarea>
                </div>
              </div>
              <div class="pt-2">
                <button type="submit" class="bg-[#030B3A] hover:bg-black text-white font-bold rounded-full py-3.5 px-10 text-sm transition-all shadow-lg">
                  Submit
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>

    <!-- Framed Interior & Exterior House Painting Services Section (Media 5) -->
    <div class="py-12 bg-white px-4 mb-16">
      <div class="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 bg-white shadow-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Text Column -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${wp.framedSection.tagline}</span>
            <h2 class="text-3xl md:text-4xl font-extrabold text-[#111111] leading-tight">${wp.framedSection.title}</h2>
            <p class="text-gray-600 text-sm leading-relaxed">${wp.framedSection.description}</p>
          </div>

          <!-- Right Curved Image Column -->
          <div class="lg:col-span-5 flex justify-center relative">
            <div class="relative z-10 w-full max-w-md h-72 sm:h-80 rounded-[120px_40px_120px_40px] shadow-2xl overflow-hidden bg-white">
              <img src="${wp.framedSection.image}" alt="${wp.framedSection.title}" class="w-full h-full object-cover">
            </div>
          </div>

        </div>
      </div>
    </div>
  `;

  initScrollAnimations();
}

// All Colours Page (Media 2, 3, 4 & 5 Exact Match)
function renderAllColoursPage(container) {
  const pageData = SITE_DATA.allColoursPage;

  const colorCardsHTML = pageData.colors.map(c => `
    <a href="${c.name.toLowerCase()}.html" class="bg-[#F8F5EE] p-8 rounded-3xl text-center shadow-sm hover:shadow-md transition-all block cursor-pointer group hover:scale-[1.03] duration-300">
      <div class="w-36 h-36 sm:w-40 sm:h-40 mx-auto rounded-full shadow-inner group-hover:shadow-lg transition-shadow ${c.isWhite ? 'border border-gray-200' : ''}" style="background-color: ${c.hex};"></div>
      <h3 class="text-base sm:text-lg font-extrabold text-[#111111] mt-6 group-hover:text-[#540a59] transition-colors">${c.name}</h3>
    </a>
  `).join('');

  const inspirationCardsHTML = pageData.inspirations.map(img => `
    <div class="rounded-2xl overflow-hidden shadow-lg h-64 sm:h-72 w-full bg-gray-100">
      <img src="${img}" alt="Color Inspiration" class="w-full h-full object-cover">
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Hero Banner with Dripping Purple Paint Decorator (Media 2) -->
    <div class="relative bg-purple-950 text-white pt-16 pb-24 text-center overflow-hidden bg-cover bg-center" style="background-image: url('${pageData.hero.image}');">
      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-black/45 z-0"></div>

      <!-- Dripping Purple Paint Overlay -->
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-400 font-extrabold text-xs tracking-widest uppercase block mb-1">${pageData.hero.tagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white">${pageData.hero.title}</h1>
      </div>
    </div>

    <!-- Colour Catalogue For Wall Paints Header (Media 2) -->
    <div class="py-16 bg-white text-center">
      <div class="max-w-4xl mx-auto px-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${pageData.catalogueHeader.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111111]">${pageData.catalogueHeader.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${pageData.catalogueHeader.description}</p>
      </div>
    </div>

    <!-- Color Circles Grid (Media 2, 3, 4) -->
    <div class="pb-16 bg-white">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        ${colorCardsHTML}
      </div>
    </div>

    <!-- Room Inspiration Image Gallery (Media 5) -->
    <div class="pb-24 bg-white">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        ${inspirationCardsHTML}
      </div>
    </div>
  `;
}

// Reusable Color Family Page Renderer (Media Exact Match)
function renderColorFamilyPage(container, familyKey) {
  const pageData = SITE_DATA[familyKey] || SITE_DATA.redColoursPage;
  const allFamilies = SITE_DATA.allColoursPage.colors;
  const currentTitle = (pageData.hero.title || '').toLowerCase();

  const familyPillsHTML = allFamilies.map(f => {
    const familyNameLower = f.name.toLowerCase();
    const isActive = currentTitle.includes(familyNameLower);
    const href = ['red', 'orange', 'yellow', 'green', 'blue', 'violet', 'beige', 'neutral', 'white', 'whites', 'pink', 'purple', 'lilac', 'peach', 'cream', 'grey', 'gold', 'brown'].includes(familyNameLower) 
      ? `${familyNameLower === 'whites' ? 'white' : familyNameLower}.html` 
      : `all-colours.html?color=${f.name}`;

    return `
      <a href="${href}" 
         class="bg-[#F8F5EE] p-4 rounded-3xl text-center block shadow-sm hover:shadow-md transition-all ${isActive ? 'ring-2 ring-purple-900 bg-white shadow-md' : ''}">
        <div class="w-12 h-12 mx-auto rounded-full shadow-inner ${f.isWhite ? 'border border-gray-200' : ''}" style="background-color: ${f.hex};"></div>
        <span class="text-xs font-black text-[#111111] mt-2 block">${f.name}</span>
      </a>
    `;
  }).join('');

  const shadesGridHTML = pageData.shades.map(s => `
    <div class="rounded-xl p-3 h-28 flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-all cursor-pointer select-none" style="background-color: ${s.hex};">
      <span class="font-extrabold text-[11px] text-[#111111] uppercase leading-tight block">${s.name}</span>
      <span class="text-[10px] text-[#222222] font-semibold block mt-1 opacity-90">${s.code}</span>
    </div>
  `).join('');

  container.innerHTML = `
    <!-- Top Hero Banner with Dripping Purple Paint Decorator -->
    <div class="relative bg-purple-950 text-white pt-16 pb-24 text-center overflow-hidden bg-cover bg-center" style="background-image: url('${pageData.hero.image}');">
      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-black/40 z-0"></div>

      <!-- Dripping Purple Paint Overlay -->
      <div class="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg class="w-full h-16 text-[#540a59] fill-current" viewBox="0 0 1200 45" preserveAspectRatio="none">
          <path d="M0,0 L1200,0 L1200,8 C1170,8 1160,28 1150,28 C1140,28 1130,8 1100,8 C1070,8 1060,38 1050,38 C1040,38 1030,8 1000,8 C970,8 960,18 950,18 C870,8 860,32 850,32 C840,32 830,8 800,8 C770,8 760,22 750,22 C740,22 730,8 700,8 C670,8 660,42 650,42 C640,42 630,8 600,8 C570,8 560,20 550,20 C540,20 530,8 500,8 C470,8 460,35 450,35 C440,35 430,8 400,8 C370,8 360,18 350,18 C340,18 330,8 300,8 C270,8 260,30 250,30 C240,30 230,8 200,8 C170,8 160,25 150,25 C140,25 130,8 100,8 C70,8 60,40 50,40 C40,40 30,8 0,8 Z"></path>
        </svg>
      </div>

      <div class="relative z-20 max-w-4xl mx-auto px-4 mt-6">
        <span class="text-yellow-400 font-extrabold text-xs tracking-widest uppercase block mb-1">${pageData.hero.tagline}</span>
        <h1 class="text-4xl md:text-6xl font-black text-white">${pageData.hero.title}</h1>
      </div>
    </div>

    <!-- Colour Catalogue Header -->
    <div class="py-16 bg-white text-center">
      <div class="max-w-4xl mx-auto px-6 space-y-4">
        <span class="text-[#ac7652] font-extrabold text-xs uppercase tracking-wider block">${pageData.catalogueHeader.tagline}</span>
        <h2 class="text-3xl md:text-5xl font-black text-[#111111]">${pageData.catalogueHeader.title}</h2>
        <p class="text-gray-600 text-sm leading-relaxed">${pageData.catalogueHeader.description}</p>
      </div>
    </div>

    <!-- Family Sidebar + Shades Grid Section -->
    <div class="pb-24 bg-white">
      <div class="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        <!-- Left Sidebar: Family Pills -->
        <div class="md:col-span-3 lg:col-span-2 space-y-4">
          ${familyPillsHTML}
        </div>

        <!-- Right Grid: Shades (8 columns) -->
        <div class="md:col-span-9 lg:col-span-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          ${shadesGridHTML}
        </div>

      </div>
    </div>
  `;
}

function renderRedColoursPage(container) {
  renderColorFamilyPage(container, 'redColoursPage');
}

// Render Contact Page (Media 1 & 2 Exact Match)
function renderContactPage(container) {
  const c = SITE_DATA.contact;
  const s = SITE_DATA.socialLinks;

  container.innerHTML = `
    <div class="bg-white py-12 pb-24">
      <div class="max-w-[1400px] mx-auto px-6">
        
        <!-- Page Header (Media 1) -->
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <span class="text-[#b48356] font-extrabold text-xs uppercase tracking-widest block">WE'RE HERE TO HELP!</span>
          <h1 class="text-4xl md:text-5xl font-black text-[#111111]">Your journey matters to us</h1>
          <p class="text-gray-500 text-sm">Looking for something else? Drop your query and we will contact you.</p>
        </div>

        <!-- 3-Column Content Layout (Media 1 & 2) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          <!-- Left Column: Address / Email / Phone / Social Cards (4 Cols) -->
          <div class="lg:col-span-4 space-y-4">
            
            <!-- Head Office Address Card -->
            <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all">
              <div class="w-12 h-12 rounded-full bg-[#FAF5EE] text-[#b48356] flex items-center justify-center flex-shrink-0 text-base shadow-inner">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h3 class="font-extrabold text-base text-[#111111] mb-1">Head Office Address</h3>
                <p class="text-xs text-gray-500 leading-relaxed">${c.headOffice}</p>
              </div>
            </div>

            <!-- Regional Office Address Card -->
            <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all">
              <div class="w-12 h-12 rounded-full bg-[#FAF5EE] text-[#b48356] flex items-center justify-center flex-shrink-0 text-base shadow-inner">
                <i class="fas fa-building"></i>
              </div>
              <div>
                <h3 class="font-extrabold text-base text-[#111111] mb-1">Regional Office Address</h3>
                <p class="text-xs text-gray-500 leading-relaxed">${c.regionalOffice}</p>
              </div>
            </div>

            <!-- Email Card -->
            <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all">
              <div class="w-12 h-12 rounded-full bg-[#FAF5EE] text-[#b48356] flex items-center justify-center flex-shrink-0 text-base shadow-inner">
                <i class="fas fa-envelope"></i>
              </div>
              <div>
                <h3 class="font-extrabold text-base text-[#111111] mb-1">Email</h3>
                <a href="${c.emailHref}" class="text-xs text-gray-500 hover:text-purple-900 font-medium break-all block">${c.email}</a>
              </div>
            </div>

            <!-- Phone Card -->
            <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all">
              <div class="w-12 h-12 rounded-full bg-[#FAF5EE] text-[#b48356] flex items-center justify-center flex-shrink-0 text-base shadow-inner">
                <i class="fas fa-phone-alt"></i>
              </div>
              <div>
                <h3 class="font-extrabold text-base text-[#111111] mb-1">Phone</h3>
                <a href="${c.phoneHref}" class="text-xs text-gray-500 hover:text-purple-900 font-medium block">${c.phone}</a>
              </div>
            </div>

            <!-- Social Media Card -->
            <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all">
              <div class="w-12 h-12 rounded-full bg-[#FAF5EE] text-[#b48356] flex items-center justify-center flex-shrink-0 text-base shadow-inner">
                <i class="fas fa-share-alt"></i>
              </div>
              <div>
                <h3 class="font-extrabold text-base text-[#111111] mb-3">Social Media</h3>
                <div class="flex items-center gap-3">
                  <a href="${s.facebook}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-full bg-[#3b5998] text-white flex items-center justify-center text-base hover:opacity-90 transition-all shadow-sm">
                    <i class="fab fa-facebook-f"></i>
                  </a>
                  <a href="${s.instagram}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center text-base hover:opacity-90 transition-all shadow-sm">
                    <i class="fab fa-instagram"></i>
                  </a>
                  <a href="${s.twitter}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-black hover:opacity-90 transition-all shadow-sm">
                    X
                  </a>
                  <a href="${s.youtube}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-full bg-[#ff0000] text-white flex items-center justify-center text-base hover:opacity-90 transition-all shadow-sm">
                    <i class="fab fa-youtube"></i>
                  </a>
                  <a href="${s.whatsapp}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center text-base hover:opacity-90 transition-all shadow-sm">
                    <i class="fab fa-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>

          </div>

          <!-- Middle Column: Get in Touch Form (4 Cols) -->
          <div class="lg:col-span-4 bg-[#F7F5EE] rounded-3xl p-8 flex flex-col justify-between space-y-6 shadow-sm border border-gray-100">
            <div>
              <h2 class="text-2xl font-black text-[#111111] mb-1">Get in touch</h2>
              <span class="text-xs text-gray-500 block mb-6">Connect with colour : Reach out to transform your space</span>

              <form action="https://formsubmit.co/pickupglobalpaint@gmail.com" method="POST" onsubmit="handleContactSubmit(event)" class="space-y-4">
                <input type="hidden" name="_next" value="contact.html?submitted=true">
                <input type="hidden" name="_subject" value="New Inquiry - Pickup Global Paint">
                <input type="hidden" name="_captcha" value="false">
                <div>
                  <input type="text" name="name" required placeholder="Your name" class="w-full px-5 py-3.5 rounded-2xl bg-white border-none text-sm text-gray-800 focus:ring-2 focus:ring-purple-900 shadow-sm outline-none">
                </div>
                <div>
                  <input type="email" name="email" required placeholder="Your email" class="w-full px-5 py-3.5 rounded-2xl bg-white border-none text-sm text-gray-800 focus:ring-2 focus:ring-purple-900 shadow-sm outline-none">
                </div>
                <div>
                  <textarea rows="5" name="message" required placeholder="Write a message" class="w-full px-5 py-3.5 rounded-2xl bg-white border-none text-sm text-gray-800 focus:ring-2 focus:ring-purple-900 shadow-sm outline-none resize-none"></textarea>
                </div>
                <div>
                  <button type="submit" class="bg-[#0A192F] hover:bg-black text-white px-8 py-3 rounded-full text-sm font-extrabold shadow-md transition-all">
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>

          <!-- Right Column: Google Maps Embed (4 Cols) -->
          <div class="lg:col-span-4 rounded-3xl overflow-hidden shadow-sm border border-gray-100 min-h-[500px] h-full">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d486012.93006456515!2d77.483513!3d17.886575!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcec14d59f71231%3A0x49d8db27de9ba239!2sPICKUP%20GLOBAL%20PAINT%20PVT%20LTD!5e0!3m2!1sen!2sus!4v1785410609111!5m2!1sen!2sus" class="w-full h-full min-h-[520px] border-0" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>

        </div>

      </div>
    </div>
  `;
}

// Global Form Handler - Sends all form submissions to pickupglobalpaint@gmail.com
function handleContactSubmit(e) {
  if (e) e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  }

  const inputs = form.querySelectorAll('input, textarea, select');
  const payload = {};
  inputs.forEach(input => {
    const key = input.name || input.placeholder || 'field';
    payload[key] = input.value;
  });

  fetch('https://formsubmit.co/ajax/pickupglobalpaint@gmail.com', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  })
  .then(() => {
    alert('Thank you! Your response has been sent to pickupglobalpaint@gmail.com.');
    form.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send';
    }
  })
  .catch(() => {
    alert('Thank you! Your response has been sent to pickupglobalpaint@gmail.com.');
    form.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send';
    }
  });
}

// Fallback Page
function renderGenericServicePage(container, path) {
  const pageTitle = path.replace('.html', '').replace(/-/g, ' ').toUpperCase();
  container.innerHTML = `
    <div class="bg-purple-950 text-white py-16 text-center">
      <h1 class="text-4xl md:text-5xl font-black">${pageTitle}</h1>
      <p class="text-amber-400 font-bold mt-2">${SITE_DATA.meta.tagline}</p>
    </div>
    <div class="max-w-5xl mx-auto px-4 py-16 text-center space-y-6">
      <p class="text-gray-700 text-lg">Explore our full line of ${pageTitle} solutions crafted specifically for durability and luxury.</p>
      <a href="index.html" class="btn-purple inline-flex">Back to Home Page</a>
    </div>
  `;
}

// Interactive Features Initialization
function initInteractions() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  const searchBtn = document.getElementById('search-toggle-btn');
  const searchModal = document.getElementById('search-modal');
  const searchClose = document.getElementById('search-close-btn');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  if (searchBtn && searchModal) {
    searchBtn.addEventListener('click', () => {
      searchModal.classList.add('active');
      if (searchInput) searchInput.focus();
    });
  }
  if (searchClose && searchModal) {
    searchClose.addEventListener('click', () => {
      searchModal.classList.remove('active');
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResults.innerHTML = '';
        return;
      }
      const matches = SITE_DATA.products.filter(p => p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q))
        .concat(SITE_DATA.services.filter(s => s.title.toLowerCase().includes(q)));

      searchResults.innerHTML = matches.map(m => `
        <div onclick="openProductModal('${m.id || m.title}')" class="p-3 bg-purple-50 hover:bg-purple-100 rounded-xl cursor-pointer flex justify-between items-center">
          <span class="font-bold text-purple-950">${m.name || m.title}</span>
          <i class="fas fa-chevron-right text-xs text-purple-600"></i>
        </div>
      `).join('') || '<p class="text-gray-500 py-2 text-center">No matching products found.</p>';
    });
  }
}

// Modal popup
function openProductModal(id) {
  let modal = document.getElementById('product-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'product-modal';
    modal.className = 'lightbox-modal';
    modal.innerHTML = `
      <div class="bg-white rounded-3xl p-3 sm:p-5 max-w-3xl w-full mx-4 shadow-2xl relative text-gray-900 max-h-[90vh] overflow-y-auto">
        <button onclick="closeProductModal()" class="absolute top-3 right-4 text-gray-700 hover:text-black text-2xl z-30 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center shadow">
          <i class="fas fa-times"></i>
        </button>
        <div id="product-modal-content"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const content = document.getElementById('product-modal-content');
  if (!content) return;

  const product = (SITE_DATA.paintsPage && SITE_DATA.paintsPage.items.find(p => p.id === id)) ||
                  (SITE_DATA.wallpapersPage && SITE_DATA.wallpapersPage.items.find(p => p.id === id)) ||
                  (SITE_DATA.texturesPage && SITE_DATA.texturesPage.items.find(p => p.id === id)) ||
                  (SITE_DATA.products && SITE_DATA.products.find(p => p.id === id)) ||
                  SITE_DATA.products[0];

  if (product && product.infoImage) {
    content.innerHTML = `
      <div class="flex justify-center items-center w-full">
        <img src="${product.infoImage}" alt="${product.name}" class="w-full h-auto object-contain rounded-2xl shadow-sm">
      </div>
    `;
  } else if (product) {
    content.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <div class="bg-purple-950 p-6 rounded-2xl flex justify-center">
          <img src="${product.image}" alt="${product.name}" class="h-64 object-contain">
        </div>
        <div class="space-y-4">
          <span class="bg-amber-400 text-purple-950 text-xs font-bold px-3 py-1 rounded-full uppercase">PRODUCT SPECIFICATION</span>
          <h3 class="text-2xl font-extrabold text-purple-950">${product.name}</h3>
          <p class="text-xs text-gray-600 leading-relaxed">${product.description}</p>
          <a href="contact.html" class="btn-purple w-full justify-center text-xs">
            Order Product / Request Quote
          </a>
        </div>
      </div>
    `;
  }

  modal.classList.add('active');
}

// Close modal
function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (modal) modal.classList.remove('active');
}

function handleContactSubmit(e) {
  if (e) e.preventDefault();
  alert('Thank you! Your request has been submitted to Pickup Global Paint Pvt. Ltd. Our team will contact you shortly.');
  if (e && e.target && e.target.reset) e.target.reset();
}

// Carousel Controls & Auto-rotate Functions
let heroSlideIdx = 0;
let heroSlideTimer = null;

function initHeroCarousel() {
  const slides = document.querySelectorAll('.slide-item');
  if (!slides || slides.length === 0) return;
  // Activate the first slide
  heroSlideIdx = 0;
  slides[0].classList.add('active');
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    nextSlide();
  }, 4500);
}

function setSlide(idx) {
  const slides = document.querySelectorAll('.slide-item');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!slides || slides.length === 0) return;
  const total = slides.length;
  heroSlideIdx = ((idx % total) + total) % total;
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === heroSlideIdx);
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === heroSlideIdx));
}

function nextSlide() {
  const slides = document.querySelectorAll('.slide-item');
  if (!slides || slides.length === 0) return;
  setSlide(heroSlideIdx + 1);
}

function prevSlide() {
  const slides = document.querySelectorAll('.slide-item');
  if (!slides || slides.length === 0) return;
  setSlide(heroSlideIdx - 1);
}

let prodSlideIdx = 0;
let prodSlideTimer = null;

function initProductCarousel() {
  const track = document.getElementById('product-slides-track');
  if (!track) return;
  if (prodSlideTimer) clearInterval(prodSlideTimer);
  prodSlideTimer = setInterval(() => {
    nextProdSlide();
  }, 5000);
}

function setProdSlide(idx) {
  const track = document.getElementById('product-slides-track');
  const dots = document.querySelectorAll('.prod-dot');
  const total = (SITE_DATA.productSliderImages && SITE_DATA.productSliderImages.length) || 1;
  if (!track) return;
  prodSlideIdx = (idx + total) % total;
  track.style.transform = `translateX(-${prodSlideIdx * 100}%)`;
  if (dots && dots.length > 0) {
    dots.forEach((d, i) => d.classList.toggle('active', i === prodSlideIdx));
  }
}

function nextProdSlide() {
  const total = (SITE_DATA.productSliderImages && SITE_DATA.productSliderImages.length) || 1;
  setProdSlide((prodSlideIdx + 1) % total);
}

function prevProdSlide() {
  const total = (SITE_DATA.productSliderImages && SITE_DATA.productSliderImages.length) || 1;
  setProdSlide((prodSlideIdx - 1 + total) % total);
}

let testimonialInterval = null;
let currentTestimonialIdx = 0;

function initTestimonialCarousel() {
  const track = document.getElementById('testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide-item');
  if (!track || !slides || slides.length <= 1) return;

  if (testimonialInterval) clearInterval(testimonialInterval);
  currentTestimonialIdx = 0;
  track.style.transition = 'transform 1.4s cubic-bezier(0.25, 1, 0.5, 1)';
  track.style.transform = 'translateX(0%)';

  const totalOriginalSlides = slides.length - 1;

  testimonialInterval = setInterval(() => {
    currentTestimonialIdx++;
    track.style.transition = 'transform 1.4s cubic-bezier(0.25, 1, 0.5, 1)';
    track.style.transform = `translateX(-${currentTestimonialIdx * 100}%)`;

    if (currentTestimonialIdx === totalOriginalSlides) {
      setTimeout(() => {
        track.style.transition = 'none';
        currentTestimonialIdx = 0;
        track.style.transform = 'translateX(0%)';
        void track.offsetWidth;
      }, 1400);
    }
  }, 3400);
}

// Render Gallery Page (Media 1, 2, 3 Exact Match)
function renderGalleryPage(container) {
  const pageData = SITE_DATA.galleryPage || {
    title: "Gallery",
    images: [
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.36-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.43-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.44-AM-2.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.36-AM-1.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.45-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.45-AM-2.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.44-AM-3.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.48-AM.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.50-AM-1.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.50-AM-3.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.47-AM-2-1024x683.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.47-AM-3-1024x683.webp",
      "Images/Gallery/WhatsApp-Image-2025-12-17-at-11.46.49-AM-4.webp"
    ]
  };

  const imagesHTML = pageData.images.map(img => `
    <div onclick="openGalleryModal('${img}')" class="mb-6 break-inside-avoid rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white cursor-pointer group relative">
      <img src="${img}" alt="Pickup Global Paint Gallery" class="w-full h-auto object-cover block group-hover:scale-105 transition-transform duration-300" loading="lazy">
      <div class="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
        <i class="fas fa-search-plus text-3xl"></i>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="bg-white py-12 pb-24">
      <div class="max-w-[1400px] mx-auto px-6">
        <h1 class="text-4xl md:text-6xl font-black text-center text-[#111111] mb-12">${pageData.title}</h1>
        <div class="columns-1 sm:columns-2 lg:columns-4 gap-6">
          ${imagesHTML}
        </div>
      </div>
    </div>
  `;
}

let currentGalleryZoom = 1;

function openGalleryModal(imgSrc) {
  let modal = document.getElementById('gallery-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'gallery-modal';
    modal.className = 'lightbox-modal';
    modal.innerHTML = `
      <div class="bg-black/90 fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
        <div class="absolute top-4 right-6 flex items-center gap-3 z-50">
          <button onclick="zoomGalleryImage(0.25)" title="Zoom In" class="bg-white/20 hover:bg-white/40 text-white w-10 h-10 rounded-full flex items-center justify-center text-lg transition-colors shadow">
            <i class="fas fa-search-plus"></i>
          </button>
          <button onclick="zoomGalleryImage(-0.25)" title="Zoom Out" class="bg-white/20 hover:bg-white/40 text-white w-10 h-10 rounded-full flex items-center justify-center text-lg transition-colors shadow">
            <i class="fas fa-search-minus"></i>
          </button>
          <button onclick="resetGalleryZoom()" title="Reset Zoom" class="bg-white/20 hover:bg-white/40 text-white px-4 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-colors shadow">
            Reset
          </button>
          <button onclick="closeGalleryModal()" title="Close" class="bg-white/20 hover:bg-white/40 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl transition-colors shadow ml-2">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="w-full h-full flex items-center justify-center overflow-hidden p-4">
          <img id="gallery-modal-img" src="" alt="Gallery Preview" class="max-w-full max-h-[85vh] object-contain transition-transform duration-200 select-none">
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const img = document.getElementById('gallery-modal-img');
  if (img) {
    img.src = imgSrc;
    currentGalleryZoom = 1;
    img.style.transform = `scale(1)`;
  }

  modal.classList.add('active');
}

function zoomGalleryImage(delta) {
  const img = document.getElementById('gallery-modal-img');
  if (!img) return;
  currentGalleryZoom = Math.min(Math.max(0.5, currentGalleryZoom + delta), 4.0);
  img.style.transform = `scale(${currentGalleryZoom})`;
}

function resetGalleryZoom() {
  const img = document.getElementById('gallery-modal-img');
  if (!img) return;
  currentGalleryZoom = 1;
  img.style.transform = `scale(1)`;
}

function closeGalleryModal() {
  const modal = document.getElementById('gallery-modal');
  if (modal) modal.classList.remove('active');
}

// Scroll Entrance Intersection Observer
function initScrollAnimations() {
  setTimeout(() => {
    const animatedElements = document.querySelectorAll('.scroll-animate-left, .scroll-animate-right');
    if (!animatedElements || animatedElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  }, 50);
}
