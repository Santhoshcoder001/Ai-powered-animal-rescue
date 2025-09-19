// AI Wildlife Identification System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status on page load
    checkAuthentication();

    // Initialize AI status
    updateAIStatus('ready');

    // Initialize Google Sign-In
    initializeGoogleSignIn();

    // Auth tab switching
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginTab && signupTab) {
        loginTab.addEventListener('click', function() {
            loginTab.classList.add('active');
            signupTab.classList.remove('active');
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
            clearAuthMessages();
        });

        signupTab.addEventListener('click', function() {
            signupTab.classList.add('active');
            loginTab.classList.remove('active');
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
            clearAuthMessages();
        });
    }

    // Login form submission
    const loginFormElement = document.getElementById('login-form-element');
    if (loginFormElement) {
        loginFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Signup form submission
    const signupFormElement = document.getElementById('signup-form-element');
    if (signupFormElement) {
        signupFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }

    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const actionCards = document.querySelectorAll('.action-card');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            updateActiveNav(this);
        });
    });

    actionCards.forEach(card => {
        card.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
                updateActiveNavByPage(pageId);
            }
        });
    });

    // Image upload and analysis
    const imageUpload = document.getElementById('image-upload');
    const imageInput = document.getElementById('image-input');
    const imageProcessing = document.getElementById('image-processing');

    if (imageUpload && imageInput) {
        imageUpload.addEventListener('click', function() {
            imageInput.click();
        });

        imageInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                simulateAIAnalysis('image');
            }
        });

        // Drag and drop functionality
        imageUpload.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--ai-blue)';
            this.style.background = 'rgba(66, 133, 244, 0.1)';
        });

        imageUpload.addEventListener('dragleave', function() {
            this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            this.style.background = 'transparent';
        });

        imageUpload.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            this.style.background = 'transparent';

            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                simulateAIAnalysis('image');
            }
        });
    }

    // Text analysis form
    const textForm = document.getElementById('text-analysis-form');
    if (textForm) {
        textForm.addEventListener('submit', function(e) {
            e.preventDefault();
            simulateAIAnalysis('text');
        });
    }

    // Species search functionality
    const speciesSearch = document.getElementById('species-search');
    if (speciesSearch) {
        speciesSearch.addEventListener('input', function() {
            filterSpecies(this.value);
        });
    }

    // Profile and logout buttons
    const profileBtn = document.getElementById('profile-btn');
    const logoutBtn = document.getElementById('logout-btn');

    if (profileBtn) {
        profileBtn.addEventListener('click', function() {
            showPage('profile-page');
            loadUserProfile();
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logout functionality would be implemented here');
            }
        });
    }

    // Animate confidence bars on results page
    animateConfidenceBars();
});

function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');

        // Animate confidence bars if on results page
        if (pageId === 'ai-results-page') {
            setTimeout(animateConfidenceBars, 500);
        }
    }
}

function updateActiveNav(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

function updateActiveNavByPage(pageId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
}

function updateAIStatus(status) {
    const aiStatus = document.getElementById('ai-status');
    const statusText = aiStatus.querySelector('span');
    const statusIcon = aiStatus.querySelector('i');

    switch(status) {
        case 'ready':
            aiStatus.className = 'ai-status';
            statusText.textContent = 'AI Ready';
            statusIcon.className = 'fas fa-brain';
            break;
        case 'processing':
            aiStatus.className = 'ai-status active';
            statusText.textContent = 'AI Processing...';
            statusIcon.className = 'fas fa-cog fa-spin';
            break;
        case 'complete':
            aiStatus.className = 'ai-status active';
            statusText.textContent = 'Analysis Complete';
            statusIcon.className = 'fas fa-check-circle';
            break;
    }
}

function simulateAIAnalysis(type) {
    updateAIStatus('processing');

    if (type === 'image') {
        const imageUpload = document.getElementById('image-upload');
        const imageProcessing = document.getElementById('image-processing');

        imageUpload.classList.add('processing');
        imageProcessing.classList.add('active');
    }

    // Simulate AI processing time
    setTimeout(() => {
        updateAIStatus('complete');

        if (type === 'image') {
            const imageUpload = document.getElementById('image-upload');
            const imageProcessing = document.getElementById('image-processing');

            imageUpload.classList.remove('processing');
            imageProcessing.classList.remove('active');
        }

        // Show results page
        showPage('ai-results-page');
        updateActiveNavByPage('ai-results-page');

        // Reset AI status after showing results
        setTimeout(() => {
            updateAIStatus('ready');
        }, 2000);

    }, 3000); // 3 second simulation
}

function animateConfidenceBars() {
    const confidenceFills = document.querySelectorAll('.confidence-fill');
    confidenceFills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => {
            fill.style.width = width;
        }, 100);
    });
}

