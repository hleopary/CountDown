/**
 * Proyecto: Login Exclusivo - Countdown Linkin Park
 * Autor: Asistente IA
 * Fecha: 2025
 * Descripción: Sistema de login que revela cuenta regresiva para concierto.
 */

// ======================
// CONFIGURACIÓN
// ======================
const CONFIG = {
    validUsers: {
        "alejandroarias.dm@gmail.com": "Alejandro Arias",
        "cacholeo@gmail.com": "Leandro Paryszewski"
    },
    validPassword: "LeoPary",
    concertDate: "2025-10-31T20:00:00-03:00", // GMT-3 Buenos Aires
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Linkin_Park_logo.svg/1200px-Linkin_Park_logo.svg.png"
};

// ======================
// ELEMENTOS DEL DOM
// ======================
const DOM = {
    starsContainer: document.getElementById('stars'),
    mainContainer: document.getElementById('main-container'),
    loginForm: document.getElementById('login-form'),
    countdownContainer: document.getElementById('countdown-container'),
    countdownMsg: document.getElementById('countdown-msg'),
    errorMsg: document.getElementById('error-msg'),
    userNameDisplay: document.getElementById('user-name'),
    logoContainer: document.getElementById('logo-container'),
    emailInput: document.getElementById('email'),
    passwordInput: document.getElementById('password')
};

// ======================
// INICIALIZACIÓN
// ======================
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    generateStars();
    setupEventListeners();
}

// ======================
// FUNCIONES PRINCIPALES
// ======================

/**
 * Genera estrellas animadas en el fondo
 */
function generateStars() {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animationDelay = Math.random() * 3 + 's';
        DOM.starsContainer.appendChild(star);
    }
}

/**
 * Configura todos los event listeners
 */
function setupEventListeners() {
    DOM.loginForm.addEventListener('submit', handleLogin);
    document.addEventListener('keypress', handleKeyPress);
}

/**
 * Maneja el envío del formulario de login
 * @param {Event} e - Evento de submit
 */
function handleLogin(e) {
    e.preventDefault(); // Prevenir comportamiento por defecto
    
    const email = DOM.emailInput.value.trim();
    const password = DOM.passwordInput.value;

    if (CONFIG.validUsers[email] && password === CONFIG.validPassword) {
        processSuccessfulLogin(email);
    } else {
        showErrorMessage();
    }
}

/**
 * Procesa login exitoso
 * @param {string} email - Email del usuario autenticado
 */
function processSuccessfulLogin(email) {
    // Mostrar nombre del usuario
    DOM.userNameDisplay.textContent = `Bienvenido, ${CONFIG.validUsers[email]}`;

    // Animación de salida del formulario
    DOM.loginForm.style.opacity = '0';
    DOM.loginForm.style.pointerEvents = 'none';

    setTimeout(() => {
        DOM.loginForm.style.display = 'none';
        DOM.mainContainer.classList.add('post-login');
        
        // Mostrar elementos post-login con animación
        DOM.countdownContainer.classList.add('show');
        setTimeout(() => {
            DOM.logoContainer.classList.add('show');
            updateCountdown();
            setInterval(updateCountdown, 60000); // Actualiza cada minuto
        }, 500);
    }, 500);
}

/**
 * Muestra mensaje de error con animación
 */
function showErrorMessage() {
    DOM.errorMsg.style.display = 'block';
    DOM.errorMsg.style.animation = 'shake 0.5s';
    setTimeout(() => {
        DOM.errorMsg.style.display = 'none';
    }, 3000);
}

/**
 * Maneja pulsación de Enter
 * @param {KeyboardEvent} e - Evento de tecla
 */
function handleKeyPress(e) {
    if (e.key === 'Enter' && !DOM.countdownContainer.classList.contains('show')) {
        handleLogin(e);
    }
}

/**
 * Actualiza el contador de días restantes
 */
function updateCountdown() {
    const concierto = new Date(CONFIG.concertDate);
    const ahora = new Date();
    const diff = concierto - ahora;

    if (diff <= 0) {
        DOM.countdownMsg.innerHTML = "🎉 ¡HOY ES EL DÍA! LINKIN PARK EN VIVO";
        return;
    }

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    DOM.countdownMsg.innerHTML = `⏳ Faltan <strong>${dias}</strong> días para el concierto de LINKIN PARK`;
}