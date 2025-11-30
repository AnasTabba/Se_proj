// Dashboard JavaScript

class Dashboard {
    constructor() {
        this.cartCount = 0;
        this.isGuest = false;
        this.init();
    }

    init() {
        this.setupUserMenu();
        this.updateDate();
        this.loadCartCount();
        this.setupWishlistButtons();
        this.checkAuth();
    }

    checkAuth() {
        // Check if user is logged in or guest
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const urlParams = new URLSearchParams(window.location.search);
        this.isGuest = urlParams.get('guest') === 'true';
        
        // Update welcome message for guest users
        if (this.isGuest) {
            const welcomeSection = document.querySelector('.welcome-text h1');
            if (welcomeSection) {
                welcomeSection.textContent = 'Welcome! 👋';
            }
            const welcomeSubtext = document.querySelector('.welcome-text p');
            if (welcomeSubtext) {
                welcomeSubtext.textContent = 'Browse our amazing destinations and start planning!';
            }
        }
    }

    setupUserMenu() {
        const menuBtn = document.getElementById('userMenuBtn');
        const dropdown = document.getElementById('userDropdown');

        if (menuBtn && dropdown) {
            menuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('hidden');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!menuBtn.contains(e.target) && !dropdown.contains(e.target)) {
                    dropdown.classList.add('hidden');
                }
            });

            // Handle logout
            const logoutBtn = dropdown.querySelector('.logout');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleLogout();
                });
            }
        }
    }

    handleLogout() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('rememberMe');
        window.location.href = 'index.html';
    }

    updateDate() {
        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            const now = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    loadCartCount() {
        // Load cart count from localStorage
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        this.cartCount = cart.length;
        this.updateCartBadge();
    }

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            badge.textContent = this.cartCount;
        }
    }

    setupWishlistButtons() {
        const wishlistBtns = document.querySelectorAll('.wishlist-btn');
        
        wishlistBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Toggle wishlist
                btn.classList.toggle('active');
                
                // Update SVG fill
                const svg = btn.querySelector('path');
                if (btn.classList.contains('active')) {
                    svg.setAttribute('fill', 'currentColor');
                    this.showToast('Added to wishlist', 'success');
                } else {
                    svg.setAttribute('fill', 'none');
                    this.showToast('Removed from wishlist', 'info');
                }
            });
        });
    }

    showToast(message, type = 'success') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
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
            animation: slideInRight 0.2s ease;
        `;
        
        if (type === 'success') {
            toast.style.borderLeft = '3px solid #10B981';
        } else if (type === 'error') {
            toast.style.borderLeft = '3px solid #EF4444';
        } else if (type === 'info') {
            toast.style.borderLeft = '3px solid #3B82F6';
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Global function for quick add to cart
function addQuickTrip(destination, price) {
    const trip = {
        id: 'quick-' + Date.now(),
        destination: destination,
        flag: getFlag(destination),
        price: price,
        rating: 4 + Math.floor(Math.random() * 2),
        transport: 'air',
        accommodation: 'hotel',
        amenities: ['wifi', 'breakfast'],
        duration: 7,
        image: `https://source.unsplash.com/400x300/?${destination.split(',')[0]},travel`
    };

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(trip);
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update badge
    document.getElementById('cartBadge').textContent = cart.length;

    // Show toast
    const toast = document.createElement('div');
    toast.textContent = `${destination} added to cart!`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.1);
        border-left: 3px solid #10B981;
        z-index: 10000;
        animation: slideInRight 0.2s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function getFlag(destination) {
    const flags = {
        'Paris': '🇫🇷',
        'Rome': '🇮🇹',
        'Barcelona': '🇪🇸',
        'Dubai': '🇦🇪',
        'Tokyo': '🇯🇵',
        'Bali': '🇮🇩',
        'London': '🇬🇧',
        'Istanbul': '🇹🇷'
    };
    for (let city in flags) {
        if (destination.includes(city)) return flags[city];
    }
    return '🌍';
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});

// Add slide in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .wishlist-btn.active {
        color: #EF4444;
    }
`;
document.head.appendChild(style);