function filterSpecies(searchTerm) {
    const speciesCards = document.querySelectorAll('#species-database .species-match');
    const term = searchTerm.toLowerCase();

    speciesCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();

        if (title.includes(term) || description.includes(term) || term === '') {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

// Emergency contact functions
function callEmergency(number) {
    if (confirm(`Call ${number}?`)) {
        // In a real app, this would initiate a phone call
        window.open(`tel:${number}`);
    }
}

function getDirections(location) {
    // In a real app, this would open maps with directions
    window.open(`https://maps.google.com/maps?q=${encodeURIComponent(location)}`);
}

// Add click handlers for emergency buttons
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn') && e.target.closest('.emergency-card')) {
        const card = e.target.closest('.emergency-card');
        const phone = card.querySelector('p:nth-of-type(2)');
        const location = card.querySelector('h4').textContent;

        if (e.target.textContent.includes('Call') || e.target.textContent.includes('phone')) {
            if (phone) {
                const phoneNumber = phone.textContent.replace(/[^\d-]/g, '');
                callEmergency(phoneNumber);
            }
        } else if (e.target.textContent.includes('Directions')) {
            getDirections(location);
        }
    }
});

// Simulate real-time data updates
function updateDashboardStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent);
        const increment = Math.floor(Math.random() * 3) + 1;

        // Randomly update some stats
        if (Math.random() > 0.7) {
            stat.textContent = currentValue + increment;
            stat.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                stat.style.animation = '';
            }, 500);
        }
    });
}

// Update stats every 30 seconds
setInterval(updateDashboardStats, 30000);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                showPage('dashboard-page');
                updateActiveNavByPage('dashboard-page');
                break;
            case '2':
                e.preventDefault();
                showPage('ai-scan-page');
                updateActiveNavByPage('ai-scan-page');
                break;
            case '3':
                e.preventDefault();
                showPage('knowledgebase-page');
                updateActiveNavByPage('knowledgebase-page');
                break;
            case '4':
                e.preventDefault();
                showPage('emergency-page');
                updateActiveNavByPage('emergency-page');
                break;
        }
    }
});

// Add tooltips for better UX
function addTooltips() {
    const elements = document.querySelectorAll('[title]');
    elements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            // Tooltip functionality would be implemented here
        });
    });
}

// Initialize tooltips
addTooltips();

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker would be registered here for offline functionality
        console.log('AI Wildlife System ready for offline use');
    });
}

// Authentication Functions
function ensureAdminUser() {
    const users = JSON.parse(localStorage.getItem('wildlifeAppUsers') || '[]');
    const adminExists = users.find(u => u.email === 'admin@gmail.com');

    if (!adminExists) {
        const adminUser = {
            id: Date.now(),
            firstName: 'Admin',
            lastName: 'User',
            email: 'admin@gmail.com',
            password: 'admin',
            createdAt: new Date().toISOString()
        };
        users.push(adminUser);
        localStorage.setItem('wildlifeAppUsers', JSON.stringify(users));
    }
}

function checkAuthentication() {
    // Ensure admin user exists
    ensureAdminUser();

    const isLoggedIn = localStorage.getItem('wildlifeAppLoggedIn');
    const userData = localStorage.getItem('wildlifeAppUser');

    if (isLoggedIn === 'true' && userData) {
        showMainApp();
    } else {
        showLoginPage();
    }
}

