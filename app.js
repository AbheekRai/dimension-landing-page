// Dimension Landing Page JavaScript

class DimensionApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupFormHandling();
        this.setupSmoothScrolling();
        this.setupInteractiveElements();
        this.setupProgressAnimations();
        this.setupNavigation();
        this.handleInitialAnimations();
    }

    // Handle scroll-triggered animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all fade-in elements
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(el => observer.observe(el));
    }

    // Handle initial animations on page load
    handleInitialAnimations() {
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero .fade-in');
            heroElements.forEach((el, index) => {
                setTimeout(() => {
                    el.classList.add('visible');
                }, index * 200);
            });
        }, 300);
    }

    // Setup navigation functionality
    setupNavigation() {
        // Handle navigation links
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                this.handleNavigation(href, link.textContent);
            });
        });

        // Handle CTA buttons
        const getStartedBtns = document.querySelectorAll('.btn--primary');
        getStartedBtns.forEach(btn => {
            if (btn.textContent.includes('Get Started') || btn.textContent.includes('Get Started Free')) {
                btn.addEventListener('click', () => {
                    this.showGetStartedModal();
                });
            }
        });

        // Handle Sign In button
        const signInBtn = document.querySelector('.btn--outline');
        if (signInBtn && signInBtn.textContent.includes('Sign In')) {
            signInBtn.addEventListener('click', () => {
                this.showSignInModal();
            });
        }
    }

    handleNavigation(href, linkText) {
        // Simulate navigation for demo purposes
        this.showNotification(`Navigating to ${linkText} section...`, 'info');
        
        // Scroll to relevant section if it exists on the page
        const sectionMap = {
            '#features': '.features-intro',
            '#docs': '.code-section',
            '#pricing': '.final-cta',
            '#company': '.footer'
        };
        
        const targetSection = document.querySelector(sectionMap[href]);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    showGetStartedModal() {
        const modal = this.createModal('Get Started', `
            <div style="text-align: center; padding: var(--space-24);">
                <h3 style="color: var(--color-text); margin-bottom: var(--space-16);">Welcome to Dimension!</h3>
                <p style="color: var(--color-text-secondary); margin-bottom: var(--space-24);">
                    This is a demo of the Dimension landing page. In a real application, this would redirect to the sign-up flow.
                </p>
                <button class="btn btn--primary" onclick="this.closest('.modal-overlay').remove()">
                    Continue Exploring
                </button>
            </div>
        `);
        document.body.appendChild(modal);
    }

    showSignInModal() {
        const modal = this.createModal('Sign In', `
            <div style="padding: var(--space-24);">
                <form class="sign-in-form">
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-control" placeholder="Enter your email" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-control" placeholder="Enter your password" required>
                    </div>
                    <button type="submit" class="btn btn--primary btn--full-width">Sign In</button>
                </form>
                <p style="text-align: center; margin-top: var(--space-16); color: var(--color-text-secondary); font-size: var(--font-size-sm);">
                    This is a demo - no actual authentication occurs.
                </p>
            </div>
        `);
        document.body.appendChild(modal);

        // Handle form submission
        const form = modal.querySelector('.sign-in-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.showNotification('Demo sign-in successful!', 'success');
            modal.remove();
        });
    }

    createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        `;

        // Add modal styles if not exists
        if (!document.querySelector('.modal-styles')) {
            const style = document.createElement('style');
            style.className = 'modal-styles';
            style.textContent = `
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.7);
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: var(--space-20);
                }
                .modal-content {
                    background: var(--color-surface);
                    border-radius: var(--radius-lg);
                    border: 1px solid var(--color-border);
                    width: 100%;
                    max-width: 500px;
                    box-shadow: var(--shadow-lg);
                    animation: modalSlideIn 0.3s ease-out;
                }
                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: var(--space-20);
                    border-bottom: 1px solid var(--color-border);
                }
                .modal-header h3 {
                    color: var(--color-text);
                    margin: 0;
                }
                .modal-close {
                    background: none;
                    border: none;
                    font-size: var(--font-size-xl);
                    cursor: pointer;
                    color: var(--color-text-secondary);
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: var(--radius-sm);
                }
                .modal-close:hover {
                    color: var(--color-text);
                    background: var(--color-secondary);
                }
                .modal-body {
                    padding: 0;
                }
                @keyframes modalSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Handle close events
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });

        return modal;
    }

    // Email form submission - Fixed version
    setupFormHandling() {
        const emailForm = document.getElementById('emailForm');
        const emailInput = document.getElementById('emailInput');

        if (emailForm && emailInput) {
            // Ensure input is properly enabled
            emailInput.disabled = false;
            emailInput.readOnly = false;
            
            // Force focus and input handling
            emailInput.addEventListener('focus', () => {
                emailInput.style.outline = 'var(--focus-outline)';
            });

            emailInput.addEventListener('blur', () => {
                emailInput.style.outline = '';
            });

            // Ensure input works
            emailInput.addEventListener('input', (e) => {
                console.log('Email input:', e.target.value);
            });

            emailForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = emailInput.value.trim();
                console.log('Form submitted with email:', email);
                this.handleEmailSubmission(email);
            });

            // Also handle direct button click
            const submitBtn = emailForm.querySelector('.btn');
            if (submitBtn) {
                submitBtn.addEventListener('click', (e) => {
                    if (e.target.type !== 'submit') {
                        e.preventDefault();
                        const email = emailInput.value.trim();
                        this.handleEmailSubmission(email);
                    }
                });
            }
        }
    }

    handleEmailSubmission(email) {
        const emailInput = document.getElementById('emailInput');
        const submitBtn = document.querySelector('.email-signup .btn');
        
        if (!email) {
            this.showNotification('Please enter your email address', 'error');
            emailInput.focus();
            return;
        }

        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'error');
            emailInput.focus();
            return;
        }

        // Show loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Joining...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = '✓ Joined!';
            submitBtn.style.background = 'var(--color-success)';
            submitBtn.style.opacity = '1';
            this.showNotification('Successfully joined the waitlist! 🎉', 'success');
            
            // Reset form after success
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                emailInput.value = '';
            }, 3000);
        }, 1500);
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(n => n.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles for notification
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 80px;
                right: 20px;
                z-index: 1001;
                background: var(--color-surface);
                border: 1px solid var(--color-border);
                border-radius: var(--radius-lg);
                padding: var(--space-16);
                box-shadow: var(--shadow-lg);
                transform: translateX(100%);
                transition: transform var(--duration-normal) var(--ease-standard);
                max-width: 400px;
                min-width: 300px;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification--success {
                border-color: var(--color-success);
                background: rgba(var(--color-success-rgb), 0.1);
            }
            .notification--error {
                border-color: var(--color-error);
                background: rgba(var(--color-error-rgb), 0.1);
            }
            .notification--info {
                border-color: var(--color-info);
                background: rgba(var(--color-info-rgb), 0.1);
            }
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: var(--space-12);
                color: var(--color-text);
            }
            .notification-close {
                background: none;
                border: none;
                font-size: var(--font-size-lg);
                cursor: pointer;
                color: var(--color-text-secondary);
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: var(--radius-sm);
                flex-shrink: 0;
            }
            .notification-close:hover {
                color: var(--color-text);
                background: var(--color-secondary);
            }
        `;

        if (!document.querySelector('.notification-styles')) {
            style.className = 'notification-styles';
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Handle close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.hideNotification(notification);
        });

        // Auto hide after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                this.hideNotification(notification);
            }
        }, 5000);
    }

    hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    // Smooth scrolling for navigation links
    setupSmoothScrolling() {
        // This is now handled in setupNavigation
    }

    // Interactive elements
    setupInteractiveElements() {
        this.setupKeyboardDemo();
        this.setupCommandPalette();
        this.setupChatDemo();
        this.setupDeploymentCards();
    }

    setupKeyboardDemo() {
        const keyboard = document.querySelector('.keyboard');
        if (keyboard) {
            keyboard.addEventListener('mouseenter', () => {
                keyboard.style.animation = 'float 1s ease-in-out infinite';
            });
            
            keyboard.addEventListener('mouseleave', () => {
                keyboard.style.animation = '';
            });
        }
    }

    setupCommandPalette() {
        const commandPalette = document.querySelector('.command-palette');
        if (commandPalette) {
            commandPalette.addEventListener('click', () => {
                this.showCommandPaletteDemo();
            });
        }

        // Add visual feedback
        if (commandPalette) {
            commandPalette.style.cursor = 'pointer';
            commandPalette.addEventListener('mouseenter', () => {
                commandPalette.style.transform = 'scale(1.05)';
            });
            commandPalette.addEventListener('mouseleave', () => {
                commandPalette.style.transform = 'scale(1)';
            });
        }
    }

    showCommandPaletteDemo() {
        const modal = document.createElement('div');
        modal.className = 'command-modal';
        modal.innerHTML = `
            <div class="command-modal-overlay" style="
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                z-index: 1000;
                display: flex;
                align-items: flex-start;
                justify-content: center;
                padding-top: 10vh;
            ">
                <div class="command-palette-demo" style="
                    background: var(--color-surface);
                    border-radius: var(--radius-lg);
                    border: 1px solid var(--color-border);
                    width: 90%;
                    max-width: 500px;
                    box-shadow: var(--shadow-lg);
                    animation: slideDown 0.3s ease-out;
                ">
                    <div style="padding: var(--space-16); border-bottom: 1px solid var(--color-border);">
                        <input type="text" placeholder="Type a command..." style="
                            width: 100%;
                            background: transparent;
                            border: none;
                            font-size: var(--font-size-lg);
                            color: var(--color-text);
                            outline: none;
                        " />
                    </div>
                    <div style="padding: var(--space-8);">
                        <div class="command-item" style="padding: var(--space-12); border-radius: var(--radius-sm); margin-bottom: var(--space-4); cursor: pointer; transition: background-color 0.2s;">
                            <div style="font-weight: 500; color: var(--color-text);">Deploy to Production</div>
                            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Deploy current branch to production</div>
                        </div>
                        <div class="command-item" style="padding: var(--space-12); border-radius: var(--radius-sm); margin-bottom: var(--space-4); cursor: pointer; transition: background-color 0.2s;">
                            <div style="font-weight: 500; color: var(--color-text);">Create Issue</div>
                            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Create a new GitHub issue</div>
                        </div>
                        <div class="command-item" style="padding: var(--space-12); border-radius: var(--radius-sm); cursor: pointer; transition: background-color 0.2s;">
                            <div style="font-weight: 500; color: var(--color-text);">Open Repository</div>
                            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Browse repository files</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            .command-item:hover {
                background-color: var(--color-secondary) !important;
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(modal);

        // Auto-focus the input
        const input = modal.querySelector('input');
        setTimeout(() => input.focus(), 100);

        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('command-modal-overlay')) {
                document.body.removeChild(modal);
                document.head.removeChild(style);
            }
        });

        // Close on Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                if (document.body.contains(modal)) {
                    document.body.removeChild(modal);
                    document.head.removeChild(style);
                }
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    setupChatDemo() {
        const chatInput = document.querySelector('.chat-input input');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                    this.addChatMessage(e.target.value.trim());
                    e.target.value = '';
                }
            });
        }
    }

    addChatMessage(message) {
        const chatMessages = document.querySelector('.chat-messages');
        const messageEl = document.createElement('div');
        messageEl.className = 'message';
        messageEl.innerHTML = `
            <div class="message-author">You</div>
            <div class="message-content">${message}</div>
        `;
        
        chatMessages.appendChild(messageEl);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Auto-respond to slash commands
        if (message.startsWith('/')) {
            setTimeout(() => {
                const botMessage = document.createElement('div');
                botMessage.className = 'message';
                botMessage.innerHTML = `
                    <div class="message-author">Dimension Bot</div>
                    <div class="message-content">Command executed: ${message} ✅</div>
                `;
                chatMessages.appendChild(botMessage);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    }

    setupDeploymentCards() {
        const deploymentCards = document.querySelectorAll('.deployment-card');
        deploymentCards.forEach(card => {
            const buttons = card.querySelectorAll('.btn');
            buttons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const action = e.target.textContent.trim();
                    this.handleDeploymentAction(action, card, e.target);
                });
            });
        });
    }

    handleDeploymentAction(action, card, button) {
        const originalText = button.textContent;
        button.textContent = 'Processing...';
        button.disabled = true;
        button.style.opacity = '0.7';

        setTimeout(() => {
            button.textContent = '✓ Done';
            button.style.background = 'var(--color-success)';
            button.style.opacity = '1';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = '';
            }, 2000);
        }, 1500);
    }

    setupProgressAnimations() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'progress 2s ease-in-out infinite';
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => progressObserver.observe(bar));
    }
}

