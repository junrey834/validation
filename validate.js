const form = document.getElementById("form");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const address = document.getElementById("address");

// Remove error when user types again
function removeError(input) {
    const box = input.parentElement;
    box.querySelector("small").textContent = "";
    input.classList.remove("error-input");
}

// Listen for typing on each field
[fullName, username, email, phone, password, confirmPassword, address].forEach(input => {
    input.addEventListener("input", () => removeError(input));
});

form.addEventListener("submit", function(e) {
    e.preventDefault();
    let hasError = false;

    // Full Name
    if (fullName.value.trim() === "") {
        showError(fullName, "Full name is required");
        hasError = true;
    }

    // Username
    if (username.value.trim().length < 4) {
        showError(username, "Username must be at least 4 characters");
        hasError = true;
    }

    // Email
    if (email.value.trim() === "") {
        showError(email, "Email is required");
        hasError = true;
    } else if (!email.value.includes("@") || !email.value.includes(".")) {
        showError(email, "Enter a valid email");
        hasError = true;
    }

    // Phone
    if (phone.value.trim().length !== 11 || isNaN(phone.value)) {
        showError(phone, "Phone must be 11 digits");
        hasError = true;
    }

    // Password
    if (password.value.length < 6) {
        showError(password, "Password must be 6 characters or more");
        hasError = true;
    }

    // Confirm Password
    if (confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match");
        hasError = true;
    }

    // Address
    if (address.value.trim() === "") {
        showError(address, "Address is required");
        hasError = true;
    }

    if (!hasError) {
    document.getElementById("output").innerHTML = `
        <p><strong>Full Name:</strong> ${fullName.value}</p>
        <p><strong>Username:</strong> ${username.value}</p>
        <p><strong>Email:</strong> ${email.value}</p>
        <p><strong>Phone:</strong> ${phone.value}</p>
        <p><strong>Address:</strong> ${address.value}</p>
    `;

    form.reset();
}

});

function showError(input, message) {
    const box = input.parentElement;
    const small = box.querySelector("small");
    small.textContent = message;
    input.classList.add("error-input");
}
