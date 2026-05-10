// ============================================================
// main.js - Login Authentication for Digital Learning Hub
// This script handles form validation, user authentication,
// and redirects to notebook.html upon success.
// ============================================================

// -------------------- VARIABLES & DATA --------------------
// Array of valid users (test credentials)
const validUsers = [
    { username: "student1", password: "pass123" },
    { username: "teacher", password: "learn2026" }
];

// -------------------- LOGIN FUNCTION --------------------
// This function is triggered by the form's submit event.
function validateLogin(event) {
    // Prevent the form from reloading the page
    event.preventDefault();

    // Get input values using DOM
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;
    let messageDiv = document.getElementById("message");

    // Clear any previous message
    messageDiv.innerHTML = "";

    // 1. Basic validation (empty fields)
    if (username === "" || password === "") {
        messageDiv.innerHTML = '<span class="text-danger">⚠️ Please fill in both fields.</span>';
        return;
    }

    // 2. Search for matching credentials using a loop (iteration statement)
    let loginStatus = "notFound"; // default status

    for (let i = 0; i < validUsers.length; i++) {
        const user = validUsers[i];
        if (user.username === username && user.password === password) {
            loginStatus = "success";
            break; // exit loop once found
        } else if (user.username === username && user.password !== password) {
            loginStatus = "wrongPassword";
            break;
        }
        // else continue searching
    }

    // 3. SWITCH statement to evaluate loginStatus and take action
    // The switch below checks the value of loginStatus and executes the matching case.
    switch (loginStatus) {
        case "success":
            messageDiv.innerHTML = '<span class="text-success">✅ Login successful! Redirecting to your hub...</span>';
            // Redirect to notebook.html after 1 second (so user sees success message)
            setTimeout(function() {
                window.location.href = "notebook.html";
            }, 1000);
            break;
        case "wrongPassword":
            messageDiv.innerHTML = '<span class="text-danger">❌ Incorrect password. Please try again.</span>';
            break;
        case "notFound":
            messageDiv.innerHTML = '<span class="text-danger">❌ Username not found. Check spelling or contact support.</span>';
            break;
        default:
            messageDiv.innerHTML = '<span class="text-danger">⚠️ Login error. Please try later.</span>';
    }
}

// -------------------- EVENT LISTENER --------------------
// Attach the validateLogin function to the form's submit event
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", validateLogin);
} else {
    console.error("Login form not found!");
}

// -------------------- EXTRA (optional demonstration) --------------------
// Example of a simple calculation using operators
let totalSubjects = 5;
let completed = 2;
let completionRate = (completed / totalSubjects) * 100;
console.log(`// Overall completion rate: ${completionRate}%`); // shows in console

