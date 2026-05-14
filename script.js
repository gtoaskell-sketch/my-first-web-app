// --- База данных товаров ---
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "Смартфоны",
        price: 139990,
        oldPrice: 159990,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2070&auto=format&fit=crop",
        specs: ["Экран: 6.7\" OLED", "Процессор: A17 Pro", "Камера: 48+12+12 МП", "Память: 256 ГБ"]
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "Смартфоны",
        price: 129990,
        oldPrice: 145990,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=2070&auto=format&fit=crop",
        specs: ["Экран: 6.8\" AMOLED", "Процессор: Snapdragon 8 Gen 3", "Камера: 200+50+12+10 МП", "Память: 512 ГБ"]
    },
    {
        id: 3,
        name: "MacBook Pro 16 M3 Max",
        category: "Ноутбуки",
        price: 349990,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop",
        specs: ["Экран: 16.2\" Liquid Retina XDR", "Процессор: Apple M3 Max", "RAM: 36 ГБ", "SSD: 1 ТБ"]
    },
    {
        id: 4,
        name: "ASUS ROG Zephyrus G14",
        category: "Ноутбуки",
        price: 189990,
        oldPrice: 209990,
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=2042&auto=format&fit=crop",
        specs: ["Экран: 14\" OLED 120Hz", "Процессор: Ryzen 9 8945HS", "Видео: RTX 4070", "RAM: 32 ГБ"]
    },
    {
        id: 5,
        name: "Apple Watch Ultra 2",
        category: "Аксессуары",
        price: 79990,
        oldPrice: 85990,
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=2071&auto=format&fit=crop",
        specs: ["Экран: Retina LTPO OLED", "Материал: Титан", "Влагозащита: 100м", "Автономность: до 36 ч"]
    },
    {
        id: 6,
        name: "AirPods Pro (2nd Gen)",
        category: "Аксессуары",
        price: 24990,
        oldPrice: 27990,
        image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=2070&auto=format&fit=crop",
        specs: ["Шумоподавление: Активное (ANC)", "Время работы: 6 ч (до 30 ч с кейсом)", "Чип: H2", "Зарядка: MagSafe"]
    },
    {
        id: 7,
        name: "ПК Игровой HYPERPC",
        category: "Компьютеры",
        price: 259990,
        oldPrice: 289990,
        image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=2070&auto=format&fit=crop",
        specs: ["Процессор: Core i7-14700K", "Видео: RTX 4080 Super", "RAM: 32 ГБ DDR5", "SSD: 2 ТБ NVMe"]
    },
    {
        id: 8,
        name: "Sony PlayStation 5 Slim",
        category: "Аксессуары",
        price: 54990,
        oldPrice: 59990,
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=2074&auto=format&fit=crop",
        specs: ["Процессор: AMD Ryzen Zen 2", "SSD: 1 ТБ", "Разрешение: 4K 120Hz", "Геймпад: DualSense"]
    }
];

const categories = ["Смартфоны", "Ноутбуки", "Компьютеры", "Аксессуары"];

// --- Состояние приложения ---
let cart = JSON.parse(localStorage.getItem('techzone_cart')) || [];
let currentCategory = 'all';
let currentSort = 'default';
let currentSearch = '';

// --- DOM Элементы ---
// Навигация
const navLinks = document.querySelectorAll('.nav-link');
const viewHome = document.getElementById('viewHome');
const viewCatalog = document.getElementById('viewCatalog');
const logo = document.getElementById('logo');
const heroGoToCatalog = document.getElementById('heroGoToCatalog');

// Контейнеры
const homeCategories = document.getElementById('homeCategories');
const bestSellersGrid = document.getElementById('bestSellersGrid');
const catalogGrid = document.getElementById('catalogGrid');
const categoryFilters = document.getElementById('categoryFilters');
const noResults = document.getElementById('noResults');