// Global keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // CMD/Ctrl + K to open command palette
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const app = window.dimensionApp;
        if (app) {
            app.showCommandPaletteDemo();
        }
    }
});

// Handle responsive navigation
function setupMobileNavigation() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelector('.nav-links');
    
    // Create mobile menu toggle if it doesn't exist
    if (!document.querySelector('.mobile-menu-toggle')) {
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: var(--font-size-xl);
            color: var(--color-text);
            cursor: pointer;
            padding: var(--space-8);
        `;
        
        // Show on mobile
        const mediaQuery = window.matchMedia('(max-width: 767px)');
        function handleMobileMenu(e) {
            if (e.matches) {
                mobileToggle.style.display = 'block';
            } else {
                mobileToggle.style.display = 'none';
                if (navLinks) navLinks.classList.remove('mobile-open');
            }
        }
        
        mediaQuery.addListener(handleMobileMenu);
        handleMobileMenu(mediaQuery);
        
        mobileToggle.addEventListener('click', () => {
            if (navLinks) navLinks.classList.toggle('mobile-open');
        });
        
        const nav = document.querySelector('.nav');
        if (nav) nav.appendChild(mobileToggle);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dimensionApp = new DimensionApp();
    setupMobileNavigation();
    
    // Ensure email input is working
    const emailInput = document.getElementById('emailInput');
    if (emailInput) {
        emailInput.style.pointerEvents = 'auto';
        emailInput.removeAttribute('readonly');
        emailInput.removeAttribute('disabled');
    }
});

// Add smooth reveal animation for cards on scroll
document.addEventListener('DOMContentLoaded', () => {
    const cardRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll('.product-card, .feature-card, .sync-card, .magic-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px) scale(0.95)';
        card.style.transition = 'all 0.6s ease-out';
        cardRevealObserver.observe(card);
    });
});