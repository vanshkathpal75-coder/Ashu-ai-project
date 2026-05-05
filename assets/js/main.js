/**
 * Adiyana Alloys - Core UI Logic
 * Handles cart operations, navigation, and scroll effects.
 */

let cart = JSON.parse(localStorage.getItem('adiyana_cart')) || [];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    // Render featured products on home page if the grid exists
    const featuredGrid = document.getElementById('product-grid');
    if (featuredGrid && typeof products !== 'undefined') {
        renderFeaturedProducts(featuredGrid);
    }
    
    updateCartUI();
    initScrollEffects();
});

/**
 * Renders products to a specific grid
 * @param {HTMLElement} gridElement 
 */
function renderFeaturedProducts(gridElement) {
    // Show only first 8 for featured section
    const featured = products.slice(0, 8);
    gridElement.innerHTML = featured.map(p => createProductCard(p)).join('');
}

/**
 * Cart Logic
 */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const exists = cart.find(item => item.id === id);
    
    if (exists) {
        exists.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    localStorage.setItem('adiyana_cart', JSON.stringify(cart));
    
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartTotalElement = document.getElementById('cart-total');

    if (!cartItemsContainer) return;

    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    cartCountElement.innerText = totalCount;
    cartTotalElement.innerText = `₹${totalPrice.toLocaleString('en-IN')}`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="text-center py-20 text-gray-500 italic">Your cart is empty. Ready for some chrome?</div>`;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="flex gap-4 glass p-4 rounded-2xl border-white/5">
                <div class="w-20 h-20 bg-zinc-800 rounded-lg p-2 flex items-center justify-center">
                    <img src="${item.img}" class="w-full h-full object-contain">
                </div>
                <div class="flex-grow">
                    <h5 class="text-white font-bold text-sm font-orbitron">${item.name}</h5>
                    <p class="text-brand-blue text-xs font-bold mb-2">Size: ${item.size}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-white font-bold text-sm">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        <div class="flex items-center gap-3">
                            <span class="text-gray-500 text-xs">Qty: ${item.quantity}</span>
                            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-400">
                                <i class="ph ph-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

/**
 * UI Toggles
 */
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    sidebar.classList.toggle('translate-x-full');
    overlay.classList.toggle('hidden');
}

function openCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    sidebar.classList.remove('translate-x-full');
    overlay.classList.remove('hidden');
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('translate-x-full');
}

/**
 * Scroll Interactions
 */
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (!nav) return;
        
        if (window.scrollY > 50) {
            nav.classList.add('bg-brand-black/80', 'backdrop-blur-xl', 'py-3', 'border-b', 'border-white/10');
            nav.classList.remove('py-4');
        } else {
            nav.classList.remove('bg-brand-black/80', 'backdrop-blur-xl', 'py-3', 'border-b', 'border-white/10');
            nav.classList.add('py-4');
        }
    });
}
