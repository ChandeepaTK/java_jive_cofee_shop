// register.js

function handleRegister(event) {
    event.preventDefault(); // prevent form from submitting by default

    // Get form elements
    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Validate Username
    if (username.length < 3) {
        alert("Username must be at least 3 characters long.");
        usernameInput.focus();
        return false;
    }

    // Validate Email
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        emailInput.focus();
        return false;
    }

    // Validate Password
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        passwordInput.focus();
        return false;
    }

    // If all validations pass
    alert("Registration successful!");
    window.location.href = "home.html"; 

    return true;
}
