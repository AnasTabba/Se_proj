// My Trips Page JavaScript

class MyTripsPage {
    constructor() {
        this.bookings = [];
        this.currentTab = 'upcoming';
        this.init();
    }

    init() {
        this.loadBookings();
        this.setupTabs();
        this.displayTrips();
        this.updateCartBadge();
    }

    loadBookings() {
        const saved = localStorage.getItem('bookings');
        if (saved) {
            this.bookings = JSON.parse(saved);
        }
    }

    setupTabs() {
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.getAttribute('data-tab');
                this.switchTab(tab);
            });
        });
    }

    switchTab(tab) {
        this.currentTab = tab;

        // Update buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
        });

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tab}Tab`);
        });

        this.displayTrips();
    }

    displayTrips() {
        const upcomingContainer = document.getElementById('upcomingTrips');
        const pastContainer = document.getElementById('pastTrips');
        const cancelledContainer = document.getElementById('cancelledTrips');

        const now = new Date();
        const upcoming = this.bookings.filter(b => {
            if (b.status === 'cancelled') return false;
            const tripDate = new Date(b.date);
            tripDate.setDate(tripDate.getDate() + 7); // Assume trips are 7 days after booking
            return tripDate > now;
        });

        const past = this.bookings.filter(b => {
            if (b.status === 'cancelled') return false;
            const tripDate = new Date(b.date);
            tripDate.setDate(tripDate.getDate() + 7);
            return tripDate <= now;
        });

        const cancelled = this.bookings.filter(b => b.status === 'cancelled');

        // Update counts
        document.getElementById('upcomingCount').textContent = upcoming.length;
        document.getElementById('pastCount').textContent = past.length;
        document.getElementById('cancelledCount').textContent = cancelled.length;

        // Display trips
        this.renderTrips(upcoming, upcomingContainer, 'upcoming');
        this.renderTrips(past, pastContainer, 'past');
        this.renderTrips(cancelled, cancelledContainer, 'cancelled');
    }

    renderTrips(trips, container, type) {
        if (trips.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="2"/>
                        <path d="M32 20V32M32 44H32.02" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                    <h3>No ${type} trips</h3>
                    <p>${this.getEmptyMessage(type)}</p>
                    ${type === 'upcoming' ? '<a href="plan-trip.html" class="btn btn-primary">Plan a Trip</a>' : ''}
                </div>
            `;
            return;
        }

        container.innerHTML = trips.map(booking => this.createTripCard(booking, type)).join('');
    }

    getEmptyMessage(type) {
        switch (type) {
            case 'upcoming':
                return 'Start planning your next adventure!';
            case 'past':
                return 'Your completed trips will appear here';
            case 'cancelled':
                return 'No cancelled trips';
            default:
                return '';
        }
    }

    createTripCard(booking, type) {
        const firstItem = booking.items[0];
        const tripDate = new Date(booking.date);
        tripDate.setDate(tripDate.getDate() + 14); // Assume trip is 14 days after booking
        
        const daysUntil = Math.ceil((tripDate - new Date()) / (1000 * 60 * 60 * 24));
        const statusClass = type === 'cancelled' ? 'cancelled' : type === 'past' ? 'completed' : 'confirmed';
        const statusText = type === 'cancelled' ? 'Cancelled' : type === 'past' ? 'Completed' : 'Confirmed';

        return `
            <div class="trip-card">
                <div class="trip-card-image" style="background-image: url('${firstItem.image}')">
                    ${type === 'upcoming' ? `<div class="countdown-badge">In ${daysUntil} days</div>` : ''}
                </div>
                
                <div class="trip-card-content">
                    <div class="trip-card-header">
                        <div>
                            <div class="trip-title">${firstItem.flag} ${firstItem.destination}</div>
                            <div class="trip-subtitle">${booking.items.length} destination${booking.items.length > 1 ? 's' : ''}</div>
                        </div>
                        <span class="trip-status ${statusClass}">${statusText}</span>
                    </div>
                    
                    <div class="trip-details">
                        <div class="detail-row">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M5 1V3M11 1V3M2 6H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            <span>${tripDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div class="detail-row">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 2L3 6L8 10L13 6L8 2Z" stroke="currentColor" stroke-width="1.5"/>
                            </svg>
                            <span>${firstItem.accommodation} • ${firstItem.duration} days</span>
                        </div>
                    </div>
                    
                    <div class="trip-booking-info">
                        <div class="booking-id">Booking ID: ${booking.bookingId}</div>
                        <div class="booking-total">$${booking.total.toLocaleString()}</div>
                    </div>
                </div>
                
                <div class="trip-card-actions">
                    <button class="action-btn primary" onclick="myTrips.viewDetails('${booking.bookingId}')">View Details</button>
                    ${type === 'upcoming' ? `<button class="action-btn" onclick="myTrips.downloadTicket('${booking.bookingId}')">Download</button>` : ''}
                    ${type === 'upcoming' ? `<button class="action-btn" style="color: var(--error);" onclick="myTrips.cancelTrip('${booking.bookingId}')">Cancel Trip</button>` : ''}
                </div>
            </div>
        `;
    }

    viewDetails(bookingId) {
        const booking = this.bookings.find(b => b.bookingId === bookingId);
        if (!booking) return;

        const modal = document.getElementById('tripModal');
        const content = document.getElementById('modalContent');

        const tripDate = new Date(booking.date);
        tripDate.setDate(tripDate.getDate() + 14);

        content.innerHTML = `
            <div style="padding: 2rem;">
                <h2 style="margin-bottom: 1rem;">Trip Details</h2>
                
                <div style="display: grid; gap: 1.5rem; margin-bottom: 2rem;">
                    <div>
                        <div style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.25rem;">Booking ID</div>
                        <div style="font-weight: 600;">${booking.bookingId}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.25rem;">Status</div>
                        <div><span class="trip-status ${booking.status === 'cancelled' ? 'cancelled' : 'confirmed'}">${booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</span></div>
                    </div>
                    <div>
                        <div style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.25rem;">Trip Date</div>
                        <div style="font-weight: 600;">${tripDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.25rem;">Total Amount</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--gray-900);">$${booking.total.toLocaleString()}</div>
                    </div>
                </div>

                <h3 style="margin-bottom: 1rem;">Destinations</h3>
                <div style="display: grid; gap: 1rem;">
                    ${booking.items.map(item => `
                        <div style="display: flex; gap: 1rem; padding: 1rem; background: var(--gray-50); border-radius: 0.75rem;">
                            <img src="${item.image}" style="width: 100px; height: 100px; border-radius: 0.5rem; object-fit: cover;">
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">${item.flag} ${item.destination}</div>
                                <div style="font-size: 0.875rem; color: var(--gray-600);">
                                    ${item.accommodation} • ${item.duration} days<br>
                                    ${'★'.repeat(item.rating)}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top: 2rem; display: flex; gap: 1rem;">
                    <button class="btn btn-primary" style="flex: 1;" onclick="window.print()">Download Receipt</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    downloadTicket(bookingId) {
        this.showToast('Downloading ticket...', 'success');
        // In real app, would download PDF
    }

    cancelTrip(bookingId) {
        if (!confirm('Are you sure you want to cancel this trip? This action cannot be undone.')) {
            return;
        }

        const booking = this.bookings.find(b => b.bookingId === bookingId);
        if (booking) {
            booking.status = 'cancelled';
            localStorage.setItem('bookings', JSON.stringify(this.bookings));
            this.displayTrips();
            this.showToast('Trip cancelled successfully', 'success');
        }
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
    document.getElementById('tripModal').classList.add('hidden');
}

// Initialize
let myTrips;
document.addEventListener('DOMContentLoaded', () => {
    myTrips = new MyTripsPage();
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

