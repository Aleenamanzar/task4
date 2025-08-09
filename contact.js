// Contact form validation
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

function validateEmail(email) {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateName(name) {
    return /^[A-Za-z]{3,}$/.test(name.trim());
}

function validateMessage(msg) {
    return msg.trim().length >= 10;
}

// Live validation handlers
nameInput.addEventListener('input', function() {
    if (!nameInput.value.trim()) {
        nameError.textContent = 'Full Name is required.';
    } else if (!validateName(nameInput.value)) {
        nameError.textContent = 'Name must contain only letters and be at least 3 characters.';
    } else {
        nameError.textContent = '';
    }
});

emailInput.addEventListener('input', function() {
    if (!emailInput.value.trim()) {
        emailError.textContent = 'Email is required.';
    } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
    } else {
        emailError.textContent = '';
    }
});

messageInput.addEventListener('input', function() {
    if (!messageInput.value.trim()) {
        messageError.textContent = 'Message is required.';
    } else if (!validateMessage(messageInput.value)) {
        messageError.textContent = 'Message must be at least 10 characters.';
    } else {
        messageError.textContent = '';
    }
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    successMessage.textContent = '';

    if (!nameInput.value.trim()) {
        nameError.textContent = 'Full Name is required.';
        valid = false;
    } else if (!validateName(nameInput.value)) {
        nameError.textContent = 'Name must contain only letters and be at least 3 characters.';
        valid = false;
    }
    if (!emailInput.value.trim()) {
        emailError.textContent = 'Email is required.';
        valid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        valid = false;
    }
    if (!messageInput.value.trim()) {
        messageError.textContent = 'Message is required.';
        valid = false;
    } else if (!validateMessage(messageInput.value)) {
        messageError.textContent = 'Message must be at least 10 characters.';
        valid = false;
    }

    if (valid) {
        form.style.display = 'none';
        successMessage.textContent = 'Thank you for contacting us!';
    }
});
