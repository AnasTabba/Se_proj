// Travel Planner Application
class TravelPlanner {
    constructor() {
        this.destinations = [];
        this.budget = 0;
        this.duration = 0;
        this.budgetPerDestination = 0;
        this.budgetLevel = '';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateBudgetLabels();
    }

    setupEventListeners() {
        const form = document.getElementById('travelForm');
        const backBtn = document.getElementById('backBtn');
        const budgetInput = document.getElementById('budget');

        form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        backBtn.addEventListener('click', () => this.showInputSection());
        budgetInput.addEventListener('input', () => this.updateBudgetLabels());
    }

    updateBudgetLabels() {
        const budget = parseInt(document.getElementById('budget').value) || 0;
        const labels = document.querySelectorAll('.budget-label');
        
        labels.forEach(label => {
            label.style.color = '';
            label.style.fontWeight = '';
        });

        if (budget > 0) {
            let activeLabel;
            if (budget < 2000) {
                activeLabel = labels[0]; // Economy
                this.budgetLevel = 'economy';
            } else if (budget < 5000) {
                activeLabel = labels[1]; // Moderate
                this.budgetLevel = 'moderate';
            } else {
                activeLabel = labels[2]; // Luxury
                this.budgetLevel = 'luxury';
            }
            
            if (activeLabel) {
                activeLabel.style.color = '#4F46E5';
                activeLabel.style.fontWeight = '700';
            }
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        // Get form values
        const dest1 = document.getElementById('destination1').value.trim();
        const dest2 = document.getElementById('destination2').value.trim();
        const dest3 = document.getElementById('destination3').value.trim();
        this.budget = parseInt(document.getElementById('budget').value);
        this.duration = parseInt(document.getElementById('duration').value);

        // Collect destinations
        this.destinations = [dest1, dest2];
        if (dest3) {
            this.destinations.push(dest3);
        }

        // Calculate budget per destination
        this.budgetPerDestination = Math.floor(this.budget / this.destinations.length);

        // Generate travel plan
        this.generateTravelPlan();
    }

    generateTravelPlan() {
        // Show results section
        document.getElementById('inputSection').classList.add('hidden');
        document.getElementById('resultsSection').classList.remove('hidden');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Display trip overview
        this.displayTripOverview();

        // Generate recommendations for each destination
        this.generateDestinationRecommendations();
    }

    displayTripOverview() {
        const overview = document.getElementById('tripOverview');
        const daysPerDestination = Math.ceil(this.duration / this.destinations.length);
        
        overview.innerHTML = `
            <div class="overview-item">
                <div class="overview-label">Total Budget</div>
                <div class="overview-value">$${this.budget.toLocaleString()}</div>
            </div>
            <div class="overview-item">
                <div class="overview-label">Total Duration</div>
                <div class="overview-value">${this.duration} Days</div>
            </div>
            <div class="overview-item">
                <div class="overview-label">Destinations</div>
                <div class="overview-value">${this.destinations.length}</div>
            </div>
            <div class="overview-item">
                <div class="overview-label">Days per Destination</div>
                <div class="overview-value">${daysPerDestination}</div>
            </div>
        `;
    }

    generateDestinationRecommendations() {
        const container = document.getElementById('destinationsContainer');
        container.innerHTML = '';

        this.destinations.forEach((destination, index) => {
            const destinationCard = this.createDestinationCard(destination, index);
            container.appendChild(destinationCard);
        });
    }

    createDestinationCard(destination, index) {
        const card = document.createElement('div');
        card.className = 'destination-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`;

        const accommodations = this.getAccommodationOptions(destination);
        const foodOptions = this.getFoodOptions(destination);
        const travelOptions = this.getTravelOptions(destination);
        const activities = this.getActivities(destination);

        card.innerHTML = `
            <div class="destination-header">
                <h3 class="destination-name">${destination}</h3>
                <div class="destination-budget">Budget: $${this.budgetPerDestination.toLocaleString()}</div>
            </div>
            <div class="destination-content">
                ${this.createCategorySection('Accommodations', accommodations, '🏨')}
                ${this.createCategorySection('Food & Dining', foodOptions, '🍽️')}
                ${this.createCategorySection('Transportation', travelOptions, '🚗')}
                ${this.createCategorySection('Activities & Attractions', activities, '🎯')}
            </div>
        `;

        return card;
    }

    createCategorySection(title, options, icon) {
        const optionsHtml = options.map(option => this.createOptionCard(option)).join('');
        
        return `
            <div class="category-section">
                <h4 class="category-title">
                    <span class="category-icon">${icon}</span>
                    ${title}
                </h4>
                <div class="options-grid">
                    ${optionsHtml}
                </div>
            </div>
        `;
    }

    createOptionCard(option) {
        const featuresHtml = option.features 
            ? `<div class="option-features">
                ${option.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
               </div>`
            : '';

        return `
            <div class="option-card">
                <div class="option-header">
                    <div class="option-name">${option.name}</div>
                    <div class="option-price">$${option.price.toLocaleString()}</div>
                </div>
                <div class="option-details">${option.details}</div>
                ${featuresHtml}
            </div>
        `;
    }

    getAccommodationOptions(destination) {
        const baseMultiplier = this.getLocationMultiplier(destination);
        const daysPerDestination = Math.ceil(this.duration / this.destinations.length);
        
        const options = [];

        if (this.budgetLevel === 'economy' || this.budgetLevel === 'moderate') {
            options.push({
                name: 'Budget Hotel',
                price: Math.round(50 * baseMultiplier * daysPerDestination),
                details: `Comfortable and affordable accommodation in ${destination}. Perfect for budget-conscious travelers.`,
                features: ['Free WiFi', 'Daily Cleaning', 'City Center']
            });
        }

        if (this.budgetLevel === 'economy' || this.budgetLevel === 'moderate') {
            options.push({
                name: 'Mid-Range Hotel',
                price: Math.round(120 * baseMultiplier * daysPerDestination),
                details: `Well-appointed rooms with excellent amenities and convenient location.`,
                features: ['Breakfast Included', 'Gym Access', 'Free WiFi', '24/7 Reception']
            });
        }

        if (this.budgetLevel === 'moderate' || this.budgetLevel === 'luxury') {
            options.push({
                name: 'Boutique Hotel',
                price: Math.round(200 * baseMultiplier * daysPerDestination),
                details: `Stylish accommodation with personalized service and unique character.`,
                features: ['Premium Breakfast', 'Spa Access', 'Concierge', 'Rooftop Bar']
            });
        }

        if (this.budgetLevel === 'luxury') {
            options.push({
                name: 'Luxury 5-Star Hotel',
                price: Math.round(400 * baseMultiplier * daysPerDestination),
                details: `Exceptional luxury accommodation with world-class amenities and service.`,
                features: ['Fine Dining', 'Spa & Pool', 'Butler Service', 'Airport Transfer']
            });
        }

        return options;
    }

    getFoodOptions(destination) {
        const baseMultiplier = this.getLocationMultiplier(destination);
        const daysPerDestination = Math.ceil(this.duration / this.destinations.length);
        const mealsPerDay = 3;
        
        const options = [];

        if (this.budgetLevel === 'economy') {
            options.push({
                name: 'Street Food & Local Eateries',
                price: Math.round(15 * mealsPerDay * daysPerDestination * baseMultiplier),
                details: `Authentic local cuisine from street vendors and casual restaurants. Experience real ${destination}!`,
                features: ['Authentic', 'Quick Service', 'Local Favorites']
            });
        }

        if (this.budgetLevel === 'economy' || this.budgetLevel === 'moderate') {
            options.push({
                name: 'Casual Dining',
                price: Math.round(30 * mealsPerDay * daysPerDestination * baseMultiplier),
                details: `Popular restaurants and cafes with good quality food and comfortable atmosphere.`,
                features: ['Varied Menu', 'Good Reviews', 'Moderate Pricing']
            });
        }

        if (this.budgetLevel === 'moderate' || this.budgetLevel === 'luxury') {
            options.push({
                name: 'Upscale Restaurants',
                price: Math.round(60 * mealsPerDay * daysPerDestination * baseMultiplier),
                details: `High-quality dining experiences at renowned restaurants in ${destination}.`,
                features: ['Chef Specials', 'Wine Selection', 'Great Ambiance']
            });
        }

        if (this.budgetLevel === 'luxury') {
            options.push({
                name: 'Fine Dining & Michelin Starred',
                price: Math.round(120 * mealsPerDay * daysPerDestination * baseMultiplier),
                details: `Exceptional culinary experiences at the finest restaurants and Michelin-starred establishments.`,
                features: ['Michelin Guide', 'Tasting Menus', 'Sommelier', 'Exclusive']
            });
        }

        return options;
    }

    getTravelOptions(destination) {
        const baseMultiplier = this.getLocationMultiplier(destination);
        const daysPerDestination = Math.ceil(this.duration / this.destinations.length);
        
        const options = [];

        options.push({
            name: 'Public Transportation Pass',
            price: Math.round(30 * daysPerDestination * baseMultiplier),
            details: `Unlimited access to buses, metros, and trams in ${destination}. Eco-friendly and cost-effective.`,
            features: ['Unlimited Rides', 'All Zones', 'Eco-Friendly']
        });

        if (this.budgetLevel === 'moderate' || this.budgetLevel === 'luxury') {
            options.push({
                name: 'Rideshare & Taxis',
                price: Math.round(80 * daysPerDestination * baseMultiplier),
                details: `Convenient door-to-door transportation via rideshare apps and taxis.`,
                features: ['On-Demand', 'Comfortable', 'Direct Routes']
            });
        }

        if (this.budgetLevel === 'moderate' || this.budgetLevel === 'luxury') {
            options.push({
                name: 'Rental Car',
                price: Math.round(150 * daysPerDestination * baseMultiplier),
                details: `Freedom to explore ${destination} at your own pace with a rental vehicle.`,
                features: ['Full Freedom', 'GPS Included', 'Insurance', 'Fuel Included']
            });
        }

        if (this.budgetLevel === 'luxury') {
            options.push({
                name: 'Private Driver Service',
                price: Math.round(300 * daysPerDestination * baseMultiplier),
                details: `Premium chauffeur service with luxury vehicle and professional driver.`,
                features: ['Luxury Vehicle', 'Professional Driver', 'Flexible Schedule', 'VIP Service']
            });
        }

        return options;
    }

    getActivities(destination) {
        const baseMultiplier = this.getLocationMultiplier(destination);
        
        const options = [];

        options.push({
            name: 'City Walking Tour',
            price: Math.round(25 * baseMultiplier),
            details: `Guided walking tour of major landmarks and hidden gems in ${destination}.`,
            features: ['Expert Guide', '3-4 Hours', 'Small Group']
        });

        options.push({
            name: 'Museum & Cultural Sites Pass',
            price: Math.round(60 * baseMultiplier),
            details: `Access to major museums, galleries, and cultural attractions.`,
            features: ['Multiple Sites', 'Skip-the-Line', 'Audio Guide']
        });

        if (this.budgetLevel === 'moderate' || this.budgetLevel === 'luxury') {
            options.push({
                name: 'Food & Wine Tasting Tour',
                price: Math.round(100 * baseMultiplier),
                details: `Culinary adventure exploring local flavors and specialties of ${destination}.`,
                features: ['6-8 Tastings', 'Local Guide', 'Drinks Included']
            });
        }

        if (this.budgetLevel === 'moderate' || this.budgetLevel === 'luxury') {
            options.push({
                name: 'Adventure Activity Package',
                price: Math.round(150 * baseMultiplier),
                details: `Exciting outdoor activities and unique experiences in the region.`,
                features: ['Equipment Included', 'Safety Gear', 'Professional Instructor']
            });
        }

        if (this.budgetLevel === 'luxury') {
            options.push({
                name: 'Private VIP Experience',
                price: Math.round(400 * baseMultiplier),
                details: `Exclusive private tour with premium access to attractions and personalized itinerary.`,
                features: ['Private Guide', 'VIP Access', 'Luxury Transport', 'Customizable']
            });
        }

        return options;
    }

    getLocationMultiplier(destination) {
        // Adjust prices based on destination (simplified model)
        const dest = destination.toLowerCase();
        
        // Expensive destinations
        if (dest.includes('paris') || dest.includes('london') || dest.includes('tokyo') || 
            dest.includes('new york') || dest.includes('zurich') || dest.includes('singapore') ||
            dest.includes('dubai') || dest.includes('sydney')) {
            return 1.3;
        }
        
        // Moderate destinations
        if (dest.includes('rome') || dest.includes('barcelona') || dest.includes('amsterdam') ||
            dest.includes('berlin') || dest.includes('madrid') || dest.includes('lisbon') ||
            dest.includes('prague') || dest.includes('vienna')) {
            return 1.0;
        }
        
        // Budget-friendly destinations
        if (dest.includes('bangkok') || dest.includes('vietnam') || dest.includes('india') ||
            dest.includes('mexico') || dest.includes('peru') || dest.includes('colombia') ||
            dest.includes('egypt') || dest.includes('morocco')) {
            return 0.7;
        }
        
        // Default
        return 1.0;
    }

    showInputSection() {
        document.getElementById('resultsSection').classList.add('hidden');
        document.getElementById('inputSection').classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new TravelPlanner();
});

