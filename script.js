document.addEventListener('DOMContentLoaded', () => {
    // --- 1. INITIALIZATION & DATA SEEDING ---
    initializeApp();
    initializeData();
    renderHeader();
    renderFooter();
    setupGlobalEventListeners();

    // --- 2. PAGE-SPECIFIC INITIALIZATION ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    switch (currentPage) {
        case 'index.html':
            initHomePage();
            break;
        case 'shop.html':
            initShopPage();
            break;
        case 'product.html':
            initProductPage();
            break;
        case 'cart.html':
            initCartPage();
            break;
        case 'checkout.html':
            initCheckoutPage();
            break;
        case 'order-success.html':
            initOrderSuccessPage();
            break;
        case 'user-login.html':
            initUserLoginPage();
            break;
        case 'admin-login.html':
            initAdminLoginPage();
            break;
        case 'user-profile.html':
            initUserProfilePage();
            break;
        case 'admin-dashboard.html':
            if (!isAdmin()) { window.location.href = 'admin-login.html'; return; }
            initAdminDashboard();
            break;
        case 'admin-products.html':
            if (!isAdmin()) { window.location.href = 'admin-login.html'; return; }
            initAdminProductsPage();
            break;
        case 'admin-orders.html':
            if (!isAdmin()) { window.location.href = 'admin-login.html'; return; }
            initAdminOrdersPage();
            break;
        case 'admin-categories.html':
            if (!isAdmin()) { window.location.href = 'admin-login.html'; return; }
            initAdminCategoriesPage();
            break;
        case 'order-tracking.html':
            initOrderTrackingPage();
            break;
        case 'admin-logout.html':
            if (!isAdmin()) { window.location.href = 'admin-login.html'; return; }
            initAdminLogoutPage();
            break;
    }
});

// --- GLOBAL FUNCTIONS & STATE ---
let productsDB = [];
let cartDB = [];
let ordersDB = [];
let recentlyViewed = [];
let usersDB = [];
let wishlistDB = [];
let addressesDB = [];
let paymentMethodsDB = [];
let categoriesDB = [];

const ADMIN_CREDENTIALS = { email: 'admin@store.in', password: 'admin123' };

// Subcategories for each category
const SUBCATEGORIES = {
    electronics: ['Mobile Phones', 'Laptops', 'Tablets', 'Cameras', 'Audio & Headphones', 'Gaming Consoles', 'Smart Watches', 'Accessories'],
    fashion: ['Men\'s Clothing', 'Women\'s Clothing', 'Kids\' Clothing', 'Footwear', 'Fashion Accessories', 'Watches', 'Bags & Wallets', 'Jewelry'],
    home: ['Furniture', 'Kitchen Appliances', 'Home Decor', 'Bedding', 'Bathroom', 'Lighting', 'Storage Solutions', 'Garden & Outdoor'],
    groceries: ['Fresh Produce', 'Dairy & Eggs', 'Meat & Fish', 'Bakery', 'Beverages', 'Snacks', 'Personal Care'],
    toys: ['Educational Toys', 'Action Figures', 'Board Games', 'Outdoor Toys', 'Infant Toys', 'Arts & Crafts'],
    gifts: ['Birthday Gifts', 'Anniversary Gifts', 'Wedding Gifts', 'Corporate Gifts', 'Festive Gifts', 'Personalized Gifts']
};

function initializeApp() {
    // Load data from localStorage
    productsDB = JSON.parse(localStorage.getItem('productsDB')) || [];
    cartDB = JSON.parse(localStorage.getItem('cartDB')) || [];
    ordersDB = JSON.parse(localStorage.getItem('ordersDB')) || [];
    recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
    usersDB = JSON.parse(localStorage.getItem('usersDB')) || [];
    wishlistDB = JSON.parse(localStorage.getItem('wishlistDB')) || [];
    addressesDB = JSON.parse(localStorage.getItem('addressesDB')) || [];
    paymentMethodsDB = JSON.parse(localStorage.getItem('paymentMethodsDB')) || [];
    categoriesDB = JSON.parse(localStorage.getItem('categoriesDB')) || [];

    // Apply dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        const darkModeToggle = document.getElementById('dark-mode-toggle');
        if (darkModeToggle) darkModeToggle.checked = true;
    }
}

