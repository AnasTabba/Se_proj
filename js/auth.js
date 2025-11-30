// Authentication Page JavaScript

class AuthPage {
    constructor() {
        this.currentTab = 'login';
        this.currentStep = 1;
        this.totalSteps = 4;
        this.formData = {};
        this.selectedInterests = [];
        
        this.init();
    }

    init() {
        this.setupTabSwitching();
        this.setupLoginForm();
        this.setupSignupWizard();
        this.setupPasswordToggles();
        this.setupValidation();
        this.checkURLParams();
    }

    checkURLParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const tab = urlParams.get('tab');
        if (tab === 'signup') {
            this.switchTab('signup');
        }
    }

    setupTabSwitching() {
        const tabs = document.querySelectorAll('.auth-tab');
        const switchLinks = document.querySelectorAll('.switch-tab');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });

        switchLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = link.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });
    }

    switchTab(tabName) {
        // Update tabs
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.toggle('active', tab.getAttribute('data-tab') === tabName);
        });

        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.add('hidden');
        });

        if (tabName === 'login') {
            document.getElementById('loginForm').classList.remove('hidden');
        } else {
            document.getElementById('signupForm').classList.remove('hidden');
        }

        this.currentTab = tabName;
    }

    setupLoginForm() {
        const form = document.getElementById('loginFormElement');
        const guestBtn = document.getElementById('guestBtn');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        guestBtn.addEventListener('click', () => {
            this.showToast('Continuing as guest...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html?guest=true';
            }, 1000);
        });
    }

    handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const remember = document.getElementById('rememberMe').checked;

        // Simulate login (in real app, this would be an API call)
        this.showToast('Logging in...', 'success');
        
        setTimeout(() => {
            // Store user session
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            if (remember) {
                localStorage.setItem('rememberMe', 'true');
            }
            
            window.location.href = 'dashboard.html';
        }, 1500);
    }

    setupSignupWizard() {
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const submitBtn = document.getElementById('submitBtn');
        const form = document.getElementById('signupFormElement');
        const budgetRange = document.getElementById('budgetRange');
        const budgetValue = document.getElementById('budgetValue');

        nextBtn.addEventListener('click', () => this.nextStep());
        prevBtn.addEventListener('click', () => this.prevStep());
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup();
        });

        // Budget range slider
        if (budgetRange) {
            budgetRange.addEventListener('input', (e) => {
                budgetValue.textContent = parseInt(e.target.value).toLocaleString();
            });
        }

        // Interest tags
        document.querySelectorAll('.tag-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.classList.toggle('selected');
                const value = btn.getAttribute('data-value');
                const index = this.selectedInterests.indexOf(value);
                if (index > -1) {
                    this.selectedInterests.splice(index, 1);
                } else {
                    this.selectedInterests.push(value);
                }
            });
        });

        // Password strength meter
        const passwordInput = document.getElementById('signupPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', (e) => {
                this.updatePasswordStrength(e.target.value);
            });
        }

        // Password confirmation
        const confirmInput = document.getElementById('signupConfirmPassword');
        if (confirmInput && passwordInput) {
            confirmInput.addEventListener('input', () => {
                this.checkPasswordMatch(passwordInput.value, confirmInput.value);
            });
        }
    }

    nextStep() {
        if (!this.validateStep(this.currentStep)) {
            this.showToast('Please fill in all required fields', 'error');
            return;
        }

        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateStepDisplay();
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
        }
    }

    updateStepDisplay() {
        // Update steps
        document.querySelectorAll('.signup-step').forEach((step, index) => {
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
        const submitBtn = document.getElementById('submitBtn');

        prevBtn.disabled = this.currentStep === 1;
        
        if (this.currentStep === this.totalSteps) {
            nextBtn.classList.add('hidden');
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
    }

    validateStep(step) {
        const currentStepElement = document.querySelector(`.signup-step[data-step="${step}"]`);
        const inputs = currentStepElement.querySelectorAll('input[required], select[required]');
        
        let isValid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'var(--error)';
            } else {
                input.style.borderColor = '';
            }
        });

        return isValid;
    }

    handleSignup() {
        // Collect all form data
        this.formData = {
            name: document.getElementById('signupName').value,
            email: document.getElementById('signupEmail').value,
            phone: document.getElementById('signupPhone').value,
            city: document.getElementById('signupCity').value,
            country: document.getElementById('signupCountry').value,
            password: document.getElementById('signupPassword').value,
            interests: this.selectedInterests,
            budgetRange: document.getElementById('budgetRange').value
        };

        // Simulate API call
        this.showToast('Creating your account...', 'success');
        
        setTimeout(() => {
            // Hide form, show approval message
            document.getElementById('signupForm').classList.add('hidden');
            document.getElementById('approvalMessage').classList.remove('hidden');
        }, 1500);
    }

    setupPasswordToggles() {
        document.querySelectorAll('.password-toggle').forEach(toggle => {
            toggle.addEventListener('click', () => {
                const input = toggle.closest('.input-wrapper').querySelector('input');
                if (input.type === 'password') {
                    input.type = 'text';
                } else {
                    input.type = 'password';
                }
            });
        });
    }

    setupValidation() {
        // Email validation
        const emailInputs = document.querySelectorAll('input[type="email"]');
        emailInputs.forEach(input => {
            input.addEventListener('blur', () => {
                const wrapper = input.closest('.input-wrapper');
                if (this.validateEmail(input.value)) {
                    wrapper.classList.add('valid');
                    wrapper.classList.remove('invalid');
                } else if (input.value) {
                    wrapper.classList.add('invalid');
                    wrapper.classList.remove('valid');
                }
            });
        });
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    updatePasswordStrength(password) {
        const fill = document.querySelector('.strength-fill');
        const text = document.querySelector('.strength-text');
        
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z\d]/.test(password)) strength++;

        fill.className = 'strength-fill';
        if (strength <= 1) {
            fill.classList.add('weak');
            text.textContent = 'Weak';
            text.style.color = 'var(--error)';
        } else if (strength === 2 || strength === 3) {
            fill.classList.add('medium');
            text.textContent = 'Medium';
            text.style.color = 'var(--warning)';
        } else {
            fill.classList.add('strong');
            text.textContent = 'Strong';
            text.style.color = 'var(--success)';
        }
    }

    checkPasswordMatch(password, confirm) {
        const indicator = document.querySelector('.match-indicator');
        if (confirm.length > 0) {
            indicator.style.display = 'block';
            if (password === confirm) {
                indicator.innerHTML = '✓';
                indicator.style.color = 'var(--success)';
            } else {
                indicator.innerHTML = '✕';
                indicator.style.color = 'var(--error)';
            }
        } else {
            indicator.style.display = 'none';
        }
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AuthPage();
});

