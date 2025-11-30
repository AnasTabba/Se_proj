// Confirmation Page JavaScript

class ConfirmationPage {
    constructor() {
        this.booking = null;
        this.init();
    }

    init() {
        this.loadBooking();
        this.displayBookingDetails();
    }

    loadBooking() {
        const saved = localStorage.getItem('currentBooking');
        if (saved) {
            this.booking = JSON.parse(saved);
        } else {
            // No booking data, show error
            this.showError();
        }
    }

    displayBookingDetails() {
        if (!this.booking) return;

        // Booking ID
        document.getElementById('bookingId').textContent = this.booking.bookingId;

        // Booking Date
        const date = new Date(this.booking.date);
        document.getElementById('bookingDate').textContent = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Email
        document.getElementById('bookingEmail').textContent = this.booking.contact.email;

        // Total
        document.getElementById('bookingTotal').textContent = `$${this.booking.total.toLocaleString()}`;

        // Trip Details
        this.displayTripDetails();
    }

    displayTripDetails() {
        const container = document.getElementById('tripDetails');
        if (!container) return;

        container.innerHTML = this.booking.items.map(item => `
            <div class="trip-item">
                <div class="trip-image" style="background-image: url('${item.image}')"></div>
                <div class="trip-info">
                    <h3>${item.flag} ${item.destination}</h3>
                    <div class="trip-details-list">
                        <div>Duration: ${item.duration} days</div>
                        <div>Accommodation: ${this.getAccommodationLabel(item.accommodation)}</div>
                        <div>Transportation: ${this.getTransportLabel(item.transport)}</div>
                        <div>Rating: ${'★'.repeat(item.rating)}</div>
                    </div>
                    <div class="trip-price">$${item.price.toLocaleString()}</div>
                </div>
            </div>
        `).join('');
    }

    getAccommodationLabel(type) {
        const labels = {
            hotel: '🏨 Hotel',
            resort: '🏖️ Resort',
            hostel: '🏠 Hostel',
            apartment: '🏢 Apartment'
        };
        return labels[type] || type;
    }

    getTransportLabel(type) {
        const labels = {
            air: '✈️ Flight',
            train: '🚂 Train',
            road: '🚌 Bus',
            car: '🚗 Car Rental'
        };
        return labels[type] || type;
    }

    showError() {
        document.querySelector('.confirmation-container').innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem;">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style="margin-bottom: 2rem; color: #EF4444;">
                    <circle cx="40" cy="40" r="38" stroke="currentColor" stroke-width="2"/>
                    <path d="M40 25V45M40 55H40.02" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <h2>Booking Not Found</h2>
                <p style="color: var(--gray-600); margin-bottom: 2rem;">We couldn't find your booking details.</p>
                <a href="dashboard.html" class="btn btn-primary">Go to Dashboard</a>
            </div>
        `;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new ConfirmationPage();
    
    // Confetti effect (optional)
    if (typeof confetti !== 'undefined') {
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }, 1000);
    }
});

