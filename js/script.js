/**
     * 1. EXPANDED LUXURY PATISSERIE PRODUCT CATALOG (12 Bespoke Confections)
     */
    const PRODUCTS = [
      {
        id: 1,
        name: "Velours Noir Chocolate Cake",
        price: 85,
        category: "Signature Cakes",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
        description: "70% Valrhona Guanaja dark chocolate sponge layered with silky truffle ganache and finished with 24K edible gold leaf.",
        flavorNotes: "Bittersweet dark cocoa, roasted espresso, bourbon vanilla",
        servingSize: "8–10 Guests (8-inch layered cake)",
        allergens: "Dairy, Eggs, Wheat, Soy"
      },
      {
        id: 2,
        name: "Rosewater & Pistachio Cupcake",
        price: 18,
        category: "Artisan Cupcakes",
        image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80",
        description: "Delicate Damask rosewater sponge crowned with whipped Iranian pistachio mascarpone buttercream and crushed kernels.",
        flavorNotes: "Damask rose, roasted Bronte pistachio, sweet cream",
        servingSize: "Box of 2 Artisan Cupcakes",
        allergens: "Tree Nuts (Pistachio), Dairy, Eggs, Wheat"
      },
      {
        id: 3,
        name: "Royal Raspberry Mille-Feuille",
        price: 42,
        category: "French Pastries",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
        description: "Caramelized inverted puff pastry layers alternating with Madagascar vanilla diplomat cream and fresh wild raspberries.",
        flavorNotes: "Toasted caramel, fresh raspberry tartness, vanilla bean",
        servingSize: "4 Individual Slices",
        allergens: "Dairy, Eggs, Wheat"
      },
      {
        id: 4,
        name: "Crimson Red Velvet Entremet",
        price: 78,
        category: "Signature Cakes",
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=900&q=80",
        description: "Velvety crimson cocoa biscuit layered with tangy cream cheese mousse, raspberry gelée, and cocoa velvet spray.",
        flavorNotes: "Fine cocoa, tangy mascarpone, summer berry compote",
        servingSize: "8–10 Guests (8-inch entremet)",
        allergens: "Dairy, Eggs, Wheat"
      },
      {
        id: 5,
        name: "Salted Caramel Gold Cupcake",
        price: 22,
        category: "Artisan Cupcakes",
        image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=900&q=80",
        description: "Brown-butter sponge filled with liquid Guérande salted caramel core and topped with praline Swiss meringue.",
        flavorNotes: "Burnt caramel, sea salt crystals, toasted brown butter",
        servingSize: "Box of 2 Artisan Cupcakes",
        allergens: "Dairy, Eggs, Wheat"
      },
      {
        id: 6,
        name: "Ispahan Lychee Rose Macaron Box",
        price: 54,
        category: "Macarons",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80",
        description: "Assortment of 12 crisp Parisian almond shells filled with rose petal buttercream, lychee gel, and raspberry ganache.",
        flavorNotes: "Fragrant lychee, rosewater, Sicilian almond",
        servingSize: "12 Couture Macarons in Keepsake Box",
        allergens: "Tree Nuts (Almond), Dairy, Eggs"
      },
      {
        id: 7,
        name: "Madagascar Vanilla Bean Opera Cake",
        price: 92,
        category: "Signature Cakes",
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
        description: "Almond Joconde sponge soaked in single-estate espresso syrup, layered with French coffee buttercream and dark glaze.",
        flavorNotes: "Arabica espresso, Madagascar vanilla, dark chocolate",
        servingSize: "10–12 Guests",
        allergens: "Tree Nuts (Almond), Dairy, Eggs, Wheat"
      },
      {
        id: 8,
        name: "Wild Berry Chantilly Cupcake",
        price: 19,
        category: "Artisan Cupcakes",
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80",
        description: "Light buttermilk vanilla cupcake topped with cloud-like Chantilly cream, blackberries, and red currants.",
        flavorNotes: "Sweet Chantilly cream, forest berries, lemon zest",
        servingSize: "Box of 2 Artisan Cupcakes",
        allergens: "Dairy, Eggs, Wheat"
      },
      {
        id: 9,
        name: "Golden Hazelnut Praline Tart",
        price: 48,
        category: "French Pastries",
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80",
        description: "Crisp cocoa pâte sucrée filled with Piedmont hazelnut gianduja, crunchy feuilletine, and whipped milk chocolate.",
        flavorNotes: "Roasted hazelnut praline, milk chocolate, crispy wafer",
        servingSize: "6 Slices (7-inch artisan tart)",
        allergens: "Tree Nuts (Hazelnut), Dairy, Eggs, Wheat"
      },
      {
        id: 10,
        name: "Pistachio & Ispahan Éclair",
        price: 26,
        category: "French Pastries",
        image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=80",
        description: "Hand-piped choux pastry filled with silky roasted pistachio pastry cream and finished with mirror fondant glaze.",
        flavorNotes: "Roasted pistachio, sweet vanilla cream, crisp choux",
        servingSize: "Set of 2 Couture Éclairs",
        allergens: "Tree Nuts (Pistachio), Dairy, Eggs, Wheat"
      },
      {
        id: 11,
        name: "Grand Cru Salted Mocha Macarons",
        price: 49,
        category: "Macarons",
        image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=900&q=80",
        description: "Delicate cocoa-dusted macaron shells sandwiching rich espresso-infused dark chocolate ganache and sea salt.",
        flavorNotes: "Dark espresso, 70% cocoa ganache, toasted almond",
        servingSize: "12 Couture Macarons in Keepsake Box",
        allergens: "Tree Nuts (Almond), Dairy, Eggs"
      },
      {
        id: 12,
        name: "White Chocolate Strawberry Charlotte",
        price: 88,
        category: "Signature Cakes",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
        description: "House-baked ladyfingers encircling ivory Valrhona mousse, Gariguette strawberry compote, and fresh mint.",
        flavorNotes: "Ivory white chocolate, sweet Gariguette strawberries",
        servingSize: "8–10 Guests",
        allergens: "Dairy, Eggs, Wheat"
      }
    ];

    /**
     * 2. ATELIER VISUAL SHOWCASE GALLERY ITEMS (8 High-Resolution Showcase Cards)
     */
    const ATELIER_GALLERY = [
      {
        title: "Valrhona Mirror Glaze Finishing",
        tag: "Chocolaterie Craft",
        caption: "Hand-poured 70% Guanaja chocolate mirror glaze adorned with 24K gold leaf.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
        spanClass: "md:col-span-2 md:row-span-2"
      },
      {
        title: "Damask Rose & Pistachio Swirls",
        tag: "Cupcake Couture",
        caption: "Piped to order with Italian meringue buttercream and crushed Bronte pistachios.",
        image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80",
        spanClass: ""
      },
      {
        title: "Parisian Macaron Symphony",
        tag: "Almond Confectionery",
        caption: "Aged egg whites and fine California almond flour baked to a delicate pied.",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80",
        spanClass: ""
      },
      {
        title: "Wild Berry & Chantilly Mille-Feuille",
        tag: "Pâte Feuilletée",
        caption: "729 caramelized butter layers paired with Tahitian vanilla diplomat cream.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
        spanClass: "md:col-span-2"
      },
      {
        title: "Crimson Velvet Entremet",
        tag: "Signature Cakes",
        caption: "Finished with a velvety cocoa spray and fresh crimson rose petals.",
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=800&q=80",
        spanClass: ""
      },
      {
        title: "Piedmont Hazelnut Tartlet",
        tag: "Pâtisserie Fine",
        caption: "Crisp cocoa shortcrust filled with slow-roasted hazelnut gianduja.",
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
        spanClass: ""
      },
      {
        title: "Tiered Wedding & Gala Atelier",
        tag: "Bespoke Commissions",
        caption: "Custom multi-tiered celebration cakes sculpted for unforgettable soirées.",
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80",
        spanClass: ""
      },
      {
        title: "Gariguette Strawberry Charlotte",
        tag: "Seasonal Harvest",
        caption: "Sun-ripened strawberries layered over ivory Valrhona mousse.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
        spanClass: ""
      }
    ];

    /**
     * 3. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
     */
    const STORAGE_KEYS = {
      USERS: 'vs_patisserie_users',
      CURRENT_USER: 'vs_patisserie_current_user',
      CART: 'vs_patisserie_cart',
      FAVORITES: 'vs_patisserie_favorites'
    };

    let state = {
      currentView: 'home',
      users: [],
      currentUser: null,
      cart: [],
      favorites: [],
      modalCallback: null,
      lightboxIndex: 0
    };

    /**
     * Initialize state from localStorage on page load
     */
    function initApp() {
      try {
        const savedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
        state.users = Array.isArray(savedUsers) ? savedUsers : [];

        const savedCurrentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
        state.currentUser = savedCurrentUser || null;

        const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART));
        state.cart = Array.isArray(savedCart) ? savedCart : [];

        const savedFavorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES));
        state.favorites = Array.isArray(savedFavorites) ? savedFavorites : [];
      } catch (e) {
        console.warn('Storage initialization fallback:', e);
      }

      // Sync UI with loaded state
      updateHeaderAuthUI();
      renderProductsGrid(PRODUCTS);
      renderAtelierGallery();
      updateCartUI();
      initScrollReveal();

      // Handle URL Hash if present
      const initialHash = window.location.hash.replace('#', '');
      if (['home', 'login', 'register', 'cart'].includes(initialHash)) {
        navigateTo(initialHash, false);
      } else {
        navigateTo('home', false);
      }

      // Close cart dropdown when clicking outside
      document.addEventListener('click', (event) => {
        const wrapper = document.getElementById('cart-dropdown-wrapper');
        const dropdown = document.getElementById('cart-dropdown-menu');
        if (wrapper && dropdown && !wrapper.contains(event.target)) {
          dropdown.classList.remove('open');
          dropdown.classList.add('closed');
        }
      });

      // Keyboard Escape support for modals
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          closeQuickViewModal();
          closeLightbox();
        } else if (event.key === 'ArrowRight' && !document.getElementById('lightbox-modal-backdrop').classList.contains('hidden')) {
          stepLightbox(1);
        } else if (event.key === 'ArrowLeft' && !document.getElementById('lightbox-modal-backdrop').classList.contains('hidden')) {
          stepLightbox(-1);
        }
      });
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
        if (state.currentUser) {
          localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
        } else {
          localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        }
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(state.favorites));
      } catch (e) {
        console.warn('Could not persist state:', e);
      }
    }

    /**
     * Smooth IntersectionObserver Scroll Reveal
     */
    function initScrollReveal() {
      const elements = document.querySelectorAll('.reveal-on-scroll');
      if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('revealed'));
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      elements.forEach((el) => observer.observe(el));
    }

    /**
     * 4. MULTI-VIEW NAVIGATION CONTROLLER
     */
    function navigateTo(viewName, updateHash = true) {
      if (viewName === 'cart' && !state.currentUser) {
        showToast('Please sign in to view your cart and favorites.', 'warning');
        viewName = 'login';
      }

      state.currentView = viewName;

      ['home', 'login', 'register', 'cart'].forEach((v) => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.add('hidden');
      });

      const targetEl = document.getElementById(`view-${viewName}`);
      if (targetEl) {
        targetEl.classList.remove('hidden');
        targetEl.classList.remove('view-section');
        void targetEl.offsetWidth;
        targetEl.classList.add('view-section');
      }

      const headerControls = document.getElementById('header-nav-controls');
      const headerLinks = document.getElementById('header-center-links');
      if (viewName === 'login' || viewName === 'register') {
        headerControls.classList.add('hidden');
        if (headerLinks) headerLinks.classList.add('lg:hidden');
      } else {
        headerControls.classList.remove('hidden');
        if (headerLinks) headerLinks.classList.remove('lg:hidden');
      }

      const dropdown = document.getElementById('cart-dropdown-menu');
      if (dropdown) {
        dropdown.classList.remove('open');
        dropdown.classList.add('closed');
      }

      if (viewName === 'home') {
        applyProductFilter();
        initScrollReveal();
      } else if (viewName === 'cart') {
        renderCartAndFavoritesPage();
      }

      if (updateHash) {
        history.replaceState(null, '', `#${viewName}`);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function scrollToSection(sectionId) {
      if (state.currentView !== 'home') {
        navigateTo('home');
        setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    }

    /**
     * 5. HEADER & AUTHENTICATION LOGIC
     */
    function updateHeaderAuthUI() {
      const loggedOutDiv = document.getElementById('auth-logged-out');
      const loggedInDiv = document.getElementById('auth-logged-in');
      const greetingEl = document.getElementById('user-greeting');

      if (state.currentUser) {
        loggedOutDiv.classList.add('hidden');
        loggedInDiv.classList.remove('hidden');
        loggedInDiv.classList.add('flex');
        greetingEl.innerHTML = `Hello, <span class="text-goldDark font-bold">${state.currentUser.firstName}</span>`;
      } else {
        loggedOutDiv.classList.remove('hidden');
        loggedInDiv.classList.add('hidden');
        loggedInDiv.classList.remove('flex');
      }
    }

    function handleRegisterSubmit(event) {
      event.preventDefault();
      const firstName = document.getElementById('reg-firstname').value.trim();
      const lastName = document.getElementById('reg-lastname').value.trim();
      const email = document.getElementById('reg-email').value.trim().toLowerCase();
      const password = document.getElementById('reg-password').value;

      if (!firstName || !lastName || !email || !password) return;

      const existingIndex = state.users.findIndex((u) => u.email === email);
      const userObj = { firstName, lastName, email, password };

      if (existingIndex > -1) {
        state.users[existingIndex] = userObj;
      } else {
        state.users.push(userObj);
      }

      saveState();
      event.target.reset();

      openCustomModal(
        'Account created successfully!',
        'Your Velours & Sucre atelier account is ready. Please sign in to continue.',
        () => {
          document.getElementById('login-email').value = email;
          navigateTo('login');
        }
      );
    }

    function handleLoginSubmit(event) {
      event.preventDefault();
      const email = document.getElementById('login-email').value.trim().toLowerCase();
      const password = document.getElementById('login-password').value;
      const errorBox = document.getElementById('login-error-box');
      const errorText = document.getElementById('login-error-text');

      const matchedUser = state.users.find(
        (u) => u.email === email && u.password === password
      );

      if (!matchedUser) {
        errorText.textContent = 'Invalid email or password. Please check your details or register first.';
        errorBox.classList.remove('hidden');
        return;
      }

      errorBox.classList.add('hidden');
      state.currentUser = matchedUser;
      saveState();

      event.target.reset();
      updateHeaderAuthUI();
      updateCartUI();
      navigateTo('home');
      showToast(`Welcome back, ${matchedUser.firstName}!`, 'success');
    }

    function handleLogout() {
      state.currentUser = null;
      saveState();
      updateHeaderAuthUI();
      applyProductFilter();
      navigateTo('home');
      showToast('You have been signed out safely.', 'info');
    }

    function togglePasswordVisibility(inputId, btn) {
      const input = document.getElementById(inputId);
      const icon = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    }

    /**
     * 6. REAL-TIME SEARCH & CATEGORY FILTERING
     */
    function applyProductFilter() {
      const filterType = document.getElementById('search-filter-type').value;
      const query = document.getElementById('search-input').value.trim().toLowerCase();
      const clearBtn = document.getElementById('clear-search-btn');

      const searchInput = document.getElementById('search-input');
      if (filterType === 'category') {
        searchInput.placeholder = 'Search by category (Signature Cakes, Artisan Cupcakes, French Pastries, Macarons)...';
      } else {
        searchInput.placeholder = 'Search signature cakes, velvet cupcakes, macarons, tarts...';
      }

      if (query.length > 0) {
        clearBtn.classList.remove('hidden');
        clearBtn.classList.add('flex');
      } else {
        clearBtn.classList.add('hidden');
        clearBtn.classList.remove('flex');
      }

      const filtered = PRODUCTS.filter((product) => {
        if (!query) return true;
        if (filterType === 'category') {
          return product.category.toLowerCase().includes(query);
        }
        return product.name.toLowerCase().includes(query);
      });

      renderProductsGrid(filtered);
    }

    function selectCategoryPill(categoryName, btnEl) {
      document.querySelectorAll('.category-pill').forEach((pill) => {
        pill.classList.remove('bg-espresso', 'text-cream');
        pill.classList.add('bg-cream', 'text-espresso', 'border', 'border-gold/30');
      });

      if (btnEl) {
        btnEl.classList.remove('bg-cream', 'text-espresso', 'border', 'border-gold/30');
        btnEl.classList.add('bg-espresso', 'text-cream');
      }

      const filterSelect = document.getElementById('search-filter-type');
      const searchInput = document.getElementById('search-input');

      if (!categoryName) {
        filterSelect.value = 'name';
        searchInput.value = '';
      } else {
        filterSelect.value = 'category';
        searchInput.value = categoryName;
      }

      applyProductFilter();
    }

    function handleSearchSubmit(event) {
      event.preventDefault();
      applyProductFilter();
    }

    function clearSearch() {
      document.getElementById('search-input').value = '';
      document.getElementById('search-filter-type').value = 'name';
      const firstPill = document.querySelector('.category-pill');
      selectCategoryPill('', firstPill);
    }

    /**
     * 7. PRODUCT GRID RENDERING, QUICK VIEW & AUTH-GATED ACTIONS
     */
    function renderProductsGrid(items) {
      const grid = document.getElementById('products-grid');
      const emptyState = document.getElementById('empty-search-state');

      if (!items || items.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');

      grid.innerHTML = items.map((product) => {
        const isLoggedIn = Boolean(state.currentUser);
        const inCart = isLoggedIn && state.cart.some((item) => item.id === product.id);
        const isFav = isLoggedIn && state.favorites.includes(product.id);

        return `
          <article class="pastry-card bg-white rounded-3xl overflow-hidden shadow-luxury flex flex-col justify-between group">
            <!-- Image Container with Zoom Hover & Quick View Trigger -->
            <div class="relative h-64 sm:h-72 w-full overflow-hidden bg-champagne">
              <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/800x600/F2E8DC/2C1810?text=${encodeURIComponent(product.name)}';"
                class="card-img w-full h-full object-cover" />
              <span class="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-cream/95 backdrop-blur-xs text-espresso border border-gold/40 shadow-xs">
                ${product.category}
              </span>
              <button
                type="button"
                onclick="openQuickViewModal(${product.id})"
                aria-label="Quick View ${product.name}"
                class="absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-espresso/90 hover:bg-gold text-cream hover:text-espresso text-xs font-semibold backdrop-blur-xs opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 shadow-md flex items-center gap-1.5 cursor-pointer">
                <i class="fa-regular fa-eye"></i>
                <span>Quick View</span>
              </button>
            </div>

            <!-- Card Details -->
            <div class="p-6 text-center flex flex-col items-center flex-grow justify-between">
              <div class="w-full">
                <h3
                  onclick="openQuickViewModal(${product.id})"
                  class="font-serif text-2xl font-bold text-espresso hover:text-goldDark transition-colors mb-1.5 line-clamp-1 cursor-pointer">
                  ${product.name}
                </h3>
                <p class="text-xs text-cocoa/75 line-clamp-2 mb-3 px-2">
                  ${product.description}
                </p>
                <p class="text-sm font-semibold text-cocoa mb-1">
                  Price: <span class="text-espresso font-bold text-base">$${product.price}</span>
                </p>
                <p class="text-xs text-cocoa/70 mb-5">
                  Category: ${product.category}
                </p>
              </div>

              <!-- Action Row: Favorite Heart + Add/Remove Cart Button -->
              <div class="flex items-center justify-center gap-3.5 w-full pt-1">
                <button
                  type="button"
                  onclick="toggleFavorite(${product.id}, this)"
                  aria-label="Toggle Favorite"
                  class="w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-200 cursor-pointer ${
                    isFav
                      ? 'border-berry/30 bg-berry/10 text-berry'
                      : 'border-gold/40 bg-cream text-espresso hover:border-berry hover:text-berry'
                  }">
                  <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart text-lg"></i>
                </button>

                <button
                  type="button"
                  onclick="toggleCartItem(${product.id})"
                  class="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm transition-all duration-200 cursor-pointer min-w-[154px] ${
                    inCart
                      ? 'bg-berry hover:bg-berryDark'
                      : 'bg-espresso hover:bg-goldDark'
                  }">
                  ${inCart ? 'Remove from Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    /**
     * Quick View Modal Controller
     */
    function openQuickViewModal(productId) {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      document.getElementById('qv-image').src = product.image;
      document.getElementById('qv-image').alt = product.name;
      document.getElementById('qv-category').textContent = product.category;
      document.getElementById('qv-name').textContent = product.name;
      document.getElementById('qv-price').textContent = `$${product.price.toFixed(2)}`;
      document.getElementById('qv-desc').textContent = product.description;
      document.getElementById('qv-notes').textContent = product.flavorNotes;
      document.getElementById('qv-serving').textContent = product.servingSize;
      document.getElementById('qv-allergens').textContent = product.allergens;

      const isLoggedIn = Boolean(state.currentUser);
      const inCart = isLoggedIn && state.cart.some((item) => item.id === product.id);
      const isFav = isLoggedIn && state.favorites.includes(product.id);

      const cartBtn = document.getElementById('qv-cart-btn');
      cartBtn.textContent = inCart ? 'Remove from Cart' : 'Add to Cart';
      cartBtn.className = `flex-1 py-3 px-5 rounded-xl text-white text-sm font-semibold transition-colors cursor-pointer ${
        inCart ? 'bg-berry hover:bg-berryDark' : 'bg-espresso hover:bg-goldDark'
      }`;
      cartBtn.onclick = () => {
        toggleCartItem(product.id);
        if (state.currentUser) openQuickViewModal(product.id);
        else closeQuickViewModal();
      };

      const favBtn = document.getElementById('qv-fav-btn');
      favBtn.innerHTML = `<i class="${isFav ? 'fa-solid text-berry' : 'fa-regular'} fa-heart text-lg"></i>`;
      favBtn.onclick = () => {
        toggleFavorite(product.id, favBtn);
        if (state.currentUser) openQuickViewModal(product.id);
        else closeQuickViewModal();
      };

      document.getElementById('quickview-modal-backdrop').classList.remove('hidden');
    }

    function closeQuickViewModal() {
      document.getElementById('quickview-modal-backdrop').classList.add('hidden');
    }

    /**
     * 8. ATELIER VISUAL GALLERY & LIGHTBOX CONTROLLER
     */
    function renderAtelierGallery() {
      const grid = document.getElementById('atelier-gallery-grid');
      if (!grid) return;

      grid.innerHTML = ATELIER_GALLERY.map((item, idx) => `
        <div
          onclick="openLightbox(${idx})"
          class="group relative rounded-2xl overflow-hidden shadow-luxury border border-gold/35 bg-espresso cursor-pointer ${item.spanClass} min-h-[200px] sm:min-h-[240px]">
          <img
            src="${item.image}"
            alt="${item.title}"
            onerror="this.onerror=null;this.src='https://placehold.co/800x600/2C1810/C59B5F?text=${encodeURIComponent(item.title)}';"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
          <div class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-cream/90 text-espresso flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-sm">
            <i class="fa-solid fa-expand text-xs"></i>
          </div>
          <div class="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-cream">
            <span class="text-[10px] uppercase tracking-[0.22em] text-gold font-bold block mb-0.5">
              ${item.tag}
            </span>
            <h3 class="font-serif text-lg sm:text-xl font-bold leading-snug">
              ${item.title}
            </h3>
          </div>
        </div>
      `).join('');
    }

    function openLightbox(index) {
      state.lightboxIndex = index;
      const item = ATELIER_GALLERY[index];
      if (!item) return;

      document.getElementById('lightbox-img').src = item.image;
      document.getElementById('lightbox-img').alt = item.title;
      document.getElementById('lightbox-tag').textContent = item.tag;
      document.getElementById('lightbox-title').textContent = item.title;
      document.getElementById('lightbox-caption').textContent = item.caption;
      document.getElementById('lightbox-modal-backdrop').classList.remove('hidden');
    }

    function stepLightbox(delta) {
      const nextIndex = (state.lightboxIndex + delta + ATELIER_GALLERY.length) % ATELIER_GALLERY.length;
      openLightbox(nextIndex);
    }

    function closeLightbox() {
      document.getElementById('lightbox-modal-backdrop').classList.add('hidden');
    }

    /**
     * Strict Authentication Guard
     */
    function requireAuth() {
      if (!state.currentUser) {
        showToast('Please login first to add pastries to your cart or favorites.', 'warning');
        navigateTo('login');
        return false;
      }
      return true;
    }

    function toggleCartItem(productId) {
      if (!requireAuth()) return;

      const existingIndex = state.cart.findIndex((item) => item.id === productId);
      const product = PRODUCTS.find((p) => p.id === productId);

      if (existingIndex > -1) {
        state.cart.splice(existingIndex, 1);
        showToast(`Removed "${product.name}" from your cart.`, 'info');
      } else {
        state.cart.push({ id: productId, quantity: 1 });
        showToast(`Added "${product.name}" to your cart.`, 'success');
      }

      saveState();
      updateCartUI(true);
      applyProductFilter();
    }

    function toggleFavorite(productId, btnEl) {
      if (!requireAuth()) return;

      const existingIndex = state.favorites.indexOf(productId);
      const product = PRODUCTS.find((p) => p.id === productId);

      if (existingIndex > -1) {
        state.favorites.splice(existingIndex, 1);
        showToast(`Removed "${product.name}" from favorites.`, 'info');
      } else {
        state.favorites.push(productId);
        showToast(`Saved "${product.name}" to favorites.`, 'success');
      }

      if (btnEl) {
        const icon = btnEl.querySelector('i');
        if (icon) {
          icon.classList.remove('heart-pop');
          void icon.offsetWidth;
          icon.classList.add('heart-pop');
        }
      }

      saveState();

      if (state.currentView === 'home') {
        applyProductFilter();
      } else if (state.currentView === 'cart') {
        renderCartAndFavoritesPage();
      }
    }

    /**
     * 9. HEADER CART DROPDOWN & QUANTITY CONTROLS
     */
    function toggleCartDropdown(event) {
      if (event) event.stopPropagation();
      const dropdown = document.getElementById('cart-dropdown-menu');
      const isClosed = dropdown.classList.contains('closed');

      if (isClosed) {
        renderDropdownCart();
        dropdown.classList.remove('closed');
        dropdown.classList.add('open');
      } else {
        dropdown.classList.remove('open');
        dropdown.classList.add('closed');
      }
    }

    function openCartPage() {
      navigateTo('cart');
    }

    function changeItemQuantity(productId, delta) {
      if (!requireAuth()) return;

      const idx = state.cart.findIndex((item) => item.id === productId);
      if (idx === -1) return;

      state.cart[idx].quantity += delta;

      if (state.cart[idx].quantity <= 0) {
        state.cart.splice(idx, 1);
      }

      saveState();
      updateCartUI(true);

      if (state.currentView === 'home') {
        applyProductFilter();
      } else if (state.currentView === 'cart') {
        renderCartAndFavoritesPage();
      }
    }

    function removeFromCartDirectly(productId) {
      const idx = state.cart.findIndex((item) => item.id === productId);
      if (idx > -1) {
        state.cart.splice(idx, 1);
        saveState();
        updateCartUI(true);
        if (state.currentView === 'cart') {
          renderCartAndFavoritesPage();
        } else {
          applyProductFilter();
        }
      }
    }

    function updateCartUI(animateBadge = false) {
      const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
      const badge = document.getElementById('header-cart-count');
      badge.textContent = totalItems;

      if (animateBadge) {
        badge.classList.remove('badge-bounce');
        void badge.offsetWidth;
        badge.classList.add('badge-bounce');
      }

      renderDropdownCart();
    }

    function renderDropdownCart() {
      const listContainer = document.getElementById('dropdown-cart-items');
      const countLabel = document.getElementById('dropdown-items-label');
      const subtotalEl = document.getElementById('dropdown-subtotal');

      const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
      countLabel.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;

      if (state.cart.length === 0) {
        listContainer.innerHTML = `
          <div class="py-8 text-center text-sm text-cocoa/65">
            Your selection box is currently empty.
          </div>
        `;
        subtotalEl.textContent = '$0.00';
        return;
      }

      let subtotal = 0;

      listContainer.innerHTML = state.cart.map((cartItem) => {
        const product = PRODUCTS.find((p) => p.id === cartItem.id);
        if (!product) return '';
        const itemTotal = product.price * cartItem.quantity;
        subtotal += itemTotal;

        return `
          <div class="py-3 flex items-center justify-between gap-3">
            <div class="flex-1 min-w-0">
              <p class="font-serif text-base font-bold text-espresso truncate">
                ${product.name}
              </p>
              <div class="flex items-center gap-2 mt-1.5">
                <button
                  type="button"
                  onclick="event.stopPropagation(); changeItemQuantity(${product.id}, -1)"
                  aria-label="Decrease quantity"
                  class="w-6 h-6 rounded-md border border-gold/50 bg-cream hover:bg-gold hover:text-white text-espresso text-xs font-bold flex items-center justify-center transition-colors cursor-pointer">
                  -
                </button>
                <span class="text-xs font-bold text-espresso w-5 text-center">${cartItem.quantity}</span>
                <button
                  type="button"
                  onclick="event.stopPropagation(); changeItemQuantity(${product.id}, 1)"
                  aria-label="Increase quantity"
                  class="w-6 h-6 rounded-md border border-gold/50 bg-cream hover:bg-gold hover:text-white text-espresso text-xs font-bold flex items-center justify-center transition-colors cursor-pointer">
                  +
                </button>
              </div>
            </div>

            <div class="text-right shrink-0">
              <span class="text-xs text-cocoa/70 block">Price:</span>
              <span class="text-sm font-bold text-berry">$${itemTotal}</span>
            </div>
          </div>
        `;
      }).join('');

      subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    }

    /**
     * 10. DEDICATED CART & FAVORITES PAGE RENDERING (#cart)
     */
    function renderCartAndFavoritesPage() {
      const cartGrid = document.getElementById('cart-page-grid');
      const cartEmptyMsg = document.getElementById('cart-empty-message');
      const totalPriceEl = document.getElementById('cart-total-price');

      if (state.cart.length === 0) {
        cartGrid.innerHTML = '';
        cartEmptyMsg.classList.remove('hidden');
        totalPriceEl.textContent = '$0.00';
      } else {
        cartEmptyMsg.classList.add('hidden');
        let grandTotal = 0;

        cartGrid.innerHTML = state.cart.map((cartItem) => {
          const product = PRODUCTS.find((p) => p.id === cartItem.id);
          if (!product) return '';
          const lineTotal = product.price * cartItem.quantity;
          grandTotal += lineTotal;

          return `
            <div class="cart-item-card bg-white rounded-2xl p-4 sm:p-5 shadow-luxury flex items-center gap-4 sm:gap-5">
              <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/300x300/F2E8DC/2C1810?text=Pastry';"
                class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0 bg-champagne border border-gold/25" />

              <div class="flex-1 min-w-0">
                <h3 class="font-serif text-xl sm:text-2xl font-bold text-espresso truncate">
                  ${product.name}
                </h3>
                <p class="text-xs text-cocoa/75 mt-0.5">
                  Category: ${product.category}
                </p>
                <p class="text-sm font-bold text-espresso mt-1.5">
                  Price: <span class="text-berry">$${lineTotal}</span>
                </p>

                <div class="flex flex-wrap items-center gap-3 mt-3.5">
                  <div class="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onclick="changeItemQuantity(${product.id}, -1)"
                      class="w-7 h-7 rounded-lg border border-gold/50 bg-cream hover:bg-gold hover:text-white text-espresso font-bold text-sm flex items-center justify-center transition-colors cursor-pointer">
                      -
                    </button>
                    <span class="text-sm font-bold text-espresso w-5 text-center">${cartItem.quantity}</span>
                    <button
                      type="button"
                      onclick="changeItemQuantity(${product.id}, 1)"
                      class="w-7 h-7 rounded-lg border border-gold/50 bg-cream hover:bg-gold hover:text-white text-espresso font-bold text-sm flex items-center justify-center transition-colors cursor-pointer">
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onclick="removeFromCartDirectly(${product.id})"
                    class="px-3.5 py-1.5 rounded-lg bg-berry hover:bg-berryDark text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer">
                    Remove from Cart
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        totalPriceEl.textContent = `$${grandTotal.toFixed(2)}`;
      }

      const favGrid = document.getElementById('favorites-page-grid');
      const favEmptyMsg = document.getElementById('favorites-empty-message');

      if (state.favorites.length === 0) {
        favGrid.innerHTML = '';
        favEmptyMsg.classList.remove('hidden');
      } else {
        favEmptyMsg.classList.add('hidden');

        favGrid.innerHTML = state.favorites.map((favId) => {
          const product = PRODUCTS.find((p) => p.id === favId);
          if (!product) return '';

          return `
            <div class="cart-item-card bg-white rounded-2xl overflow-hidden shadow-luxury flex flex-col">
              <div class="h-48 w-full overflow-hidden bg-champagne">
                <img
                  src="${product.image}"
                  alt="${product.name}"
                  onerror="this.onerror=null;this.src='https://placehold.co/600x400/F2E8DC/2C1810?text=Pastry';"
                  class="w-full h-full object-cover" />
              </div>
              <div class="p-5 text-center flex flex-col items-center">
                <h4 class="font-serif text-xl font-bold text-espresso mb-1">
                  ${product.name}
                </h4>
                <p class="text-xs text-cocoa/75 mb-3">
                  Category: ${product.category}
                </p>
                <button
                  type="button"
                  onclick="toggleFavorite(${product.id}, this)"
                  aria-label="Remove from favorites"
                  class="w-9 h-9 rounded-full bg-berry/10 text-berry hover:bg-berry hover:text-white flex items-center justify-center transition-colors cursor-pointer">
                  <i class="fa-solid fa-heart text-base"></i>
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    /**
     * 11. NEWSLETTER, CUSTOM MODAL & TOAST NOTIFICATIONS
     */
    function handleNewsletterSubmit(event) {
      event.preventDefault();
      const input = document.getElementById('newsletter-email');
      if (input && input.value.trim()) {
        showToast('Welcome to the Velours & Sucre Private Tasting List!', 'success');
        input.value = '';
      }
    }

    function openCustomModal(title, subtitle, onConfirm) {
      document.getElementById('custom-modal-title').textContent = title;
      document.getElementById('custom-modal-subtitle').textContent = subtitle;
      state.modalCallback = onConfirm || null;
      document.getElementById('custom-modal-backdrop').classList.remove('hidden');
    }

    function closeCustomModal() {
      document.getElementById('custom-modal-backdrop').classList.add('hidden');
      if (typeof state.modalCallback === 'function') {
        const cb = state.modalCallback;
        state.modalCallback = null;
        cb();
      }
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');

      const colors = {
        success: 'bg-espresso text-white border-gold',
        warning: 'bg-berry text-white border-gold/60',
        info: 'bg-white text-espresso border-gold/60'
      };

      const icons = {
        success: 'fa-circle-check text-gold',
        warning: 'fa-lock text-gold',
        info: 'fa-sparkles text-goldDark'
      };

      toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl text-xs sm:text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${colors[type] || colors.info}`;
      toast.innerHTML = `
        <i class="fa-solid ${icons[type] || icons.info}"></i>
        <span>${message}</span>
      `;

      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 2800);
    }

    // Boot Application
    window.addEventListener('DOMContentLoaded', initApp);