function initializeData() {
    // Initialize categories if not exists
    if (categoriesDB.length === 0) {
        categoriesDB = [
            { id: 'cat1', name: 'Electronics', icon: 'fas fa-laptop', image: 'https://via.placeholder.com/500x300/1a1a2e/ffffff?text=Electronics', description: 'Latest electronics and gadgets' },
            { id: 'cat2', name: 'Fashion', icon: 'fas fa-tshirt', image: 'https://via.placeholder.com/500x300/1a1a2e/ffffff?text=Fashion', description: 'Trendy fashion for all ages' },
            { id: 'cat3', name: 'Home', icon: 'fas fa-home', image: 'https://via.placeholder.com/500x300/1a1a2e/ffffff?text=Home', description: 'Everything for your home' },
            { id: 'cat4', name: 'Groceries', icon: 'fas fa-shopping-basket', image: 'https://via.placeholder.com/500x300/1a1a2e/ffffff?text=Groceries', description: 'Fresh groceries and essentials' },
            { id: 'cat5', name: 'Toys', icon: 'fas fa-gamepad', image: 'https://via.placeholder.com/500x300/1a1a2e/ffffff?text=Toys', description: 'Fun toys for kids of all ages' },
            { id: 'cat6', name: 'Gifts', icon: 'fas fa-gift', image: 'https://via.placeholder.com/500x300/1a1a2e/ffffff?text=Gifts', description: 'Perfect gifts for every occasion' }
        ];
        localStorage.setItem('categoriesDB', JSON.stringify(categoriesDB));
    }
    
    if (productsDB.length === 0) {
        // Create 1 product for each category and subcategory
        productsDB = [];
        
        categoriesDB.forEach(category => {
            const subcategories = SUBCATEGORIES[category.name.toLowerCase()] || [];
            
            subcategories.forEach(subcategory => {
                const subcategoryKey = subcategory.toLowerCase().replace(/[^a-z0-9]/g, '');
                productsDB.push({
                    id: `p${category.name.toLowerCase().charAt(0)}${subcategoryKey.charAt(0)}${Date.now()}`,
                    name: `${subcategory} - Premium Item`,
                    price: Math.floor(Math.random() * 10000) + 1000,
                    originalPrice: Math.floor(Math.random() * 10000) + 2000,
                    category: category.name.toLowerCase(),
                    subcategory: subcategoryKey,
                    image: `https://via.placeholder.com/300x200/1a1a2e/ffffff?text=${encodeURIComponent(subcategory)}`,
                    stock: Math.floor(Math.random() * 50) + 10,
                    description: `High quality ${subcategory.toLowerCase()} with premium features.`,
                    trending: Math.random() > 0.7 // 30% chance of being trending
                });
            });
        });
        
        localStorage.setItem('productsDB', JSON.stringify(productsDB));
    }

    // --- Added: 5 real-feel products per Electronics subcategory (40 items) ---
// category: electronics, subcategory: mobilephones
productsDB.push(
  {
    id: "elec-mob-001",
    name: "Samsung Galaxy S24 Ultra",
    price: 129999,
    originalPrice: 149999,
    category: "electronics",
    subcategory: "mobilephones",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRbjJxay1J9_39uWYxegzmZ5yrMZz2EveN_SQVtnvcMur_j__IzOW4l0QTKbvGEw5gqqB8GibH7owKwlksaJnttQdFyo5Y7tTfdBMNF28weDdWMM3n78lu-",
    stock: 20,
    description: "Samsung Galaxy S24 Ultra — flagship 5G phone with advanced camera system.",
    trending: true
  },
  {
    id: "elec-mob-002",
    name: "Apple iPhone 15 Pro Max",
    price: 159999,
    originalPrice: 179999,
    category: "electronics",
    subcategory: "mobilephones",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTamP1BswRJ_cXaSglmamYlN1qhrkOEQTzF-Q1aBddQjTs0_xfXSoklRUHl8StB3MfeV_UwQFCgRrVRFbyVVVNPQ2uhB91H-7pUr1vLFyjlN7qZVElki-nUMA",
    stock: 15,
    description: "iPhone 15 Pro Max — premium titanium body, A17 chipset and pro camera setup.",
    trending: true
  },
  {
    id: "elec-mob-003",
    name: "Samsung Galaxy A55",
    price: 38999,
    originalPrice: 42999,
    category: "electronics",
    subcategory: "mobilephones",
    image: "data:image/webp;base64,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",
    stock: 40,
    description: "Samsung Galaxy A55 — AMOLED display, reliable battery life and solid cameras.",
    trending: false
  },
  {
    id: "elec-mob-004",
    name: "Apple iPhone 14",
    price: 59999,
    originalPrice: 69999,
    category: "electronics",
    subcategory: "mobilephones",
    image: "https://www.apple.com/newsroom/images/product/iphone/geo/Apple-iPhone-14-iPhone-14-Plus-2up-starlight-220907-geo_inline.jpg.large.jpg",
    stock: 30,
    description: "iPhone 14 — classic Apple performance with great cameras and optimisation.",
    trending: false
  },
  {
    id: "elec-mob-005",
    name: "OnePlus 12R",
    price: 44999,
    originalPrice: 49999,
    category: "electronics",
    subcategory: "mobilephones",
    image: "data:image/jpeg;base64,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",
    stock: 35,
    description: "OnePlus 12R — flagship-level specs at a value price.",
    trending: false
  },

// category: electronics, subcategory: laptops
  {
    id: "elec-lap-001",
    name: "Dell XPS 15 (2024)",
    price: 149999,
    originalPrice: 169999,
    category: "electronics",
    subcategory: "laptops",
    image: "data:image/jpeg;base64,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",
    stock: 12,
    description: "Dell XPS 15 — powerful CPU, stunning display and premium build.",
    trending: true
  },
  {
    id: "elec-lap-002",
    name: "Apple MacBook Pro 16\" (M3)",
    price: 239999,
    originalPrice: 259999,
    category: "electronics",
    subcategory: "laptops",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoCxxKSxTtPEx0dxVf0Xktg0oUCZ4PfTzwoQ&s+16",
    stock: 8,
    description: "MacBook Pro 16\" with M3 chip — extreme performance for creators.",
    trending: true
  },
  {
    id: "elec-lap-003",
    name: "HP Envy 14",
    price: 84999,
    originalPrice: 94999,
    category: "electronics",
    subcategory: "laptops",
    image: "https://i.pcmag.com/imagery/reviews/07Dy7FeambJea8hPE0aXQCB-1.fit_lim.size_1050x591.v1615909591.jpg",
    stock: 20,
    description: "HP Envy 14 — sleek design, good all-round performance and battery life ",
    trending: false
  },
  {
    id: "elec-lap-004",
    name: "Lenovo Legion 5 Pro",
    price: 119999,
    originalPrice: 129999,
    category: "electronics",
    subcategory: "laptops",
    image: "https://m.media-amazon.com/images/I/61SAVk2BzpL._AC_UF1000,1000_QL80_.jpg",
    stock: 14,
    description: " Lenovoegion 5 Pro — gaming laptop with high refresh display and strong GPU.",
    trending: false
  },
  {
    id: "elec-lap-005",
    name: "Asus ZenBook 14",
    price: 69999,
    originalPrice: 79999,
    category: "electronics",
    subcategory: "laptops",
    image: "https://m.media-amazon.com/images/I/81TI-3PCOxL._AC_UF1000,1000_QL80_.jpg",
    stock: 25,
    description: " AsusZenBook 14 — thin, lightweight and ideal for productivity on-the-go.",
    trending: false
  },

// category: electronics, subcategory: tablets
  {
    id: "elec-tab-001",
    name: "Apple iPad Pro 12.9\"",
    price: 119999,
    originalPrice: 129999,
    category: "electronics",
    subcategory: "tablets",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-cUmUiDP7Qu1IFTjLr7UFbR4ULa6MJn8WDA&s",
    stock: 18,
    description: "iPad Pro 12.9 — spectacular Liquid Retina display and M-chip performance.",
    trending: true
  },
  {
    id: "elec-tab-002",
    name: "Samsung Galaxy Tab S9",
    price: 69999,
    originalPrice: 74999,
    category: "electronics",
    subcategory: "tablets",
    image: "https://m.media-amazon.com/images/I/71O5U+2PKWL._AC_UF1000,1000_QL80_.jpg",
    stock: 22,
    description: "Galaxy Tab S9 — premium Android tablet with S-Pen support.",
    trending: false
  },
  {
    id: "elec-tab-003",
    name: "Lenovo Tab P12 Pro",
    price: 49999,
    originalPrice: 54999,
    category: "electronics",
    subcategory: "tablets",
    image: "https://images-cdn.ubuy.co.in/68eeacbfa8c303507301c2d1-lenovo-tab-p12-pro-keyboard-pen.jpg",
    stock: 30,
    description: " LenovoTab P12 Pro — great for media and productivity with keyboard support.",
    trending: false
  },
  {
    id: "elec-tab-004",
    name: "Microsoft Surface Pro 9",
    price: 89999,
    originalPrice: 99999,
    category: "electronics",
    subcategory: "tablets",
    image: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/MSFT-A%20straight-on-view-of-Surface-Pro-9-showing-the-start-menu-and-task-bar-RE50GYQ?scl=1",
    stock: 10,
    description: "Surface Pro 9 — versatile 2-in-1 for work and creativity.",
    trending: false
  },
  {
    id: "elec-tab-005",
    name: "Samsung Galaxy Tab A8",
    price: 14999,
    originalPrice: 17999,
    category: "electronics",
    subcategory: "tablets",
    image: "https://m.media-amazon.com/images/I/81hK40afBZL._AC_UF350,350_QL80_FMwebp_.jpg",
    stock: 50,
    description: "Galaxy Tab A8 — budget-friendly tablet for media consumption.",
    trending: false
  },

// category: electronics, subcategory: cameras
  {
    id: "elec-cam-001",
    name: "Sony Alpha A7 IV",
    price: 219999,
    originalPrice: 239999,
    category: "electronics",
    subcategory: "cameras",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS5QAVtGbMEUBeOVn_Fw78yX5Xk8Z6P5_RJQ&s",
    stock: 6,
    description: "Sony A7 IV — full-frame mirrorless camera for pro photographers.",
    trending: true
  },
  {
    id: "elec-cam-002",
    name: "Canon EOS R6 Mark II",
    price: 199999,
    originalPrice: 219999,
    category: "electronics",
    subcategory: "cameras",
    image: "https://i.pcmag.com/imagery/reviews/01Pi4jPqCxFW1lzIgsR1uLV-9.jpg",
    stock: 8,
    description: "Canon EOS R6 II — great autofocus and low-light performance.",
    trending: true
  },
  {
    id: "elec-cam-003",
    name: "Fujifilm X-T5",
    price: 109999,
    originalPrice: 119999,
    category: "electronics",
    subcategory: "cameras",
    image: "https://eshop.fujifilm-x.com/media/catalog/product/cache/495b3925f2d882830dd92457c3f7d74d/x/-/x-t5_front_sensor_2_background_image_2_1.jpg",
    stock: 12,
    description: "Fujifilm X-T5 — beautiful film-simulation colors and compact body.",
    trending: false
  },
  {
    id: "elec-cam-004",
    name: "GoPro HERO12 Black",
    price: 45999,
    originalPrice: 49999,
    category: "electronics",
    subcategory: "cameras",
    image: "https://m.media-amazon.com/images/I/81RrX9Y+faL.jpg",
    stock: 30,
    description: "GoPro HERO12 — rugged action camera with excellent stabilization.",
    trending: false
  },
  {
    id: "elec-cam-005",
    name: "DJI Pocket 2",
    price: 29999,
    originalPrice: 34999,
    category: "electronics",
    subcategory: "cameras",
    image: "https://m.media-amazon.com/images/I/514q4stHcUL.jpg",
    stock: 25,
    description: "DJI Pocket 2 — compact gimbal camera for vlogging and travel.",
    trending: false
  },

// category: electronics, subcategory: audioheadphones
  {
    id: "elec-aud-001",
    name: "Sony WH-1000XM5",
    price: 28999,
    originalPrice: 32999,
    category: "electronics",
    subcategory: "audio & headphones",
    image: "https://m.media-amazon.com/images/I/51aXvjzcukL.jpg",
    stock: 35,
    description: "Sony WH-1000XM5 — industry-leading noise cancelling headphones.",
    trending: true
  },
  {
    id: "elec-aud-002",
    name: "Apple AirPods Pro (2nd gen)",
    price: 19999,
    originalPrice: 23999,
    category: "electronics",
    subcategory: "audio & headphones",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-pro-3-hero-select-202509_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=1758077264181",
    stock: 50,
    description: "AirPods Pro — active noise cancellation and spatial audio.",
    trending: true
  },
  {
    id: "elec-aud-003",
    name: "Bose QuietComfort Earbuds II",
    price: 24999,
    originalPrice: 27999,
    category: "electronics",
    subcategory: "audio & headphones",
    image: "https://rukminim2.flixcart.com/image/480/640/xif0q/headphone/j/n/n/quietcomfort-earbuds-ii-bose-original-imaghgjqh6bryxe2.jpeg?q=90",
    stock: 28,
    description: "Bose QC Earbuds II — great noise cancelling and sound quality.",
    trending: false
  },
  {
    id: "elec-aud-004",
    name: "JBL Charge 5 (Portable Speaker)",
    price: 11999,
    originalPrice: 13999,
    category: "electronics",
    subcategory: "audio & headphones",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkuh1dUu2ktUrhLrvsROn2inAKQ05EFHah4w&s",
    stock: 45,
    description: "JBL Charge 5 — powerful portable speaker with long battery life.",
    trending: false
  },
  {
    id: "elec-aud-005",
    name: "Sennheiser HD 560S",
    price: 13999,
    originalPrice: 15999,
    category: "electronics",
    subcategory: "audio & headphones",
    image: "https://avstore.in/cdn/shop/files/1.AVStore-Sennheiser-HD-560-S-Front-Angled-View.jpg?v=1727177940",
    stock: 18,
    description: "Sennheiser HD 560S — open-back headphones for accurate listening.",
    trending: false
  },

// category: electronics, subcategory: gamingconsoles
  {
    id: "elec-game-001",
    name: "Sony PlayStation 5 Disc",
    price: 44999,
    originalPrice: 49999,
    category: "electronics",
    subcategory: "gaming consoles",
    image: "https://m.media-amazon.com/images/I/51afJC92cgL._AC_UF894,1000_QL80_.jpg",
    stock: 10,
    description: "PlayStation 5 — next-gen console with immersive gaming experience.",
    trending: true
  },
  {
    id: "elec-game-002",
    name: "Microsoft Xbox Series X",
    price: 43999,
    originalPrice: 47999,
    category: "electronics",
    subcategory: "gaming consoles",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI32XtLnEE62FTfAin2S6GkEt36FrqcDCZZQ&s",
    stock: 12,
    description: "Xbox Series X — powerful console with great game library.",
    trending: true
  },
  {
    id: "elec-game-003",
    name: "Nintendo Switch OLED",
    price: 29999,
    originalPrice: 32999,
    category: "electronics",
    subcategory: "gaming consoles",
    image: "https://rukminim2.flixcart.com/image/480/640/xif0q/gamingconsole/b/e/2/64-switch-oled-premium-handheld-immersive-gaming-experience-original-imahex8rpsqx9cmv.jpeg?q=90",
    stock: 22,
    description: "Nintendo Switch OLED — versatile handheld and docked gaming.",
    trending: false
  },
  {
    id: "elec-game-004",
    name: "Valve Steam Deck (512GB)",
    price: 55999,
    originalPrice: 59999,
    category: "electronics",
    subcategory: "gaming consoles",
    image: "https://media.wired.com/photos/60f088d62310feffcd558d58/3:2/w_2560%2Cc_limit/Gear-Steam-Deck-Valve.jpg",
    stock: 14,
    description: "Steam Deck — portable PC gaming on the go, high performance.",
    trending: false
  },
  {
    id: "elec-game-005",
    name: "Retro Mini Console (Classic)",
    price: 4999,
    originalPrice: 5999,
    category: "electronics",
    subcategory: "gaming consoles",
    image: "https://image.cdn.shpy.in/273060/IMG-20240909-WA0027-1019x1024-1730879847054.jpeg?width=600&format=webp",
    stock: 50,
    description: "Retro Mini Console — classic games bundled, great gift for nostalgia.",
    trending: false
  },

// category: electronics, subcategory: smartwatches
  {
    id: "elec-watch-001",
    name: "Apple Watch Series 9",
    price: 39999,
    originalPrice: 44999,
    category: "electronics",
    subcategory: "smart watches",
    image: "https://m.media-amazon.com/images/I/7162zT9RKRL._AC_UF1000,1000_QL80_.jpg",
    stock: 28,
    description: "Apple Watch Series 9 — accurate health sensors and faster chipset.",
    trending: true
  },
  {
    id: "elec-watch-002",
    name: "Samsung Galaxy Watch6",
    price: 24999,
    originalPrice: 27999,
    category: "electronics",
    subcategory: "smart watches",
    image: "https://m.media-amazon.com/images/I/61hxN-U76dL._AC_UF1000,1000_QL80_.jpg",
    stock: 30,
    description: "Galaxy Watch6 — premium watch with rich health features and LTE option.",
    trending: false
  },
  {
    id: "elec-watch-003",
    name: "Garmin Forerunner 965",
    price: 29999,
    originalPrice: 32999,
    category: "electronics",
    subcategory: "smart watches",
    image: "https://m.media-amazon.com/images/I/81aOPZrZQ2L._AC_UF1000,1000_QL80_.jpg",
    stock: 18,
    description: "Garmin Forerunner 965 — advanced training & GPS for athletes.",
    trending: false
  },
  {
    id: "elec-watch-004",
    name: "Fitbit Sense 2",
    price: 17999,
    originalPrice: 19999,
    category: "electronics",
    subcategory: "smart watches",
    image: "https://m.media-amazon.com/images/I/61o--H+O5+L._AC_UF1000,1000_QL80_.jpg",
    stock: 40,
    description: "Fitbit Sense 2 — health-first smartwatch with stress & sleep tracking.",
    trending: false
  },
  {
    id: "elec-watch-005",
    name: "Amazfit GTR 4",
    price: 9999,
    originalPrice: 11999,
    category: "electronics",
    subcategory: "smart watches",
    image: "https://in.amazfit.com/cdn/shop/files/White_background-1_1024x1024.jpg?v=1724324150",
    stock: 45,
    description: "Amazfit GTR 4 — long battery life and classic watch design.",
    trending: false
  },

// category: electronics, subcategory: accessories
  {
    id: "elec-acc-001",
    name: "Anker 65W USB-C Charger",
    price: 3499,
    originalPrice: 3999,
    category: "electronics",
    subcategory: "accessories",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC39-G8vSM9kB_ssvAPD53vGNVH7vIuAWkIQ&s",
    stock: 120,
    description: "Anker 65W — fast-charging USB-C wall charger for laptops & phones.",
    trending: true
  },
  {
    id: "elec-acc-002",
    name: "Logitech MX Master 3",
    price: 7999,
    originalPrice: 8999,
    category: "electronics",
    subcategory: "accessories",
    image: "https://m.media-amazon.com/images/I/51ilqnM5UKL._AC_UF1000,1000_QL80_.jpg",
    stock: 60,
    description: "Logitech MX Master 3 — ergonomic wireless mouse for productivity.",
    trending: false
  },
  {
    id: "elec-acc-003",
    name: "Samsung EVO Plus 256GB (MicroSD)",
    price: 2499,
    originalPrice: 2999,
    category: "electronics",
    subcategory: "accessories",
    image: "https://m.media-amazon.com/images/I/61Gw7CrPmSL.jpg",
    stock: 200,
    description: "High-speed MicroSD card for cameras, phones and tablets.",
    trending: false
  },
  {
    id: "elec-acc-004",
    name: "USB-C to 3.5mm Audio Adapter",
    price: 499,
    originalPrice: 699,
    category: "electronics",
    subcategory: "accessories",
    image: "https://m.media-amazon.com/images/I/51Ny5LMq1FL._AC_UF1000,1000_QL80_.jpg",
    stock: 300,
    description: "Compact adapter for phones without a headphone jack.",
    trending: false
  },
  {
    id: "elec-acc-005",
    name: "Belkin Wireless Charging Pad",
    price: 1999,
    originalPrice: 2499,
    category: "electronics",
    subcategory: "accessories",
    image: "https://m.media-amazon.com/images/I/41f4LqUZV9L.jpg",
    stock: 150,
    description: "Qi wireless charger for compatible smartphones and earbuds.",
    trending: false
  }
);

// --- Added: Fashion Category (40 Items) ---
// category: fashion, subcategory: mensclothing
productsDB.push(
  {
    id: "fas-men-001",
    name: "Men's Casual Denim Jacket",
    price: 2499,
    originalPrice: 3299,
    category: "fashion",
    subcategory: "men's clothing",
    image: "https://m.media-amazon.com/images/I/51g+JumJl9L._AC_UY1100_.jpg",
    stock: 35,
    description: "Classic denim jacket for casual everyday wear.",
    trending: true
  },
  {
    id: "fas-men-002",
    name: "Men's Slim Fit T-Shirt",
    price: 699,
    originalPrice: 999,
    category: "fashion",
    subcategory: "men's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Slim+Fit+T-Shirt",
    stock: 120,
    description: "Soft cotton slim-fit tee in multiple colors.",
    trending: false
  },
  {
    id: "fas-men-003",
    name: "Men's Formal Shirt",
    price: 1299,
    originalPrice: 1699,
    category: "fashion",
    subcategory: "men's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Formal+Shirt",
    stock: 50,
    description: "Premium cotton formal shirt for office and events.",
    trending: false
  },
  {
    id: "fas-men-004",
    name: "Men's Linen Kurta",
    price: 1599,
    originalPrice: 1999,
    category: "fashion",
    subcategory: "men's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Linen+Kurta",
    stock: 32,
    description: "Soft linen kurta perfect for festive occasions.",
    trending: true
  },
  {
    id: "fas-men-005",
    name: "Men's Track Pants",
    price: 899,
    originalPrice: 1299,
    category: "fashion",
    subcategory: "men's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Track+Pants",
    stock: 70,
    description: "Comfort-fit track pants ideal for sports and workouts.",
    trending: false
  },

// category: fashion, subcategory: women's clothing
  {
    id: "fas-wom-001",
    name: "Women's Floral Maxi Dress",
    price: 1999,
    originalPrice: 2599,
    category: "fashion",
    subcategory: "women's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Floral+Maxi+Dress",
    stock: 48,
    description: "Elegant floral maxi dress for casual outings.",
    trending: true
  },
  {
    id: "fas-wom-002",
    name: "Women's Denim Jeans",
    price: 1599,
    originalPrice: 1999,
    category: "fashion",
    subcategory: "women's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Denim+Jeans",
    stock: 60,
    description: "High-waist comfortable stretch denim.",
    trending: false
  },
  {
    id: "fas-wom-003",
    name: "Women's Embroidered Kurti",
    price: 899,
    originalPrice: 1299,
    category: "fashion",
    subcategory: "women's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Embroidered+Kurti",
    stock: 45,
    description: "Beautifully handcrafted kurti for festive wear.",
    trending: true
  },
  {
    id: "fas-wom-004",
    name: "Women's Woolen Sweater",
    price: 1499,
    originalPrice: 1999,
    category: "fashion",
    subcategory: "women's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Woolen+Sweater",
    stock: 38,
    description: "Soft winter sweater with warm inner lining.",
    trending: false
  },
  {
    id: "fas-wom-005",
    name: "Women's Palazzo Pants",
    price: 799,
    originalPrice: 1199,
    category: "fashion",
    subcategory: "women's clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Palazzo+Pants",
    stock: 55,
    description: "Comfortable and stylish palazzo for everyday wear.",
    trending: false
  },

// category: fashion, subcategory: kids' clothing
  {
    id: "fas-kid-001",
    name: "Kids' Cotton T-Shirt",
    price: 499,
    originalPrice: 699,
    category: "fashion",
    subcategory: "kids' clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Cotton+T-Shirt",
    stock: 100,
    description: "Soft cotton tee for boys and girls.",
    trending: false
  },
  {
    id: "fas-kid-002",
    name: "Kids' Frock Dress",
    price: 899,
    originalPrice: 1199,
    category: "fashion",
    subcategory: "kids' clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Frock+Dress",
    stock: 80,
    description: "Cute printed frock for girls.",
    trending: true
  },
  {
    id: "fas-kid-003",
    name: "Kids' Winter Hoodie",
    price: 1199,
    originalPrice: 1599,
    category: "fashion",
    subcategory: "kids' clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Winter+Hoodie",
    stock: 60,
    description: "Warm hoodie for winter season.",
    trending: false
  },
  {
    id: "fas-kid-004",
    name: "Kids' Shorts Pack",
    price: 699,
    originalPrice: 999,
    category: "fashion",
    subcategory: "kids' clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Shorts+Pack",
    stock: 90,
    description: "Pack of three colorful kids shorts.",
    trending: false
  },
  {
    id: "fas-kid-005",
    name: "Kids' Party Dress",
    price: 1599,
    originalPrice: 1999,
    category: "fashion",
    subcategory: "kids' clothing",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Party+Dress",
    stock: 40,
    description: "Fancy dress perfect for parties.",
    trending: true
  },

// category: fashion, subcategory: footwear
  {
    id: "fas-foot-001",
    name: "Men's Running Shoes",
    price: 2399,
    originalPrice: 2999,
    category: "fashion",
    subcategory: "footwear",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Running+Shoes",
    stock: 45,
    description: "Breathable lightweight running shoes.",
    trending: true
  },
  {
    id: "fas-foot-002",
    name: "Women's Casual Sneakers",
    price: 1999,
    originalPrice: 2499,
    category: "fashion",
    subcategory: "footwear",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Casual+Sneakers",
    stock: 58,
    description: "Comfortable everyday sneakers for women.",
    trending: false
  },
  {
    id: "fas-foot-003",
    name: "Kids' Sports Shoes",
    price: 1499,
    originalPrice: 1899,
    category: "fashion",
    subcategory: "footwear",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Sports+Shoes",
    stock: 75,
    description: "Durable shoes designed for kids' activities.",
    trending: false
  },
  {
    id: "fas-foot-004",
    name: "Women's Heels",
    price: 1599,
    originalPrice: 2199,
    category: "fashion",
    subcategory: "footwear",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Heels",
    stock: 32,
    description: "Elegant heels perfect for events.",
    trending: true
  },
  {
    id: "fas-foot-005",
    name: "Men's Flip Flops",
    price: 399,
    originalPrice: 599,
    category: "fashion",
    subcategory: "footwear",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Flip+Flops",
    stock: 85,
    description: "Soft rubber flip flops for daily comfort.",
    trending: false
  },

// category: fashion, subcategory: fashion accessories
  {
    id: "fas-acc-001",
    name: "Unisex Baseball Cap",
    price: 699,
    originalPrice: 999,
    category: "fashion",
    subcategory: "fashion accessories",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Baseball+Cap",
    stock: 80,
    description: "Cotton cap with adjustable strap.",
    trending: false
  },
  {
    id: "fas-acc-002",
    name: "Women's Sunglasses",
    price: 1299,
    originalPrice: 1799,
    category: "fashion",
    subcategory: "fashion accessories",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Sunglasses",
    stock: 40,
    description: "Stylish UV-protection sunglasses.",
    trending: true
  },
  {
    id: "fas-acc-003",
    name: "Leather Belt",
    price: 899,
    originalPrice: 1299,
    category: "fashion",
    subcategory: "fashion accessories",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Leather+Belt",
    stock: 65,
    description: "Genuine leather belt with metal buckle.",
    trending: false
  },
  {
    id: "fas-acc-004",
    name: "Cotton Scarf",
    price: 499,
    originalPrice: 799,
    category: "fashion",
    subcategory: "fashion accessories",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Cotton+Scarf",
    stock: 55,
    description: "Soft scarf available in multiple prints.",
    trending: false
  },
  {
    id: "fas-acc-005",
    name: "Women's Tote Bag",
    price: 1499,
    originalPrice: 1899,
    category: "fashion",
    subcategory: "fashion accessories",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Tote+Bag",
    stock: 48,
    description: "Large tote bag ideal for daily use.",
    trending: true
  },

// category: fashion, subcategory: watches
  {
    id: "fas-wat-001",
    name: "Men's Leather Strap Watch",
    price: 2599,
    originalPrice: 3299,
    category: "fashion",
    subcategory: "watches",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Leather+Strap+Watch",
    stock: 35,
    description: "Classic analog watch with leather strap.",
    trending: true
  },
  {
    id: "fas-wat-002",
    name: "Women's Rose Gold Watch",
    price: 2999,
    originalPrice: 3599,
    category: "fashion",
    subcategory: "watches",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Rose+Gold+Watch",
    stock: 28,
    description: "Elegant rose-gold timepiece for women.",
    trending: false
  },
  {
    id: "fas-wat-003",
    name: "Sports Digital Watch",
    price: 1299,
    originalPrice: 1699,
    category: "fashion",
    subcategory: "watches",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Sports+Digital+Watch",
    stock: 60,
    description: "Rugged digital watch with multiple features.",
    trending: false
  },
  {
    id: "fas-wat-004",
    name: "Minimalist Wristwatch",
    price: 1499,
    originalPrice: 1899,
    category: "fashion",
    subcategory: "watches",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Minimalist+Wristwatch",
    stock: 42,
    description: "Modern minimalist design with metal strap.",
    trending: true
  },
  {
    id: "fas-wat-005",
    name: "Kids' Cartoon Watch",
    price: 499,
    originalPrice: 699,
    category: "fashion",
    subcategory: "watches",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Kids'+Cartoon+Watch",
    stock: 70,
    description: "Colorful soft-strap watch for kids.",
    trending: false
  },

// category: fashion, subcategory: bags & wallets
  {
    id: "fas-bag-001",
    name: "Leather Men's Wallet",
    price: 799,
    originalPrice: 999,
    category: "fashion",
    subcategory: "bags & wallets",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Leather+Men's+Wallet",
    stock: 90,
    description: "Classic leather wallet with multiple compartments.",
    trending: false
  },
  {
    id: "fas-bag-002",
    name: "Women's Handbag",
    price: 2199,
    originalPrice: 2799,
    category: "fashion",
    subcategory: "bags & wallets",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Handbag",
    stock: 40,
    description: "Elegant handbag perfect for daily use.",
    trending: true
  },
  {
    id: "fas-bag-003",
    name: "Travel Backpack",
    price: 1499,
    originalPrice: 1999,
    category: "fashion",
    subcategory: "bags & wallets",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Travel+Backpack",
    stock: 55,
    description: "Durable backpack for college or travel.",
    trending: false
  },
  {
    id: "fas-bag-004",
    name: "Mini Sling Bag",
    price: 899,
    originalPrice: 1199,
    category: "fashion",
    subcategory: "bags & wallets",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Mini+Sling+Bag",
    stock: 65,
    description: "Trendy sling bag for outings.",
    trending: false
  },
  {
    id: "fas-bag-005",
    name: "Men's Office Bag",
    price: 2499,
    originalPrice: 2899,
    category: "fashion",
    subcategory: "bags & wallets",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Office+Bag",
    stock: 30,
    description: "Professional office laptop bag.",
    trending: true
  },

// category: fashion, subcategory: jewelry
  {
    id: "fas-jew-001",
    name: "Gold Plated Necklace",
    price: 1299,
    originalPrice: 1999,
    category: "fashion",
    subcategory: "jewelry",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Gold+Plated+Necklace",
    stock: 40,
    description: "Elegant gold-plated necklace with intricate design.",
    trending: true
  },
  {
    id: "fas-jew-002",
    name: "Silver Bracelet",
    price: 999,
    originalPrice: 1499,
    category: "fashion",
    subcategory: "jewelry",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Silver+Bracelet",
    stock: 55,
    description: "Minimal stylish silver bracelet.",
    trending: false
  },
  {
    id: "fas-jew-003",
    name: "Women's Earrings Set",
    price: 799,
    originalPrice: 1199,
    category: "fashion",
    subcategory: "jewelry",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Women's+Earrings+Set",
    stock: 70,
    description: "Beautiful earring combo pack.",
    trending: false
  },
  {
    id: "fas-jew-004",
    name: "Pearl Pendant",
    price: 1499,
    originalPrice: 1899,
    category: "fashion",
    subcategory: "jewelry",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Pearl+Pendant",
    stock: 32,
    description: "Elegant pearl pendant for special occasions.",
    trending: true
  },
  {
    id: "fas-jew-005",
    name: "Men's Chain Bracelet",
    price: 899,
    originalPrice: 1299,
    category: "fashion",
    subcategory: "jewelry",
    image: "https://via.placeholder.com/300x200/1a1a2e/ffffff?text=Men's+Chain+Bracelet",
    stock: 44,
    description: "Stylish metal chain bracelet.",
    trending: false
  }
);

    // Initialize sample user data
    if (usersDB.length === 0) {
        usersDB = [
            {
                id: 'u1',
                name: 'John Doe',
                email: 'john.doe@example.com',
                password: 'password123', // In a real app, this would be hashed
                phone: '+91 9876543210',
                dob: '1990-01-01',
                bio: 'Passionate shopper and tech enthusiast.'
            }
        ];
        localStorage.setItem('usersDB', JSON.stringify(usersDB));
    }
    
    // Initialize sample addresses
    if (addressesDB.length === 0) {
        addressesDB = [
            {
                id: 'a1',
                userId: 'u1',
                name: 'Home',
                street: '123 Shopping Street',
                city: 'Mumbai',
                state: 'Maharashtra',
                pincode: '400001',
                phone: '+91 9876543210',
                isDefault: true
            }
        ];
        localStorage.setItem('addressesDB', JSON.stringify(addressesDB));
    }
    
    // Initialize sample payment methods
    if (paymentMethodsDB.length === 0) {
        paymentMethodsDB = [
            {
                id: 'pm1',
                userId: 'u1',
                type: 'credit-card',
                name: 'John Doe',
                cardNumber: '**** **** **** 1234',
                expiry: '12/25',
                isDefault: true
            }
        ];
        localStorage.setItem('paymentMethodsDB', JSON.stringify(paymentMethodsDB));
    }
}

