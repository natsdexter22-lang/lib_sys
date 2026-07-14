const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const passwordToggle = document.getElementById('passwordToggle');
const toggleIcon = document.getElementById('toggleIcon');
const forgotLink = document.getElementById('forgotLink');
const forgotModal = document.getElementById('forgotModal');
const closeForgot = document.getElementById('closeForgot');
const forgotForm = document.getElementById('forgotForm');
const rememberCheckbox = document.getElementById('remember');

if (passwordToggle) {
    passwordToggle.addEventListener('click', () => {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        toggleIcon.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
    });
}

function validateUsername(username) {
    const error = document.getElementById('usernameError');
    if (username.length < 3) {
        error.textContent = 'Username must be at least 3 characters';
        return false;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        error.textContent = 'Username can only contain letters, numbers, and underscores';
        return false;
    }
    error.textContent = '';
    return true;
}

function validatePassword(password) {
    const error = document.getElementById('passwordError');
    if (password.length < 6) {
        error.textContent = 'Password must be at least 6 characters';
        return false;
    }
    error.textContent = '';
    return true;
}

usernameInput.addEventListener('blur', () => {
    validateUsername(usernameInput.value);
});

passwordInput.addEventListener('blur', () => {
    validatePassword(passwordInput.value);
});

usernameInput.addEventListener('input', () => {
    if (usernameInput.value.length > 0) {
        validateUsername(usernameInput.value);
    }
});

passwordInput.addEventListener('input', () => {
    if (passwordInput.value.length > 0) {
        validatePassword(passwordInput.value);
    }
});

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        const usernameValid = validateUsername(username);
        const passwordValid = validatePassword(password);
        if (!usernameValid || !passwordValid) {
            showNotification('Please fix the errors above', 'error');
            return;
        }
        loginBtn.disabled = true;
        loginBtn.innerHTML = '<span>Signing in...</span><span class="spinner"></span>';
        setTimeout(() => {
            loginForm.style.opacity = '0.5';
            loginBtn.innerHTML = '<span>Verifying credentials...</span>';
            loginForm.submit();
        }, 1500);
    });
}

if (forgotLink) {
    forgotLink.addEventListener('click', (e) => {
        e.preventDefault();
        forgotModal.classList.add('show');
    });
}

if (closeForgot) {
    closeForgot.addEventListener('click', () => {
        forgotModal.classList.remove('show');
    });
}

forgotModal.addEventListener('click', (e) => {
    if (e.target === forgotModal) {
        forgotModal.classList.remove('show');
    }
});

if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('resetEmail').value;
        if (!email) {
            showNotification('Please enter your email', 'error');
            return;
        }
        showNotification('Reset link sent to ' + email, 'success');
        setTimeout(() => {
            forgotModal.classList.remove('show');
            forgotForm.reset();
        }, 2000);
    });
}

const savedUsername = localStorage.getItem('savedUsername');
if (savedUsername) {
    usernameInput.value = savedUsername;
    rememberCheckbox.checked = true;
}

rememberCheckbox.addEventListener('change', () => {
    if (rememberCheckbox.checked) {
        localStorage.setItem('savedUsername', usernameInput.value);
        showNotification('Username saved', 'success');
    } else {
        localStorage.removeItem('savedUsername');
        showNotification('Username forgotten', 'info');
    }
});

usernameInput.addEventListener('change', () => {
    if (rememberCheckbox.checked) {
        localStorage.setItem('savedUsername', usernameInput.value);
    }
});

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${getNotificationIcon(type)}</span>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    return icons[type] || '●';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement === passwordInput) {
        loginForm.dispatchEvent(new Event('submit'));
    }
    if (e.key === 'Escape' && forgotModal.classList.contains('show')) {
        forgotModal.classList.remove('show');
    }
});

passwordInput.addEventListener('keydown', (e) => {
    const capsLockOn = e.getModifierState('CapsLock');
    const capsWarning = document.getElementById('capsWarning');
    if (!capsWarning) {
        const warning = document.createElement('div');
        warning.id = 'capsWarning';
        warning.className = 'caps-warning';
        warning.textContent = '⚠️ Caps Lock is ON';
        warning.style.cssText = `
            font-size: 12px;
            color: #f59e0b;
            margin-top: 4px;
            display: ${capsLockOn ? 'block' : 'none'};
        `;
        passwordInput.parentElement.appendChild(warning);
    } else {
        capsWarning.style.display = capsLockOn ? 'block' : 'none';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    usernameInput.focus();
    console.log('✅ Login page loaded');
});

document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && loginForm && (usernameInput.value === '' || passwordInput.value === '')) {
        e.preventDefault();
        showNotification('Please fill in all fields', 'warning');
    }
});

const style = document.createElement('style');
style.textContent = `
    .spinner {
        display: inline-block;
        width: 14px;
        height: 14px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    .notification {
        position: fixed;
        top: 20px;
        right: -400px;
        background: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 3000;
        transition: right 0.3s ease;
        font-size: 14px;
        max-width: 300px;
    }

    .notification.show {
        right: 20px;
    }

    .notification-success {
        border-left: 4px solid #10b981;
        color: #10b981;
    }

    .notification-error {
        border-left: 4px solid #ef4444;
        color: #ef4444;
    }

    .notification-info {
        border-left: 4px solid #2563eb;
        color: #2563eb;
    }

    .notification-warning {
        border-left: 4px solid #f59e0b;
        color: #f59e0b;
    }

    .notification-icon {
        font-weight: bold;
        font-size: 18px;
    }

    @media (max-width: 480px) {
        .notification {
            left: 10px;
            right: auto;
            max-width: calc(100% - 20px);
        }
        .notification.show {
            right: auto;
        }
    }
`;
document.head.appendChild(style);
