/**
 * Adiyana Alloys - Product Database & Rendering
 * Contains product information and card generation logic.
 */

const products = [
    { 
        id: 1, 
        name: 'Thunder 5-Spoke', 
        price: 12999, 
        size: '17"', 
        pcd: '5x114.3', 
        category: 'Passenger',
        img: 'https://images.unsplash.com/photo-1594611861614-2396160914a5?w=500&auto=format' 
    },
    { 
        id: 2, 
        name: 'Matte Black Vortex', 
        price: 18499, 
        size: '18"', 
        pcd: '5x112', 
        category: 'SUV',
        img: 'https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?w=500&auto=format' 
    },
    { 
        id: 3, 
        name: 'Chrome Forged S1', 
        price: 24999, 
        size: '20"', 
        pcd: '6x139.7', 
        category: 'Custom',
        img: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?w=500&auto=format' 
    },
    { 
        id: 4, 
        name: 'Gunmetal Multi', 
        price: 15999, 
        size: '17"', 
        pcd: '5x100', 
        category: 'Passenger',
        img: 'https://images.unsplash.com/photo-1517524204709-440d43013897?w=500&auto=format' 
    },
    { 
        id: 5, 
        name: 'Titanium Edge', 
        price: 19999, 
        size: '19"', 
        pcd: '5x114.3', 
        category: 'Luxury',
        img: 'https://images.unsplash.com/photo-1594611861614-2396160914a5?w=500&auto=format' 
    },
    { 
        id: 6, 
        name: 'Gloss Black Mesh', 
        price: 14499, 
        size: '18"', 
        pcd: '5x112', 
        category: 'Passenger',
        img: 'https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?w=500&auto=format' 
    },
    { 
        id: 7, 
        name: 'Rally White Special', 
        price: 8999, 
        size: '15"', 
        pcd: '4x100', 
        category: 'Off-Road',
        img: 'https://images.unsplash.com/photo-1517524204709-440d43013897?w=500&auto=format' 
    },
    { 
        id: 8, 
        name: 'Desert Storm SUV', 
        price: 21999, 
        size: '20"', 
        pcd: '6x139.7', 
        category: 'SUV',
        img: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?w=500&auto=format' 
    },
];

/**
 * Generates HTML for a product card
 * @param {Object} p Product object
 * @returns {string} HTML string
 */
function createProductCard(p) {
    return `
        <div class="product-card glass group rounded-[32px] p-4 border-white/5 hover:border-brand-blue/30 transition-all duration-500">
            <div class="relative h-64 bg-zinc-900 rounded-[24px] overflow-hidden mb-6 flex items-center justify-center">
                <img src="${p.img}" alt="${p.name}" class="product-img w-4/5 h-4/5 object-contain transition-transform duration-500 drop-shadow-2xl">
                <div class="absolute top-4 right-4 bg-brand-blue/20 backdrop-blur-md px-3 py-1 rounded-full border border-brand-blue/30">
                    <span class="text-brand-blue text-[10px] font-black uppercase tracking-widest">${p.size}</span>
                </div>
            </div>
            <div class="px-2">
                <h4 class="font-orbitron font-bold text-lg text-white mb-1">${p.name}</h4>
                <div class="flex justify-between items-center mb-4">
                    <p class="text-brand-orange font-bold text-xl">₹${p.price.toLocaleString('en-IN')}</p>
                    <p class="text-gray-500 text-xs font-bold">PCD: ${p.pcd}</p>
                </div>
                <button onclick="addToCart(${p.id})" class="w-full py-3 bg-white/5 border border-white/10 rounded-xl font-bold text-white uppercase text-xs tracking-widest hover:bg-brand-blue hover:text-black hover:border-brand-blue transition-all">
                    Add to Garage
                </button>
            </div>
        </div>
    `;
}

// Export for use in other scripts
if (typeof module !== 'undefined') {
    module.exports = { products, createProductCard };
}