// --- UI RENDERING ---
function renderHeader() {
    const header = document.getElementById('main-header');
    if (!header) return;
    
    const cartItemCount = cartDB.reduce((total, item) => total + item.quantity, 0);
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
    
    header.innerHTML = `
        <div class="header-content container">
            <a href="index.html" class="logo">
                <i class="fas fa-shopping-bag"></i>
                MegaCart
            </a>
            <nav>
                <ul class="nav-links">
                    <li><a href="index.html">Home</a></li>
                    <li class="shop-menu-item">
                        <a href="shop.html">Shop</a>
                        <!-- Enhanced Mega Menu -->
                        <div class="mega-menu" id="mega-menu">
                            <!-- Search Bar -->
                            <div class="mega-menu-search">
                                <div class="mega-menu-search-bar">
                                    <input type="text" id="mega-menu-search-input" placeholder="Search for products...">
                                    <button id="mega-menu-search-btn"><i class="fas fa-search"></i></button>
                                </div>
                            </div>
                            
                            <div class="mega-menu-content">
                                <!-- Categories will be dynamically inserted here -->
                                ${categoriesDB.map(category => `
                                    <div class="mega-menu-column" data-category="${category.name.toLowerCase()}">
                                        <h3><i class="${category.icon}"></i> ${category.name}</h3>
                                        <ul>
                                            ${(SUBCATEGORIES[category.name.toLowerCase()] || []).map(sub => `
                                                <li><a href="shop.html?category=${category.name.toLowerCase()}&subcategory=${sub.toLowerCase().replace(/[^a-z0-9]/g, '')}">${sub}</a></li>
                                            `).join('')}
                                        </ul>
                                        
                                        <!-- Product Preview Panel -->
                                        <div class="mega-menu-product-preview" id="preview-${category.name.toLowerCase()}">
                                            <h4>Featured ${category.name} Products</h4>
                                            <div class="mega-menu-products">
                                                <!-- Products will be dynamically inserted here -->
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                                
                                <!-- Trending Products Section -->
                                <div class="mega-menu-trending">
                                    <h3><i class="fas fa-fire"></i> Trending Products</h3>
                                    <div class="mega-menu-trending-products" id="mega-menu-trending-products">
                                        <!-- Trending products will be inserted here -->
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </nav>
            <div class="header-actions">
                <div class="theme-switch-wrapper">
                    <label class="theme-switch">
                        <input type="checkbox" id="dark-mode-toggle">
                        <span class="slider"></span>
                    </label>
                </div>
                ${isLoggedIn ? 
                    `<a href="user-profile.html" class="user-profile-link">
                        <i class="fas fa-user-circle"></i>
                        <span>${currentUser.name || 'Profile'}</span>
                    </a>` :
                    `<a href="user-login.html" class="btn btn-secondary">Login</a>`
                }
                ${isAdminLoggedIn ? 
                    `<a href="admin-dashboard.html" class="btn btn-primary">Admin Dashboard</a>` : ''
                }
                <a href="cart.html" class="cart-icon">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="cart-count">${cartItemCount}</span>
                </a>
                ${isAdminLoggedIn ? `<a href="admin-logout.html" class="btn btn-secondary">Logout</a>` : ''}
            </div>
        </div>
    `;
    
    // Setup enhanced mega menu
    setupEnhancedMegaMenu();
}

function renderFooter() {
    const footer = document.getElementById('main-footer');
    if (!footer) return;
    footer.innerHTML = `
        <div class="container">
            <div class="footer-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">FAQ</a>
            </div>
            <div class="social-icons">
                <a href="#"><i class="fab fa-facebook"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
            </div>
            <p>&copy; ${new Date().getFullYear()} MegaCart. All Rights Reserved.</p>
        </div>
    `;
}

// --- EVENT LISTENERS ---
function setupGlobalEventListeners() {
    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', () => {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });
    }
    
    // Contact form on home page
    const homeContactForm = document.getElementById('home-contact-form');
    if (homeContactForm) {
        homeContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Your message has been sent. We will get back to you soon!', 'success');
            homeContactForm.reset();
        });
    }
}

function setupEnhancedMegaMenu() {
    const shopMenuItem = document.querySelector('.shop-menu-item');
    const megaMenu = document.getElementById('mega-menu');
    
    if (!shopMenuItem || !megaMenu) return;
    
    // Show mega menu on hover
    shopMenuItem.addEventListener('mouseenter', () => {
        megaMenu.classList.add('active');
        
        // Populate trending products
        const trendingContainer = document.getElementById('mega-menu-trending-products');
        if (trendingContainer) {
            const trendingProducts = productsDB.filter(p => p.trending).slice(0, 6);
            trendingContainer.innerHTML = trendingProducts.map(product => `
                <div class="mega-menu-trending-product">
                    <a href="product.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}">
                        <h4>${product.name}</h4>
                        <p class="price">${formatINR(product.price)}</p>
                    </a>
                </div>
            `).join('');
        }
    });
    
    // Hide mega menu when leaving
    const header = document.getElementById('main-header');
    header.addEventListener('mouseleave', () => {
        megaMenu.classList.remove('active');
    });
    
    // Setup category and subcategory hover effects
    const categoryColumns = document.querySelectorAll('.mega-menu-column');
    
    categoryColumns.forEach((column, index) => {
        const category = column.getAttribute('data-category');
        const previewPanel = document.getElementById(`preview-${category}`);
        const subcategoryLinks = column.querySelectorAll('ul li a');
        
        // Show product preview on category hover
        column.addEventListener('mouseenter', () => {
            if (previewPanel) {
                // Get products for this category
                const categoryProducts = productsDB.filter(p => p.category === category).slice(0, 4);
                
                if (categoryProducts.length > 0) {
                    previewPanel.querySelector('h4').textContent = `Featured ${category.charAt(0).toUpperCase() + category.slice(1)} Products`;
                    
                    previewPanel.querySelector('.mega-menu-products').innerHTML = categoryProducts.map(product => `
                        <div class="mega-menu-product">
                            <a href="product.html?id=${product.id}">
                                <img src="${product.image}" alt="${product.name}">
                                <h4>${product.name}</h4>
                                <p class="price">${formatINR(product.price)}</p>
                                <button class="btn btn-primary view-btn">View Product</button>
                            </a>
                        </div>
                    `).join('');
                    
                    previewPanel.classList.add('active');
                }
            }
        });
        
        column.addEventListener('mouseleave', () => {
            if (previewPanel) {
                previewPanel.classList.remove('active');
            }
        });
        
        // Enhanced subcategory hover with specific product previews
        subcategoryLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                if (previewPanel) {
                    // Extract subcategory from link
                    const href = link.getAttribute('href');
                    const url = new URL(href, window.location.origin);
                    const subcategory = url.searchParams.get('subcategory');
                    
                    if (subcategory) {
                        // Get products for this specific subcategory
                        const subcategoryProducts = productsDB.filter(p => 
                            p.category === category && p.subcategory === subcategory
                        ).slice(0, 4);
                        
                        if (subcategoryProducts.length > 0) {
                            previewPanel.querySelector('h4').textContent = `Featured ${link.textContent}`;
                            
                            previewPanel.querySelector('.mega-menu-products').innerHTML = subcategoryProducts.map(product => `
                                <div class="mega-menu-product">
                                    <a href="product.html?id=${product.id}">
                                        <img src="${product.image}" alt="${product.name}">
                                        <h4>${product.name}</h4>
                                        <p class="price">${formatINR(product.price)}</p>
                                        <button class="btn btn-primary view-btn">View Product</button>
                                    </a>
                                </div>
                            `).join('');
                            
                            previewPanel.classList.add('active');
                        }
                    }
                }
            });
        });
    });
    
    // Mobile menu handling
    if (window.innerWidth <= 768) {
        // Convert hover events to click/tap events for mobile
        categoryColumns.forEach(column => {
            const categoryHeader = column.querySelector('h3');
            
            categoryHeader.addEventListener('click', (e) => {
                e.preventDefault();
                column.classList.toggle('active');
            });
        });
        
        // Handle mega menu search
        const searchBtn = document.getElementById('mega-menu-search-btn');
        const searchInput = document.getElementById('mega-menu-search-input');
        
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', () => {
                const query = searchInput.value.toLowerCase();
                if (query) {
                    window.location.href = `shop.html?search=${query}`;
                }
            });
            
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = searchInput.value.toLowerCase();
                    if (query) {
                        window.location.href = `shop.html?search=${query}`;
                    }
                }
            });
        }
    }
}

// --- UTILITY FUNCTIONS ---
function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => container.removeChild(toast), 300);
    }, 3000);
}

function generateOrderId() {
    return 'ORD' + Date.now();
}

function isAdmin() {
    return localStorage.getItem('isAdminLoggedIn') === 'true';
}

function isLoggedIn() {
    return localStorage.getItem('userLoggedIn') === 'true';
}

function getProductIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// --- CART FUNCTIONALITY ---
function addToCart(productId, quantity = 1) {
    const product = productsDB.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartDB.find(item => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cartDB.push({ productId, quantity });
    }
    localStorage.setItem('cartDB', JSON.stringify(cartDB));
    showToast(`${product.name} added to cart!`);
    renderHeader(); // Update cart count
}

function updateCart(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cartDB.find(item => item.productId === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cartDB', JSON.stringify(cartDB));
    }
}

function removeFromCart(productId) {
    cartDB = cartDB.filter(item => item.productId !== productId);
    localStorage.setItem('cartDB', JSON.stringify(cartDB));
    showToast('Item removed from cart.');
    renderHeader(); // Update cart count
}

function calculateCartTotals() {
    let itemTotal = 0;
    let totalItems = 0;
    cartDB.forEach(item => {
        const product = productsDB.find(p => p.id === item.productId);
        if (product) {
            itemTotal += product.price * item.quantity;
            totalItems += item.quantity;
        }
    });
    const discount = itemTotal > 1000 ? 100 : 0; // Simple discount logic
    const delivery = itemTotal > 500 ? 0 : 50;
    const subtotal = itemTotal - discount + delivery;
    const gst = Math.round(subtotal * 0.18);
    const grandTotal = subtotal + gst;

    return { itemTotal, discount, delivery, gst, grandTotal, totalItems };
}

// --- WISHLIST FUNCTIONALITY ---
function addToWishlist(productId) {
    const product = productsDB.find(p => p.id === productId);
    if (!product) return;
    
    if (wishlistDB.includes(productId)) {
        showToast('Product is already in your wishlist!', 'warning');
        return;
    }
    
    wishlistDB.push(productId);
    localStorage.setItem('wishlistDB', JSON.stringify(wishlistDB));
    showToast(`${product.name} added to wishlist!`);
}

function removeFromWishlist(productId) {
    wishlistDB = wishlistDB.filter(id => id !== productId);
    localStorage.setItem('wishlistDB', JSON.stringify(wishlistDB));
    showToast('Product removed from wishlist.');
}

// --- PAGE INITIALIZERS ---

// HOME PAGE
function initHomePage() {
    // Render Categories with hover effect
    const categoriesContainer = document.getElementById('categories-container');
    categoriesContainer.innerHTML = categoriesDB.map(cat => {
        const categoryProducts = productsDB.filter(p => p.category === cat.name.toLowerCase()).slice(0, 3);
        return `
            <div class="category-card" data-category="${cat.name.toLowerCase()}">
                <i class="${cat.icon}"></i>
                <h3>${cat.name}</h3>
                <div class="category-preview">
                    ${categoryProducts.map(p => `
                        <img src="${p.image}" alt="${p.name}">
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
    
    // Add click event to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            window.location.href = `shop.html?category=${category}`;
        });
    });

    // Render Bestsellers
    const bestsellersContainer = document.getElementById('bestsellers-container');
    const bestsellers = productsDB.slice(0, 6);
    bestsellersContainer.innerHTML = renderProductGrid(bestsellers);

    // Flash Sale Countdown
    startCountdown('countdown-timer', 2, 45, 30);
}

function renderProductGrid(products) {
    if (products.length === 0) {
        return `<p>No products found.</p>`;
    }
    return products.map(product => {
        const isInWishlist = wishlistDB.includes(product.id);
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-card-body">
                    <h3 class="product-card-title">${product.name}</h3>
                    <p class="product-card-price">${formatINR(product.price)} <small style="text-decoration: line-through; color: var(--text-light);">${formatINR(product.originalPrice)}</small></p>
                    <div class="product-card-actions">
                        <button class="btn btn-primary" onclick="addToCart('${product.id}')">Add to Cart</button>
                        <a href="product.html?id=${product.id}" class="btn btn-secondary">View</a>
                        <button class="btn btn-secondary wishlist-btn" onclick="toggleWishlist('${product.id}')" title="${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}">
                            <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function toggleWishlist(productId) {
    if (wishlistDB.includes(productId)) {
        removeFromWishlist(productId);
    } else {
        addToWishlist(productId);
    }
    
    // Refresh product grid if it exists
    const productsGrid = document.getElementById('products-grid-container');
    if (productsGrid) {
        const filteredProducts = getFilteredProducts();
        productsGrid.innerHTML = renderProductGrid(filteredProducts);
    }
    
    // Refresh wishlist grid if it exists
    const wishlistGrid = document.getElementById('wishlist-products-grid');
    if (wishlistGrid) {
        const wishlistProducts = productsDB.filter(p => wishlistDB.includes(p.id));
        wishlistGrid.innerHTML = renderProductGrid(wishlistProducts);
    }
}

function startCountdown(elementId, hours, minutes, seconds) {
    const timerElement = document.getElementById(elementId);
    let totalSeconds = hours * 3600 + minutes * 60 + seconds;

    const interval = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(interval);
            timerElement.textContent = "SALE ENDED";
            return;
        }
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        timerElement.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        totalSeconds--;
    }, 1000);
}

// SHOP PAGE
function initShopPage() {
    const params = new URLSearchParams(window.location.search);
    let filteredProducts = [...productsDB];

    // Apply initial filter from URL or sessionStorage
    const urlCategory = params.get('category');
    const urlSubcategory = params.get('subcategory');
    const urlSearch = params.get('search');
    const sessionCategory = sessionStorage.getItem('filterCategory');
    const sessionSubcategory = sessionStorage.getItem('filterSubcategory');
    
    const category = urlCategory || sessionCategory;
    const subcategory = urlSubcategory || sessionSubcategory;
    const search = urlSearch;
    
    // Clear session filters after using them
    sessionStorage.removeItem('filterCategory');
    sessionStorage.removeItem('filterSubcategory');
    
    if (category) {
        document.getElementById('category-filter').value = category;
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    if (subcategory) {
        // Update subcategory filter
        updateSubcategoryFilter(category);
        document.getElementById('subcategory-filter').value = subcategory;
        filteredProducts = filteredProducts.filter(p => p.subcategory === subcategory);
    }
    
    if (search) {
        document.getElementById('search-input').value = search;
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(search.toLowerCase()) || 
            p.category.toLowerCase().includes(search.toLowerCase())
        );
    }

    const renderProducts = () => {
        const gridContainer = document.getElementById('products-grid-container');
        gridContainer.innerHTML = renderProductGrid(filteredProducts);
        document.getElementById('no-results-message').style.display = filteredProducts.length === 0 ? 'block' : 'none';
    };

    // Populate category filter
    const categoryFilter = document.getElementById('category-filter');
    categoryFilter.innerHTML = '<option value="">All Categories</option>' +
        categoriesDB.map(cat => `<option value="${cat.name.toLowerCase()}">${cat.name}</option>`).join('');

    // Event Listeners
    document.getElementById('apply-filters-btn').addEventListener('click', () => {
        const category = categoryFilter.value;
        const subcategory = document.getElementById('subcategory-filter').value;
        const maxPrice = parseInt(document.getElementById('price-range').value);
        const inStock = document.getElementById('in-stock-filter').checked;

        filteredProducts = productsDB.filter(p => {
            return (!category || p.category === category) &&
                   (!subcategory || p.subcategory === subcategory) &&
                   p.price <= maxPrice &&
                   (!inStock || p.stock > 0);
        });
        renderProducts();
    });

    document.getElementById('sort-options').addEventListener('change', (e) => {
        const sortBy = e.target.value;
        switch (sortBy) {
            case 'price-low-high': filteredProducts.sort((a, b) => a.price - b.price); break;
            case 'price-high-low': filteredProducts.sort((a, b) => b.price - a.price); break;
            case 'name-asc': filteredProducts.sort((a, b) => a.name.localeCompare(b.name)); break;
            case 'newest': filteredProducts.sort((a, b) => b.id.localeCompare(a.id)); break; // Simple ID-based sort
        }
        renderProducts();
    });
    
    document.getElementById('search-btn').addEventListener('click', () => {
        const query = document.getElementById('search-input').value.toLowerCase();
        filteredProducts = productsDB.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );
        renderProducts();
    });
    
    // Update price value display
    document.getElementById('price-range').addEventListener('input', (e) => {
        document.getElementById('price-value').textContent = e.target.value;
    });
    
    // Update subcategory filter when category changes
    categoryFilter.addEventListener('change', () => {
        updateSubcategoryFilter(categoryFilter.value);
    });

    renderProducts();
}

function updateSubcategoryFilter(category) {
    const subcategoryFilter = document.getElementById('subcategory-filter');
    if (!subcategoryFilter) return;
    
    if (category && SUBCATEGORIES[category]) {
        subcategoryFilter.innerHTML = '<option value="">All Subcategories</option>' +
            SUBCATEGORIES[category].map(sub => `<option value="${sub.toLowerCase().replace(/[^a-z0-9]/g, '')}">${sub}</option>`).join('');
    } else {
        subcategoryFilter.innerHTML = '<option value="">All Subcategories</option>';
    }
}

function getFilteredProducts() {
    const categoryFilter = document.getElementById('category-filter');
    const subcategoryFilter = document.getElementById('subcategory-filter');
    const maxPrice = parseInt(document.getElementById('price-range').value);
    const inStock = document.getElementById('in-stock-filter').checked;
    
    let filtered = [...productsDB];
    
    if (categoryFilter && categoryFilter.value) {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }
    
    if (subcategoryFilter && subcategoryFilter.value) {
        filtered = filtered.filter(p => p.subcategory === subcategoryFilter.value);
    }
    
    filtered = filtered.filter(p => p.price <= maxPrice);
    
    if (inStock) {
        filtered = filtered.filter(p => p.stock > 0);
    }
    
    return filtered;
}

// PRODUCT PAGE
function initProductPage() {
    const container = document.getElementById('product-page-container');
    const productId = getProductIdFromURL();
    const product = productsDB.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = `<h1>Product Not Found</h1><p>The product you are looking for does not exist.</p>`;
        return;
    }
    
    // Add to recently viewed
    if (!recentlyViewed.includes(productId)) {
        recentlyViewed.unshift(productId);
        if (recentlyViewed.length > 5) recentlyViewed.pop(); // Keep only 5
        localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
    }

    const isInWishlist = wishlistDB.includes(productId);
    
    container.innerHTML = `
        <div class="product-image-gallery">
            <img src="${product.image}" alt="${product.name}" class="main-image" id="main-product-image">
            <div class="thumbnail-list">
                <!-- For simplicity, using the same image for all thumbnails -->
                ${[1,2,3,4].map(i => `<img src="${product.image}" alt="Thumbnail ${i}" class="thumbnail ${i===1 ? 'active' : ''}" onclick="changeMainImage('${product.image}', this)">`).join('')}
            </div>
        </div>
        <div class="product-details">
            <h1 class="product-title">${product.name}</h1>
            <div class="product-rating">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="far fa-star"></i> (4.0 / 5)
            </div>
            <p class="product-price">${formatINR(product.price)} <small style="text-decoration: line-through; color: var(--text-light);">${formatINR(product.originalPrice)}</small></p>
            <p>${product.description}</p>
            <p><strong>Availability:</strong> ${product.stock > 0 ? `<span style="color: var(--success-color);">In Stock (${product.stock} left)</span>` : '<span style="color: var(--danger-color);">Out of Stock</span>'}</p>
            <ul class="product-offers">
                <li>Bank Discount: 10% off on HDFC Cards</li>
                <li>Free Delivery on orders above ₹500</li>
                <li>Cashback: Get ₹150 MegaCash</li>
            </ul>
            <div class="quantity-selector">
                <button onclick="changeQuantity(-1)">-</button>
                <input type="number" id="product-quantity" value="1" min="1" max="${product.stock}">
                <button onclick="changeQuantity(1)">+</button>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="handleAddToCart('${product.id}')">Add to Cart</button>
                <button class="btn btn-secondary wishlist-btn" onclick="toggleWishlist('${product.id}')" title="${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}">
                    <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
        </div>
    `;

    // Add related products section
    const relatedProducts = productsDB.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    container.innerHTML += `
        <section class="related-products section" style="grid-column: 1 / -1; width: 100%;">
            <h2 class="section-title">Related Products</h2>
            <div class="products-grid">
                ${renderProductGrid(relatedProducts)}
            </div>
        </section>
    `;
}

function changeMainImage(src, thumbnailElement) {
    document.getElementById('main-product-image').src = src;
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    thumbnailElement.classList.add('active');
}

function changeQuantity(delta) {
    const qtyInput = document.getElementById('product-quantity');
    let newQty = parseInt(qtyInput.value) + delta;
    if (newQty < 1) newQty = 1;
    if (newQty > parseInt(qtyInput.max)) newQty = parseInt(qtyInput.max);
    qtyInput.value = newQty;
}

function handleAddToCart(productId) {
    const quantity = parseInt(document.getElementById('product-quantity').value);
    addToCart(productId, quantity);
}

// CART PAGE
function initCartPage() {
    const container = document.getElementById('cart-items-container');
    const totals = calculateCartTotals();

    if (cartDB.length === 0) {
        container.innerHTML = `
            <h2>Your cart is empty.</h2>
            <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
        `;
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    }

    container.innerHTML = cartDB.map(item => {
        const product = productsDB.find(p => p.id === item.productId);
        if (!product) return ''; // Handle case where product might be deleted
        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${product.name}</h3>
                    <p class="cart-item-price">${formatINR(product.price)}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button onclick="updateCart('${product.id}', ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" min="1" onchange="updateCart('${product.id}', parseInt(this.value))">
                        <button onclick="updateCart('${product.id}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="btn btn-danger" onclick="removeFromCart('${product.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    }).join('');

    // Update summary
    document.getElementById('summary-item-total').textContent = formatINR(totals.itemTotal);
    document.getElementById('summary-discount').textContent = `- ${formatINR(totals.discount)}`;
    document.getElementById('summary-delivery').textContent = totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery);
    document.getElementById('summary-gst').textContent = formatINR(totals.gst);
    document.getElementById('summary-grand-total').textContent = formatINR(totals.grandTotal);
}

// CHECKOUT PAGE
function initCheckoutPage() {
    const totals = calculateCartTotals();
    if (totals.totalItems === 0) {
        window.location.href = 'cart.html';
        return;
    }

    // Populate Order Overview
    const overviewContainer = document.getElementById('order-overview-items');
    overviewContainer.innerHTML = cartDB.map(item => {
        const product = productsDB.find(p => p.id === item.productId);
        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-details">
                    <h4>${product.name}</h4>
                    <p>Qty: ${item.quantity} x ${formatINR(product.price)}</p>
                </div>
            </div>
        `;
    }).join('');
    document.getElementById('overview-grand-total').textContent = formatINR(totals.grandTotal);

    // Set delivery date (e.g., 5 days from now)
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5);
    document.getElementById('delivery-date').textContent = deliveryDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Form submission
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        placeOrder();
    });

    // Pincode check
    document.getElementById('check-pincode-btn').addEventListener('click', () => {
        const pincode = document.getElementById('pincode').value;
        const statusEl = document.getElementById('pincode-status');
        // Simple simulation
        if (/^[1-9][0-9]{5}$/.test(pincode)) {
            statusEl.textContent = '✅ Service available at this pincode.';
            statusEl.style.color = 'var(--success-color)';
        } else {
            statusEl.textContent = '❌ Invalid pincode or service not available.';
            statusEl.style.color = 'var(--danger-color)';
        }
    });
}

