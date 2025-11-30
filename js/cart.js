// Shopping Cart JavaScript

class ShoppingCart {
    constructor() {
        this.cart = [];
        this.serviceFeeRate = 0.05; // 5%
        this.taxRate = 0.08; // 8%
        this.promoCode = null;
        this.promoDiscount = 0;
        
        this.init();
    }

    init() {
        this.loadCart();
        this.displayCart();
        this.updateSummary();
        this.setupEventListeners();
    }

    loadCart() {
        const saved = localStorage.getItem('cart');
        if (saved) {
            this.cart = JSON.parse(saved);
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    setupEventListeners() {
        const checkoutBtn = document.getElementById('checkoutBtn');
        const applyPromo = document.getElementById('applyPromo');

        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => this.proceedToCheckout());
        }

        if (applyPromo) {
            applyPromo.addEventListener('click', () => this.applyPromoCode());
        }

        // Enter key on promo input
        const promoInput = document.getElementById('promoInput');
        if (promoInput) {
            promoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.applyPromoCode();
                }
            });
        }
    }

    displayCart() {
        const container = document.getElementById('cartItems');
        const countEl = document.getElementById('cartItemCount');

        if (!container) return;

        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="38" stroke="currentColor" stroke-width="2"/>
                        <path d="M20 20L60 60M60 20L20 60" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <h2>Your cart is empty</h2>
                    <p>Start adding trips to your cart to see them here</p>
                    <a href="suggestions.html" class="btn btn-primary">Browse Destinations</a>
                </div>
            `;
            countEl.textContent = 'No items in cart';
            return;
        }

        countEl.textContent = `${this.cart.length} item${this.cart.length > 1 ? 's' : ''} in your cart`;

        container.innerHTML = this.cart.map((item, index) => this.createCartItemHTML(item, index)).join('');
    }

    createCartItemHTML(item, index) {
        const transportIcons = {
            air: '✈️ Flight',
            train: '🚂 Train',
            road: '🚌 Bus',
            car: '🚗 Car Rental'
        };

        const accommodationLabels = {
            hotel: '🏨 Hotel',
            resort: '🏖️ Resort',
            hostel: '🏠 Hostel',
            apartment: '🏢 Apartment'
        };

        return `
            <div class="cart-item">
                <div class="item-image" style="background-image: url('${item.image}')"></div>
                
                <div class="item-details">
                    <div class="item-title">${item.flag} ${item.destination}</div>
                    <div class="item-subtitle">${accommodationLabels[item.accommodation] || item.accommodation}</div>
                    
                    <div class="item-features">
                        <span class="feature-badge">${transportIcons[item.transport] || item.transport}</span>
                        <span class="feature-badge">${'★'.repeat(item.rating)}</span>
                        <span class="feature-badge">${item.duration} Days</span>
                    </div>
                    
                    <div class="item-info">
                        ${item.amenities.includes('wifi') ? '<div class="info-row">📶 Free WiFi</div>' : ''}
                        ${item.amenities.includes('breakfast') ? '<div class="info-row">🍳 Breakfast Included</div>' : ''}
                        ${item.amenities.includes('pool') ? '<div class="info-row">🏊 Swimming Pool</div>' : ''}
                        ${item.amenities.includes('gym') ? '<div class="info-row">💪 Fitness Center</div>' : ''}
                    </div>
                </div>
                
                <div class="item-actions">
                    <div class="item-price">$${item.price.toLocaleString()}</div>
                    <button class="remove-item" onclick="cart.removeItem(${index})">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M14 4L4 14M4 4L14 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        Remove
                    </button>
                </div>
            </div>
        `;
    }

    removeItem(index) {
        this.cart.splice(index, 1);
        this.saveCart();
        this.displayCart();
        this.updateSummary();
        this.updateCartBadge();
        this.showToast('Item removed from cart', 'info');
    }

    updateSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + item.price, 0);
        const serviceFee = Math.round(subtotal * this.serviceFeeRate);
        const taxableAmount = subtotal + serviceFee;
        const tax = Math.round(taxableAmount * this.taxRate);
        const discount = Math.round(subtotal * this.promoDiscount);
        const total = subtotal + serviceFee + tax - discount;

        document.getElementById('summaryItemCount').textContent = this.cart.length;
        document.getElementById('summarySubtotal').textContent = `$${subtotal.toLocaleString()}`;
        document.getElementById('summaryFee').textContent = `$${serviceFee.toLocaleString()}`;
        document.getElementById('summaryTax').textContent = `$${tax.toLocaleString()}`;
        document.getElementById('summaryTotal').textContent = `$${total.toLocaleString()}`;

        // Enable/disable checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.disabled = this.cart.length === 0;
        }
    }

    applyPromoCode() {
        const input = document.getElementById('promoInput');
        const code = input.value.trim().toUpperCase();

        // Sample promo codes
        const promoCodes = {
            'SAVE10': { discount: 0.10, label: '10% OFF' },
            'SAVE20': { discount: 0.20, label: '20% OFF' },
            'FIRST': { discount: 0.15, label: '15% OFF First Booking' }
        };

        if (promoCodes[code]) {
            this.promoCode = code;
            this.promoDiscount = promoCodes[code].discount;
            this.updateSummary();
            this.showPromoApplied(promoCodes[code].label);
            this.showToast(`Promo code applied: ${promoCodes[code].label}`, 'success');
            input.value = '';
        } else {
            this.showToast('Invalid promo code', 'error');
        }
    }

    showPromoApplied(label) {
        const promoDiv = document.querySelector('.promo-code');
        if (!document.querySelector('.promo-applied')) {
            const appliedDiv = document.createElement('div');
            appliedDiv.className = 'promo-applied';
            appliedDiv.innerHTML = `
                <span>✓ ${label} Applied</span>
                <button onclick="cart.removePromo()">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            `;
            promoDiv.parentNode.insertBefore(appliedDiv, promoDiv);
        }
    }

    removePromo() {
        this.promoCode = null;
        this.promoDiscount = 0;
        document.querySelector('.promo-applied')?.remove();
        this.updateSummary();
        this.showToast('Promo code removed', 'info');
    }

    proceedToCheckout() {
        if (this.cart.length === 0) {
            this.showToast('Your cart is empty', 'error');
            return;
        }

        // Save checkout data
        const checkoutData = {
            items: this.cart,
            promoCode: this.promoCode,
            promoDiscount: this.promoDiscount
        };
        localStorage.setItem('checkoutData', JSON.stringify(checkoutData));

        // Navigate to booking page
        window.location.href = 'booking.html';
    }

    updateCartBadge() {
        // Update badge in navbar if present
        const badge = document.querySelector('.badge');
        if (badge) {
            badge.textContent = this.cart.length;
        }
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.1);
            border: 1px solid #E5E5E5;
            font-size: 0.938rem;
            z-index: 10000;
            animation: slideIn 0.2s ease;
        `;

        if (type === 'success') {
            toast.style.borderLeft = '3px solid #10B981';
        } else if (type === 'error') {
            toast.style.borderLeft = '3px solid #EF4444';
        } else if (type === 'info') {
            toast.style.borderLeft = '3px solid #3B82F6';
        }

        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

// Initialize
let cart;
document.addEventListener('DOMContentLoaded', () => {
    cart = new ShoppingCart();
});

// Add animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