// Поиск и фильтры
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const catalogTitle = document.getElementById('catalogTitle');
const productsCount = document.getElementById('productsCount');

// Корзина
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const emptyCartMessage = document.getElementById('emptyCartMessage');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountBadge = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');

// Модалка
const productModal = document.getElementById('productModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalContent = document.getElementById('modalContent');

// --- Инициализация ---
document.addEventListener('DOMContentLoaded', () => {
    // Инициализация иконок
    lucide.createIcons();
    
    // Рендер компонентов
    renderHomeCategories();
    renderBestSellers();
    renderCategoryFilters();
    renderCatalog();
    updateCartUI();

    // Настройка обработчиков
    setupEventListeners();
});

// --- Функции рендеринга ---

// Форматирование цены
const formatPrice = (price) => new Intl.NumberFormat('ru-RU').format(price) + ' ₽';

// Создание карточки товара
function createProductCard(product) {
    const hasDiscount = product.oldPrice && product.oldPrice > product.price;
    const discountPercent = hasDiscount ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

    return `
        <div class="product-card bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex flex-col h-full group cursor-pointer" onclick="openProductModal(${product.id})">
            <div class="relative h-56 bg-slate-900 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                ${hasDiscount ? `<div class="absolute top-3 left-3 bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg">-${discountPercent}%</div>` : ''}
                <div class="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <i data-lucide="eye" class="h-4 w-4 text-slate-300"></i>
                </div>
            </div>
            <div class="p-5 flex flex-col flex-1">
                <span class="text-xs text-cyan-400 font-medium uppercase tracking-wider mb-2">${product.category}</span>
                <h3 class="text-lg font-semibold text-white mb-4 line-clamp-2">${product.name}</h3>
                
                <div class="mt-auto flex items-end justify-between">
                    <div>
                        ${hasDiscount ? `<div class="text-sm text-slate-500 line-through mb-1">${formatPrice(product.oldPrice)}</div>` : ''}
                        <div class="text-xl font-bold text-white">${formatPrice(product.price)}</div>
                    </div>
                    <button class="bg-slate-700 hover:bg-cyan-500 text-white p-2.5 rounded-xl transition-colors shadow-sm add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i data-lucide="shopping-cart" class="h-5 w-5"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Рендер категорий на главной
function renderHomeCategories() {
    const icons = {
        "Смартфоны": "smartphone",
        "Ноутбуки": "laptop",
        "Компьютеры": "pc-case",
        "Аксессуары": "headphones"
    };

    homeCategories.innerHTML = categories.map(cat => `
        <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center cursor-pointer hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all group" onclick="goToCatalog('${cat}')">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-900 border border-slate-700 group-hover:border-cyan-500 mb-4 transition-colors shadow-lg">
                <i data-lucide="${icons[cat] || 'box'}" class="h-8 w-8 text-cyan-400 group-hover:scale-110 transition-transform"></i>
            </div>
            <h3 class="text-lg font-semibold text-white">${cat}</h3>
        </div>
    `).join('');
    lucide.createIcons();
}

// Рендер хитов продаж
function renderBestSellers() {
    // Просто берем первые 4 товара для примера
    const bestSellers = products.slice(0, 4);
    bestSellersGrid.innerHTML = bestSellers.map(p => createProductCard(p)).join('');
    lucide.createIcons();
}

// Рендер фильтров категорий
function renderCategoryFilters() {
    const html = categories.map(cat => `
        <label class="flex items-center gap-3 cursor-pointer group">
            <input type="radio" name="category" value="${cat}" class="form-radio text-cyan-500 bg-slate-900 border-slate-700 focus:ring-cyan-500 focus:ring-offset-slate-900">
            <span class="text-slate-300 group-hover:text-white transition-colors">${cat}</span>
        </label>
    `).join('');
    categoryFilters.insertAdjacentHTML('beforeend', html);
}

// Получение отфильтрованных товаров
function getFilteredProducts() {
    let filtered = [...products];

    // Поиск
    if (currentSearch) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase()));
    }

    // Категория
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
        catalogTitle.textContent = currentCategory;
    } else {
        catalogTitle.textContent = "Все товары";
    }

    // Сортировка
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
}

// Рендер каталога
function renderCatalog() {
    const filtered = getFilteredProducts();
    
    productsCount.textContent = `Найдено: ${filtered.length}`;

    if (filtered.length === 0) {
        catalogGrid.innerHTML = '';
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        catalogGrid.innerHTML = filtered.map(p => createProductCard(p)).join('');
        lucide.createIcons();
    }
}

// --- Логика Корзины ---

function updateCartUI() {
    // Сохраняем в LocalStorage
    localStorage.setItem('techzone_cart', JSON.stringify(cart));

    // Обновляем бейдж
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.textContent = totalItems;
    
    if (totalItems > 0) {
        cartCountBadge.classList.remove('hidden');
    } else {
        cartCountBadge.classList.add('hidden');
    }

    // Обновляем список внутри корзины
    if (cart.length === 0) {
        emptyCartMessage.classList.remove('hidden');
        cartItemsContainer.querySelectorAll('.cart-item').forEach(el => el.remove());
        cartTotalEl.textContent = '0 ₽';
        checkoutBtn.disabled = true;
    } else {
        emptyCartMessage.classList.add('hidden');
        checkoutBtn.disabled = false;
        
        // Удаляем старые элементы
        cartItemsContainer.querySelectorAll('.cart-item').forEach(el => el.remove());
        
        let totalSum = 0;

        // Добавляем новые
        cart.forEach(cartItem => {
            const product = products.find(p => p.id === cartItem.productId);
            if (!product) return;

            const itemSum = product.price * cartItem.quantity;
            totalSum += itemSum;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item flex gap-4 bg-slate-900/50 p-3 rounded-xl border border-slate-700';
            itemEl.innerHTML = `
                <div class="w-20 h-20 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover cart-item-img">
                </div>
                <div class="flex-1 flex flex-col">
                    <h4 class="text-sm font-semibold text-white mb-1 line-clamp-1">${product.name}</h4>
                    <div class="text-cyan-400 font-bold text-sm mb-2">${formatPrice(product.price)}</div>
                    <div class="flex items-center justify-between mt-auto">
                        <div class="flex items-center bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
                            <button class="px-2 py-1 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors" onclick="updateCartQuantity(${product.id}, -1)">
                                <i data-lucide="minus" class="h-3 w-3"></i>
                            </button>
                            <span class="px-2 text-sm font-medium text-white">${cartItem.quantity}</span>
                            <button class="px-2 py-1 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors" onclick="updateCartQuantity(${product.id}, 1)">
                                <i data-lucide="plus" class="h-3 w-3"></i>
                            </button>
                        </div>
                        <button class="text-slate-500 hover:text-red-400 transition-colors" onclick="removeFromCart(${product.id})">
                            <i data-lucide="trash-2" class="h-4 w-4"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalEl.textContent = formatPrice(totalSum);
        lucide.createIcons();
    }
}