function placeOrder() {
    const totals = calculateCartTotals();
    const order = {
        orderId: generateOrderId(),
        customerInfo: {
            name: document.getElementById('full-name').value,
            email: document.getElementById('email').value,
            mobile: document.getElementById('mobile').value,
            address: `${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('state').value} - ${document.getElementById('pincode').value}`
        },
        items: cartDB.map(item => {
            const product = productsDB.find(p => p.id === item.productId);
            return { ...item, price: product.price, name: product.name };
        }),
        totalAmount: totals.grandTotal,
        status: 'processing',
        orderDate: new Date().toISOString(),
        paymentMethod: document.querySelector('input[name="payment"]:checked').value
    };

    ordersDB.push(order);
    localStorage.setItem('ordersDB', JSON.stringify(ordersDB));

    // Clear cart
    cartDB = [];
    localStorage.setItem('cartDB', JSON.stringify(cartDB));
    renderHeader(); // Update cart count

    // Redirect to success page
    window.location.href = `order-success.html?id=${order.orderId}`;
}

// ORDER SUCCESS PAGE
function initOrderSuccessPage() {
    const orderId = new URLSearchParams(window.location.search).get('id');
    if (orderId) {
        document.getElementById('order-id-display').textContent = orderId;
    }

    // Set delivery date (e.g., 5 days from now)
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5);
    document.getElementById('delivery-date-display').textContent = deliveryDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Show surprise coupon after a delay
    setTimeout(() => {
        const couponSection = document.getElementById('surprise-coupon');
        const couponCode = 'MEGA' + Math.random().toString(36).substring(2, 6).toUpperCase();
        document.getElementById('coupon-code-text').textContent = couponCode;
        couponSection.style.display = 'block';
    }, 2000);

    // Event Listeners
    document.getElementById('track-order-btn').addEventListener('click', () => {
        window.location.href = `order-tracking.html?id=${orderId}`;
    });

    document.getElementById('copy-coupon-btn').addEventListener('click', () => {
        const couponText = document.getElementById('coupon-code-text').textContent;
        navigator.clipboard.writeText(couponText).then(() => {
            showToast('Coupon code copied!');
        });
    });
}

