// Validation Utilities for SPOT AND BOOK

// Validate Username - 3-20 characters, alphanumeric and underscores only
function validateUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

// Validate Email
function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

// Validate Mobile - 10 digits only
function validateMobile(mobile) {
    const mobileRegex = /^\d{10}$/;
    return mobileRegex.test(mobile);
}

// Validate Password - Min 8 chars, 1 uppercase, 1 lowercase, 1 number
function validatePassword(password) {
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasMinLength = password.length >= 8;
    
    return hasUppercase && hasLowercase && hasNumber && hasMinLength;
}

// Get Password Strength Level
function getPasswordStrength(password) {
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasMinLength = password.length >= 8;
    
    if (password.length === 0) return 'none';
    if (hasMinLength && hasUppercase && hasLowercase && hasNumber) return 'strong';
    if (password.length >= 6) return 'medium';
    return 'weak';
}