function handleLogin() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    // Clear previous messages
    clearAuthMessages();

    // Basic validation
    if (!email || !password) {
        showAuthMessage('Please fill in all fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showAuthMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('wildlifeAppUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Successful login
        localStorage.setItem('wildlifeAppLoggedIn', 'true');
        localStorage.setItem('wildlifeAppUser', JSON.stringify(user));

        if (rememberMe) {
            localStorage.setItem('wildlifeAppRememberMe', 'true');
        }

        showAuthMessage('Login successful! Welcome back.', 'success');

        // Redirect to main app after a short delay
        setTimeout(() => {
            showMainApp();
        }, 1500);
    } else {
        showAuthMessage('Invalid email or password.', 'error');
    }
}

function handleSignup() {
    const firstName = document.getElementById('signup-firstname').value.trim();
    const lastName = document.getElementById('signup-lastname').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const agreeTerms = document.getElementById('agree-terms').checked;

    // Clear previous messages
    clearAuthMessages();

    // Basic validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showAuthMessage('Please fill in all fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showAuthMessage('Please enter a valid email address.', 'error');
        return;
    }

    if (password.length < 6) {
        showAuthMessage('Password must be at least 6 characters long.', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showAuthMessage('Passwords do not match.', 'error');
        return;
    }

    if (!agreeTerms) {
        showAuthMessage('Please agree to the Terms of Service and Privacy Policy.', 'error');
        return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('wildlifeAppUsers') || '[]');
    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
        showAuthMessage('An account with this email already exists.', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('wildlifeAppUsers', JSON.stringify(users));
    localStorage.setItem('wildlifeAppLoggedIn', 'true');
    localStorage.setItem('wildlifeAppUser', JSON.stringify(newUser));

    showAuthMessage('Account created successfully! Welcome to Beacon AI.', 'success');

    // Redirect to main app after a short delay
    setTimeout(() => {
        showMainApp();
    }, 1500);
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('wildlifeAppLoggedIn');
        localStorage.removeItem('wildlifeAppUser');

        // Keep remember me setting
        const rememberMe = localStorage.getItem('wildlifeAppRememberMe');
        if (rememberMe !== 'true') {
            localStorage.removeItem('wildlifeAppRememberMe');
        }

        showLoginPage();
        alert('You have been logged out successfully.');
    }
}

function showMainApp() {
    // Hide login page
    const loginPage = document.getElementById('login-page');
    if (loginPage) {
        loginPage.classList.remove('active');
    }

    // Show main header and dashboard
    const mainHeader = document.getElementById('main-header');
    const dashboardPage = document.getElementById('dashboard-page');

    if (mainHeader) {
        mainHeader.style.display = 'flex';
    }

    if (dashboardPage) {
        dashboardPage.classList.add('active');
    }

    // Update logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.onclick = handleLogout;
    }

    // Load user data if needed
    const userData = JSON.parse(localStorage.getItem('wildlifeAppUser') || '{}');
    if (userData.firstName) {
        // You could update profile button text here
        console.log(`Welcome back, ${userData.firstName}!`);
    }
}

function showLoginPage() {
    // Hide main app
    const mainHeader = document.getElementById('main-header');
    const dashboardPage = document.getElementById('dashboard-page');

    if (mainHeader) {
        mainHeader.style.display = 'none';
    }

    if (dashboardPage) {
        dashboardPage.classList.remove('active');
    }

    // Show login page
    const loginPage = document.getElementById('login-page');
    if (loginPage) {
        loginPage.classList.add('active');
    }

    // Clear forms
    const forms = document.querySelectorAll('#login-form-element, #signup-form-element');
    forms.forEach(form => form.reset());

    // Clear messages
    clearAuthMessages();
}

function showAuthMessage(message, type) {
    clearAuthMessages();

    const messageDiv = document.createElement('div');
    messageDiv.className = `auth-message ${type}`;
    messageDiv.textContent = message;

    const activeForm = document.querySelector('.auth-form.active');
    if (activeForm) {
        activeForm.insertBefore(messageDiv, activeForm.firstChild);
    }
}