// ADMIN LOGIN PAGE
function initAdminLoginPage() {
    const loginForm = document.getElementById('admin-login-form');
    const errorMessage = document.getElementById('admin-login-error-message');
    const togglePassword = document.getElementById('toggle-admin-password');
    const passwordInput = document.getElementById('admin-password');
    const eyes = document.querySelectorAll('.eye');

    // Eye following cursor effect
    document.addEventListener('mousemove', (e) => {
        eyes.forEach((eye) => {
            const rect = eye.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width / 2;
            const eyeCenterY = rect.top + rect.height / 2;
            
            const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
            const distance = Math.min(15, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 10);
            
            const pupilX = Math.cos(angle) * distance;
            const pupilY = Math.sin(angle) * distance;
            
            const pupil = eye.querySelector('.pupil');
            pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
        });
    });

    togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.classList.toggle('fa-eye');
        togglePassword.classList.toggle('fa-eye-slash');
        
        // Close eyes when password is visible
        if (type === 'text') {
            eyes.forEach(eye => eye.classList.add('closed'));
        } else {
            eyes.forEach(eye => eye.classList.remove('closed'));
        }
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-password').value;

        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            localStorage.setItem('isAdminLoggedIn', 'true');
            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'admin-dashboard.html';
            }, 1500);
        } else {
            errorMessage.textContent = 'Invalid email or password.';
        }
    });
    
    // Forgot password
    document.getElementById('admin-forgot-password').addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Password reset link has been sent to your email.', 'success');
    });
}

