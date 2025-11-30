// Suggestions Page JavaScript

class SuggestionsPage {
    constructor() {
        this.tripData = null;
        this.suggestions = [];
        this.filteredSuggestions = [];
        this.currentView = 'grid';
        this.currentSort = 'recommended';
        this.filters = {
            priceMax: 10000,
            transport: [],
            accommodation: [],
            rating: [],
            amenity: []
        };
        
        this.init();
    }

    init() {
        this.loadTripData();
        this.generateSuggestions();
        this.setupFilters();
        this.setupViewToggle();
        this.setupSort();
        this.displaySuggestions();
        this.updateCartBadge();
    }

    loadTripData() {
        const saved = localStorage.getItem('tripPlan');
        if (saved) {
            this.tripData = JSON.parse(saved);
        }
    }

    generateSuggestions() {
        // Generate sample suggestions based on trip data
        const budget = this.tripData?.budget || 5000;
        const destinations = this.tripData?.destinations || [
            { name: 'Paris, France', flag: '🇫🇷' },
            { name: 'Rome, Italy', flag: '🇮🇹' }
        ];

        this.suggestions = [];
        
        destinations.forEach((dest, index) => {
            // Generate 3-4 options per destination
            const optionsCount = 3 + Math.floor(Math.random() * 2);
            
            for (let i = 0; i < optionsCount; i++) {
                const basePrice = budget / destinations.length;
                const variation = (Math.random() - 0.5) * 0.4;
                const price = Math.round(basePrice * (1 + variation));
                
                const transports = ['air', 'train', 'road'];
                const accommodations = ['hotel', 'resort', 'apartment'];
                const ratings = [3, 4, 5];
                
                this.suggestions.push({
                    id: `sug-${index}-${i}`,
                    destination: dest.name,
                    flag: dest.flag,
                    price: price,
                    rating: ratings[Math.floor(Math.random() * ratings.length)],
                    transport: transports[Math.floor(Math.random() * transports.length)],
                    accommodation: accommodations[Math.floor(Math.random() * accommodations.length)],
                    amenities: this.getRandomAmenities(),
                    duration: this.tripData?.duration || 7,
                    image: `https://source.unsplash.com/400x300/?${dest.name.split(',')[0]},travel,${i}`
                });
            }
        });

        this.filteredSuggestions = [...this.suggestions];
    }

    getRandomAmenities() {
        const all = ['wifi', 'breakfast', 'pool', 'gym'];
        const count = 2 + Math.floor(Math.random() * 3);
        return all.sort(() => 0.5 - Math.random()).slice(0, count);
    }