function clearAuthMessages() {
    const messages = document.querySelectorAll('.auth-message');
    messages.forEach(message => message.remove());
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Profile Management Functions
function loadUserProfile() {
    const userData = JSON.parse(localStorage.getItem('wildlifeAppUser') || '{}');
    const profileData = JSON.parse(localStorage.getItem('wildlifeAppProfile') || '{}');

    if (userData.firstName || userData.lastName) {
        const fullName = `${userData.firstName || ''} ${userData.lastName || ''}`.trim();
        document.getElementById('profile-name').textContent = fullName || 'User';
    }

    if (userData.email) {
        document.getElementById('profile-email').textContent = userData.email;
        document.getElementById('profile-email-display').value = userData.email;
    }

    if (userData.createdAt) {
        const createdDate = new Date(userData.createdAt);
        const monthYear = createdDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        document.getElementById('member-since').textContent = monthYear;
    }

    // Load profile form data
    document.getElementById('profile-firstname').value = profileData.firstName || userData.firstName || '';
    document.getElementById('profile-lastname').value = profileData.lastName || userData.lastName || '';
    document.getElementById('profile-phone').value = profileData.phone || '';
    document.getElementById('profile-city').value = profileData.city || '';
    document.getElementById('profile-state').value = profileData.state || '';
    document.getElementById('profile-experience').value = profileData.experience || '';
    document.getElementById('profile-bio').value = profileData.bio || '';

    // Load profile settings
    document.getElementById('email-notifications').checked = profileData.emailNotifications !== false;
    document.getElementById('sms-notifications').checked = profileData.smsNotifications || false;
    document.getElementById('newsletter').checked = profileData.newsletter !== false;
    document.getElementById('public-profile').checked = profileData.publicProfile || false;
    document.getElementById('share-rescues').checked = profileData.shareRescues !== false;

    // Load user statistics
    loadUserStatistics();

    // Load user activity
    loadUserActivity();

    // Set up profile form handler
    const profileForm = document.getElementById('profile-form-element');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Set up profile settings handlers
    setupProfileSettingsHandlers();
}

function handleProfileUpdate(e) {
    e.preventDefault();

    const profileData = {
        firstName: document.getElementById('profile-firstname').value.trim(),
        lastName: document.getElementById('profile-lastname').value.trim(),
        phone: document.getElementById('profile-phone').value.trim(),
        city: document.getElementById('profile-city').value.trim(),
        state: document.getElementById('profile-state').value.trim(),
        experience: document.getElementById('profile-experience').value,
        bio: document.getElementById('profile-bio').value.trim(),
        updatedAt: new Date().toISOString()
    };

    // Save profile data
    localStorage.setItem('wildlifeAppProfile', JSON.stringify(profileData));

    // Update display name
    const fullName = `${profileData.firstName} ${profileData.lastName}`.trim();
    if (fullName) {
        document.getElementById('profile-name').textContent = fullName;
    }

    // Show success message
    showProfileMessage('Profile updated successfully!', 'success');

    // Update user data in localStorage if name changed
    const userData = JSON.parse(localStorage.getItem('wildlifeAppUser') || '{}');
    if (profileData.firstName && profileData.firstName !== userData.firstName) {
        userData.firstName = profileData.firstName;
        localStorage.setItem('wildlifeAppUser', JSON.stringify(userData));
    }
    if (profileData.lastName && profileData.lastName !== userData.lastName) {
        userData.lastName = profileData.lastName;
        localStorage.setItem('wildlifeAppUser', JSON.stringify(userData));
    }
}

function loadUserStatistics() {
    // Load user statistics from localStorage or use defaults
    const stats = JSON.parse(localStorage.getItem('wildlifeAppStats') || '{}');

    document.getElementById('rescues-count').textContent = stats.rescuesAssisted || 0;
    document.getElementById('species-identified').textContent = stats.speciesIdentified || 0;
    document.getElementById('reports-shared').textContent = stats.reportsShared || 0;
}

function loadUserActivity() {
    // Load user activity from localStorage or use sample data
    const activities = JSON.parse(localStorage.getItem('wildlifeAppActivity') || '[]');

    const activityList = document.getElementById('activity-list');

    if (activities.length === 0) {
        // Show sample activities if no real data
        const sampleActivities = [
            {
                icon: 'fas fa-brain',
                text: 'Identified Eastern Gray Squirrel with 96% confidence',
                time: '2 hours ago'
            },
            {
                icon: 'fas fa-phone',
                text: 'Contacted wildlife rehabilitator',
                time: '1 day ago'
            },
            {
                icon: 'fas fa-share',
                text: 'Shared rescue report with local authorities',
                time: '3 days ago'
            }
        ];

        activityList.innerHTML = sampleActivities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    } else {
        // Show real activities
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    }
}

function setupProfileSettingsHandlers() {
    // Handle settings changes
    const settingsInputs = document.querySelectorAll('#email-notifications, #sms-notifications, #newsletter, #public-profile, #share-rescues');
    settingsInputs.forEach(input => {
        input.addEventListener('change', saveProfileSettings);
    });

    // Handle reset profile button
    const resetBtn = document.getElementById('reset-profile-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetProfileForm);
    }

    // Handle change password button
    const changePasswordBtn = document.getElementById('change-password-btn');
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', handleChangePassword);
    }

    // Handle delete account button
    const deleteAccountBtn = document.getElementById('delete-account-btn');
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', handleDeleteAccount);
    }
}

