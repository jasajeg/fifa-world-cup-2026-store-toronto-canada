// Exchange rates relative to CAD (base currency in products.json)
const EXCHANGE_RATES = {
    CAD: { rate: 1.00, symbol: "$", label: "CAD" },
    USD: { rate: 0.72, symbol: "$", label: "USD" },
    MXN: { rate: 14.50, symbol: "MX$", label: "MXN" }
};

const STORAGE_KEYS = {
    CART: "wc2026_store_cart",
    CURRENCY: "wc2026_store_currency"
};

// Application State
let allProducts = [];
let cart = loadFromStorage(STORAGE_KEYS.CART, []);
let currentCurrency = loadFromStorage(STORAGE_KEYS.CURRENCY, "CAD");

// DOM Elements
const productGrid = document.getElementById("product-grid");
const searchBar = document.getElementById("search-bar");
const categoryFilter = document.getElementById("category-filter");
const currencySelector = document.getElementById("currency-selector");
const cartToggleBtn = document.getElementById("cart-toggle-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const checkoutBtn = document.getElementById("checkout-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");

// Safe localStorage helpers
function loadFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        console.warn(`Failed to parse ${key} from localStorage:`, err);
        return fallback;
    }
}

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.warn(`Failed to save ${key} to localStorage:`, err);
    }
}

// Currency Formatter
function formatPrice(baseCadPrice) {
    const config = EXCHANGE_RATES[currentCurrency] || EXCHANGE_RATES.CAD;
    const converted = (baseCadPrice * config.rate).toFixed(2);
    return `${config.symbol}${converted} ${config.label}`;
}

// Fetch products on load
async function initStore() {
    // Sync dropdown with persisted currency
    if (EXCHANGE_RATES[currentCurrency]) {
        currencySelector.value = currentCurrency;
    }

    try {
        const response = await fetch("products.json");
        if (!response.ok) throw new Error("Could not load products.json");
        allProducts = await response.json();
        filterAndRenderProducts();
        renderCart();
    } catch (error) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center;">Failed to load storefront catalog. Please refresh.</p>`;
        console.error(error);
    }
}

// Filter & Render Product Grid
function filterAndRenderProducts() {
    const query = searchBar.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = allProducts.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(query);
        const matchesCategory =
            selectedCategory === "all" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">No products found matching "${searchBar.value}".</p>`;
        return;
    }

    productGrid.innerHTML = filtered
        .map((product) => {
            const isDeveloperCard = Boolean(product.link);
            const priceDisplay = isDeveloperCard
                ? "Priceless (Summer 2027)"
                : formatPrice(product.price);

            const actionButton = isDeveloperCard
                ? `<a href="${product.link}" class="view-dev-btn">View Credentials &rarr;</a>`
                : `<button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>`;

            return `
                <article class="product-card ${isDeveloperCard ? "featured-dev" : ""}">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                    <div class="product-info">
                        <div>
                            <div class="product-category">${product.category}</div>
                            <h3 class="product-title">${product.title}</h3>
                        </div>
                        <div>
                            <div class="product-price">${priceDisplay}</div>
                            ${actionButton}
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");
}

// Cart State Management
function addToCart(productId, buttonEl) {
    const product = allProducts.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price, // Always store base CAD price
            image: product.image,
            quantity: 1
        });
    }

    saveToStorage(STORAGE_KEYS.CART, cart);
    renderCart();

    // Quick visual feedback on the button
    if (buttonEl) {
        const originalText = buttonEl.textContent;
        buttonEl.textContent = "Added ✓";
        buttonEl.classList.add("added");
        setTimeout(() => {
            buttonEl.textContent = originalText;
            buttonEl.classList.remove("added");
        }, 800);
    }
}

function updateQuantity(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter((i) => i.id !== productId);
    }

    saveToStorage(STORAGE_KEYS.CART, cart);
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter((i) => i.id !== productId);
    saveToStorage(STORAGE_KEYS.CART, cart);
    renderCart();
}

function clearCart() {
    cart = [];
    saveToStorage(STORAGE_KEYS.CART, cart);
    renderCart();
}

function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your cart is empty. Add a World Cup jersey to get started!</p>`;
        cartSubtotalEl.textContent = formatPrice(0);
        return;
    }

    let baseSubtotal = 0;

    cartItemsContainer.innerHTML = cart
        .map((item) => {
            baseSubtotal += item.price * item.quantity;
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${formatPrice(item.price)} each</div>
                        <div class="qty-controls">
                            <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                            <button class="remove-btn" data-action="remove" data-id="${item.id}">Remove</button>
                        </div>
                    </div>
                </div>
            `;
        })
        .join("");

    cartSubtotalEl.textContent = formatPrice(baseSubtotal);
}

// Drawer Toggle Helpers
function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
}

// Event Listeners
searchBar.addEventListener("input", filterAndRenderProducts);
categoryFilter.addEventListener("change", filterAndRenderProducts);

currencySelector.addEventListener("change", (e) => {
    currentCurrency = e.target.value;
    saveToStorage(STORAGE_KEYS.CURRENCY, currentCurrency);
    filterAndRenderProducts();
    renderCart();
});

// Event delegation for Add to Cart buttons
productGrid.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart-btn")) {
        const id = Number(e.target.dataset.id);
        addToCart(id, e.target);
    }
});

// Event delegation for Cart Drawer controls
cartItemsContainer.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    const action = e.target.dataset.action;
    if (!id || !action) return;

    if (action === "increase") updateQuantity(id, 1);
    if (action === "decrease") updateQuantity(id, -1);
    if (action === "remove") removeFromCart(id);
});

cartToggleBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
clearCartBtn.addEventListener("click", clearCart);

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert(`Demo Checkout Complete!\nTotal: ${cartSubtotalEl.textContent}\n\nThanks for testing the FIFA World Cup 2026 Storefront.`);
    clearCart();
    closeCart();
});

// Initialize storefront
initStore();
