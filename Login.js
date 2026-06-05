document.getElementById('login-btn').addEventListener('click', function(e) {
    e.preventDefault();

    const firstname = document.getElementById('firstname').value.trim();
    const lastname = document.getElementById('lastname').value.trim();
    const nationality = document.getElementById('nationality').value.trim();
    const gender = document.getElementById('gender').value;
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const errorMessage = document.getElementById('error-message');

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.color = 'red';
    }

    function showSuccess(message) {
        errorMessage.textContent = message;
        errorMessage.style.color = 'green';
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if (firstname === '') {
        showError('First name is required!');
        return;
    }

    if (lastname === '') {
        showError('Last name is required!');
        return;
    }

    if (nationality === '') {
        showError('Nationality is required!');
        return;
    }

    if (gender === '') {
        showError('Please select a gender!');
        return;
    }

    if (email === '') {
        showError('Email is required!');
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email address!');
        return;
    }

    if (password === '') {
        showError('Password is required!');
        return;
    }

    if (password.length < 8) {
        showError('Password must be at least 8 characters!');
        return;
    }

    if (confirmPassword === '') {
        showError('Please confirm your password!');
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match!');
        return;
    }

    // All validations passed
    showSuccess('Form submitted successfully ✓');

    // Log data (for testing)
    console.log({
        firstname,
        lastname,
        nationality,
        gender,
        email,
        password
    });

    // Uncomment below when ready to actually submit
    // e.target.closest('form').submit();
});