function addToCart(productId) {
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ productId, quantity: 1 });
    }
    updateCartUI();
    
    // Показываем корзину при добавлении товара
    openCart();
}

window.addToCart = addToCart; // Для вызова из HTML inline onclick

function updateCartQuantity(productId, delta) {
    const item = cart.find(i => i.productId === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}
window.updateCartQuantity = updateCartQuantity;

function removeFromCart(productId) {
    cart = cart.filter(i => i.productId !== productId);
    updateCartUI();
}
window.removeFromCart = removeFromCart;


// --- Модальное окно товара ---

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Заполняем данные
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = formatPrice(product.price);
    
    const oldPriceEl = document.getElementById('modalOldPrice');
    if (product.oldPrice && product.oldPrice > product.price) {
        oldPriceEl.textContent = formatPrice(product.oldPrice);
        oldPriceEl.classList.remove('hidden');
    } else {
        oldPriceEl.classList.add('hidden');
    }

    const specsContainer = document.getElementById('modalSpecs');
    specsContainer.innerHTML = product.specs.map(spec => `
        <li class="flex items-center gap-2">
            <i data-lucide="check" class="h-4 w-4 text-cyan-500 flex-shrink-0"></i>
            <span>${spec}</span>
        </li>
    `).join('');
    
    const addToCartBtn = document.getElementById('modalAddToCart');
    addToCartBtn.onclick = () => {
        addToCart(product.id);
        closeProductModal();
    };

    lucide.createIcons();

    // Показываем модалку с анимацией
    productModal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    
    // Небольшая задержка для плавного появления
    setTimeout(() => {
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
}
window.openProductModal = openProductModal;

function closeProductModal() {
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');
    
    setTimeout(() => {
        productModal.classList.add('hidden');
        document.body.classList.remove('modal-open');
    }, 300);
}

// --- Навигация и UI ---

function switchView(viewName) {
    // Обновляем ссылки
    navLinks.forEach(link => {
        if (link.dataset.page === viewName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Переключаем секции
    if (viewName === 'home') {
        viewCatalog.classList.remove('active-view');
        viewHome.classList.add('active-view');
        // Очищаем поиск при переходе на главную
        searchInput.value = '';
        currentSearch = '';
    } else if (viewName === 'catalog') {
        viewHome.classList.remove('active-view');
        viewCatalog.classList.add('active-view');
        renderCatalog();
    }
}

function goToCatalog(category = 'all') {
    // Сбрасываем поиск
    searchInput.value = '';
    currentSearch = '';
    
    // Устанавливаем категорию
    currentCategory = category;
    
    // Обновляем радио-кнопки
    const radio = document.querySelector(`input[name="category"][value="${category}"]`);
    if (radio) radio.checked = true;

    // Переходим
    switchView('catalog');
}
window.goToCatalog = goToCatalog;

function openCart() {
    cartOverlay.classList.remove('hidden');
    // Force reflow
    void cartOverlay.offsetWidth;
    cartOverlay.classList.remove('opacity-0');
    cartSidebar.classList.remove('translate-x-full');
    document.body.classList.add('modal-open');
}

function closeCart() {
    cartOverlay.classList.add('opacity-0');
    cartSidebar.classList.add('translate-x-full');
    setTimeout(() => {
        cartOverlay.classList.add('hidden');
        document.body.classList.remove('modal-open');
    }, 300);
}

// --- Обработчики событий ---

function setupEventListeners() {
    // Навигация
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(link.dataset.page);
        });
    });

    logo.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('home');
    });

    heroGoToCatalog.addEventListener('click', () => {
        goToCatalog('all');
    });

    // Фильтры категорий
    categoryFilters.addEventListener('change', (e) => {
        if (e.target.name === 'category') {
            currentCategory = e.target.value;
            renderCatalog();
        }
    });

    // Сортировка
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderCatalog();
    });

    // Поиск (живой фильтр)
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        // Если мы на главной и начинаем искать, перекидываем в каталог
        if (viewHome.classList.contains('active-view') && currentSearch.length > 0) {
            switchView('catalog');
        }
        renderCatalog();
    });

    // Корзина
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCart();
    });
    
    checkoutBtn.addEventListener('click', () => {
        alert('Демо-версия: функционал оформления заказа в разработке.');
    });

    // Модалка
    closeModalBtn.addEventListener('click', closeProductModal);
    modalBackdrop.addEventListener('click', closeProductModal);

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!productModal.classList.contains('hidden')) closeProductModal();
            if (!cartOverlay.classList.contains('hidden')) closeCart();
        }
    });

    // Устанавливаем активную ссылку "Главная" по умолчанию
    switchView('home');
}
