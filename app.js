
// Product Data based on reference images
const PRODUCTS = [
    // SIGNATURE STEMS - SPRING SPECIAL
    { id: 'roses-20', name: '20 Stems (Signature Red Roses)', category: 'Signature Stems', price: 450, image: 'https://images.unsplash.com/photo-1548510318-931003cbba41?auto=format&fit=crop&w=800' },
    { id: 'roses-40', name: '40 Stems (Signature Red Roses)', category: 'Signature Stems', price: 850, image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800' },
    { id: 'roses-60', name: '60 Stems (Signature Red Roses)', category: 'Signature Stems', price: 1350, image: 'https://images.unsplash.com/photo-1591886851222-38143440751e?auto=format&fit=crop&w=800' },
    { id: 'roses-100', name: '100 Stems (Signature Red Roses)', category: 'Signature Stems', price: 1850, image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800' },
    
    // MIXED FLOWERS
    { id: 'mixed-20', name: '20 Stems Spring Mixed', category: 'Signature Stems', price: 450, image: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=800' },
    { id: 'mixed-60', name: '60 Stems Elegant Mixed', category: 'Signature Stems', price: 950, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800' },

    // BOXED FLOWERS
    { id: 'box-small', name: 'The Petite Box', category: 'Bespoke Boxes', price: 750, image: 'https://images.unsplash.com/photo-1525268771113-32d9e9021a97?auto=format&fit=crop&w=800' },
    { id: 'box-medium', name: 'The Classic Box', category: 'Bespoke Boxes', price: 950, image: 'https://images.unsplash.com/photo-1563245159-f793f19d8c37?auto=format&fit=crop&w=800' },
    { id: 'box-large', name: 'The Grand Box', category: 'Bespoke Boxes', price: 1350, image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800' },

    // CHAMPAGNE ADD-ONS
    { id: 'moet-rose', name: 'Moët & Chandon Rosé', category: 'Luxury Add-ons', price: 1350, image: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=800' },
    { id: 'moet-nectar', name: 'Moët Imperial Nectar', category: 'Luxury Add-ons', price: 1450, image: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&w=800' },
    { id: 'krone-nectar', name: 'Krone Night Nectar', category: 'Luxury Add-ons', price: 450, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800' },
    { id: 'veuve-brut', name: 'Veuve Clicquot Brut', category: 'Luxury Add-ons', price: 1450, image: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?auto=format&fit=crop&w=800' },
    { id: 'veuve-rich', name: 'Veuve Clicquot Rich', category: 'Luxury Add-ons', price: 1900, image: 'https://images.unsplash.com/photo-1557682204-e53b55fd750c?auto=format&fit=crop&w=800' },

    // BALLOONS
    { id: 'balloon-bubble', name: 'Luxe Bubble Balloon', category: 'Luxury Add-ons', price: 300, image: 'https://images.unsplash.com/photo-1530103862676-fa8c91bbeabd?auto=format&fit=crop&w=800' },
    { id: 'balloon-set', name: 'Helium Cluster (Set of 4)', category: 'Luxury Add-ons', price: 160, image: 'https://images.unsplash.com/photo-1525286335722-c30c6b5df541?auto=format&fit=crop&w=800' },
    { id: 'balloon-heart', name: 'The Heart Balloon', category: 'Luxury Add-ons', price: 100, image: 'https://images.unsplash.com/photo-1516733968668-dbdce39c46ef?auto=format&fit=crop&w=800' }
];

// App State
let cart = [];
const WHATSAPP_NUMBER = '27725550000'; // Replace with actual business number

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const bookingForm = document.getElementById('booking-form');
const toast = document.getElementById('toast');

// Render Products
function renderProducts() {
    if (!productGrid) return;
    
    const categories = ['Signature Stems', 'Bespoke Boxes', 'Luxury Add-ons'];
    
    productGrid.innerHTML = categories.map(cat => `
        <div class="col-span-1 md:col-span-3 mt-16 mb-8 reveal">
            <h2 class="text-3xl serif italic tracking-wide text-emerald-950">${cat}</h2>
            <div class="w-20 h-px bg-stone-300 mt-2"></div>
        </div>
        ${PRODUCTS.filter(p => p.category === cat).map((product, index) => `
            <div class="reveal group" style="transition-delay: ${index * 50}ms">
                <div class="relative overflow-hidden aspect-[4/5] bg-stone-50 flex items-center justify-center">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition duration-1000 group-hover:scale-110">
                    <div class="absolute inset-0 bg-emerald-950/20 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center p-6">
                        <button onclick="addToBag('${product.id}')" class="bg-white text-emerald-950 px-8 py-4 text-[10px] uppercase tracking-[0.3em] font-bold shadow-2xl hover:bg-emerald-950 hover:text-white transition duration-300">
                            Add to Bag
                        </button>
                    </div>
                </div>
                <div class="mt-6 text-center">
                    <h3 class="text-xs uppercase tracking-[0.2em] font-bold text-stone-700 min-h-[40px] flex items-center justify-center px-4 leading-relaxed">${product.name}</h3>
                    <p class="text-emerald-900 font-bold mt-2 text-lg">R${product.price}</p>
                </div>
            </div>
        `).join('')}
    `).join('');
}

// Global functions for HTML onclicks
window.addToBag = (id) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showToast();
    // NOT calling openCart() here as per user request to "just add it don't show a screen"
};

window.removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
};

window.updateQuantity = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity < 1) {
        window.removeFromCart(id);
    } else {
        updateCartUI();
    }
};

function showToast() {
    if (!toast) return;
    toast.className = "show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
}

function updateCartUI() {
    if (!cartItemsContainer || !cartCount || !cartTotal) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-center space-y-4">
                <i class="fa-solid fa-leaf text-stone-100 text-6xl"></i>
                <p class="text-stone-400 text-xs tracking-widest uppercase italic">Your selection is empty</p>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="flex space-x-4 animate-fade-in border-b border-stone-50 pb-6 group">
                <img src="${item.image}" class="w-20 h-24 object-cover bg-stone-100 shadow-sm">
                <div class="flex-grow flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start">
                            <h4 class="text-[10px] uppercase tracking-widest font-bold text-stone-800 leading-tight">${item.name}</h4>
                            <button onclick="removeFromCart('${item.id}')" class="text-stone-300 hover:text-red-500 transition ml-2">
                                <i class="fa-solid fa-xmark text-sm"></i>
                            </button>
                        </div>
                        <p class="text-emerald-900 text-xs font-bold mt-2 tracking-wide">R${item.price}</p>
                    </div>
                    <div class="flex items-center space-x-4 mt-4">
                        <div class="flex items-center space-x-3 border border-stone-100 px-2 py-1">
                            <button onclick="updateQuantity('${item.id}', -1)" class="w-6 h-6 flex items-center justify-center hover:bg-stone-50 text-stone-400 transition">-</button>
                            <span class="text-xs font-bold w-4 text-center">${item.quantity}</span>
                            <button onclick="updateQuantity('${item.id}', 1)" class="w-6 h-6 flex items-center justify-center hover:bg-stone-50 text-stone-400 transition">+</button>
                        </div>
                        <span class="text-[10px] uppercase font-bold text-stone-300">R${item.price * item.quantity}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    cartCount.textContent = count.toString();
    cartTotal.textContent = `R${total}`;
}

function openCart() {
    cartDrawer.classList.add('cart-open');
    cartBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('cart-open');
    cartBackdrop.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function initRevealAnimations() {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, observerOptions);
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function handleCheckout(e) {
    e.preventDefault();
    if (cart.length === 0) {
        alert('Please add items to your selection first.');
        return;
    }

    const formData = new FormData(e.target);
    const details = {
        recipient: formData.get('recipient'),
        date: formData.get('date'),
        message: formData.get('message'),
        address: formData.get('address')
    };

    let orderList = cart.map(item => `• ${item.name} (x${item.quantity}) - R${item.price * item.quantity}`).join('\n');
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const whatsappMessage = encodeURIComponent(
        `*✨ NEW ORDER - MOMOLUXURIOUS FLORALS ✨*\n\n` +
        `*Selected Items:*\n${orderList}\n\n` +
        `*Grand Total: R${total}*\n\n` +
        `*Delivery Logistics:*\n` +
        `👤 Recipient: ${details.recipient}\n` +
        `📅 Date: ${details.date}\n` +
        `📍 Location: ${details.address}\n` +
        `💌 Personal Note: "${details.message}"\n\n` +
        `Please confirm availability for this bespoke order.`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`, '_blank');
}

// Initial Events
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initRevealAnimations();
    updateCartUI();
    
    document.getElementById('cart-toggle').addEventListener('click', openCart);
    document.getElementById('cart-close').addEventListener('click', closeCart);
    document.getElementById('cart-backdrop').addEventListener('click', closeCart);
    document.getElementById('checkout-shortcut').addEventListener('click', () => {
        closeCart();
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
    bookingForm.addEventListener('submit', handleCheckout);
});
