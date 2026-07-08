/*    AUTHENTICATION PART */

let currentUser = null;
let isLoggedIn = false;

// DOM Elements
const signInBtn = document.getElementById('signInBtn');
const signUpBtn = document.getElementById('signUpBtn');
const loginModal = document.getElementById('loginModal');
const loginModalClose = document.getElementById('loginModalClose');
const loginForm = document.getElementById('loginForm');
const signUpModal = document.getElementById('signUpModal');
const signUpModalClose = document.getElementById('signUpModalClose');
const signUpForm = document.getElementById('signUpForm');
const switchToSignIn = document.getElementById('switchToSignIn');
const switchToSignUp = document.getElementById('switchToSignUp');
const welcomeBox = document.getElementById('welcomeBox');
const userNameSpan = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');

// ========== MODAL FUNCTIONS ==========

function openLoginModal() {
    if (loginModal) loginModal.classList.add('active');
}

function closeLoginModal() {
    if (loginModal) loginModal.classList.remove('active');
    if (loginForm) loginForm.reset();
}

function openSignUpModal() {
    if (signUpModal) signUpModal.classList.add('active');
}

function closeSignUpModal() {
    if (signUpModal) signUpModal.classList.remove('active');
    if (signUpForm) signUpForm.reset();
}

// ========== EVENT LISTENERS ==========

if (signInBtn) {
    signInBtn.addEventListener('click', openLoginModal);
}

if (signUpBtn) {
    signUpBtn.addEventListener('click', openSignUpModal);
}

if (loginModalClose) {
    loginModalClose.addEventListener('click', closeLoginModal);
}

if (signUpModalClose) {
    signUpModalClose.addEventListener('click', closeSignUpModal);
}

// Close when clicking outside
if (loginModal) {
    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) closeLoginModal();
    });
}

if (signUpModal) {
    signUpModal.addEventListener('click', (e) => {
        if (e.target === signUpModal) closeSignUpModal();
    });
}

// Switch between modals
if (switchToSignUp) {
    switchToSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        closeLoginModal();
        openSignUpModal();
    });
}

if (switchToSignIn) {
    switchToSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        closeSignUpModal();
        openLoginModal();
    });
}

// ========== LOGIN ==========

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const usernameInput = document.getElementById('userNameInput');
        const name = usernameInput ? usernameInput.value.trim() : 'Guest';

        currentUser = name;
        isLoggedIn = true;

        closeLoginModal();
        showWelcome(name);
    });
}

// ========== SIGN UP ==========

if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('signUpName');
        const passwordInput = document.getElementById('signUpPassword');
        const confirmInput = document.getElementById('signUpConfirm');

        const name = nameInput ? nameInput.value.trim() : 'Guest';
        const password = passwordInput ? passwordInput.value : '';
        const confirm = confirmInput ? confirmInput.value : '';

        if (password !== confirm) {
            Swal.fire({
                icon: 'error',
                title: 'Passwords Do Not Match',
                text: 'Please make sure your passwords match.',
                confirmButtonColor: '#ff7b00',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        currentUser = name;
        isLoggedIn = true;

        Swal.fire({
            icon: 'success',
            title: 'Welcome, ' + name + '!',
            text: 'Your account has been created successfully.',
            confirmButtonColor: '#ff7b00',
            background: '#1a1a1a',
            color: '#fff',
            timer: 3000,
            timerProgressBar: true
        });

        closeSignUpModal();
        showWelcome(name);
    });
}

// ========== WELCOME / LOGOUT ==========

function showWelcome(name) {
    if (signInBtn) signInBtn.style.display = 'none';
    if (signUpBtn) signUpBtn.style.display = 'none';
    if (welcomeBox) welcomeBox.style.display = 'flex';
    if (userNameSpan) userNameSpan.innerText = name;
}

function hideWelcome() {
    if (signInBtn) signInBtn.style.display = 'block';
    if (signUpBtn) signUpBtn.style.display = 'block';
    if (welcomeBox) welcomeBox.style.display = 'none';
}

if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        isLoggedIn = false;
        hideWelcome();
    });
}

// ========== LOGIN CHECK ==========

function checkLogin() {
    return isLoggedIn === true;
}

function requireLogin() {
    if (!checkLogin()) {
        openLoginModal();
        return false;
    }
    return true;
}