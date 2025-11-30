// Trip Planning Wizard JavaScript

class TripWizard {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 4;
        this.selectedDestinations = [];
        this.tripData = {
            destinations: [],
            startDate: '',
            endDate: '',
            budget: 0,
            budgetAllocation: {
                accommodation: 35,
                transportation: 30,
                food: 20,
                activities: 15
            },
            preferences: {
                transportation: [],
                accommodation: [],
                starRating: null,
                cuisine: []
            }
        };
        
        this.popularDestinations = [
            { name: 'Paris, France', flag: '🇫🇷', country: 'France' },
            { name: 'Tokyo, Japan', flag: '🇯🇵', country: 'Japan' },
            { name: 'New York, USA', flag: '🇺🇸', country: 'USA' },
            { name: 'Rome, Italy', flag: '🇮🇹', country: 'Italy' },
            { name: 'Barcelona, Spain', flag: '🇪🇸', country: 'Spain' },
            { name: 'Dubai, UAE', flag: '🇦🇪', country: 'UAE' },
            { name: 'London, UK', flag: '🇬🇧', country: 'UK' },
            { name: 'Bali, Indonesia', flag: '🇮🇩', country: 'Indonesia' },
            { name: 'Sydney, Australia', flag: '🇦🇺', country: 'Australia' },
            { name: 'Bangkok, Thailand', flag: '🇹🇭', country: 'Thailand' },
            { name: 'Istanbul, Turkey', flag: '🇹🇷', country: 'Turkey' },
            { name: 'Amsterdam, Netherlands', flag: '🇳🇱', country: 'Netherlands' }
        ];
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupStep1();
        this.setupStep2();
        this.setupStep3();
        this.setupStep4();
        this.loadDestinations();
    }

    setupNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const generateBtn = document.getElementById('generateBtn');

        prevBtn.addEventListener('click', () => this.prevStep());
        nextBtn.addEventListener('click', () => this.nextStep());
        generateBtn.addEventListener('click', () => this.generateSuggestions());
    }

    setupStep1() {
        // Load destinations into grid
        this.loadDestinations();

        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                // In real app, would filter destinations
            });
        });

        // Search functionality
        const searchInput = document.getElementById('destinationSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterDestinations(e.target.value);
            });
        }
    }

    loadDestinations() {
        const grid = document.getElementById('destinationsGrid');
        if (!grid) return;

        grid.innerHTML = '';
        
        this.popularDestinations.forEach(dest => {
            const card = document.createElement('div');
            card.className = 'destination-option';
            card.innerHTML = `
                <div class="flag">${dest.flag}</div>
                <div class="name">${dest.name}</div>
            `;
            
            card.addEventListener('click', () => this.toggleDestination(dest, card));
            grid.appendChild(card);
        });
    }

    toggleDestination(dest, card) {
        const index = this.selectedDestinations.findIndex(d => d.name === dest.name);
        
        if (index > -1) {
            // Remove
            this.selectedDestinations.splice(index, 1);
            card.classList.remove('selected');
        } else {
            // Add (max 3)
            if (this.selectedDestinations.length >= 3) {
                this.showToast('You can select maximum 3 destinations', 'warning');
                return;
            }
            this.selectedDestinations.push(dest);
            card.classList.add('selected');
        }
        
        this.updateSelectedDestinations();
    }

    updateSelectedDestinations() {
        const container = document.getElementById('selectedDestinations');
        if (!container) return;

        if (this.selectedDestinations.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                        <path d="M24 8C17.3726 8 12 13.3726 12 20C12 28.5 21 38 24 40C27 38 36 28.5 36 20C36 13.3726 30.6274 8 24 8Z" stroke="currentColor" stroke-width="2"/>
                        <circle cx="24" cy="20" r="4" stroke="currentColor" stroke-width="2"/>
                    </svg>
                    <p>No destinations selected yet</p>
                </div>
            `;
        } else {
            container.innerHTML = this.selectedDestinations.map(dest => `
                <div class="selected-destination-item">
                    <div class="destination-info">
                        <span class="destination-flag">${dest.flag}</span>
                        <span class="destination-name">${dest.name}</span>
                    </div>
                    <button class="remove-destination" onclick="wizard.removeDestination('${dest.name}')">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
            `).join('');
        }
        
        this.tripData.destinations = this.selectedDestinations;
    }

    removeDestination(name) {
        const index = this.selectedDestinations.findIndex(d => d.name === name);
        if (index > -1) {
            this.selectedDestinations.splice(index, 1);
            this.updateSelectedDestinations();
            
            // Update visual state of destination cards
            document.querySelectorAll('.destination-option').forEach(card => {
                if (card.querySelector('.name').textContent === name) {
                    card.classList.remove('selected');
                }
            });
        }
    }

    filterDestinations(query) {
        const cards = document.querySelectorAll('.destination-option');
        cards.forEach(card => {
            const name = card.querySelector('.name').textContent.toLowerCase();
            if (name.includes(query.toLowerCase())) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    setupStep2() {
        // Date inputs
        const startDate = document.getElementById('startDate');
        const endDate = document.getElementById('endDate');
        
        if (startDate && endDate) {
            startDate.addEventListener('change', () => this.updateDuration());
            endDate.addEventListener('change', () => this.updateDuration());
        }

        // Budget input
        const budgetInput = document.getElementById('totalBudget');
        if (budgetInput) {
            budgetInput.addEventListener('input', () => this.updateBudgetBreakdown());
        }

        // Budget sliders
        const sliders = ['accom', 'transport', 'food', 'activity'];
        sliders.forEach(type => {
            const slider = document.getElementById(`${type}Slider`);
            if (slider) {
                slider.addEventListener('input', (e) => this.updateSlider(type, e.target.value));
            }
        });
    }

    updateDuration() {
        const start = document.getElementById('startDate').value;
        const end = document.getElementById('endDate').value;
        const display = document.getElementById('durationText');
        
        if (start && end) {
            const startDate = new Date(start);
            const endDate = new Date(end);
            const diffTime = Math.abs(endDate - startDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            display.textContent = `${diffDays} day${diffDays > 1 ? 's' : ''}`;
            display.style.color = 'var(--success)';
            display.style.fontWeight = '600';
            
            this.tripData.startDate = start;
            this.tripData.endDate = end;
            this.tripData.duration = diffDays;
        } else {
            display.textContent = 'Select dates to see duration';
            display.style.color = '';
            display.style.fontWeight = '';
        }
    }

    updateBudgetBreakdown() {
        const budget = parseInt(document.getElementById('totalBudget').value) || 0;
        this.tripData.budget = budget;
        
        // Update amounts for each category
        ['accom', 'transport', 'food', 'activity'].forEach(type => {
            const percentage = this.tripData.budgetAllocation[
                type === 'accom' ? 'accommodation' : 
                type === 'activity' ? 'activities' : type + 'ation'
            ];
            const amount = Math.round((budget * percentage) / 100);
            const amountEl = document.getElementById(`${type}Amount`);
            if (amountEl) {
                amountEl.textContent = amount.toLocaleString();
            }
        });
    }

    updateSlider(type, value) {
        // Update display
        document.getElementById(`${type}Value`).textContent = value;
        
        // Update tripData
        const key = type === 'accom' ? 'accommodation' : 
                    type === 'activity' ? 'activities' : 
                    type + 'ation';
        this.tripData.budgetAllocation[key] = parseInt(value);
        
        // Calculate total
        const total = Object.values(this.tripData.budgetAllocation).reduce((a, b) => a + b, 0);
        document.getElementById('totalAllocation').textContent = total;
        
        if (total > 100) {
            document.getElementById('totalAllocation').style.color = 'var(--error)';
        } else if (total < 100) {
            document.getElementById('totalAllocation').style.color = 'var(--warning)';
        } else {
            document.getElementById('totalAllocation').style.color = 'var(--success)';
        }
        
        // Update amounts
        this.updateBudgetBreakdown();
    }

    setupStep3() {
        // Transportation options
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.classList.toggle('selected');
                // Store in tripData
                const value = btn.getAttribute('data-value');
                if (value) {
                    const section = btn.closest('.preference-section');
                    const title = section.querySelector('h3').textContent.toLowerCase();
                    
                    if (title.includes('transportation')) {
                        this.toggleArrayValue(this.tripData.preferences.transportation, value);
                    } else if (title.includes('accommodation')) {
                        this.toggleArrayValue(this.tripData.preferences.accommodation, value);
                    }
                }
            });
        });

        // Star rating
        document.querySelectorAll('.star-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                this.tripData.preferences.starRating = btn.getAttribute('data-rating');
            });
        });

        // Cuisine tags
        document.querySelectorAll('.tag-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.classList.toggle('selected');
                const value = btn.getAttribute('data-value');
                if (value) {
                    this.toggleArrayValue(this.tripData.preferences.cuisine, value);
                }
            });
        });
    }

    toggleArrayValue(array, value) {
        const index = array.indexOf(value);
        if (index > -1) {
            array.splice(index, 1);
        } else {
            array.push(value);
        }
    }

    setupStep4() {
        // Edit buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const step = parseInt(btn.getAttribute('data-step'));
                this.goToStep(step);
            });
        });
    }

    updateReview() {
        // Destinations
        const destContent = document.getElementById('reviewDestinations');
        if (destContent) {
            destContent.innerHTML = this.tripData.destinations.map(d => `
                <div class="review-item">
                    <span>${d.flag} ${d.name}</span>
                </div>
            `).join('') || '<p>No destinations selected</p>';
        }

        // Dates & Budget
        const datesContent = document.getElementById('reviewDates');
        if (datesContent) {
            datesContent.innerHTML = `
                <div class="review-item">
                    <div class="review-label">Travel Dates</div>
                    <div class="review-value">${this.formatDate(this.tripData.startDate)} - ${this.formatDate(this.tripData.endDate)}</div>
                </div>
                <div class="review-item">
                    <div class="review-label">Duration</div>
                    <div class="review-value">${this.tripData.duration || 0} days</div>
                </div>
                <div class="review-item">
                    <div class="review-label">Total Budget</div>
                    <div class="review-value">$${this.tripData.budget.toLocaleString()}</div>
                </div>
            `;
        }

        // Preferences
        const prefContent = document.getElementById('reviewPreferences');
        if (prefContent) {
            const prefs = this.tripData.preferences;
            prefContent.innerHTML = `
                ${prefs.transportation.length ? `
                    <div class="review-item">
                        <div class="review-label">Transportation</div>
                        <div class="review-value">${prefs.transportation.join(', ')}</div>
                    </div>
                ` : ''}
                ${prefs.accommodation.length ? `
                    <div class="review-item">
                        <div class="review-label">Accommodation</div>
                        <div class="review-value">${prefs.accommodation.join(', ')}</div>
                    </div>
                ` : ''}
                ${prefs.starRating ? `
                    <div class="review-item">
                        <div class="review-label">Minimum Star Rating</div>
                        <div class="review-value">${prefs.starRating} stars</div>
                    </div>
                ` : ''}
                ${prefs.cuisine.length ? `
                    <div class="review-item">
                        <div class="review-label">Cuisine Preferences</div>
                        <div class="review-value">${prefs.cuisine.join(', ')}</div>
                    </div>
                ` : ''}
                ${!prefs.transportation.length && !prefs.accommodation.length && !prefs.starRating && !prefs.cuisine.length ? 
                    '<p>No preferences selected</p>' : ''}
            `;
        }
    }

    formatDate(dateStr) {
        if (!dateStr) return 'Not set';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    nextStep() {
        if (!this.validateStep(this.currentStep)) {
            return;
        }

        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateStepDisplay();
            
            if (this.currentStep === 4) {
                this.updateReview();
            }
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
        }
    }

    goToStep(step) {
        this.currentStep = step;
        this.updateStepDisplay();
    }

    validateStep(step) {
        if (step === 1) {
            if (this.selectedDestinations.length === 0) {
                this.showToast('Please select at least one destination', 'error');
                return false;
            }
        } else if (step === 2) {
            const start = document.getElementById('startDate').value;
            const end = document.getElementById('endDate').value;
            const budget = document.getElementById('totalBudget').value;
            
            if (!start || !end) {
                this.showToast('Please select travel dates', 'error');
                return false;
            }
            if (!budget || budget < 100) {
                this.showToast('Please enter a valid budget', 'error');
                return false;
            }
            
            const total = Object.values(this.tripData.budgetAllocation).reduce((a, b) => a + b, 0);
            if (total !== 100) {
                this.showToast('Budget allocation must total 100%', 'error');
                return false;
            }
        }
        return true;
    }

    updateStepDisplay() {
        // Update wizard steps
        document.querySelectorAll('.wizard-step').forEach((step, index) => {
            step.classList.toggle('active', index + 1 === this.currentStep);
        });

        // Update progress indicators
        document.querySelectorAll('.progress-step').forEach((step, index) => {
            const stepNumber = index + 1;
            if (stepNumber < this.currentStep) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (stepNumber === this.currentStep) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });

        // Update buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const generateBtn = document.getElementById('generateBtn');

        prevBtn.disabled = this.currentStep === 1;
        
        if (this.currentStep === this.totalSteps) {
            nextBtn.classList.add('hidden');
            generateBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            generateBtn.classList.add('hidden');
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    generateSuggestions() {
        // Save to localStorage
        localStorage.setItem('tripPlan', JSON.stringify(this.tripData));
        
        // Show loading and redirect
        this.showToast('Generating personalized suggestions...', 'success');
        
        setTimeout(() => {
            window.location.href = 'suggestions.html';
        }, 1500);
    }

    showToast(message, type = 'success') {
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
        } else if (type === 'warning') {
            toast.style.borderLeft = '3px solid #F59E0B';
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Initialize wizard
let wizard;
document.addEventListener('DOMContentLoaded', () => {
    wizard = new TripWizard();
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
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

