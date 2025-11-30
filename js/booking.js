// Booking/Payment Page JavaScript

class BookingPage {
    constructor() {
        this.checkoutData = null;
        this.init();
    }

    init() {
        this.loadCheckoutData();
        this.displaySummary();
        this.setupFormHandlers();
        this.setupCardFormatting();
    }

    loadCheckoutData() {
        const saved = localStorage.getItem('checkoutData');
        if (saved) {
            this.checkoutData = JSON.parse(saved);
        } else {
            // No checkout data, redirect to cart
            window.location.href = 'cart.html';
        }
    }

    displaySummary() {
        if (!this.checkoutData) return;

        const { items, promoDiscount } = this.checkoutData;
        
        // Display items
        const itemsContainer = document.getElementById('summaryItems');
        if (itemsContainer) {
            itemsContainer.innerHTML = items.map(item => `
                <div class="summary-item">
                    <div class="summary-item-image" style="background-image: url('${item.image}')"></div>
                    <div class="summary-item-info">
                        <h4>${item.flag} ${item.destination}</h4>
                        <div class="summary-item-details">${item.duration} days • ${item.accommodation}</div>
                        <div class="summary-item-price">$${item.price.toLocaleString()}</div>
                    </div>
                </div>
            `).join('');
        }

        // Calculate totals
        const subtotal = items.reduce((sum, item) => sum + item.price, 0);
        const serviceFee = Math.round(subtotal * 0.05);
        const tax = Math.round((subtotal + serviceFee) * 0.08);
        const discount = Math.round(subtotal * (promoDiscount || 0));
        const total = subtotal + serviceFee + tax - discount;

        // Update summary
        document.getElementById('summarySubtotal').textContent = `$${subtotal.toLocaleString()}`;
        document.getElementById('summaryFee').textContent = `$${serviceFee.toLocaleString()}`;
        document.getElementById('summaryTax').textContent = `$${tax.toLocaleString()}`;
        document.getElementById('summaryTotal').textContent = `$${total.toLocaleString()}`;

        if (discount > 0) {
            document.getElementById('discountRow').style.display = 'flex';
            document.getElementById('summaryDiscount').textContent = `-$${discount.toLocaleString()}`;
        }

        // Store total for booking
        this.total = total;
    }

    setupFormHandlers() {
        const completeBtn = document.getElementById('completeBooking');
        
        if (completeBtn) {
            completeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.processBooking();
            });
        }

        // Payment method toggle
        document.querySelectorAll('input[name="payment"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const cardDetails = document.getElementById('cardDetails');
                if (e.target.value === 'card') {
                    cardDetails.style.display = 'grid';
                } else {
                    cardDetails.style.display = 'none';
                }
            });
        });
    }

    setupCardFormatting() {
        // Card number formatting
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\s/g, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
                e.target.value = formattedValue;
            });
        }

        // Expiry formatting
        const expiry = document.getElementById('expiry');
        if (expiry) {
            expiry.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                }
                e.target.value = value;
            });
        }

        // CVV - numbers only
        const cvv = document.getElementById('cvv');
        if (cvv) {
            cvv.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
            });
        }
    }

    validateForm() {
        // Contact info
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const country = document.getElementById('country').value;

        if (!fullName || !email || !phone || !country) {
            this.showToast('Please fill in all required contact fields', 'error');
            return false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showToast('Please enter a valid email address', 'error');
            return false;
        }

        // Payment validation
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        
        if (paymentMethod === 'card') {
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const expiry = document.getElementById('expiry').value;
            const cvv = document.getElementById('cvv').value;
            const cardName = document.getElementById('cardName').value.trim();

            if (!cardNumber || cardNumber.length < 13) {
                this.showToast('Please enter a valid card number', 'error');
                return false;
            }

            if (!expiry || expiry.length < 5) {
                this.showToast('Please enter a valid expiry date', 'error');
                return false;
            }

            if (!cvv || cvv.length < 3) {
                this.showToast('Please enter a valid CVV', 'error');
                return false;
            }

            if (!cardName) {
                this.showToast('Please enter the name on card', 'error');
                return false;
            }
        }

        // Terms checkbox
        const terms = document.getElementById('terms').checked;
        if (!terms) {
            this.showToast('Please agree to the Terms & Conditions', 'error');
            return false;
        }

        return true;
    }

    async processBooking() {
        if (!this.validateForm()) {
            return;
        }

        const btn = document.getElementById('completeBooking');
        btn.classList.add('loading');
        btn.disabled = true;

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Create booking data
        const bookingData = {
            bookingId: 'BK' + Date.now(),
            date: new Date().toISOString(),
            items: this.checkoutData.items,
            total: this.total,
            contact: {
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                country: document.getElementById('country').value
            },
            specialRequests: document.getElementById('requests').value,
            paymentMethod: document.querySelector('input[name="payment"]:checked').value,
            status: 'confirmed'
        };

        // Save booking
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(bookingData);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        // Clear cart and checkout data
        localStorage.removeItem('cart');
        localStorage.removeItem('checkoutData');

        // Save current booking for confirmation page
        localStorage.setItem('currentBooking', JSON.stringify(bookingData));

        // Redirect to confirmation
        window.location.href = 'confirmation.html';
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
        }

        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new BookingPage();
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