// USER LOGIN PAGE
function initUserLoginPage() {
    // Eye following cursor effect
    const eyes = document.querySelectorAll('.eye');
    
    document.addEventListener('mousemove', (e) => {
        eyes.forEach((eye) => {
            const rect = eye.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width / 2;
            const eyeCenterY = rect.top + rect.height / 2;
            
            const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
            const distance = Math.min(15, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 10);
            
            const pupilX = Math.cos(angle) * distance;
            const pupilY = Math.sin(angle) * distance;
            
            const pupil = eye.querySelector('.pupil');
            pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
        });
    });
    
    // Password visibility toggles
    const toggleLoginPassword = document.getElementById('toggle-login-password');
    const toggleSignupPassword = document.getElementById('toggle-signup-password');
    const toggleConfirmPassword = document.getElementById('toggle-confirm-password');
    const loginPasswordInput = document.getElementById('login-password');
    const signupPasswordInput = document.getElementById('signup-password');
    const confirmPasswordInput = document.getElementById('signup-confirm-password');
    
    // Toggle password visibility for login
    toggleLoginPassword.addEventListener('click', () => {
        const type = loginPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        loginPasswordInput.setAttribute('type', type);
        toggleLoginPassword.classList.toggle('fa-eye');
        toggleLoginPassword.classList.toggle('fa-eye-slash');
        
        // Close eyes when password is visible
        if (type === 'text') {
            eyes.forEach(eye => eye.classList.add('closed'));
        } else {
            eyes.forEach(eye => eye.classList.remove('closed'));
        }
    });
    
    // Toggle password visibility for signup
    toggleSignupPassword.addEventListener('click', () => {
        const type = signupPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        signupPasswordInput.setAttribute('type', type);
        toggleSignupPassword.classList.toggle('fa-eye');
        toggleSignupPassword.classList.toggle('fa-eye-slash');
        
        // Close eyes when password is visible
        if (type === 'text') {
            eyes.forEach(eye => eye.classList.add('closed'));
        } else {
            eyes.forEach(eye => eye.classList.remove('closed'));
        }
    });
    
    // Toggle password visibility for confirm password
    toggleConfirmPassword.addEventListener('click', () => {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        toggleConfirmPassword.classList.toggle('fa-eye');
        toggleConfirmPassword.classList.toggle('fa-eye-slash');
        
        // Close eyes when password is visible
        if (type === 'text') {
            eyes.forEach(eye => eye.classList.add('closed'));
        } else {
            eyes.forEach(eye => eye.classList.remove('closed'));
        }
    });
    
    // Tab switching
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form-container');
    
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            // Update active tab
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding form
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tabName}-form`) {
                    form.classList.add('active');
                }
            });
        });
    });
    
    // Login form submission
    document.getElementById('user-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const rememberMe = document.getElementById('remember-me').checked;
        const errorMessage = document.getElementById('login-error-message');
        
        // Find user in database
        const user = usersDB.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Set login state
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            if (rememberMe) {
                localStorage.setItem('rememberUser', 'true');
            }
            
            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'user-profile.html';
            }, 1500);
        } else {
            errorMessage.textContent = 'Invalid email or password.';
        }
    });
    
    // Signup form submission
    document.getElementById('user-signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;
        const agreeTerms = document.getElementById('agree-terms').checked;
        const errorMessage = document.getElementById('signup-error-message');
        
        // Validation
        if (password !== confirmPassword) {
            errorMessage.textContent = 'Passwords do not match.';
            return;
        }
        
        if (!agreeTerms) {
            errorMessage.textContent = 'You must agree to the Terms & Conditions.';
            return;
        }
        
        // Check if user already exists
        if (usersDB.some(u => u.email === email)) {
            errorMessage.textContent = 'An account with this email already exists.';
            return;
        }
        
        // Create new user
        const newUser = {
            id: 'u' + Date.now(),
            name,
            email,
            password, // In a real app, this would be hashed
            phone: '',
            dob: '',
            bio: ''
        };
        
        usersDB.push(newUser);
        localStorage.setItem('usersDB', JSON.stringify(usersDB));
        
        // Auto-login after signup
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        showToast('Account created successfully! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'user-profile.html';
        }, 1500);
    });
    
    // Forgot password
    document.getElementById('forgot-password').addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Password reset link has been sent to your email.', 'success');
    });
}

// USER PROFILE PAGE
function initUserProfilePage() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser || !isLoggedIn()) {
        window.location.href = 'user-login.html';
        return;
    }
    
    // Display user info in sidebar
    document.getElementById('user-name-display').textContent = currentUser.name;
    document.getElementById('user-email-display').textContent = currentUser.email;
    
    // Populate personal info form
    document.getElementById('profile-name').value = currentUser.name;
    document.getElementById('profile-email').value = currentUser.email;
    document.getElementById('profile-phone').value = currentUser.phone || '';
    document.getElementById('profile-dob').value = currentUser.dob || '';
    document.getElementById('profile-bio').value = currentUser.bio || '';
    
    // Setup menu navigation
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.profile-section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = item.getAttribute('data-section');
            
            // Update active menu item
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Show corresponding section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === sectionId) {
                    section.classList.add('active');
                    
                    // Initialize section-specific content
                    if (sectionId === 'orders') {
                        renderUserOrders();
                    } else if (sectionId === 'addresses') {
                        renderUserAddresses();
                    } else if (sectionId === 'payment') {
                        renderPaymentMethods();
                    } else if (sectionId === 'wishlist') {
                        renderWishlist();
                    } else if (sectionId === 'tracking') {
                        initOrderTrackingSection();
                    } else if (sectionId === 'about') {
                        // About section is already in HTML
                    } else if (sectionId === 'contact') {
                        // Contact section is already in HTML
                    }
                }
            });
        });
    });
    
    // Personal info form submission
    document.getElementById('personal-info-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Update user data
        currentUser.name = document.getElementById('profile-name').value;
        currentUser.email = document.getElementById('profile-email').value;
        currentUser.phone = document.getElementById('profile-phone').value;
        currentUser.dob = document.getElementById('profile-dob').value;
        currentUser.bio = document.getElementById('profile-bio').value;
        
        // Update in database
        const userIndex = usersDB.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            usersDB[userIndex] = currentUser;
            localStorage.setItem('usersDB', JSON.stringify(usersDB));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
        
        // Update display in sidebar
        document.getElementById('user-name-display').textContent = currentUser.name;
        document.getElementById('user-email-display').textContent = currentUser.email;
        
        showToast('Profile updated successfully!');
    });
    
    // Logout functionality
    document.getElementById('logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        
        localStorage.removeItem('userLoggedIn');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('rememberUser');
        
        showToast('Logged out successfully!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
    
    // Contact form submission
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Your message has been sent. We will get back to you soon!', 'success');
        document.getElementById('contact-form').reset();
    });
}

function renderUserOrders() {
    const ordersTableBody = document.getElementById('user-orders-table-body');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Get user's orders
    const userOrders = ordersDB.filter(order => order.customerInfo.email === currentUser.email);
    
    if (userOrders.length === 0) {
        ordersTableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">You have no orders yet.</td></tr>';
        return;
    }
    
    ordersTableBody.innerHTML = userOrders.map(order => `
        <tr>
            <td>${order.orderId}</td>
            <td>${new Date(order.orderDate).toLocaleDateString('en-IN')}</td>
            <td>${order.items.length}</td>
            <td>${formatINR(order.totalAmount)}</td>
            <td><span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
            <td class="table-actions">
                <button class="btn btn-secondary" onclick="viewOrderDetails('${order.orderId}')">View</button>
            </td>
        </tr>
    `).join('');
}

function renderUserAddresses() {
    const addressList = document.getElementById('address-list');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Get user's addresses
    const userAddresses = addressesDB.filter(address => address.userId === currentUser.id);
    
    if (userAddresses.length === 0) {
        addressList.innerHTML = '<p>You have no saved addresses.</p>';
        return;
    }
    
    addressList.innerHTML = userAddresses.map(address => `
        <div class="address-card">
            <h4>${address.name} ${address.isDefault ? '<span class="default-badge">Default</span>' : ''}</h4>
            <p>${address.street}</p>
            <p>${address.city}, ${address.state} - ${address.pincode}</p>
            <p>Phone: ${address.phone}</p>
            <div class="address-actions">
                <button class="btn btn-secondary" onclick="editAddress('${address.id}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteAddress('${address.id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

