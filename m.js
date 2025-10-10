// ===== INTRO VIDEO SECTION =====
const introSection = document.getElementById("intro");
const landingPage = document.getElementById("landing-page");
const video = document.getElementById("introvideo");

if (introSection && video && landingPage) {
    if (!sessionStorage.getItem("introPlayed")) {
        // Play video
        video.play().catch(err => {
            console.log("Video autoplay failed:", err);
            // If autoplay fails, skip intro
            introSection.style.display = "none";
            landingPage.style.display = "block";
            sessionStorage.setItem("introPlayed", "true");
        });

        // After 3 seconds, fade out intro and show landing page
        setTimeout(() => {
            introSection.style.opacity = "0";
            introSection.style.transition = "opacity 1.5s ease";

            setTimeout(() => {
                introSection.style.display = "none";
                landingPage.style.display = "block";
                sessionStorage.setItem("introPlayed", "true");
            }, 1500);
        }, 3000);
    } else {
        // Skip intro if already played
        introSection.style.display = "none";
        landingPage.style.display = "block";
    }
}

// ===== PASSWORD TOGGLE FOR SIGN IN =====
const togglePassword = document.getElementById('toggle-password');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function () {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// ===== SIGN IN FORM SUBMISSION =====
const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const userAgreement = document.getElementById('user-agreement').checked;

        // Basic validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // User agreement validation
        if (!userAgreement) {
            alert('Please agree to the User Agreement and privacy policy');
            return;
        }

        // Here you would typically send the login data to your backend
        console.log('Login Attempt:', {
            email: email,
            password: password
        });

        // Simulate login process
        alert('Login successful! Redirecting to dashboard...');

        // Redirect to home page after successful login
        window.location.href = 'home.html';
    });
}

// ===== SOCIAL LOGIN BUTTONS =====
const socialButtons = document.querySelectorAll('.social-btn');
socialButtons.forEach(button => {
    button.addEventListener('click', function () {
        const platform = this.classList.contains('facebook') ? 'Facebook' :
            this.classList.contains('google') ? 'Google' : 'Twitter';

        // Check if we're on signup page
        if (document.getElementById('signup-form')) {
            alert(`${platform} sign up - Connect to OAuth provider`);
        } else {
            alert(`${platform} sign in - Connect to OAuth provider`);
        }
    });
});

// ===== FEATURE CARDS HOVER EFFECTS =====
const features = document.querySelectorAll('.feature');
features.forEach(feature => {
    feature.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });

    feature.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== SMOOTH SCROLL FOR LINKS =====
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
smoothScrollLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== INPUT FOCUS ANIMATION =====
const inputFields = document.querySelectorAll('.input-box input');
inputFields.forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function () {
        if (this.value === '') {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ===== FORGOT PASSWORD HANDLER =====
const forgotPasswordLink = document.querySelector('.forgot-password a');
if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Password reset functionality - Connect to your backend API');
    });
}

// ===== KITCHEN COUNTER LOGIN HANDLER =====
const kitchenLoginLink = document.querySelector('.kitchen-login a');
if (kitchenLoginLink) {
    kitchenLoginLink.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Kitchen Counter Login - Redirecting to kitchen portal...');
    });
}

// ==========================================
// ===== ADMIN LOGIN PAGE FUNCTIONALITY =====
// ==========================================

// ===== ADMIN PASSWORD TOGGLE =====
const toggleAdminPassword = document.getElementById('toggle-admin-password');
const adminPasswordInput = document.getElementById('admin-password');

if (toggleAdminPassword && adminPasswordInput) {
    toggleAdminPassword.addEventListener('click', function () {
        const type = adminPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        adminPasswordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// ===== ADMIN LOGIN FORM SUBMISSION =====
const adminLoginForm = document.getElementById('admin-login-form');

if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-password').value;

        // Basic validation
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Here you would typically send the login data to your backend
        console.log('Admin Login Attempt:', {
            email: email,
            password: password
        });

        // Simulate login process
        alert('Admin login successful! Redirecting to admin dashboard...');

        // Redirect to admin dashboard after successful login
        // window.location.href = 'admin-dashboard.html';
    });
}

// ==========================================
// ===== SIGN UP PAGE FUNCTIONALITY =====
// ==========================================

// ===== SIGNUP PASSWORD TOGGLE =====
const toggleSignupPassword = document.getElementById('toggle-signup-password');
const signupPasswordInput = document.getElementById('signup-password');

if (toggleSignupPassword && signupPasswordInput) {
    toggleSignupPassword.addEventListener('click', function () {
        const type = signupPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        signupPasswordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// ===== CONFIRM PASSWORD TOGGLE =====
const toggleConfirmPassword = document.getElementById('toggle-confirm-password');
const confirmPasswordInput = document.getElementById('confirm-password');

if (toggleConfirmPassword && confirmPasswordInput) {
    toggleConfirmPassword.addEventListener('click', function () {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// ===== SIGN UP FORM SUBMISSION =====
const signupForm = document.getElementById('signup-form');

if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const agreement = document.getElementById('signup-agreement').checked;

        // Basic validation
        if (!fullname || !email || !password || !confirmPassword) {
            alert('Please fill in all fields');
            return;
        }

        // Name validation (at least 2 characters)
        if (fullname.trim().length < 2) {
            alert('Please enter a valid full name');
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Password length validation
        if (password.length < 6) {
            alert('Password must be at least 6 characters long');
            return;
        }

        // Password match validation
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        // Agreement checkbox validation
        if (!agreement) {
            alert('Please agree to the User Agreement and privacy policy');
            return;
        }

        // Here you would typically send the signup data to your backend
        console.log('Sign Up Attempt:', {
            fullname: fullname,
            email: email,
            password: password
        });

        // Simulate signup process
        alert('Sign up successful! Please sign in with your credentials.');

        // Redirect to sign in page after successful signup
        window.location.href = 'index.html';
    });
}

// ===== REAL-TIME PASSWORD MATCH VALIDATION =====
if (confirmPasswordInput && signupPasswordInput) {
    confirmPasswordInput.addEventListener('input', function () {
        const password = signupPasswordInput.value;
        const confirmPassword = this.value;

        if (confirmPassword && password !== confirmPassword) {
            this.style.borderColor = '#ff3b3b';
        } else if (confirmPassword && password === confirmPassword) {
            this.style.borderColor = '#16a34a';
        } else {
            this.style.borderColor = '#e8e8e8';
        }
    });
}