function saveProfileSettings() {
    const profileData = JSON.parse(localStorage.getItem('wildlifeAppProfile') || '{}');

    profileData.emailNotifications = document.getElementById('email-notifications').checked;
    profileData.smsNotifications = document.getElementById('sms-notifications').checked;
    profileData.newsletter = document.getElementById('newsletter').checked;
    profileData.publicProfile = document.getElementById('public-profile').checked;
    profileData.shareRescues = document.getElementById('share-rescues').checked;

    localStorage.setItem('wildlifeAppProfile', JSON.stringify(profileData));

    showProfileMessage('Settings saved successfully!', 'success');
}

function resetProfileForm() {
    if (confirm('Are you sure you want to reset the form? All unsaved changes will be lost.')) {
        loadUserProfile();
        showProfileMessage('Form reset successfully.', 'info');
    }
}

function handleChangePassword() {
    const newPassword = prompt('Enter your new password (minimum 6 characters):');
    if (newPassword && newPassword.length >= 6) {
        const confirmPassword = prompt('Confirm your new password:');
        if (confirmPassword === newPassword) {
            // Update password in user data
            const userData = JSON.parse(localStorage.getItem('wildlifeAppUser') || '{}');
            userData.password = newPassword;
            localStorage.setItem('wildlifeAppUser', JSON.stringify(userData));

            // Update in users array
            const users = JSON.parse(localStorage.getItem('wildlifeAppUsers') || '[]');
            const userIndex = users.findIndex(u => u.id === userData.id);
            if (userIndex !== -1) {
                users[userIndex].password = newPassword;
                localStorage.setItem('wildlifeAppUsers', JSON.stringify(users));
            }

            showProfileMessage('Password changed successfully!', 'success');
        } else {
            showProfileMessage('Passwords do not match.', 'error');
        }
    } else if (newPassword) {
        showProfileMessage('Password must be at least 6 characters long.', 'error');
    }
}

function handleDeleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
            // Remove user from users array
            const userData = JSON.parse(localStorage.getItem('wildlifeAppUser') || '{}');
            const users = JSON.parse(localStorage.getItem('wildlifeAppUsers') || '[]');
            const updatedUsers = users.filter(u => u.id !== userData.id);
            localStorage.setItem('wildlifeAppUsers', JSON.stringify(updatedUsers));

            // Clear all user data
            localStorage.removeItem('wildlifeAppLoggedIn');
            localStorage.removeItem('wildlifeAppUser');
            localStorage.removeItem('wildlifeAppProfile');
            localStorage.removeItem('wildlifeAppStats');
            localStorage.removeItem('wildlifeAppActivity');

            showLoginPage();
            alert('Your account has been deleted successfully.');
        }
    }
}

function showProfileMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.profile-message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `auth-message ${type} profile-message`;
    messageDiv.textContent = message;

    // Insert at top of profile form
    const profileForm = document.getElementById('profile-form-element');
    if (profileForm) {
        profileForm.insertBefore(messageDiv, profileForm.firstChild);
    }

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Add activity logging function
function logUserActivity(icon, text) {
    const activities = JSON.parse(localStorage.getItem('wildlifeAppActivity') || '[]');

    const newActivity = {
        icon: icon,
        text: text,
        time: 'Just now',
        timestamp: Date.now()
    };

    activities.unshift(newActivity);

    // Keep only last 10 activities
    if (activities.length > 10) {
        activities.splice(10);
    }

    localStorage.setItem('wildlifeAppActivity', JSON.stringify(activities));
}