function renderPaymentMethods() {
    const paymentMethodsList = document.getElementById('payment-methods-list');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Get user's payment methods
    const userPaymentMethods = paymentMethodsDB.filter(method => method.userId === currentUser.id);
    
    if (userPaymentMethods.length === 0) {
        paymentMethodsList.innerHTML = '<p>You have no saved payment methods.</p>';
        return;
    }
    
    paymentMethodsList.innerHTML = userPaymentMethods.map(method => `
        <div class="payment-method-card">
            <h4>${method.type === 'credit-card' ? 'Credit Card' : 'Debit Card'} ${method.isDefault ? '<span class="default-badge">Default</span>' : ''}</h4>
            <p>${method.name}</p>
            <p>${method.cardNumber}</p>
            <p>Expires: ${method.expiry}</p>
            <div class="payment-method-actions">
                <button class="btn btn-secondary" onclick="editPaymentMethod('${method.id}')">Edit</button>
                <button class="btn btn-danger" onclick="deletePaymentMethod('${method.id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

function renderWishlist() {
    const wishlistGrid = document.getElementById('wishlist-products-grid');
    
    // Get wishlist products
    const wishlistProducts = productsDB.filter(product => wishlistDB.includes(product.id));
    
    if (wishlistProducts.length === 0) {
        wishlistGrid.innerHTML = '<p>Your wishlist is empty.</p>';
        return;
    }
    
    wishlistGrid.innerHTML = renderProductGrid(wishlistProducts);
}

function viewOrderDetails(orderId) {
    const order = ordersDB.find(o => o.orderId === orderId);
    if (!order) return;
    
    // Create a simple modal to show order details
    const modal = document.createElement('div');
    modal.className = 'form-modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="form-modal-content">
            <span class="close-btn">&times;</span>
            <h2>Order Details</h2>
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString('en-IN')}</p>
            <p><strong>Status:</strong> <span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
            <hr>
            <h4>Shipping Address</h4>
            <p>${order.customerInfo.address}</p>
            <hr>
            <h4>Items</h4>
            <ul>
                ${order.items.map(item => `<li>${item.name} (Qty: ${item.quantity}) - ${formatINR(item.price * item.quantity)}</li>`).join('')}
            </ul>
            <hr>
            <h4>Total: ${formatINR(order.totalAmount)}</h4>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking close button
    modal.querySelector('.close-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function editAddress(addressId) {
    showToast('Address editing feature coming soon!', 'warning');
}

function deleteAddress(addressId) {
    if (confirm('Are you sure you want to delete this address?')) {
        const index = addressesDB.findIndex(a => a.id === addressId);
        if (index !== -1) {
            addressesDB.splice(index, 1);
            localStorage.setItem('addressesDB', JSON.stringify(addressesDB));
            renderUserAddresses();
            showToast('Address deleted successfully!');
        }
    }
}

function editPaymentMethod(methodId) {
    showToast('Payment method editing feature coming soon!', 'warning');
}

function deletePaymentMethod(methodId) {
    if (confirm('Are you sure you want to delete this payment method?')) {
        const index = paymentMethodsDB.findIndex(m => m.id === methodId);
        if (index !== -1) {
            paymentMethodsDB.splice(index, 1);
            localStorage.setItem('paymentMethodsDB', JSON.stringify(paymentMethodsDB));
            renderPaymentMethods();
            showToast('Payment method deleted successfully!');
        }
    }
}

// ORDER TRACKING PAGE
function initOrderTrackingPage() {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id');
    
    // If user is logged in, show their orders automatically
    if (isLoggedIn()) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const userOrders = ordersDB.filter(order => order.customerInfo.email === currentUser.email);
        
        if (userOrders.length > 0) {
            // Show most recent order by default
            trackOrder(userOrders[0].orderId);
            
            // Add order selection dropdown
            const trackingForm = document.querySelector('.tracking-form');
            trackingForm.innerHTML = `
                <div class="form-group">
                    <label for="order-select">Select Your Order:</label>
                    <select id="order-select" class="form-control">
                        ${userOrders.map(order => `
                            <option value="${order.orderId}">${order.orderId} - ${new Date(order.orderDate).toLocaleDateString('en-IN')}</option>
                        `).join('')}
                    </select>
                </div>
            `;
            
            document.getElementById('order-select').addEventListener('change', (e) => {
                trackOrder(e.target.value);
            });
        } else {
            document.getElementById('tracking-result').innerHTML = '<p>You have no orders to track.</p>';
            document.getElementById('tracking-result').style.display = 'block';
        }
    } else if (orderId) {
        // If not logged in but has order ID from URL
        document.getElementById('tracking-order-id').value = orderId;
        trackOrder(orderId);
    }

    // Add event listener for manual order ID entry
    const trackButton = document.getElementById('track-order-submit');
    if (trackButton) {
        trackButton.addEventListener('click', () => {
            const inputOrderId = document.getElementById('tracking-order-id').value;
            if (inputOrderId) {
                trackOrder(inputOrderId);
            } else {
                showToast('Please enter an Order ID.', 'error');
            }
        });
    }
}

function initOrderTrackingSection() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userOrders = ordersDB.filter(order => order.customerInfo.email === currentUser.email);
    
    if (userOrders.length > 0) {
        // Show most recent order by default
        trackOrder(userOrders[0].orderId);
        
        // Add order selection dropdown
        const trackingForm = document.querySelector('.tracking-form');
        trackingForm.innerHTML = `
            <div class="form-group">
                <label for="order-select">Select Your Order:</label>
                <select id="order-select" class="form-control">
                    ${userOrders.map(order => `
                        <option value="${order.orderId}">${order.orderId} - ${new Date(order.orderDate).toLocaleDateString('en-IN')}</option>
                    `).join('')}
                </select>
            </div>
        `;
        
        document.getElementById('order-select').addEventListener('change', (e) => {
            trackOrder(e.target.value);
        });
    } else {
        document.getElementById('tracking-result').innerHTML = '<p>You have no orders to track.</p>';
        document.getElementById('tracking-result').style.display = 'block';
    }
}

function trackOrder(orderId) {
    const order = ordersDB.find(o => o.orderId === orderId);
    const resultContainer = document.getElementById('tracking-result');
    
    if (!order) {
        resultContainer.innerHTML = `<p style="color: var(--danger-color);">Order with ID ${orderId} not found.</p>`;
        resultContainer.style.display = 'block';
        return;
    }
    
    // Simulate tracking timeline based on status
    let timeline = '';
    if (order.status === 'processing') {
        timeline = `
            <div class="tracking-timeline">
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Order Placed</div>
                    <div class="timeline-location">We've received your order.</div>
                </div>
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Processing</div>
                    <div class="timeline-location">Your order is being processed.</div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">Pending</div>
                    <div class="timeline-status">Shipped</div>
                    <div class="timeline-location">Your order will be shipped soon.</div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">Pending</div>
                    <div class="timeline-status">Delivered</div>
                    <div class="timeline-location">Pending</div>
                </div>
            </div>
        `;
    } else if (order.status === 'shipped') {
        const shippedDate = new Date(order.orderDate);
        shippedDate.setDate(shippedDate.getDate() + 2); // Simulate 2 days for shipping
        timeline = `
            <div class="tracking-timeline">
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Order Placed</div>
                    <div class="timeline-location">We've received your order.</div>
                </div>
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Processing</div>
                    <div class="timeline-location">Your order is being processed.</div>
                </div>
                <div class="timeline-item active">
                    <div class="timeline-date">${shippedDate.toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Shipped</div>
                    <div class="timeline-location">Your order is on its way.</div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">Expected by ${new Date(shippedDate.getTime() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Delivered</div>
                    <div class="timeline-location">Pending</div>
                </div>
            </div>
        `;
    } else if (order.status === 'delivered') {
        const deliveredDate = new Date(order.orderDate);
        deliveredDate.setDate(deliveredDate.getDate() + 5); // Simulate 5 days for delivery
        timeline = `
            <div class="tracking-timeline">
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Order Placed</div>
                    <div class="timeline-location">We've received your order.</div>
                </div>
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Processing</div>
                    <div class="timeline-location">Your order is being processed.</div>
                </div>
                <div class="timeline-item completed">
                    <div class="timeline-date">${new Date(order.orderDate).toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Shipped</div>
                    <div class="timeline-location">Your order was shipped.</div>
                </div>
                <div class="timeline-item completed">
                    <div class="timeline-date">${deliveredDate.toLocaleDateString('en-IN')}</div>
                    <div class="timeline-status">Delivered</div>
                    <div class="timeline-location">Your order has been successfully delivered.</div>
                </div>
            </div>
        `;
    }
    resultContainer.innerHTML = `
        <h3>Order Details for ${order.orderId}</h3>
        <p><strong>Status:</strong> <span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></p>
        ${timeline}
    `;
    resultContainer.style.display = 'block';
}

// ADMIN DASHBOARD
function initAdminDashboard() {
    // Calculate and display stats
    document.getElementById('stat-total-products').textContent = productsDB.length;
    document.getElementById('stat-total-orders').textContent = ordersDB.length;
    
    const totalSales = ordersDB.reduce((sum, order) => sum + order.totalAmount, 0);
    document.getElementById('stat-total-sales').textContent = formatINR(totalSales);
    
    const uniqueCustomers = new Set(ordersDB.map(o => o.customerInfo.email)).size;
    document.getElementById('stat-total-customers').textContent = uniqueCustomers;
    
    // Render recent users table
    renderRecentUsers();
    
    // Initialize charts
    initializeCharts();
}

function renderRecentUsers() {
    const tbody = document.getElementById('recent-users-table-body');
    if (!tbody) return;
    
    // Sort users by registration date (newest first)
    const sortedUsers = [...usersDB].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 5);
    
    tbody.innerHTML = sortedUsers.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone || 'N/A'}</td>
            <td>${new Date(parseInt(user.id.substring(1))).toLocaleDateString('en-IN')}</td>
            <td class="table-actions">
                <button class="btn btn-secondary" onclick="viewUserDetails('${user.id}')">View</button>
            </td>
        </tr>
    `).join('');
}

function viewUserDetails(userId) {
    const user = usersDB.find(u => u.id === userId);
    if (!user) return;
    
    // Create a simple modal to show user details
    const modal = document.createElement('div');
    modal.className = 'form-modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="form-modal-content">
            <span class="close-btn">&times;</span>
            <h2>User Details</h2>
            <p><strong>User ID:</strong> ${user.id}</p>
            <p><strong>Name:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone || 'N/A'}</p>
            <p><strong>Date of Birth:</strong> ${user.dob || 'N/A'}</p>
            <p><strong>Bio:</strong> ${user.bio || 'N/A'}</p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking close button
    modal.querySelector('.close-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function initializeCharts() {
    // Monthly Orders Chart
    const monthlyOrdersCtx = document.getElementById('monthly-orders-chart');
    if (monthlyOrdersCtx) {
        // Generate sample data for the last 6 months
        const months = [];
        const orderCounts = [];
        const currentDate = new Date();
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
            const monthName = date.toLocaleDateString('en-IN', { month: 'short' });
            const count = ordersDB.filter(order => {
                const orderDate = new Date(order.orderDate);
                return orderDate.getMonth() === date.getMonth() && orderDate.getFullYear() === date.getFullYear();
            }).length;
            
            months.push(monthName);
            orderCounts.push(count);
        }
        
        // Create a simple bar chart using canvas
        const ctx = monthlyOrdersCtx.getContext('2d');
        
        // Set canvas size explicitly
        monthlyOrdersCtx.width = monthlyOrdersCtx.offsetWidth;
        monthlyOrdersCtx.height = 250;
        
        const canvasWidth = monthlyOrdersCtx.width;
        const canvasHeight = monthlyOrdersCtx.height;
        const maxValue = Math.max(...orderCounts, 1); // Ensure max is at least 1 to avoid division by zero
        const barWidth = canvasWidth / months.length * 0.6;
        const spacing = canvasWidth / months.length * 0.4;
        
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        
        months.forEach((month, index) => {
            const barHeight = (orderCounts[index] / maxValue) * (canvasHeight - 40);
            const x = index * (barWidth + spacing) + spacing;
            const y = canvasHeight - barHeight - 20;
            
            // Draw bar
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Draw month label
            ctx.fillStyle = '#333';
            ctx.font = '12px Poppins';
            ctx.textAlign = 'center';
            ctx.fillText(month, x + barWidth / 2, canvasHeight - 5);
            
            // Draw value
            ctx.fillText(orderCounts[index], x + barWidth / 2, y - 5);
        });
    }
    
    // Category Performance Chart
    const categoryChartCtx = document.getElementById('category-chart');
    if (categoryChartCtx) {
        const categories = categoriesDB.map(cat => cat.name);
        const categoryCounts = categories.map(cat => 
            productsDB.filter(p => p.category === cat.toLowerCase()).length
        );
        
        const ctx = categoryChartCtx.getContext('2d');
        
        // Set canvas size explicitly
        categoryChartCtx.width = categoryChartCtx.offsetWidth;
        categoryChartCtx.height = 250;
        
        const canvasWidth = categoryChartCtx.width;
        const canvasHeight = categoryChartCtx.height;
        const maxValue = Math.max(...categoryCounts, 1); // Ensure max is at least 1 to avoid division by zero
        const barWidth = canvasWidth / categories.length * 0.6;
        const spacing = canvasWidth / categories.length * 0.4;
        
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        
        categories.forEach((category, index) => {
            const barHeight = (categoryCounts[index] / maxValue) * (canvasHeight - 40);
            const x = index * (barWidth + spacing) + spacing;
            const y = canvasHeight - barHeight - 20;
            
            // Draw bar with different colors
            const colors = ['#e94560', '#4a90e2', '#4caf50', '#ff9800', '#9c27b0', '#f44336'];
            ctx.fillStyle = colors[index % colors.length];
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Draw category label
            ctx.fillStyle = '#333';
            ctx.font = '11px Poppins';
            ctx.textAlign = 'center';
            ctx.fillText(category, x + barWidth / 2, canvasHeight - 5);
            
            // Draw value
            ctx.fillText(categoryCounts[index], x + barWidth / 2, y - 5);
        });
    }
}

// Fix for product editing subcategories issue
function updateSubcategoryDropdown(category) {
    const subcategorySelect = document.getElementById('product-subcategory');
    if (!subcategorySelect) return;
    
    // Clear current options
    subcategorySelect.innerHTML = '';
    
    // Get subcategories for selected category
    const subcategories = SUBCATEGORIES[category.toLowerCase()] || [];
    
    // Add subcategory options
    subcategories.forEach(sub => {
        const option = document.createElement('option');
        option.value = sub.toLowerCase().replace(/[^a-z0-9]/g, '');
        option.textContent = sub;
        subcategorySelect.appendChild(option);
    });
}

// ADMIN PRODUCTS PAGE
function initAdminProductsPage() {
    const modal = document.getElementById('product-form-container');
    const form = document.getElementById('add-edit-product-form');
    const formTitle = document.getElementById('form-title');
    const tbody = document.getElementById('products-table-body');
    const categorySelect = document.getElementById('product-category');
    const subcategorySelect = document.getElementById('product-subcategory');
    
    const renderTable = (productsToRender = productsDB) => {
        tbody.innerHTML = productsToRender.map(product => `
            <tr>
                <td><img src="${product.image}" alt="${product.name}" class="table-img"></td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>${formatINR(product.price)}</td>
                <td>${product.stock}</td>
                <td class="table-actions">
                    <button class="btn btn-secondary" onclick="editProduct('${product.id}')">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct('${product.id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    };
    
    const openModal = (product = null) => {
        modal.style.display = 'block';
        
        // First populate category dropdown
        const categorySelect = document.getElementById('product-category');
        categorySelect.innerHTML = categoriesDB.map(cat => 
            `<option value="${cat.name.toLowerCase()}">${cat.name}</option>`
        ).join('');
        
        if (product) {
            formTitle.textContent = 'Edit Product';
            document.getElementById('product-id').value = product.id;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-stock').value = product.stock;
            document.getElementById('product-category').value = product.category;
            
            // Update subcategories based on selected category
            updateSubcategoryDropdown(product.category);
            
            // Set the subcategory value after updating the dropdown
            setTimeout(() => {
                document.getElementById('product-subcategory').value = product.subcategory;
            }, 100);
            
            document.getElementById('product-image').value = product.image;
            document.getElementById('product-description').value = product.description;
        } else {
            formTitle.textContent = 'Add New Product';
            form.reset();
            document.getElementById('product-id').value = '';
            
            // Update subcategories for the default selected category
            updateSubcategoryDropdown(categorySelect.value);
        }
    };
    
    window.editProduct = (id) => openModal(productsDB.find(p => p.id === id));
    window.deleteProduct = (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            productsDB = productsDB.filter(p => p.id !== id);
            localStorage.setItem('productsDB', JSON.stringify(productsDB));
            renderTable();
            showToast('Product deleted successfully.');
        }
    };
    
    // Event Listeners
    document.getElementById('add-product-btn').addEventListener('click', () => openModal());
    
    modal.querySelector('.close-btn').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Update subcategories when the category changes
    categorySelect.addEventListener('change', (e) => {
        updateSubcategoryDropdown(e.target.value);
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const productId = document.getElementById('product-id').value;
        const productData = {
            name: document.getElementById('product-name').value,
            price: parseInt(document.getElementById('product-price').value),
            stock: parseInt(document.getElementById('product-stock').value),
            category: document.getElementById('product-category').value,
            subcategory: document.getElementById('product-subcategory').value,
            image: document.getElementById('product-image').value || 'https://via.placeholder.com/300', // Default image
            description: document.getElementById('product-description').value,
        };
        
        if (productId) { // Edit
            const index = productsDB.findIndex(p => p.id === productId);
            productsDB[index] = { ...productsDB[index], ...productData };
            showToast('Product updated successfully.');
        } else { // Add
            const newProduct = {
                id: 'p' + Date.now(),
                ...productData,
                originalPrice: productData.price * 1.2 // Simulate an original price
            };
            productsDB.push(newProduct);
            showToast('Product added successfully.');
        }
        
        localStorage.setItem('productsDB', JSON.stringify(productsDB));
        renderTable();
        modal.style.display = 'none';
    });
    
    // Search & Sort
    document.getElementById('product-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = productsDB.filter(p => p.name.toLowerCase().includes(query));
        renderTable(filtered);
    });
    
    document.getElementById('product-sort').addEventListener('change', (e) => {
        const sortBy = e.target.value;
        let sorted = [...productsDB];
        switch (sortBy) {
            case 'name-asc': sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
            case 'name-desc': sorted.sort((a, b) => b.name.localeCompare(a.name)); break;
            case 'price-low-high': sorted.sort((a, b) => a.price - b.price); break;
            case 'price-high-low': sorted.sort((a, b) => b.price - a.price); break;
        }
        renderTable(sorted);
    });
    
    renderTable();
}

// ADMIN CATEGORIES PAGE
function initAdminCategoriesPage() {
    const modal = document.getElementById('category-form-container');
    const form = document.getElementById('add-edit-category-form');
    const formTitle = document.getElementById('category-form-title');
    const tbody = document.getElementById('categories-table-body');
    
    const renderTable = (categoriesToRender = categoriesDB) => {
        tbody.innerHTML = categoriesToRender.map(category => {
            const subcategoryCount = SUBCATEGORIES[category.name.toLowerCase()] ? 
                SUBCATEGORIES[category.name.toLowerCase()].length : 0;
            
            return `
                <tr>
                    <td><i class="${category.icon}"></i></td>
                    <td>${category.name}</td>
                    <td>${category.description}</td>
                    <td>${subcategoryCount}</td>
                    <td class="table-actions">
                        <button class="btn btn-secondary" onclick="editCategory('${category.id}')">Edit</button>
                        <button class="btn btn-danger" onclick="deleteCategory('${category.id}')">Delete</button>
                    </td>
                </tr>
            `;
        }).join('');
    };
    
    const openModal = (category = null) => {
        modal.style.display = 'block';
        if (category) {
            formTitle.textContent = 'Edit Category';
            document.getElementById('category-id').value = category.id;
            document.getElementById('category-name').value = category.name;
            document.getElementById('category-icon').value = category.icon;
            document.getElementById('category-image').value = category.image;
            document.getElementById('category-description').value = category.description;
        } else {
            formTitle.textContent = 'Add New Category';
            form.reset();
            document.getElementById('category-id').value = '';
        }
    };
    
    window.editCategory = (id) => openModal(categoriesDB.find(c => c.id === id));
    window.deleteCategory = (id) => {
        if (confirm('Are you sure you want to delete this category? This will also delete all products in this category.')) {
            // Delete category
            const categoryIndex = categoriesDB.findIndex(c => c.id === id);
            if (categoryIndex !== -1) {
                const categoryName = categoriesDB[categoryIndex].name.toLowerCase();
                categoriesDB.splice(categoryIndex, 1);
                localStorage.setItem('categoriesDB', JSON.stringify(categoriesDB));
                
                // Delete all products in this category
                productsDB = productsDB.filter(p => p.category !== categoryName);
                localStorage.setItem('productsDB', JSON.stringify(productsDB));
                
                renderTable();
                showToast('Category and associated products deleted successfully.');
            }
        }
    };
    
    // Event Listeners
    document.getElementById('add-category-btn').addEventListener('click', () => openModal());
    
    modal.querySelector('.close-btn').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const categoryId = document.getElementById('category-id').value;
        const categoryData = {
            name: document.getElementById('category-name').value,
            icon: document.getElementById('category-icon').value,
            image: document.getElementById('category-image').value || 'https://via.placeholder.com/300', // Default image
            description: document.getElementById('category-description').value,
        };
        
        if (categoryId) { // Edit
            const index = categoriesDB.findIndex(c => c.id === categoryId);
            categoriesDB[index] = { ...categoriesDB[index], ...categoryData };
            showToast('Category updated successfully.');
        } else { // Add
            const newCategory = {
                id: 'cat' + Date.now(),
                ...categoryData
            };
            categoriesDB.push(newCategory);
            
            // Initialize subcategories for the new category
            SUBCATEGORIES[categoryData.name.toLowerCase()] = [];
            
            showToast('Category added successfully.');
        }
        
        localStorage.setItem('categoriesDB', JSON.stringify(categoriesDB));
        localStorage.setItem('SUBCATEGORIES', JSON.stringify(SUBCATEGORIES));
        renderTable();
        modal.style.display = 'none';
    });
    
    // Search
    document.getElementById('category-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = categoriesDB.filter(c => 
            c.name.toLowerCase().includes(query) || 
            c.description.toLowerCase().includes(query)
        );
        renderTable(filtered);
    });
    
    renderTable();
}

// ADMIN ORDERS PAGE
function initAdminOrdersPage() {
    const modal = document.getElementById('order-details-modal');
    const modalContent = document.getElementById('modal-order-content');
    const tbody = document.getElementById('orders-table-body');
    
    const renderTable = (ordersToRender = ordersDB) => {
        tbody.innerHTML = ordersToRender.map(order => `
            <tr>
                <td>${order.orderId}</td>
                <td>${new Date(order.orderDate).toLocaleDateString('en-IN')}</td>
                <td>${order.customerInfo.name}</td>
                <td>${order.items.length}</td>
                <td>${formatINR(order.totalAmount)}</td>
                <td><span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
                <td class="table-actions">
                    <button class="btn btn-secondary" onclick="viewOrderDetails('${order.orderId}')">View</button>
                </td>
            </tr>
        `).join('');
    };
    
    window.viewOrderDetails = (orderId) => {
        const order = ordersDB.find(o => o.orderId === orderId);
        if (!order) return;
        
        modalContent.innerHTML = `
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString('en-IN')}</p>
            <p><strong>Customer:</strong> ${order.customerInfo.name} (${order.customerInfo.email})</p>
            <p><strong>Address:</strong> ${order.customerInfo.address}</p>
            <p><strong>Payment:</strong> ${order.paymentMethod.toUpperCase()}</p>
            <hr>
            <h4>Items:</h4>
            <ul>
                ${order.items.map(item => `<li>${item.name} (Qty: ${item.quantity}) - ${formatINR(item.price * item.quantity)}</li>`).join('')}
            </ul>
            <hr>
            <h4>Total: ${formatINR(order.totalAmount)}</h4>
            <div class="form-group">
                <label for="update-status">Update Status:</label>
                <select id="update-status">
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                </select>
            </div>
            <button class="btn btn-primary" onclick="updateOrderStatus('${order.orderId}')">Save Status</button>
        `;
        modal.style.display = 'block';
    };
    
    window.updateOrderStatus = (orderId) => {
        const newStatus = document.getElementById('update-status').value;
        const orderIndex = ordersDB.findIndex(o => o.orderId === orderId);
        if (orderIndex > -1) {
            ordersDB[orderIndex].status = newStatus;
            localStorage.setItem('ordersDB', JSON.stringify(ordersDB));
            renderTable();
            modal.style.display = 'none';
            showToast('Order status updated!');
        }
    };

    // Event Listeners
    modal.querySelector('.close-btn').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    document.getElementById('order-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = ordersDB.filter(o => o.orderId.toLowerCase().includes(query) || o.customerInfo.name.toLowerCase().includes(query));
        renderTable(filtered);
    });
    
    document.getElementById('order-filter-status').addEventListener('change', (e) => {
        const status = e.target.value;
        const filtered = status ? ordersDB.filter(o => o.status === status) : ordersDB;
        renderTable(filtered);
    });
    
    renderTable();
}

// ADMIN LOGOUT PAGE
function initAdminLogoutPage() {
    // Handle logout button click
    const logoutBtn = document.getElementById('admin-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('isAdminLoggedIn');
            showToast('Logged out successfully!', 'success');
            setTimeout(() => {
                window.location.href = 'admin-login.html';
            }, 1000);
        });
    }
}