    setupFilters() {
        // Price slider
        const priceSlider = document.getElementById('priceSlider');
        const maxPrice = document.getElementById('maxPrice');
        
        if (priceSlider) {
            priceSlider.addEventListener('input', (e) => {
                maxPrice.value = e.target.value;
                this.filters.priceMax = parseInt(e.target.value);
                this.applyFilters();
            });
        }

        if (maxPrice) {
            maxPrice.addEventListener('input', (e) => {
                priceSlider.value = e.target.value;
                this.filters.priceMax = parseInt(e.target.value);
                this.applyFilters();
            });
        }

        // Checkboxes
        document.querySelectorAll('[data-filter]').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const filterType = checkbox.getAttribute('data-filter');
                const value = checkbox.value;
                
                if (checkbox.checked) {
                    if (!this.filters[filterType].includes(value)) {
                        this.filters[filterType].push(value);
                    }
                } else {
                    this.filters[filterType] = this.filters[filterType].filter(v => v !== value);
                }
                
                this.applyFilters();
            });
        });

        // Reset button
        document.getElementById('resetFilters')?.addEventListener('click', () => {
            this.resetFilters();
        });
    }

    applyFilters() {
        this.filteredSuggestions = this.suggestions.filter(sug => {
            // Price filter
            if (sug.price > this.filters.priceMax) return false;
            
            // Transport filter
            if (this.filters.transport.length > 0 && !this.filters.transport.includes(sug.transport)) return false;
            
            // Accommodation filter
            if (this.filters.accommodation.length > 0 && !this.filters.accommodation.includes(sug.accommodation)) return false;
            
            // Rating filter
            if (this.filters.rating.length > 0 && !this.filters.rating.includes(sug.rating.toString())) return false;
            
            // Amenity filter
            if (this.filters.amenity.length > 0) {
                const hasAmenity = this.filters.amenity.some(a => sug.amenities.includes(a));
                if (!hasAmenity) return false;
            }
            
            return true;
        });

        this.updateActiveFilters();
        this.displaySuggestions();
    }

    updateActiveFilters() {
        const container = document.getElementById('activeFilters');
        if (!container) return;

        const chips = [];
        
        Object.keys(this.filters).forEach(key => {
            if (key === 'priceMax' && this.filters[key] < 10000) {
                chips.push(`Max: $${this.filters[key]}`);
            } else if (Array.isArray(this.filters[key]) && this.filters[key].length > 0) {
                this.filters[key].forEach(value => {
                    chips.push(value);
                });
            }
        });

        if (chips.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = chips.map(chip => `
            <div class="filter-chip">
                ${chip}
                <button onclick="suggestionsPage.removeFilter('${chip}')">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M10 4L4 10M4 4L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
        `).join('');
    }

    removeFilter(chip) {
        // Find and uncheck the corresponding checkbox
        document.querySelectorAll('[data-filter]').forEach(checkbox => {
            if (checkbox.value === chip) {
                checkbox.checked = false;
                checkbox.dispatchEvent(new Event('change'));
            }
        });
    }

    resetFilters() {
        this.filters = {
            priceMax: 10000,
            transport: [],
            accommodation: [],
            rating: [],
            amenity: []
        };

        document.querySelectorAll('[data-filter]').forEach(checkbox => {
            checkbox.checked = false;
        });

        document.getElementById('priceSlider').value = 10000;
        document.getElementById('maxPrice').value = 10000;

        this.applyFilters();
    }

    setupViewToggle() {
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const view = btn.getAttribute('data-view');
                this.currentView = view;
                
                const grid = document.getElementById('suggestionsGrid');
                if (view === 'list') {
                    grid.classList.add('list-view');
                } else {
                    grid.classList.remove('list-view');
                }
            });
        });
    }

    setupSort() {
        document.getElementById('sortSelect')?.addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.sortSuggestions();
            this.displaySuggestions();
        });
    }

    sortSuggestions() {
        switch (this.currentSort) {
            case 'price-low':
                this.filteredSuggestions.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredSuggestions.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                this.filteredSuggestions.sort((a, b) => b.rating - a.rating);
                break;
            default:
                // Recommended - keep original order
                break;
        }
    }

    displaySuggestions() {
        const grid = document.getElementById('suggestionsGrid');
        const count = document.getElementById('resultsCount');
        
        if (!grid) return;

        if (this.filteredSuggestions.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem;">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style="margin-bottom: 1rem;">
                        <circle cx="32" cy="32" r="30" stroke="#E5E5E5" stroke-width="2"/>
                        <path d="M32 20V32M32 44H32.02" stroke="#A3A3A3" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                    <h3 style="margin-bottom: 0.5rem;">No suggestions found</h3>
                    <p style="color: var(--gray-600);">Try adjusting your filters</p>
                </div>
            `;
            count.textContent = 'No results';
            return;
        }

        count.textContent = `${this.filteredSuggestions.length} itineraries found`;

        grid.innerHTML = this.filteredSuggestions.map(sug => this.createSuggestionCard(sug)).join('');
    }

    createSuggestionCard(sug) {
        const transportIcons = {
            air: '✈️',
            train: '🚂',
            road: '🚌',
            car: '🚗'
        };

        const accommodationLabels = {
            hotel: 'Hotel',
            resort: 'Resort',
            hostel: 'Hostel',
            apartment: 'Apartment'
        };

        return `
            <div class="suggestion-card" onclick="suggestionsPage.showDetail('${sug.id}')">
                <div class="card-image" style="background-image: url('${sug.image}')">
                    <div class="card-badge">${sug.duration} Days</div>
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <div class="card-title">
                            <h3>${sug.flag} ${sug.destination}</h3>
                            <div class="card-subtitle">${accommodationLabels[sug.accommodation]}</div>
                        </div>
                        <div class="card-rating">
                            ${'★'.repeat(sug.rating)}
                        </div>
                    </div>
                    
                    <div class="card-features">
                        <span class="feature-icon">${transportIcons[sug.transport]}</span>
                        ${sug.amenities.includes('wifi') ? '<span class="feature-icon">📶</span>' : ''}
                        ${sug.amenities.includes('breakfast') ? '<span class="feature-icon">🍳</span>' : ''}
                        ${sug.amenities.includes('pool') ? '<span class="feature-icon">🏊</span>' : ''}
                        ${sug.amenities.includes('gym') ? '<span class="feature-icon">💪</span>' : ''}
                    </div>
                    
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-label">Total Price</span>
                            <span class="price-value">$${sug.price.toLocaleString()}</span>
                        </div>
                        <div class="card-actions">
                            <button class="btn-icon" onclick="event.stopPropagation(); suggestionsPage.toggleWishlist('${sug.id}')">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 17.5L8.5 16.1C4 12.1 1 9.4 1 6.1C1 3.4 3.1 1.25 5.75 1.25C7.3 1.25 8.8 2 10 3.2C11.2 2 12.7 1.25 14.25 1.25C16.9 1.25 19 3.4 19 6.1C19 9.4 16 12.1 11.5 16.1L10 17.5Z" stroke="currentColor" stroke-width="1.5"/>
                                </svg>
                            </button>
                            <button class="btn-add-cart" onclick="event.stopPropagation(); suggestionsPage.addToCart('${sug.id}')">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showDetail(id) {
        const sug = this.suggestions.find(s => s.id === id);
        if (!sug) return;

        const modal = document.getElementById('detailModal');
        const content = document.getElementById('modalContent');

        content.innerHTML = `
            <div style="padding: 2rem;">
                <h2 style="margin-bottom: 1rem;">${sug.flag} ${sug.destination}</h2>
                <div style="margin-bottom: 1.5rem;">
                    <img src="${sug.image}" alt="${sug.destination}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 0.75rem;">
                </div>
                <div style="display: grid; gap: 1rem; margin-bottom: 2rem;">
                    <div><strong>Duration:</strong> ${sug.duration} days</div>
                    <div><strong>Transportation:</strong> ${sug.transport}</div>
                    <div><strong>Accommodation:</strong> ${sug.accommodation}</div>
                    <div><strong>Rating:</strong> ${'★'.repeat(sug.rating)}</div>
                    <div><strong>Price:</strong> $${sug.price.toLocaleString()}</div>
                </div>
                <button class="btn btn-primary" onclick="suggestionsPage.addToCart('${sug.id}'); closeModal();" style="width: 100%;">
                    Add to Cart
                </button>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    addToCart(id) {
        const sug = this.suggestions.find(s => s.id === id);
        if (!sug) return;

        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push(sug);
        localStorage.setItem('cart', JSON.stringify(cart));

        this.updateCartBadge();
        this.showToast('Added to cart!', 'success');
    }

    toggleWishlist(id) {
        this.showToast('Added to wishlist!', 'success');
    }

    updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const badge = document.getElementById('cartBadge');
        if (badge) {
            badge.textContent = cart.length;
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
            border-left: 3px solid ${type === 'success' ? '#10B981' : '#EF4444'};
            z-index: 10000;
            animation: slideIn 0.2s ease;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

function closeModal() {
    document.getElementById('detailModal').classList.add('hidden');
}

// Initialize
let suggestionsPage;
document.addEventListener('DOMContentLoaded', () => {
    suggestionsPage = new SuggestionsPage();
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