// Google Sign-In Configuration (loaded from config.js)
const GOOGLE_CONFIG = window.CONFIG ? window.CONFIG.GOOGLE : {
    clientId: 'YOUR_GOOGLE_CLIENT_ID_HERE',
    scopes: 'email profile',
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    shape: 'rectangular'
};

// Google Sign-In Functions
function initializeGoogleSignIn() {
    // Check if Google API is loaded
    if (typeof google !== 'undefined' && google.accounts) {
        // Check if client ID is configured
        if (GOOGLE_CONFIG.clientId === 'YOUR_GOOGLE_CLIENT_ID_HERE') {
            console.warn('Google Sign-In is not configured. Please set up a valid Google Client ID in GOOGLE_CONFIG.');
            console.log('To set up Google Sign-In:');
            console.log('1. Go to https://console.cloud.google.com/');
            console.log('2. Create a new project or select existing one');
            console.log('3. Enable Google Identity Services API');
            console.log('4. Create OAuth 2.0 Client ID credentials');
            console.log('5. Add your domain to authorized origins');
            console.log('6. Replace YOUR_GOOGLE_CLIENT_ID_HERE with your actual Client ID');
            hideGoogleSignInButton();
            return;
        }

        try {
            google.accounts.id.initialize({
                client_id: GOOGLE_CONFIG.clientId,
                callback: handleGoogleSignIn,
                auto_select: false,
                cancel_on_tap_outside: true
            });

            // Add error handling for invalid client ID
            google.accounts.id.prompt((notification) => {
                if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                    console.log('Google Sign-In prompt not displayed or skipped');
                }
            });

            // Render the Google Sign-In button
            const googleBtnContainer = document.getElementById('google-signin-btn');
            if (googleBtnContainer) {
                google.accounts.id.renderButton(googleBtnContainer, {
                    theme: GOOGLE_CONFIG.theme,
                    size: GOOGLE_CONFIG.size,
                    text: GOOGLE_CONFIG.text,
                    shape: GOOGLE_CONFIG.shape,
                    width: '100%'
                });
            }

            console.log('Google Sign-In initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Google Sign-In:', error);
            hideGoogleSignInButton();
        }
    } else {
        // Retry initialization if Google API not loaded yet
        setTimeout(initializeGoogleSignIn, 100);
    }
}

function hideGoogleSignInButton() {
    const googleBtnContainer = document.getElementById('google-signin-btn');
    if (googleBtnContainer) {
        googleBtnContainer.style.display = 'none';
    }
}

function handleGoogleSignIn(response) {
    try {
        // Decode the JWT token to get user information
        const userData = JSON.parse(atob(response.credential.split('.')[1]));

        // Extract user information from Google
        const googleUser = {
            id: userData.sub, // Google's unique user ID
            firstName: userData.given_name || '',
            lastName: userData.family_name || '',
            email: userData.email,
            picture: userData.picture,
            googleId: userData.sub,
            createdAt: new Date().toISOString()
        };

        // Check if user already exists in our system
        const users = JSON.parse(localStorage.getItem('wildlifeAppUsers') || '[]');
        let existingUser = users.find(u => u.email === googleUser.email);

        if (!existingUser) {
            // Create new user account for Google user
            existingUser = {
                id: Date.now(),
                firstName: googleUser.firstName,
                lastName: googleUser.lastName,
                email: googleUser.email,
                googleId: googleUser.googleId,
                picture: googleUser.picture,
                createdAt: googleUser.createdAt,
                isGoogleUser: true
            };
            users.push(existingUser);
            localStorage.setItem('wildlifeAppUsers', JSON.stringify(users));
        }

        // Log the user in
        localStorage.setItem('wildlifeAppLoggedIn', 'true');
        localStorage.setItem('wildlifeAppUser', JSON.stringify(existingUser));

        // Show success message
        showAuthMessage('Google login successful! Welcome to Beacon AI.', 'success');

        // Redirect to main app after a short delay
        setTimeout(() => {
            showMainApp();
        }, 1500);

    } catch (error) {
        console.error('Google Sign-In error:', error);
        showAuthMessage('Google login failed. Please try again.', 'error');
    }
}

// Update logout button handler
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});
